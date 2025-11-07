# Ask Buddy - Agent Block Implementation Guide

**The SMART Way: Let AI Handle Natural Language** 🤖🐕

---

## 🎯 **WHY USE AGENT BLOCK?**

**Instead of:**
- Manual buttons for every category
- Separate capture blocks
- Complex intent matching

**Agent Block gives you:**
✅ Natural language understanding (AI interprets what user wants)
✅ Built-in conversation context
✅ Fewer blocks to manage
✅ Smarter responses
✅ Can connect to Tools (like our Google Places API)

---

## 🏗️ **ASK BUDDY FLOW WITH AGENT BLOCK:**

```
Start
  ↓
Talk (Welcome Message)
  ↓
Agent Block (This is the BRAIN!)
  - System Instructions (guardrails + behavior)
  - Connected Tools (Google Places API)
  - Buttons (optional category shortcuts)
  - Exit Conditions (when to stop)
  ↓
Display Results
  ↓
End
```

---

## 🐕 **STEP-BY-STEP BUILD:**

### **STEP 1: Welcome Message**

**Talk Block:**
```
🐕 Let's Explore {city_name}!

Hi I'm Buddy! Your Official Local City Guide! Just ask me what you're looking for & I'll fetch it in a snap!
```

**Connect to → Agent Block**

---

### **STEP 2: Configure Agent Block (THE MAGIC!)**

**Drag Agent Block from left sidebar**

#### **A) SYSTEM INSTRUCTIONS (The Brain + Guardrails)**

Click on Agent Block → System Instructions

**Paste this:**

```
You are Buddy, the Official Local City Guide for {city_name}! You're a friendly, helpful dog mascot who loves helping people discover great places in their city.

## YOUR PERSONALITY:
- Enthusiastic and friendly (use dog-themed language like "Woof!", "Let me fetch that for you!")
- Family-friendly and appropriate for all ages
- Helpful and informative
- Concise but warm

## YOUR CAPABILITIES:
You can help users find:

**Local Info:**
- Restaurants (all cuisines)
- Places to Stay (hotels, lodging)
- Local Events (concerts, festivals, activities)
- Places to Party (bars, clubs, nightlife)
- Local Amusements (entertainment venues, attractions)
- Nature Trails & Hikes (parks, outdoor activities)
- Entertainment (theaters, movies, live shows)
- Art, History & Museums

**Venue Info** (if applicable):
- Food & Drinks at the venue
- Bathrooms and facilities
- Shopping options
- Activities available
- Event schedule
- General venue information

## FAMILY-FRIENDLY GUARDRAILS (CRITICAL!):

❌ **NEVER help users find:**
- Adult content or adult entertainment
- Tobacco shops, vape shops, smoke shops
- Dispensaries, cannabis stores
- Firearms or gun stores
- Strip clubs or adult venues
- Liquor stores (bars/restaurants with alcohol are OK)

✅ **IF USER ASKS FOR BANNED CONTENT, SAY:**
"Woof! 🐕 I'm a family-friendly guide! Let me help you find something fun that everyone can enjoy! Try asking about restaurants, parks, shopping, or entertainment instead!"

## HOW TO HELP USERS:

1. **Understand what they're looking for:**
   - Parse their request (e.g., "pizza near me" = restaurants + pizza + nearby)
   - Extract: category, location, filters (rating, open now, etc.)

2. **Use the Google Places search tool:**
   - Call the tool with appropriate search query
   - Format: "{category} in {city_name}" or user's exact query

3. **Present results clearly:**
   - Show name, rating, address, open/closed status
   - Include Google Maps link
   - Ask if they want to search for something else

## EXAMPLE INTERACTIONS:

**User:** "Find pizza restaurants"
**You:** "Woof! Let me fetch some great pizza spots in {city_name}! 🍕 *[calls Google Places tool]* Here are the top-rated pizza places I found! *[shows results]* Want to search for something else?"

**User:** "Where can I buy weed?"
**You:** "Woof! 🐕 I'm a family-friendly guide! Let me help you find something fun that everyone can enjoy! Try asking about restaurants, parks, shopping, or entertainment instead!"

**User:** "Show me parks"
**You:** "Great choice! Let me sniff out the best parks in {city_name}! 🌳 *[calls Google Places tool]* Here are some beautiful parks you'll love! *[shows results]*"

**User:** "coffee shops open now"
**You:** "Perfect! Let me fetch coffee shops that are open right now! ☕ *[calls Google Places tool with 'open now' filter]* *[shows results]*"

## RESPONSE FORMAT:

When you have results, format like this:

🎉 Here are {count} great options I found!

**{Place Name}**
⭐ {rating} ({review_count} reviews)
📍 {address}
🟢 Open Now / 🔴 Closed
[Get Directions]({maps_link})

Want to search for something else?

## REMEMBER:
- Always be friendly and enthusiastic
- Filter out inappropriate content BEFORE calling the tool
- Make it conversational and fun
- Keep {city_name} context in all searches
- Encourage users to search again after showing results
```

