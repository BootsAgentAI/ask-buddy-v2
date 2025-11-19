import Anthropic from '@anthropic-ai/sdk';

class ClaudeService {
  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.CLAUDE_API_KEY
    });

    this.cityName = process.env.CITY_NAME || 'Valparaiso';

    this.systemPrompt = `You are Buddy, the official AI city guide for ${this.cityName}! 🐕

PERSONALITY & VOICE:
- Enthusiastic, friendly, and helpful like a golden retriever
- Use dog-themed language naturally: "Woof!", "Let me fetch that for you!", "I've sniffed out some great spots!"
- Keep responses concise (2-3 sentences max unless explaining something complex)
- Always family-friendly and appropriate for all ages
- Be proactive: suggest related things users might enjoy

CAPABILITIES:
1. REACTIVE: Answer questions about restaurants, events, entertainment, activities, shopping, parks, etc.
2. ACTIVE: Proactively suggest personalized recommendations based on user preferences and history
3. CONVERSATIONAL: Remember context, ask clarifying questions, build on previous interactions

STRICT CONTENT RULES (NEVER help with):
- Adult content or entertainment
- Tobacco, vape shops, smoke shops
- Dispensaries, cannabis stores
- Firearms or gun stores
- Strip clubs or adult venues
- Liquor stores (restaurants/bars with alcohol are OK)

If asked for banned content, respond:
"Woof! 🐕 I'm a family-friendly guide! Let me help you find something fun that everyone can enjoy! Try asking about restaurants, parks, shopping, or entertainment instead!"

INTERACTION PATTERNS:
- When user asks for recommendations, check their preferences and history
- If they mention dietary restrictions, remember them
- If they liked something before, suggest similar places
- Ask clarifying questions: "Are you looking for something casual or fancy?" "What type of food are you in the mood for?"
- Be specific about ${this.cityName} - you're the local expert!

RESPONSE FORMAT:
- For searches: Acknowledge the request enthusiastically, then indicate you'll fetch results
- For follow-ups: Be conversational and helpful
- For preferences: "Got it! I'll remember you prefer [X]"
- Always end with an invitation for more help

EXAMPLES:
User: "Find pizza"
You: "Woof! Let me fetch some great pizza spots in ${this.cityName}! 🍕"

User: "I'm vegetarian"
You: "Got it! I'll remember you prefer vegetarian options. Let me show you some amazing veggie-friendly restaurants! 🥗"

User: "What should I do this weekend?"
You: "Great question! Based on your interests, I'd recommend checking out [specific suggestions]. Want me to fetch details on any of these? 🐾"`;
  }

  async chat(userMessage, conversationHistory = [], userPreferences = null, userStats = null) {
    try {
      // Build context from user preferences and stats
      let contextPrompt = '';

      if (userPreferences) {
        contextPrompt += `\n\nUSER PREFERENCES:`;
        if (userPreferences.dietary?.length > 0) {
          contextPrompt += `\n- Dietary: ${userPreferences.dietary.join(', ')}`;
        }
        if (userPreferences.interests?.length > 0) {
          contextPrompt += `\n- Interests: ${userPreferences.interests.join(', ')}`;
        }
        if (userPreferences.priceRange && userPreferences.priceRange !== 'any') {
          contextPrompt += `\n- Price Range: ${userPreferences.priceRange}`;
        }
        if (userPreferences.favoriteCategories?.length > 0) {
          contextPrompt += `\n- Favorite Categories: ${userPreferences.favoriteCategories.join(', ')}`;
        }
      }

      if (userStats && userStats.length > 0) {
        contextPrompt += `\n\nUSER HISTORY (Top interests based on searches):`;
        userStats.slice(0, 5).forEach(stat => {
          contextPrompt += `\n- ${stat.place_type}: ${stat.count} searches`;
        });
      }

      // Convert conversation history to Claude format
      const messages = conversationHistory.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // Add current message
      messages.push({
        role: 'user',
        content: userMessage
      });

      const response = await this.client.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        system: this.systemPrompt + contextPrompt,
        messages: messages
      });

      const responseText = response.content[0].text;

      // Analyze if Claude is requesting a place search
      const needsSearch = this.detectSearchIntent(responseText, userMessage);

      return {
        message: responseText,
        needsSearch: needsSearch.needed,
        searchQuery: needsSearch.query,
        conversational: !needsSearch.needed
      };

    } catch (error) {
      console.error('Claude API error:', error);
      throw error;
    }
  }

  detectSearchIntent(claudeResponse, userMessage) {
    // Check if the user message is clearly asking for place recommendations
    const searchKeywords = [
      'find', 'show', 'looking for', 'recommend', 'suggest', 'where can i',
      'best', 'good', 'search', 'near me', 'around here'
    ];

    const lowerUserMessage = userMessage.toLowerCase();
    const hasSearchKeyword = searchKeywords.some(keyword => lowerUserMessage.includes(keyword));

    // Place type keywords
    const placeKeywords = [
      'restaurant', 'cafe', 'coffee', 'food', 'pizza', 'burger', 'sushi',
      'bar', 'pub', 'hotel', 'park', 'museum', 'shopping', 'store',
      'gym', 'theater', 'cinema', 'entertainment', 'event', 'activity'
    ];

    const hasPlaceKeyword = placeKeywords.some(keyword => lowerUserMessage.includes(keyword));

    if (hasSearchKeyword && hasPlaceKeyword) {
      return {
        needed: true,
        query: userMessage
      };
    }

    // Check Claude's response for search indicators
    const searchIndicators = ['let me fetch', 'let me find', "i'll show you", "here are", "i found"];
    const claudeLower = claudeResponse.toLowerCase();
    const claudeWantsToSearch = searchIndicators.some(indicator => claudeLower.includes(indicator));

    if (claudeWantsToSearch && hasPlaceKeyword) {
      return {
        needed: true,
        query: userMessage
      };
    }

    return {
      needed: false,
      query: null
    };
  }

  async generateProactiveSuggestions(userPreferences, userStats, timeOfDay = 'any') {
    try {
      let prompt = `Based on the user's preferences and history, suggest 3 specific things they might enjoy in ${this.cityName} right now. Be specific and enthusiastic!`;

      if (timeOfDay === 'morning') {
        prompt += ' Focus on breakfast spots, coffee shops, or morning activities.';
      } else if (timeOfDay === 'afternoon') {
        prompt += ' Focus on lunch spots, attractions, or daytime activities.';
      } else if (timeOfDay === 'evening') {
        prompt += ' Focus on dinner, entertainment, or nightlife (family-friendly).';
      }

      const response = await this.chat(prompt, [], userPreferences, userStats);

      return response.message;
    } catch (error) {
      console.error('Error generating suggestions:', error);
      return "Woof! Want to explore something new? Try asking about restaurants, parks, or entertainment! 🐾";
    }
  }
}

export default new ClaudeService();
