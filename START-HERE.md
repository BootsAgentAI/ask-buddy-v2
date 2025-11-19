# 🐕 Ask Buddy AI - Installation from ZIP

**Welcome!** You've downloaded the complete Ask Buddy AI chatbot package.

---

## 📦 What's Included

This ZIP contains the complete AI-powered city guide chatbot:
- ✅ Full source code (backend + frontend)
- ✅ All documentation and guides
- ✅ Setup scripts for easy installation
- ✅ Ready to run locally

**NOT Included (you need to provide):**
- ❌ API keys (you'll add these - FREE to get!)
- ❌ node_modules (installed automatically)

---

## 🚀 Quick Start (3 Steps)

### **Step 1: Extract the ZIP**

Extract this ZIP file to a location on your local drive:
- Windows: Right-click → "Extract All"
- Mac: Double-click the ZIP file
- Linux: `unzip ask-buddy-ai-complete.zip`

**Example locations:**
- `C:\Projects\ask-buddy-ai` (Windows)
- `~/Projects/ask-buddy-ai` (Mac/Linux)
- Desktop, Documents, anywhere you prefer!

### **Step 2: Install Node.js** (if not already installed)

Ask Buddy requires Node.js 18 or higher.

**Check if you have Node.js:**
```bash
node --version
```

If you see `v18.x.x` or higher, you're good! Skip to Step 3.

**Don't have Node.js?** Download it:
- Visit: https://nodejs.org/
- Download the LTS (Long Term Support) version
- Install it (default settings are fine)
- Restart your terminal/command prompt

### **Step 3: Run the Setup**

Open a terminal/command prompt in the extracted folder and run:

**Option A: Automated Setup (Recommended)**
```bash
# Navigate to the project folder
cd ask-buddy-ai

# Run the interactive setup
./setup-safe.sh
```

The script will ask you for:
- Your Claude API key
- Your Google Places API key
- Your city configuration

**Option B: Manual Setup**
```bash
# Navigate to the project folder
cd ask-buddy-ai

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add your API keys
# Windows: notepad .env
# Mac/Linux: nano .env
```

---

## 🔑 Getting Your API Keys (FREE!)

### **Claude AI API Key** (Required)

1. Visit: https://console.anthropic.com/settings/keys
2. Sign up for a free account (or sign in)
3. Click "Create Key"
4. Copy the key (starts with `sk-ant-api03-`)
5. Paste it into your `.env` file

**Cost:** Pay-as-you-go, very affordable (~$0.01-0.05 per conversation)

### **Google Places API Key** (Required)

1. Visit: https://console.cloud.google.com/
2. Create a new project (or select existing)
3. Go to: "APIs & Services" → "Credentials"
4. Click "Create Credentials" → "API Key"
5. Copy the key (starts with `AIzaSy`)
6. **Important:** Enable these APIs:
   - "Places API (New)"
   - "Places API" (for photos)
7. Paste it into your `.env` file

**Cost:** FREE tier includes $200/month credit (~11,700 searches free!)

---

## ▶️ Running the App

Once setup is complete:

```bash
# Start the server
npm start

# You should see:
# 🐕 Ask Buddy server running on http://localhost:3000
# 🔑 Claude API Key: Configured ✓
# 🗺️  Google Places API Key: Configured ✓
```

**Open your browser:**
```
http://localhost:3000
```

**You should see the Ask Buddy welcome screen!**

---

## 🎯 First Time Use

1. **Welcome Screen** - Click "Get Started"
2. **Set Preferences** (optional):
   - Enter your name
   - Select dietary preferences
   - Choose interests
   - Pick price range
3. **Start Chatting!**
   - Type: "Find pizza"
   - Watch Buddy respond with place recommendations!

---

## 📁 Folder Structure

```
ask-buddy-ai/
├── src/                  # Backend code
│   ├── server.js         # Main server
│   ├── services/         # AI & API services
│   ├── database/         # Database setup
│   └── middleware/       # Security & filters
├── public/               # Frontend code
│   ├── index.html        # Main app
│   └── assets/           # CSS, JS, images
├── package.json          # Dependencies
├── .env.example          # Environment template
├── .env                  # Your API keys (create this!)
└── Documentation/        # All guides

📚 Important Documentation:
├── QUICK-REFERENCE.md           # Quick commands
├── SAFE-DEVELOPMENT-GUIDE.md    # Security guide
├── VISUAL-TESTING-CHECKLIST.md  # Testing guide
├── README-AI-VERSION.md         # Full documentation
└── QUICK-START-AI.md            # Quick start guide
```

---

## 🎨 Testing Your Installation

**Quick Tests:**

1. **Start the server:** `npm start`
2. **Open browser:** http://localhost:3000
3. **Search for pizza:** Type "Find pizza" and press Enter
4. **Check results:** Should see 3-5 place cards with:
   - Photos
   - Ratings
   - Addresses
   - "Get Directions" links
   - "Save" buttons

**If you see place cards with real restaurants: ✅ Success!**

---

## 🔧 Troubleshooting

### **"npm: command not found"**
- Install Node.js from https://nodejs.org/
- Restart your terminal

### **"Claude API error"**
- Check your `.env` file has the correct `CLAUDE_API_KEY`
- Verify the key at https://console.anthropic.com/

### **"Google Places API error"**
- Check your `.env` file has the correct `GOOGLE_PLACES_API_KEY`
- Enable "Places API (New)" in Google Cloud Console
- Enable billing (free tier available)

### **"Port 3000 already in use"**
- Stop any other server using port 3000
- Or change PORT in `.env` file to 3001

### **Changes not showing**
- Stop server (Ctrl+C)
- Restart: `npm start`
- Hard refresh browser: Ctrl+Shift+R (or Cmd+Shift+R)

---

## 📝 Customizing Ask Buddy

### **Change Your City**

Edit `.env` file:
```env
CITY_NAME=Chicago
CITY_LATITUDE=41.8781
CITY_LONGITUDE=-87.6298
SEARCH_RADIUS=8000
```

Restart the server.

### **Change Buddy's Personality**

Edit: `src/services/claudeService.js`

Find the `systemPrompt` variable (around line 13) and modify Buddy's personality!

### **Add Content Filters**

Edit: `src/middleware/contentFilter.js`

Add keywords to the `BANNED_KEYWORDS` array.

---

## 📚 Documentation

**All documentation is included in the ZIP:**

- **QUICK-REFERENCE.md** - Quick command reference
- **SAFE-DEVELOPMENT-GUIDE.md** - Complete security guide
- **VISUAL-TESTING-CHECKLIST.md** - Testing checklist
- **README-AI-VERSION.md** - Full documentation
- **QUICK-START-AI.md** - Quick start guide
- **IMPLEMENTATION-SUMMARY.md** - Technical details

---

## 🔒 Security Notes

**Important:**
- ✅ `.env` file is already in `.gitignore`
- ✅ Your API keys stay on your computer only
- ✅ Never share your `.env` file
- ✅ Rotate API keys every 90 days

**Before making changes:**
- Read: `SAFE-DEVELOPMENT-GUIDE.md`
- Use: `QUICK-REFERENCE.md` for commands

---

## 💰 Cost Estimates

**Claude AI:**
- ~$0.01-0.05 per conversation
- Very affordable for personal use

**Google Places API:**
- FREE tier: $200/month credit
- ~11,700 free searches per month
- More than enough for personal/testing use

**Total for personal use:** Usually $0-5/month

---

## 🚀 Next Steps

1. ✅ Extract ZIP
2. ✅ Install Node.js
3. ✅ Run `npm install`
4. ✅ Get API keys
5. ✅ Run `./setup-safe.sh` or create `.env`
6. ✅ Start server: `npm start`
7. ✅ Open: http://localhost:3000
8. ✅ Test by searching for pizza!
9. 📖 Read the documentation
10. 🎨 Customize for your city

---

## 🆘 Need Help?

**Documentation:**
- Quick answers: `QUICK-REFERENCE.md`
- Detailed guide: `SAFE-DEVELOPMENT-GUIDE.md`
- Testing help: `VISUAL-TESTING-CHECKLIST.md`

**Check these:**
1. Server terminal for error messages
2. Browser console (F12 → Console)
3. `.env` file has correct API keys
4. Node.js version 18+: `node --version`

---

## 🎉 You're Ready!

You now have everything needed to run Ask Buddy AI locally:
- ✅ Complete source code
- ✅ All documentation
- ✅ Setup scripts
- ✅ Security guides

**Just add your API keys and start exploring! 🐕**

---

## 📋 System Requirements

- **Operating System:** Windows, Mac, or Linux
- **Node.js:** Version 18 or higher
- **RAM:** 2GB minimum
- **Disk Space:** ~500MB (including dependencies)
- **Browser:** Chrome, Firefox, Safari, or Edge (modern versions)
- **Internet:** Required for API calls

---

## ✨ Features Included

- 🤖 Claude AI-powered conversations
- 🗺️ Google Places integration
- 👤 User profiles & preferences
- ❤️ Favorites system
- 🎯 Personalized recommendations
- 📱 Mobile-optimized interface
- 📲 QR code sharing
- 🔒 Family-friendly content filtering
- 💬 Natural language understanding
- 🧠 Learning from interactions

---

## 📧 Support

For issues or questions:
1. Check the included documentation
2. Review troubleshooting sections
3. Verify API keys are configured correctly

---

**Happy exploring with Ask Buddy! 🐕🎉**