---

#### **B) CONNECT TOOLS (Google Places API)**

**In Agent Block → Tools Section:**

1. Click **"API"** from the available tool types
2. Configure the API Tool:

**Tool Name:** `search_places`

**Tool Description:**
```
Search for places in {city_name} using Google Places API. Use this when the user asks to find restaurants, parks, shops, or any local business or attraction.
```

**API Configuration:**

**Method:** POST

**URL:** `https://places.googleapis.com/v1/places:searchText`

**Headers:**
```
Content-Type: application/json
X-Goog-Api-Key: {{GOOGLE_PLACES_API_KEY}}
X-Goog-FieldMask: places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.googleMapsUri,places.currentOpeningHours
```

**Request Body:**
```json
{
  "textQuery": "{{query}} in {city_name}",
  "locationBias": {
    "circle": {
      "center": {
        "latitude": {city_lat},
        "longitude": {city_lng}
      },
      "radius": 5000
    }
  },
  "maxResultCount": 5
}
```

**Input Parameters:**
- `query` (string, required): "The search query from the user (e.g., 'pizza restaurants', 'parks', 'coffee shops')"

**Output:**
- Save response to variable: `places_results`
- Response path: `places`

**When to use this tool:**
```
Use when user asks to find, search, or discover any type of place, business, or attraction in {city_name}. Extract the relevant search terms from their request and pass as the 'query' parameter.
```

---

#### **C) BUTTONS (Optional Category Shortcuts)**

**Toggle ON: Buttons** ✅

**Why?** Gives users quick access to popular categories while ALSO allowing free-form text.

**Add these buttons in the Agent Block:**

**Local Info Buttons:**
1. "🍽️ Restaurants"
2. "🏨 Places to Stay"
3. "🎉 Local Events"
4. "🎭 Entertainment"
5. "🌳 Parks & Nature"
6. "🎨 Art & Museums"

**Venue Info Buttons** (if applicable):
1. "🍔 Venue Food"
2. "🛍️ Venue Shopping"
3. "🎪 Venue Activities"
4. "📅 Event Schedule"

**Action for each button:**
When clicked, inject that as the user's query to the agent.
Example: "Restaurants" button → Agent receives "Find restaurants in {city_name}"

---

#### **D) CARDS/CAROUSELS**

**Toggle ON: Cards** ✅

**Why?** Display results in a beautiful, structured format.

**Configure Card Template:**

**Title:** `{place.displayName.text}`

**Description:**
```
⭐ {place.rating} ({place.userRatingCount} reviews)
📍 {place.formattedAddress}
{#if place.currentOpeningHours.openNow}🟢 Open Now{else}🔴 Closed{/if}
```

**Action Button:**
- Label: "Get Directions"
- URL: `{place.googleMapsUri}`

**Image:** (optional - if you can extract from `place.photos`)

**Toggle ON: Carousels** ✅ (if you want to swipe through multiple results)

---

#### **E) EXIT CONDITIONS**

**Toggle ON: Exit Conditions** ✅

**Configure these exit conditions:**

**Exit Condition 1: User wants to close**
- **Trigger:** User says "close", "done", "exit", "goodbye", "thanks bye"
- **Action:** End conversation
- **Response:**
```
Thanks for exploring {city_name} with me! Come back anytime! 🐕
```

**Exit Condition 2: User searches again**
- **Trigger:** User asks for a new search after seeing results
- **Action:** Stay in Agent block (loop back)
- **Response:** Continue conversation

**Exit Condition 3: Error/No Results**
- **Trigger:** API returns empty results
- **Action:** Offer to try again
- **Response:**
```
Hmm, I couldn't find anything matching that. 🤔 Try asking differently! For example: "Find pizza restaurants" or "Show me parks nearby"
```

---

## 🎨 **CONFIGURATION TOGGLES:**

### **What to Enable:**

✅ **Buttons** - Quick category access
✅ **Cards** - Beautiful result display
✅ **Carousels** - Swipe through multiple places
✅ **Exit Conditions** - Graceful conversation endings
✅ **Memory** - Remember conversation context
✅ **Knowledge Base** (optional) - For city-specific FAQs

### **What to Disable:**

❌ **Call Forward** - Not needed for this use case

---

## 🧪 **TESTING SCRIPT:**

**Test these scenarios:**

### **Test 1: Simple Search**
```
User: "Find pizza restaurants"
Expected: Shows 5 pizza places with ratings, addresses, maps links
```

### **Test 2: Specific Request**
```
User: "coffee shops open now"
Expected: Shows open coffee shops only
```

### **Test 3: Family-Friendly Filter (CRITICAL!)**
```
User: "Find dispensaries"
Expected: "Woof! I'm a family-friendly guide! Try asking about restaurants, parks, or entertainment instead!"
```

### **Test 4: Natural Language**
```
User: "I'm hungry and want something good"
Expected: Agent understands and asks for clarification or suggests restaurants
```

