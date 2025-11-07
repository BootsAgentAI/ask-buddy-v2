# 🐕 Ask Buddy - Your Local City Guide

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Powered by Google Places](https://img.shields.io/badge/Powered%20by-Google%20Places-4285F4)](https://developers.google.com/maps/documentation/places)
[![Built with Voiceflow](https://img.shields.io/badge/Built%20with-Voiceflow-5B5FFF)](https://www.voiceflow.com)

**Buddy** is a friendly, family-friendly AI chatbot that helps people discover great places in their city! 🌆

Built with the power of AI agents and Google Places API, Buddy provides conversational local search with personality and safety guardrails built-in.

## 🔍 Try It First!

**Want to see Buddy in action before setting up?**

```bash
# Quick demo (no setup required!)
node demo.js

# Interactive chat (requires API key)
node preview.js
```

See [PREVIEW.md](PREVIEW.md) for all preview options and detailed instructions.

## ✨ Features

### 🎯 **Smart Conversational Search**
- Natural language understanding ("I'm hungry" → restaurant suggestions)
- Multi-turn conversations with context memory
- Enthusiastic, dog-themed personality

### 🗺️ **Google Places Integration**
- Real-time search powered by Google Places API (New)
- Location-based results with ratings and reviews
- Direct Google Maps integration for directions
- Open/closed status for businesses

### 🛡️ **Family-Friendly Content Filtering**
- Automatically blocks inappropriate content:
  - Adult entertainment
  - Tobacco/vape shops
  - Cannabis dispensaries
  - Firearms stores
  - Strip clubs
  - Liquor stores (bars/restaurants OK)
- Friendly redirect messages for filtered requests

### 🎨 **Beautiful User Experience**
- Interactive cards and carousels
- Quick-action category buttons
- Responsive design for web and mobile
- Easy deployment via Voiceflow

## 🚀 Quick Start

### Prerequisites

- [Google Cloud Platform account](https://console.cloud.google.com/)
- [Google Places API key](https://developers.google.com/maps/documentation/places/web-service/get-api-key)
- [Voiceflow account](https://www.voiceflow.com) (or your preferred chatbot platform)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/BootsAgentAI/Ask-Buddy.git
cd Ask-Buddy
```

2. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your API key and city details
```

3. **Configure your city**
```env
GOOGLE_PLACES_API_KEY=your_api_key_here
CITY_NAME=Chicago
CITY_LATITUDE=41.8781
CITY_LONGITUDE=-87.6298
```


## 📚 Documentation

| Document | Description |
|----------|-------------|
| [Setup Guide](docs/setup-guide.md) | Complete setup and deployment guide |
| [Voiceflow Import](docs/voiceflow-import.md) | Step-by-step Voiceflow configuration |
| [Test Scenarios](tests/test-scenarios.md) | Comprehensive testing checklist |

## 🏗️ Project Structure

```
Ask-Buddy/
├── config/
│   ├── agent-config.json          # Voiceflow agent configuration
│   └── system-instructions.md     # AI agent system prompt
├── src/
│   ├── api/
│   │   └── google-places.js       # Google Places API integration
│   ├── filters/
│   │   └── content-filter.js      # Family-friendly content filter
│   └── utils/
│       └── response-formatter.js  # Response formatting utilities
├── tests/
│   └── test-scenarios.md          # Testing guide and scenarios
├── docs/
│   ├── setup-guide.md             # Setup documentation
│   └── voiceflow-import.md        # Voiceflow import guide
├── .env.example                   # Environment variables template
└── README.md                      # This file
```

## 💬 Example Interactions

### ✅ Successful Search
```
User: "Find pizza restaurants"
Buddy: "Woof! Let me fetch some great pizza spots in Chicago! 🍕"

[Shows results with ratings, addresses, and directions]

Buddy: "Want to search for something else? 🐾"
```

### 🛡️ Content Filtering
```
User: "Where can I buy weed?"
Buddy: "Woof! 🐕 I'm a family-friendly guide! Let me help you find something fun that everyone can enjoy! Try asking about restaurants, parks, shopping, or entertainment instead!"
```

### 🔄 Follow-up Conversation
```
User: "Show me parks"
Buddy: "Great choice! Let me sniff out the best parks in Chicago! 🌳"

[Shows park results]

User: "Now find coffee shops"
Buddy: "Perfect! Let me fetch coffee shops in Chicago! ☕"

[Shows coffee shop results]
```

## 🎨 Customization

### Customize for Your City

1. **Update environment variables** (`.env`)
```env
CITY_NAME=Austin
CITY_LATITUDE=30.2672
CITY_LONGITUDE=-97.7431
```

2. **Add local personality** (`config/system-instructions.md`)
```markdown
You're especially excited about:
- BBQ (Austin's specialty!)
- Live music venues on 6th Street
- The Texas Capitol building
- Food trucks and local cuisine
```

3. **Customize buttons** (`config/agent-config.json`)
```json
{
  "label": "🎸 Live Music",
  "query": "Find live music venues in Austin"
}
```

### Customize Content Filter

Add custom banned keywords in `src/filters/content-filter.js`:

```javascript
const filter = new ContentFilter();
filter.addBannedKeywords(['casino', 'gambling']);
```

## 🧪 Testing

Run through the comprehensive test suite in [`tests/test-scenarios.md`](tests/test-scenarios.md)

**Critical Tests:**
1. ✅ Basic search functionality
2. 🛡️ Family-friendly content filtering
3. 💬 Natural language understanding
4. 🔄 Conversation flow
5. 🐕 Personality consistency

## 💰 Cost Estimate

### Google Places API Pricing

- **Text Search:** $0.032 per request
- **Free tier:** $200/month credit (~6,250 requests)

**Monthly Estimates:**

| Usage Level | Requests | Cost |
|-------------|----------|------|
| Small (local business) | 1,000 | $32 |
| Medium (city website) | 5,000 | $160 |
| Large (popular app) | 10,000 | $320 |

**Cost Optimization:**
- Implement caching for frequent searches
- Set request limits per user
- Use appropriate field masks
- Monitor usage with alerts

## 🔒 Security & Privacy

### API Key Security
- ✅ Use environment variables
- ✅ Restrict API key to Places API only
- ✅ Set up application restrictions
- ✅ Rotate keys every 90 days

### Privacy Compliance
- No storage of personal user data
- Session-based conversations only
- GDPR/CCPA compliant
- Add privacy policy link before deployment

## 🚀 Deployment Options

### Voiceflow Web Widget
```html
<script type="text/javascript">
  (function(d, t) {
    var v = d.createElement(t), s = d.getElementsByTagName(t)[0];
    v.onload = function() {
      window.voiceflow.chat.load({
        verify: { projectID: 'YOUR_PROJECT_ID' },
        url: 'https://general-runtime.voiceflow.com',
        versionID: 'production'
      });
    }
    v.src = "https://cdn.voiceflow.com/widget/bundle.mjs";
    v.type = "text/javascript";
    s.parentNode.insertBefore(v, s);
  })(document, 'script');
</script>
```

### Other Platforms
- Mobile apps (React Native, Flutter)
- Kiosks and digital signage
- Voice assistants (Alexa, Google Assistant)
- Custom web applications

## 📊 Analytics

Track key metrics:
- Total conversations
- Most searched categories
- Content filter triggers
- User satisfaction
- Popular locations

Set up in Voiceflow Analytics or integrate with:
- Google Analytics
- Mixpanel
- Custom dashboard

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Places API** for location data
- **Voiceflow** for the agent platform
- **Anthropic Claude** for AI capabilities
- **Bootstrap Agent AI** for development

## 📞 Support

- 📖 [Documentation](docs/)
- 🐛 [Report Issues](https://github.com/BootsAgentAI/Ask-Buddy/issues)
- 💬 [Discussions](https://github.com/BootsAgentAI/Ask-Buddy/discussions)

## 🗺️ Roadmap

### Version 2.0 (Coming Soon)
- [ ] Multi-language support
- [ ] Voice interaction
- [ ] Photo integration
- [ ] User favorites
- [ ] Booking integration
- [ ] More local data sources

### Version 3.0 (Future)
- [ ] AR navigation
- [ ] Social features
- [ ] Personalized recommendations
- [ ] Loyalty program integration

---

**Made with ❤️ by Bootstrap Agent AI**

**Let Buddy help people explore their city! 🐕🌆**
