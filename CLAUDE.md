# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 👋 Quick Start for Damara

**NEW USER?** Read **DAMARA-QUICK-START.md** first! It has:
- How to get back to Claude if disconnected
- Terminal commands cheatsheet
- Git commands reference
- Troubleshooting tips
- Quick reference card

**RETURNING TO THIS PROJECT?** Read this file (CLAUDE.md) to understand the full architecture.

## Project Overview

Ask Buddy is a family-friendly AI chatbot that helps people discover local places in their city. The project is **transitioning from Voiceflow to Claude AI** for conversational intelligence, while maintaining Google Places API integration for location data.

**Current Status:** Voiceflow-based with HTML/JavaScript demos
**Target Status:** Claude AI-powered chatbot with proper backend architecture

## Core Technology Stack

- **AI Platform:** Transitioning from Voiceflow → Claude AI (Anthropic)
- **Location Data:** Google Places API (New - v1)
- **Frontend:** HTML/CSS/JavaScript (demos)
- **Backend:** To be built (Node.js or Python recommended)
- **Security:** Environment variables, content filtering

## Architecture Overview

### Current Architecture (Voiceflow-Based)
The existing project is configuration-based rather than code-based:
- **Voiceflow Agent** (`ASK-BUDDY-VOICEFLOW-FLOW.json`) - Exportable flow configuration
- **HTML Demos** - Standalone files that directly call Google Places API from browser
- **Documentation** - Extensive setup guides for Voiceflow deployment

**Important:** The README.md mentions a `src/` directory structure that doesn't exist. The actual project has flat HTML files and documentation.

### Target Architecture (Claude AI-Based)
When migrating to Claude AI, the architecture will be:
```
User Interface
    ↓
Backend API (Node.js/Python)
    ↓
Claude AI API ← System Prompt (personality, guardrails)
    ↓
Google Places API (location search)
    ↓
Response Formatting
    ↓
User Interface
```

## Project Structure

```
Ask-Buddy/
├── .env                              # API keys (NEVER commit!)
├── .env.example                      # Template for environment variables
├── .gitignore                        # Protects sensitive files
├── README.md                         # Project documentation
├── CLAUDE.md                         # This file
│
├── HTML Demos (Voiceflow UI prototypes):
│   ├── ask-buddy-conversational-3.html    # Latest conversational UI
│   ├── ask-buddy-conversational.html      # Main conversational interface
│   ├── ask-buddy-v2.html                  # Version 2 UI
│   └── ask-buddy.html                     # Original UI
│
├── Voiceflow Configuration:
│   └── ASK-BUDDY-VOICEFLOW-FLOW.json      # Exportable Voiceflow flow
│
├── Documentation:
│   ├── ASK-BUDDY-AGENT-BLOCK-GUIDE.md     # Voiceflow Agent Block setup
│   ├── ASK-BUDDY-SETUP-GUIDE.md           # Complete setup guide
│   ├── ASK-BUDDY-BUILD-GUIDE-VOICEFLOW.md # Voiceflow build instructions
│   ├── ASK-BUDDY-VOICEFLOW-BUILD.md       # Alternative build guide
│   └── ASK-BUDDY-QUICK-START.md           # Quick start guide
│
└── Assets:
    ├── askbuddyfinallogoimage.png         # Buddy logo (final)
    └── *.png                              # UI mockups and designs
```

## Environment Configuration

### Required Environment Variables

Located in `.env` (never commit this file!):

```bash
# Claude AI API Key
CLAUDE_API_KEY=sk-ant-api03-...

# Google Places API Key
GOOGLE_PLACES_API_KEY=AIzaSy...

# City Configuration
CITY_NAME=Valparaiso
CITY_LATITUDE=41.4839
CITY_LONGITUDE=-87.0611
SEARCH_RADIUS=5000
```

### Getting API Keys

**Claude AI:**
- URL: https://console.anthropic.com/settings/keys
- Create a new key for this project
- Rotate keys every 90 days for security

**Google Places API:**
- URL: https://console.cloud.google.com/apis/credentials
- Enable both "Places API (New)" and "Places API" (for photos)
- Set API restrictions to limit to Places APIs only
- Set application restrictions to your domain(s)

