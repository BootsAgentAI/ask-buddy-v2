# Ask Buddy AI - Quick Start Guide

## ⚡ Super Fast Setup

### 1. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your actual API keys:
```env
CLAUDE_API_KEY=your-claude-api-key-here
GOOGLE_PLACES_API_KEY=your-google-places-api-key-here
```

### 2. Start the Server

```bash
npm start
```

Or for development (auto-reload):
```bash
npm run dev
```

### 3. Open in Browser

```
http://localhost:3000
```

## 🔑 Getting API Keys

### Claude AI API Key
1. Go to: https://console.anthropic.com/settings/keys
2. Click "Create Key"
3. Copy the key (starts with `sk-ant-api03-`)
4. Paste into `.env` file

### Google Places API Key
1. Go to: https://console.cloud.google.com/apis/credentials
2. Click "Create Credentials" → "API Key"
3. Enable "Places API (New)"
4. Copy the key (starts with `AIzaSy`)
5. Paste into `.env` file

## 🎯 First Time Using Ask Buddy

1. **Start the app** - The welcome screen appears
2. **Click "Get Started"** - Goes to onboarding
3. **Set preferences** (optional):
   - Enter your name
   - Select dietary preferences (vegetarian, vegan, etc.)
   - Choose interests (food, shopping, entertainment, etc.)
   - Pick price range
4. **Click "Continue"** or "Skip for now"
5. **Start chatting!** Try these:
   - "Find pizza restaurants"
   - "Show me coffee shops"
   - "Where can I get breakfast?"
   - "Find parks near me"

## 💡 Pro Tips

### Active Mode (Buddy suggests to you)
- After a few searches, Buddy will start suggesting places proactively
- Check the suggestions banner at the top
- Based on time of day and your preferences

### Reactive Mode (You ask Buddy)
- Ask in natural language
- Be specific: "vegetarian restaurants" vs just "food"
- Use the quick action buttons for common searches

### Save Favorites
- Click the heart button on any place card
- Access all favorites from the ❤️ button in header
- Buddy learns from your favorites

### Mobile Access
- Click the 📱 button in header
- Scan QR code with your phone
- Instant mobile access!

### Reset Your Profile
- Click 👤 button in header
- Scroll down and click "Reset Session"
- Starts fresh (useful for testing)

## 🏙️ Changing Cities

Edit `.env`:
```env
CITY_NAME=Chicago
CITY_LATITUDE=41.8781
CITY_LONGITUDE=-87.6298
SEARCH_RADIUS=8000
```

Restart the server.

## 🐛 Common Issues

**"Failed to create user session"**
- Check that the server is running
- Ensure database directory can be created

**"Claude API error"**
- Verify `CLAUDE_API_KEY` in `.env`
- Check key is active at console.anthropic.com

**"Google Places API error"**
- Verify `GOOGLE_PLACES_API_KEY` in `.env`
- Enable "Places API (New)" in Google Cloud Console
- Check billing is enabled (free tier available)

**Server won't start**
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version: `node --version` (need 18+)

## 🎨 Customization

### Change Buddy's Personality
Edit: `src/services/claudeService.js`
Look for: `this.systemPrompt = ...`

### Add/Remove Content Filters
Edit: `src/middleware/contentFilter.js`
Update: `BANNED_KEYWORDS` array

### Modify Quick Actions
Edit: `public/assets/js/app.js`
Update: `categoryIcons` object

## 📊 Monitoring Usage

### Check Server Logs
Watch for:
- API calls and responses
- User interactions
- Error messages
- Cache hits

### Database Location
- File: `data/askbuddy.db`
- View with: SQLite browser or `sqlite3` command

## 🚀 Next Steps

1. **Test thoroughly** with different queries
2. **Customize** for your city
3. **Add more features** (see DEVELOPMENT-WORKFLOW.md)
4. **Deploy** to production (see README-AI-VERSION.md)

## 💬 Example Conversations

**Finding Food:**
- User: "I'm hungry, what's good?"
- Buddy: "Woof! What type of food are you in the mood for? 🍽️"
- User: "Pizza!"
- Buddy: "Let me fetch some great pizza spots!"

**Morning Routine:**
- User: "Good morning!"
- Buddy: "Good morning! 🌅 Want me to find some coffee shops to start your day?"

**Learning Preferences:**
- User: "I'm vegetarian"
- Buddy: "Got it! I'll remember you prefer vegetarian options. Let me show you some veggie-friendly restaurants! 🥗"

## 🎯 Testing Checklist

- [ ] Welcome screen appears
- [ ] Can set preferences
- [ ] Can send messages
- [ ] Claude responds naturally
- [ ] Place cards show up with photos
- [ ] Can save favorites
- [ ] Suggestions banner appears (after a few searches)
- [ ] Quick actions work
- [ ] Mobile responsive
- [ ] QR code generates
- [ ] Profile modal shows preferences
- [ ] Favorites modal shows saved places

## 🐕 Have Fun!

Buddy is designed to make exploring your city fun and personal. The more you use it, the smarter it gets!

**Woof! Happy exploring! 🐾**
