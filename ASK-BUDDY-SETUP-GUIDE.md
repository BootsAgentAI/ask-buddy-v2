# Ask Buddy - Setup & Implementation Guide

## 🎉 YOU NOW HAVE THE COMPLETE VOICEFLOW FLOW!

I just created **ASK-BUDDY-VOICEFLOW-FLOW.json** - your complete, ready-to-import Voiceflow project!

---

## 📦 What's Included

✅ **Complete Flow Structure** - All blocks, connections, and logic
✅ **Google Places API Integration** - Real-time search with images
✅ **Family-Friendly Guardrails** - Content filtering before & after API
✅ **Knowledge Base Setup** - City info queries
✅ **Welcome Screen** - Exactly matching your PDF design
✅ **Carousel Display** - Beautiful place cards with images
✅ **Sponsorship System** - Optional cover page with sponsors
✅ **Error Handling** - Graceful fallbacks everywhere

---

## 🚀 STEP 1: Import Into Voiceflow

### Option A: Create New Project (Recommended)
1. Go to Voiceflow: https://creator.voiceflow.com/
2. Click **"Create New Project"**
3. Name it: **"Ask Buddy - [Your City Name]"**
4. Platform: **"Web Chat"** or **"Custom"**
5. Once project opens, go to **Settings** → **Import/Export**
6. Click **"Import"**
7. Upload: **ASK-BUDDY-VOICEFLOW-FLOW.json**
8. Done! The entire flow structure is loaded

### Option B: Import Into Existing Project
1. Open your existing Voiceflow project
2. Go to **Settings** → **Import/Export**
3. Click **"Import"** and select the JSON file
4. Voiceflow will add all the new flows to your project

---

## 🔑 STEP 2: Get Google Places API Key (FREE)

### 2.1 Create Google Cloud Account
1. Go to: https://console.cloud.google.com/
2. Sign in with your Google account
3. If first time, accept terms (no credit card required for free tier!)

### 2.2 Create New Project
1. Click project dropdown at top
2. Click **"New Project"**
3. Name: **"Ask Buddy API"**
4. Click **"Create"**

### 2.3 Enable Places API
1. In Google Cloud Console, go to **"APIs & Services"** → **"Library"**
2. Search for: **"Places API (New)"**
3. Click it and click **"Enable"**
4. Also enable: **"Places API"** (legacy, needed for photos)

### 2.4 Create API Key
1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"+ Create Credentials"**
3. Select **"API Key"**
4. Copy the API key (looks like: `AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXX`)
5. Click **"Restrict Key"** (important for security!)

### 2.5 Restrict API Key (Security)
1. Under **"Application restrictions"**:
   - Select **"HTTP referrers (websites)"**
   - Add your domain: `*.voiceflow.com/*` and your production domain
2. Under **"API restrictions"**:
   - Select **"Restrict key"**
   - Check: **"Places API (New)"** and **"Places API"**
3. Click **"Save"**

### 2.6 Free Tier Limits
- ✅ $200 free credit per month
- ✅ Text Search: $17 per 1,000 requests
- ✅ With $200 credit = ~11,700 searches/month FREE
- ✅ Place Photos: $7 per 1,000 requests
- ✅ More than enough for testing and small deployments!

---

## ⚙️ STEP 3: Configure Voiceflow Variables

In your Voiceflow project, update these variables:

### Required Variables (Go to Variables panel)
```javascript
google_api_key = "YOUR_ACTUAL_API_KEY_HERE"
city_name = "Valparaiso"  // Or your city
city_lat = 41.4839  // Your city's latitude
city_lng = -87.0611  // Your city's longitude
```

### Optional Variables
```javascript
deployment_type = "city"  // or "venue", "campus", "hospital"
search_radius = 5000  // meters (5km)
show_sponsor_page = false  // true to show sponsor screen
venue_name = ""  // If venue deployment
sponsor_name = "Pepsi"  // Sponsor company name
sponsor_logo_url = ""  // URL to sponsor logo
```