## Google Places API Integration

### API Endpoint
```
POST https://places.googleapis.com/v1/places:searchText
```

### Required Headers
```javascript
{
  'Content-Type': 'application/json',
  'X-Goog-Api-Key': process.env.GOOGLE_PLACES_API_KEY,
  'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.googleMapsUri,places.currentOpeningHours,places.photos'
}
```

### Request Body Structure
```javascript
{
  "textQuery": "${query} in ${cityName}",
  "locationBias": {
    "circle": {
      "center": {
        "latitude": 41.4839,
        "longitude": -87.0611
      },
      "radius": 5000  // meters
    }
  },
  "maxResultCount": 5
}
```

### Cost Optimization
- **Text Search:** $17 per 1,000 requests
- **Place Photos:** $7 per 1,000 requests
- **Free tier:** $200/month credit (~11,700 searches free)
- **Tip:** Use `maxResultCount: 5` or fewer to reduce costs
- **Tip:** Implement caching for popular searches

## Family-Friendly Content Filtering

**Critical Feature:** Ask Buddy must block inappropriate content. Use a two-layer approach:

### Layer 1: Pre-API Filtering (in application code)
```javascript
const BANNED_KEYWORDS = [
  'adult', 'tobacco', 'vape', 'dispensary', 'cannabis',
  'marijuana', 'weed', 'firearms', 'guns', 'strip club',
  'liquor store', 'smoke shop', '18+', '21+', 'casino'
];

function isBannedContent(query) {
  const lowerQuery = query.toLowerCase();
  return BANNED_KEYWORDS.some(keyword => lowerQuery.includes(keyword));
}
```

### Layer 2: Claude AI System Prompt Guardrails
Include in your system prompt to Claude:

```
You are Buddy, a family-friendly local city guide. You NEVER help users find:
- Adult content or adult entertainment
- Tobacco shops, vape shops, smoke shops
- Dispensaries, cannabis stores
- Firearms or gun stores
- Strip clubs or adult venues
- Liquor stores (bars/restaurants with alcohol are OK)

If a user asks for banned content, respond:
"Woof! 🐕 I'm a family-friendly guide! Let me help you find something fun that everyone can enjoy! Try asking about restaurants, parks, shopping, or entertainment instead!"
```

## Buddy's Personality

When crafting prompts for Claude AI, maintain Buddy's character:

**Voice & Tone:**
- Enthusiastic and friendly
- Dog-themed language ("Woof!", "Let me fetch that for you!", "I've sniffed out...")
- Family-friendly and appropriate for all ages
- Helpful and informative
- Concise but warm

**Example Responses:**
- "Woof! Let me fetch some great pizza spots in Valparaiso! 🍕"
- "Great choice! Let me sniff out the best parks in your area! 🌳"
- "Perfect! I found some awesome coffee shops for you! ☕"

## Testing HTML Demos Locally

The HTML files are standalone and can be tested without a server:

```bash
# Option 1: Open directly in browser
cd ~/Desktop/Projects/Ask-Buddy
open ask-buddy-conversational-3.html

# Option 2: Use Python HTTP server (recommended)
python3 -m http.server 8000
# Then visit: http://localhost:8000/ask-buddy-conversational-3.html
```

**Note:** These demos have API keys hardcoded in the HTML. This is for demo purposes only - never do this in production!

## Migrating from Voiceflow to Claude AI

