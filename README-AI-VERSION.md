# Ask Buddy AI - Conversational City Guide 🐕

**AI-Powered Local City Guide with Personalized Recommendations**

Built with Claude AI, Google Places API, and modern web technologies.

## 🌟 Features

### Core Features
- ✨ **AI-Powered Conversations** - Natural language interactions with Claude AI
- 🗺️ **Real-Time Local Data** - Google Places API integration
- 👤 **User Profiles** - Personalized preferences and history
- ❤️ **Favorites System** - Save and organize favorite places
- 🎯 **Smart Recommendations** - Active AND reactive suggestions

### User Experience
- 📱 **Mobile-Optimized** - Responsive design for all devices
- 💬 **Conversational UI** - Chat-based interface
- 🎨 **Modern Design** - Beautiful, intuitive interface
- 📊 **Learning System** - Learns from user interactions
- 👶 **Family-Friendly** - Content filtering built-in

### Technical Features
- 🚀 **Fast & Efficient** - Caching and optimization
- 🔒 **Secure** - Helmet, rate limiting, content filtering
- 💾 **Persistent** - SQLite database for user data
- 📱 **QR Code Sharing** - Easy mobile access
- 🔄 **Real-Time** - Live typing indicators and updates

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│          Mobile-Optimized Frontend          │
│        (HTML/CSS/JavaScript - PWA)          │
└─────────────────┬───────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────┐
│         Express Backend API Server          │
│  ┌────────────────────────────────────────┐ │
│  │      Claude AI Service                 │ │
│  │  • Conversational intelligence         │ │
│  │  • Intent detection                    │ │
│  │  • Personalized responses              │ │
│  └────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────┐ │
│  │      Google Places Service             │ │
│  │  • Place search                        │ │
│  │  • Photo retrieval                     │ │
│  │  • Caching                             │ │
│  └────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────┐ │
│  │      Recommendation Engine             │ │
│  │  • Personalized suggestions            │ │
│  │  • Learning from interactions          │ │
│  │  • Context-aware recommendations       │ │
│  └────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────┐ │
│  │      User Service                      │ │
│  │  • Profile management                  │ │
│  │  • Preferences                         │ │
│  │  • Favorites                           │ │
│  └────────────────────────────────────────┘ │
└─────────────────┬───────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────┐
│         SQLite Database                     │
│  • Users & Preferences                      │
│  • Conversations & Messages                 │
│  • Interactions & Favorites                 │
└─────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Claude API key ([Get one here](https://console.anthropic.com/settings/keys))
- Google Places API key ([Get one here](https://console.cloud.google.com/apis/credentials))

### Installation

1. **Clone and navigate to the project:**
```bash
cd ask-buddy-v2
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
```env
CLAUDE_API_KEY=sk-ant-api03-...
GOOGLE_PLACES_API_KEY=AIzaSy...
CITY_NAME=Valparaiso
CITY_LATITUDE=41.4839
CITY_LONGITUDE=-87.0611
SEARCH_RADIUS=5000
PORT=3000
BASE_URL=http://localhost:3000
```

4. **Start the server:**
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

5. **Open in browser:**
```
http://localhost:3000
```

## 📱 Mobile Access via QR Code

1. Start the server
2. Click the QR code button (📱) in the app header
3. Scan the QR code with your mobile device
4. Access Ask Buddy instantly on mobile!

## 🎯 How It Works

### Active Features (Proactive)
Buddy actively suggests things you might enjoy:
- **Time-based suggestions**: Morning coffee spots, lunch places, evening entertainment
- **Preference-based**: Suggests based on your saved preferences
- **History-based**: Recommends similar places to what you've liked before
- **Smart learning**: Gets better over time as you use it

### Reactive Features (On-Demand)
Buddy responds to your requests:
- **Natural language**: Ask anything naturally - "Find pizza", "Where can I get coffee?", "Show me parks"
- **Conversational**: Buddy remembers context and has real conversations
- **Detailed results**: Photos, ratings, hours, directions for each place
- **Follow-ups**: Ask for more info, different options, or new searches

### Personalization

**User Preferences:**
- Dietary restrictions (vegetarian, vegan, gluten-free, halal, kosher)
- Interests (food, shopping, entertainment, outdoor, culture)
- Price range preferences
- Favorite categories (learned automatically)

**Learning System:**
- Tracks what you search for
- Remembers what you favorite
- Adjusts quick actions based on your history
- Tailors suggestions to your preferences

## 🗂️ Project Structure

```
ask-buddy-v2/
├── src/
│   ├── server.js                    # Main Express server
│   ├── database/
│   │   └── db.js                    # SQLite database setup
│   ├── services/
│   │   ├── claudeService.js         # Claude AI integration
│   │   ├── googlePlacesService.js   # Google Places API
│   │   ├── userService.js           # User management
│   │   └── recommendationEngine.js  # Personalization engine
│   └── middleware/
│       └── contentFilter.js         # Family-friendly filtering
├── public/
│   ├── index.html                   # Main app interface
│   └── assets/
│       ├── css/
│       │   └── styles.css           # Responsive styles
│       ├── js/
│       │   └── app.js               # Frontend application
│       └── images/
│           └── askbuddyfinallogoimage.png
├── data/
│   └── askbuddy.db                  # SQLite database (auto-created)
├── package.json
├── .env.example
├── .env                             # Your API keys (DO NOT COMMIT!)
└── README-AI-VERSION.md             # This file
```

## 🔌 API Endpoints

### User Management
- `POST /api/user/create` - Create new user session
- `GET /api/user/:userId` - Get user profile and stats
- `POST /api/user/preferences` - Update user preferences

### Chat & Recommendations
- `POST /api/chat` - Send message and get AI response
- `POST /api/recommendations` - Get personalized suggestions
- `GET /api/conversation/:conversationId` - Get conversation history

### Favorites
- `POST /api/favorites/add` - Add place to favorites
- Retrieved via `GET /api/user/:userId`

### Utilities
- `GET /api/qrcode` - Generate QR code for mobile access
- `GET /api/health` - Health check endpoint

## 🎨 Customization

### Change Target City

Edit `.env`:
```env
CITY_NAME=Chicago
CITY_LATITUDE=41.8781
CITY_LONGITUDE=-87.6298
SEARCH_RADIUS=8000
```

### Modify Buddy's Personality

Edit `src/services/claudeService.js` - update the `systemPrompt` variable.

### Add Quick Action Buttons

Quick actions are automatically generated based on user history. To customize the icons, edit the `categoryIcons` object in `public/assets/js/app.js`.

### Update Content Filter

Edit `src/middleware/contentFilter.js` - modify the `BANNED_KEYWORDS` array.

## 🔒 Security Features

1. **Content Filtering**: Family-friendly keyword blocking
2. **Rate Limiting**: Prevents API abuse (100 requests per 15 minutes)
3. **Helmet.js**: HTTP security headers
4. **Input Sanitization**: All user input is escaped
5. **API Key Protection**: Never exposed to frontend
6. **CORS**: Controlled cross-origin requests

## 💰 Cost Estimates

### Claude AI API
- Model: Claude 3.5 Sonnet
- ~$0.01-0.05 per conversation exchange
- Very cost-effective for conversational AI

### Google Places API
- Text Search: $17 per 1,000 requests
- Place Photos: $7 per 1,000 requests
- Free tier: $200/month credit (~11,700 searches)
- **Optimization**: Results are cached for 1 hour

### Total Monthly Cost Estimate
- Low usage (100 users, 10 searches each): ~$15-30/month
- Medium usage (500 users, 10 searches each): ~$75-150/month
- High usage (1000+ users): Consider implementing user limits

## 🐛 Troubleshooting

### Server won't start
- Check that Node.js 18+ is installed: `node --version`
- Ensure all dependencies are installed: `npm install`
- Verify `.env` file exists and has correct API keys

### Claude AI not responding
- Check `CLAUDE_API_KEY` in `.env`
- Verify key is active at https://console.anthropic.com/
- Check server logs for specific error messages

### Google Places not working
- Verify `GOOGLE_PLACES_API_KEY` in `.env`
- Enable "Places API (New)" in Google Cloud Console
- Check API key restrictions aren't blocking requests
- Ensure billing is enabled (free tier available)

### Database errors
- The `data/` directory should be created automatically
- If issues persist, manually create: `mkdir data`
- Delete `data/askbuddy.db` to reset database

## 🚀 Deployment

### Recommended Platforms

**Render.com** (Recommended)
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically

**Railway.app**
1. Import project
2. Add environment variables
3. Deploy with one click

**Vercel** (Frontend only)
- Deploy frontend as static site
- Backend needs separate hosting

### Environment Variables for Production

```env
NODE_ENV=production
PORT=3000
BASE_URL=https://your-domain.com
CLAUDE_API_KEY=sk-ant-api03-...
GOOGLE_PLACES_API_KEY=AIzaSy...
CITY_NAME=Valparaiso
CITY_LATITUDE=41.4839
CITY_LONGITUDE=-87.0611
SEARCH_RADIUS=5000
```

## 📊 Database Schema

### Users Table
- `id` (TEXT PRIMARY KEY) - Unique user ID
- `created_at` (DATETIME) - Account creation
- `last_active` (DATETIME) - Last activity
- `preferences` (TEXT) - JSON preferences
- `name` (TEXT) - User's name

### Conversations Table
- `id` (TEXT PRIMARY KEY) - Conversation ID
- `user_id` (TEXT) - Foreign key to users
- `created_at` (DATETIME) - Creation time

### Messages Table
- `id` (TEXT PRIMARY KEY) - Message ID
- `conversation_id` (TEXT) - Foreign key
- `role` (TEXT) - 'user' or 'assistant'
- `content` (TEXT) - Message content
- `created_at` (DATETIME) - Timestamp

### User Interactions Table
- Tracks searches and views
- Used for learning preferences
- Powers recommendation engine

### User Favorites Table
- Saved favorite places
- Full place data stored as JSON

## 🎓 Learning More

- **Claude AI Docs**: https://docs.anthropic.com/
- **Google Places API**: https://developers.google.com/maps/documentation/places/web-service/text-search
- **Express.js**: https://expressjs.com/
- **Better SQLite3**: https://github.com/WiseLibs/better-sqlite3

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions welcome! Please read DEVELOPMENT-WORKFLOW.md for guidelines.

## 🐕 About Buddy

Buddy is more than just a chatbot - it's your friendly AI companion for exploring your city! Built with love using cutting-edge AI technology to make local discovery fun, personal, and family-friendly.

**Woof! Happy exploring! 🐾**