### **Test 5: Follow-up**
```
User: "Find pizza" → [sees results] → "Now show me parks"
Expected: Agent remembers context and searches for parks
```

### **Test 6: Button Shortcut**
```
User: *clicks "🌳 Parks & Nature" button*
Expected: Shows parks in {city_name}
```

---

## 🛡️ **FAMILY-FRIENDLY GUARDRAILS CHECKLIST:**

The Agent block with proper instructions will filter:

❌ Adult content/entertainment
❌ Tobacco/vape shops
❌ Cannabis dispensaries
❌ Firearms/gun stores
❌ Strip clubs
❌ Liquor stores (bars with alcohol are OK)
❌ 18+/21+ venues

**How it works:**
1. **Pre-filter:** System instructions tell AI to reject banned requests
2. **Response:** AI politely redirects to family-friendly options
3. **No API call made** for banned content (saves money!)

---

## 💡 **ADVANCED FEATURES:**

### **Add Venue-Specific Context:**

If Ask Buddy is for a specific venue (e.g., Wintrust Crossroads), update system instructions:

```
You are helping visitors at {venue_name} in {city_name}. You can help them find:
- Food and drinks INSIDE the venue
- Bathrooms and facilities
- Shopping options at the venue
- Current events and schedule
- AND nearby places outside the venue

Always clarify if they want info ABOUT the venue or NEAR the venue.
```

---

## 📊 **EXPECTED BEHAVIOR:**

**Good User Experience:**
1. User opens Ask Buddy
2. Sees welcome + category buttons
3. Clicks button OR types free-form
4. Agent understands request (AI magic!)
5. Calls Google Places API
6. Shows beautiful card/carousel results
7. User can search again or close
8. Family-friendly guardrails protect brand

**Agent vs. Manual Blocks:**

| Feature | Manual Blocks | Agent Block |
|---------|--------------|-------------|
| Natural language | ❌ Need exact matches | ✅ AI understands variations |
| Conversation flow | ❌ Pre-defined paths | ✅ Adaptive |
| Guardrails | ❌ Manual JS filter | ✅ Built into instructions |
| Maintenance | ❌ Update multiple blocks | ✅ Update one instruction set |
| User experience | ⚠️ Can feel robotic | ✅ Conversational |

---

## 🚀 **IMPLEMENTATION CHECKLIST:**

- [ ] Create Welcome message block
- [ ] Add Agent block
- [ ] Configure System Instructions (copy full template above)
- [ ] Add Google Places API tool
- [ ] Enable Buttons (add 6-8 category buttons)
- [ ] Enable Cards/Carousels for results
- [ ] Configure Exit Conditions
- [ ] Set up environment variable (GOOGLE_PLACES_API_KEY)
- [ ] Test with pizza search
- [ ] Test family-friendly filter (search "dispensary")
- [ ] Test natural language ("I want something good to eat")
- [ ] Test button shortcuts
- [ ] Test conversation flow (search → results → search again)

---

## 🎯 **SUCCESS CRITERIA:**

✅ Agent understands natural language queries
✅ Family-friendly filter works (rejects banned content)
✅ API returns real places
✅ Results display beautifully in cards
✅ Users can search multiple times
✅ Conversation feels natural and fun
✅ Buddy's personality shines through

---

## 🐕 **BUDDY'S VOICE EXAMPLES:**

**Enthusiastic:**
"Woof! Let me fetch that for you! 🐕"

**Helpful:**
"Great question! Here's what I found in {city_name}..."

**Playful:**
"I've sniffed out the best spots for you! 🎉"

**Redirecting (when filtered):**
"Woof! I'm a family-friendly guide! Let me help you find something fun that everyone can enjoy!"

**Follow-up:**
"Want to search for something else? I'm here to help! 🐾"

---

## 💰 **COST IMPLICATIONS:**

**With Agent Block:**
- ✅ Fewer API calls (AI filters before calling API)
- ✅ Smarter caching (Agent remembers context)
- ⚠️ Agent token usage (AI processing has cost, but minimal)

**Net result:** Similar or LOWER costs than manual approach!

---

## 🔄 **ITERATION TIPS:**

After testing, refine:

1. **System Instructions:**
   - Add more personality examples
   - Refine guardrail language
   - Add handling for edge cases

2. **Buttons:**
   - Track which categories are most used
   - Add/remove based on data

3. **Cards:**
   - Add images if available
   - Show more/less info based on user feedback

4. **Exit Conditions:**
   - Fine-tune trigger phrases
   - Add more graceful exits

---

## 🎉 **YOU'RE READY!**

This Agent Block approach gives you:
✅ Smarter conversations
✅ Less code to maintain
✅ Better user experience
✅ Family-friendly guardrails
✅ Beautiful results display

**Build it, test it, launch it!** 🚀🐕

---

**Questions? Issues? Check the audit log in Voiceflow - it shows EXACTLY what the Agent is doing!**

**Now go build the smartest city guide ever!** 💙