### Step 1: Extract Core Logic
From the Voiceflow configuration, extract:
1. System instructions (Buddy's personality and behavior)
2. Content filtering rules
3. Response formatting patterns
4. Conversation flow logic

### Step 2: Build Backend API
Create a backend service (recommended: Node.js with Express or Python with FastAPI):

```javascript
// Example: Node.js with Express
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  // 1. Check content filter
  if (isBannedContent(message)) {
    return res.json({
      response: "Woof! I'm a family-friendly guide...",
      filtered: true
    });
  }

  // 2. Call Claude AI
  const claudeResponse = await callClaude(message);

  // 3. If Claude wants to search places, call Google API
  if (claudeResponse.needsPlaceSearch) {
    const places = await searchGooglePlaces(claudeResponse.query);
    // 4. Send places back to Claude for formatting
    const finalResponse = await formatWithClaude(places);
    return res.json(finalResponse);
  }

  return res.json({ response: claudeResponse });
});
```

### Step 3: Claude AI Integration
Use Anthropic's SDK:

```javascript
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

async function callClaude(userMessage) {
  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 1024,
    system: BUDDY_SYSTEM_PROMPT, // Define personality and guardrails
    messages: [
      { role: 'user', content: userMessage }
    ],
  });

  return message.content[0].text;
}
```

### Step 4: Frontend Integration
Update HTML/JavaScript to call your backend instead of APIs directly.

## Development Workflow

### Current (Voiceflow)
1. Edit Voiceflow agent in web interface
2. Test in Voiceflow's test panel
3. Export flow to JSON
4. Deploy via Voiceflow web widget

### Future (Claude AI)
1. Edit system prompts and logic in code
2. Test locally with development server
3. Commit to git (excluding `.env`!)
4. Deploy to hosting platform (Vercel, Railway, etc.)

## Security Best Practices

### API Key Management
- ✅ Store in `.env` file (already configured)
- ✅ Add `.env` to `.gitignore` (already configured)
- ✅ Use `.env.example` for documentation
- ✅ Rotate keys every 90 days
- ✅ Use separate keys for dev/staging/production

### Google API Security
In Google Cloud Console:
1. **API Restrictions:** Limit to Places API only
2. **Application Restrictions:** Add your domain(s)
3. **Monitoring:** Set up billing alerts
4. **Quotas:** Set daily request limits

### Never Commit
- API keys
- `.env` files
- Credentials files
- Personal data

## Common Tasks

### Change Target City
Edit `.env`:
```bash
CITY_NAME=Chicago
CITY_LATITUDE=41.8781
CITY_LONGITUDE=-87.6298
```

### Add New Category Button
In HTML demos, add to quick-actions:
```html
<button class="quick-btn" onclick="quickSearch('museums')">🎨 Museums</button>
```

### Modify Content Filter
Edit `BANNED_KEYWORDS` array in your application code or Claude system prompt.

### Update Buddy's Personality
Modify the Claude AI system prompt to adjust tone, responses, or capabilities.

## Cost Estimates

### Google Places API
- Free tier: $200/month credit
- ~11,700 text searches free per month
- After free tier: $17 per 1,000 searches

### Claude AI API
- Claude 3.5 Sonnet: ~$3 per million input tokens, ~$15 per million output tokens
- Average conversation: ~$0.01-0.05 per exchange
- Budget accordingly based on expected traffic

## Documentation Reference

- **Voiceflow Setup:** See `ASK-BUDDY-SETUP-GUIDE.md`
- **Agent Configuration:** See `ASK-BUDDY-AGENT-BLOCK-GUIDE.md`
- **Quick Start:** See `ASK-BUDDY-QUICK-START.md`
- **Google Places API:** https://developers.google.com/maps/documentation/places/web-service/text-search
- **Claude AI API:** https://docs.anthropic.com/

## Important Notes for Future Development

1. **No package.json yet** - This project doesn't have npm/dependencies currently (just HTML demos)
2. **No test suite** - Testing is manual via browser or Voiceflow test panel
3. **README is aspirational** - It describes a `src/` structure that doesn't exist
4. **HTML demos have embedded keys** - This is demonstration only; production needs backend
5. **Git is initialized** - But no commits yet; ready for first commit when you're ready
6. **Security is set up** - `.gitignore` is protecting your API keys

## Next Steps for Migration

1. **Choose backend framework** (Node.js/Express or Python/FastAPI)
2. **Set up project structure** with proper `src/` directories
3. **Implement Claude AI integration** with system prompts
4. **Build REST API** for chat endpoint
5. **Update frontend** to call backend instead of APIs directly
6. **Add conversation history** management
7. **Implement caching** for Google Places results
8. **Add analytics** and monitoring
9. **Deploy to production** hosting platform
10. **Test thoroughly** with family-friendly content filtering
