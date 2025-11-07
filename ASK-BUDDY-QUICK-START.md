# Ask Buddy - QUICK START (10 Minutes!)

## 🚀 Get Ask Buddy Running in 10 Minutes

### ⏱️ STEP 1: Import Flow (2 min)
1. Open Voiceflow: https://creator.voiceflow.com
2. Create new project: **"Ask Buddy - Valparaiso"**
3. Settings → Import/Export → Import
4. Upload: **ASK-BUDDY-VOICEFLOW-FLOW.json** ✅

### 🔑 STEP 2: Get API Key (5 min)
1. Go to: https://console.cloud.google.com
2. Create project: "Ask Buddy API"
3. Enable APIs:
   - Places API (New)
   - Places API (legacy)
4. Create Credentials → API Key
5. Copy your key: `AIzaSy...` ✅

### ⚙️ STEP 3: Configure (2 min)
In Voiceflow Variables panel, set:
```
google_api_key = "YOUR_API_KEY_HERE"
city_name = "Valparaiso"
city_lat = 41.4839
city_lng = -87.0611
```
✅

### 🧪 STEP 4: Test (1 min)
Click Test button and try:
- "Find pizza restaurants"
- "Show me coffee shops"
- "4 star restaurants open now"

See results with images? **YOU'RE DONE!** 🎉

---

## 📁 Your Files

You now have 3 complete files:

### 1. **ASK-BUDDY-VOICEFLOW-FLOW.json**
→ Import this into Voiceflow
→ Contains the entire working flow

### 2. **ASK-BUDDY-SETUP-GUIDE.md**
→ Complete step-by-step setup instructions
→ Troubleshooting & optimization tips
→ Production deployment guide

### 3. **ASK-BUDDY-VOICEFLOW-BUILD.md**
→ Technical documentation
→ Architecture details
→ API integration specs

---

## 🎯 What You Get

✅ **Welcome Screen** - "Let's Explore [City]!" with Buddy logo
✅ **Real-Time Search** - Google Places API with live data
✅ **Image Display** - Carousel cards with place photos
✅ **Smart Filtering** - Family-friendly content only
✅ **Knowledge Base** - City info & events
✅ **Sponsorship** - Optional sponsor welcome page
✅ **Error Handling** - Graceful fallbacks everywhere

---

## 🔄 Next Steps

### For Your First Deployment:
1. ✅ Import flow
2. ✅ Add API key
3. ✅ Set city name & coordinates
4. ✅ Test searches
5. Add Knowledge Base (city website, events)
6. Customize Buddy logo/images
7. Deploy to your website

### For Multiple Cities:
1. Clone the Voiceflow project
2. Change: city_name, coordinates, KB sources
3. That's it! Each city gets its own instance

---

## 💰 Pricing

### Google Places API (FREE Tier):
- **$200/month free credit**
- Text Search: $17/1,000 requests
- = **~11,700 searches/month FREE**
- Perfect for testing & small cities!

### Voiceflow:
- Free tier: 1,000 interactions/month
- Pro: $50/month = unlimited
- Enterprise: Custom pricing

---

## 🆘 Common Issues

### "API Key Invalid"
- Wait 5 minutes after creating key
- Check it's copied correctly (no spaces)
- Verify APIs are enabled

### "No Results"
- Check city coordinates
- Try broader search ("restaurants" not "Joe's Pizza")
- Increase search_radius to 10000

### "No Images"
- Enable Places API (legacy) too
- Check photo URLs have `&key=` parameter

---

## 📊 Flow Structure Overview

```
START
  ↓
Welcome Screen (with Buddy logo & buttons)
  ↓
User Types Query → "find pizza with 4 stars"
  ↓
Content Filter (family-friendly check)
  ↓
Google Places API Call
  ↓
Filter Results (remove inappropriate places)
  ↓
Display Carousel (images + details)
  ↓
User Clicks "Get Directions" → Opens Google Maps
  ↓
Back to conversation (or search again)
```

---

## 🎨 Customization Quick Reference

### Change City:
```javascript
city_name = "Your City Name"
city_lat = YOUR_LAT
city_lng = YOUR_LNG
search_radius = 5000  // 5km
```

### Add Sponsor:
```javascript
show_sponsor_page = true
sponsor_name = "Pepsi"
sponsor_logo_url = "https://..."
```

### Customize Welcome Message:
Edit the "main_welcome" card block
→ Change title/subtitle/description
→ Keep Buddy's friendly tone!

---

## ✨ You're All Set!

Everything you need is ready. Just:
1. Import the flow
2. Add your API key
3. Test it
4. Deploy!

**You've got this!** 🐕🎉

---

## 📞 Questions?

Check the full setup guide: **ASK-BUDDY-SETUP-GUIDE.md**

It has:
- Detailed step-by-step instructions
- Troubleshooting for every issue
- Optimization tips
- Production deployment guide
- Analytics setup
- Multi-city scaling

**Happy building!** 🚀