### How to Find Your City Coordinates:
1. Go to: https://www.latlong.net/
2. Enter your city name
3. Copy the latitude and longitude
4. Update `city_lat` and `city_lng` variables

---

## 📚 STEP 4: Set Up Knowledge Base

### 4.1 Create KB Documents in Voiceflow
1. Go to **Knowledge Base** tab in Voiceflow
2. Click **"+ Add Source"**

### 4.2 Add City Events Document
1. **Name**: "city_events"
2. **Type**: URL or Manual
3. **Source**: Your city's events calendar URL
4. Example: `https://www.valparaisoevents.com/calendar`
5. Or manually paste upcoming events

### 4.3 Add City Information Document
1. **Name**: "city_information"
2. **Type**: URL
3. **Source**: Official city website
4. Example: `https://www.valpo.us/`
5. This will answer questions about:
   - City services
   - Emergency contacts
   - Parking info
   - Local attractions

### 4.4 Optional: Add Venue Info (if venue deployment)
1. **Name**: "venue_info"
2. **Type**: Manual
3. Add venue-specific details:
   - Map/layout
   - Bathrooms
   - Food vendors
   - Rules & policies
   - Parking

---

## 🎨 STEP 5: Customize Branding

### Replace Buddy Logo & Images
1. Host your Buddy logo images somewhere (Google Drive, AWS S3, etc.)
2. In Voiceflow, find these image URLs and replace:
   - `buddy-logo-large.png` - Main welcome screen logo
   - `buddy-avatar.png` - Small avatar for messages
   - If you have sponsor logos, add those URLs too

### Update Welcome Message
1. Go to the **"main_welcome"** card block
2. Customize the text to match your city's vibe
3. Keep it friendly and Buddy's personality!

### Set City Name
Make sure `{city_name}` variable is set correctly - it appears throughout the flow

---

## 🧪 STEP 6: Test Your Flow

### Test in Voiceflow
1. Click the **"Test"** button (top right)
2. Try these queries:
   - "Find pizza restaurants"
   - "Show me 4 star restaurants"
   - "Coffee shops open now"
   - "Things to do"
   - "What events are happening?"

### Expected Behavior:
✅ Welcome screen shows with Buddy logo
✅ Search queries hit Google Places API
✅ Results show as carousel with images
✅ Inappropriate queries get filtered
✅ City info questions query Knowledge Base

### Common Issues & Fixes:

**❌ "Couldn't find anything"**
- Check API key is correct
- Verify API key restrictions allow Voiceflow
- Check city coordinates are correct
- Try broader search (e.g., "restaurants" not "specific restaurant name")

**❌ No images showing**
- Ensure Places API (legacy) is enabled
- Check API key has access to both Places APIs
- Image URLs need `&key={google_api_key}` parameter

**❌ Knowledge Base not answering**
- Make sure KB documents are ingested (green checkmark)
- Re-index documents if needed
- Try different question phrasing

---

## 🚢 STEP 7: Deploy

### For Testing
1. Use Voiceflow's built-in webchat widget
2. Go to **"Integrations"** → **"Webchat"**
3. Copy the embed code
4. Test on your website

### For Production
1. **Option A**: Use Voiceflow webchat (easiest)
2. **Option B**: Use Dialog API for custom integration
3. **Option C**: Export to other platforms (Facebook, WhatsApp, etc.)

---

## 📊 STEP 8: Analytics & Monitoring

### Track These Metrics:
- Number of searches per day
- Most common search categories
- API usage (stay under free tier!)
- User satisfaction (add feedback buttons)
- Knowledge Base hit rate

### Add Analytics Block:
After search results, add a Code block:
```javascript
// Track search analytics
const analytics = {
  timestamp: new Date().toISOString(),
  city: vars.city_name,
  query: vars.search_query,
  category: vars.search_category,
  resultCount: vars.result_count
};

// Send to your analytics (Google Analytics, Mixpanel, etc.)
// Or save to Voiceflow analytics
```

---

## 🎯 STEP 9: Optimization Tips

### Improve Search Accuracy
1. Add more specific intents:
   - "pizza" → automatically add "pizza" to search
   - "coffee" → search "coffee shop"
2. Use AI Set block to clean up queries
3. Add synonyms (e.g., "dinner" = "restaurant")

### Reduce API Costs
1. Cache common searches (e.g., "best restaurants")
2. Limit to 5-10 results max
3. Only fetch photos for top 3 results
4. Use smaller photo sizes (400px instead of 800px)

### Improve UX
1. Add "Show me more" button to load additional results
2. Save favorite places for user
3. Add "Recently searched" quick buttons
4. Include distance from user location

---

## 🔒 STEP 10: Security & Content Moderation

### Already Built-In:
✅ Pre-API content filtering (blocks banned keywords)
✅ Post-API result filtering (removes inappropriate places)
✅ Family-friendly enforcement
✅ No adult content, tobacco, firearms

### Optional Enhancements:
1. **Add rate limiting**: Prevent spam searches
2. **User verification**: Optional login for certain features
3. **Report button**: Let users flag inappropriate results
4. **Manual override**: Whitelist/blacklist specific businesses

---

## 📋 Checklist Before Going Live

- [ ] Google Places API key set up and restricted
- [ ] All Voiceflow variables configured
- [ ] City name and coordinates correct
- [ ] Knowledge Base documents added and indexed
- [ ] Welcome screen tested and looks good
- [ ] Search queries returning results
- [ ] Images displaying correctly
- [ ] Content filtering working
- [ ] Sponsor info added (if applicable)
- [ ] Tested on mobile and desktop
- [ ] Analytics tracking set up
- [ ] Error messages are friendly
- [ ] All links/buttons work

---

## 🆘 Troubleshooting

### Issue: API Key Invalid
**Fix**:
1. Check key is copied correctly (no spaces)
2. Wait 5 minutes after creating key (propagation time)
3. Verify APIs are enabled in Google Cloud Console

### Issue: No Results Returned
**Fix**:
1. Check city coordinates
2. Increase search_radius (try 10000m)
3. Test API directly in Postman/browser first
4. Check API quota in Google Console

### Issue: Images Not Loading
**Fix**:
1. Enable Places API (legacy) in Google Cloud
2. Add `&key={google_api_key}` to image URLs
3. Check photo reference exists in API response

### Issue: Content Filter Too Strict
**Fix**:
1. Edit banned keywords list in content_filter_check block
2. Be careful not to let inappropriate content through!
3. Test with various queries

---

## 🎓 Next Steps

1. **Launch in One City First** - Perfect it before expanding
2. **Gather User Feedback** - Add feedback buttons
3. **Monitor API Usage** - Stay under free tier or budget accordingly
4. **Add Features**:
   - Save favorites
   - User preferences
   - Personalized recommendations
   - Multi-language support
5. **Scale to More Cities** - Clone and customize per city

---

## 💡 Pro Tips

### For Multiple Cities:
- Create one master template project
- Clone for each city
- Just change: city_name, coordinates, KB sources
- Use environment variables for API keys

### For Venues (Stadium, Arena):
- Set `deployment_type = "venue"`
- Set `show_sponsor_page = true`
- Add venue-specific KB document
- Reduce search_radius to venue area only

### For Sponsored Deployments:
- Add sponsor logo to welcome screen
- Feature sponsored businesses in results (add badge)
- Track sponsor impressions for reporting
- Create "Our Sponsors" page

---

## 📞 Need Help?

If you get stuck:
1. Check Voiceflow documentation: https://docs.voiceflow.com
2. Google Places API docs: https://developers.google.com/maps/documentation/places
3. Test each flow block individually to isolate issues
4. Use Voiceflow's debug logs (bottom panel)

---

## 🎉 YOU'RE READY TO LAUNCH!

Your Ask Buddy flow is **PRODUCTION-READY**. Just follow these steps and you'll have a fully functional local city guide!

**Remember**: Start with testing in one city, gather feedback, then expand! 🐕

Good luck! You've got this! 🚀
