# Ask Buddy - Complete Voiceflow Build Guide

**Based on Client PDF Design (10.6.25)**

---

## 🎯 **THE COMPLETE FLOW:**

```
START
  ↓
[Optional: Sponsor Cover Page]
  ↓
Welcome Message ("Let's Explore Valparaiso!")
  ↓
Button: "What Can I Ask Buddy?" → Shows Category Menu
  OR
Text Input: Free-form search
  ↓
Content Filter (Family-Friendly)
  ↓
Google Places API Call
  ↓
Display Results
  ↓
Search Again or Close
```

---

## 📋 **VARIABLES NEEDED (Already Created!):**

✅ city_name = "Valparaiso"
✅ city_lat = 41.4839
✅ city_lng = -87.0611
✅ search_query = ""
✅ places_results = []
✅ content_filtered = false
✅ result_count = 0

**Add these:**
- show_sponsor_page = true/false
- sponsor_name = "Pepsi"
- venue_name = "Wintrust Crossroads"
- selected_category = ""

---

## 🏗️ **BUILD STEPS:**

### **BLOCK 1: Sponsor Cover Page (Optional)**

**Use: Condition Block**
- If `show_sponsor_page == true` → Show sponsor
- Else → Go to main welcome

**Sponsor Page - Talk Block:**
```
Welcome to {venue_name}!

🐕 ASK Buddy!

Welcome to:
[Venue Logo Here]

Sponsored By:
{sponsor_name}

Explore Our Community!
```

**Buttons:**
- "Our Sponsors" → (Link or info page)
- "Find Fun Things To Do!" → Main Welcome

---

### **BLOCK 2: Main Welcome**

**Talk Block:**
```
🐕 Let's Explore {city_name}!

Hi I'm Buddy! Your Official Local City Guide! Just ask me what you're looking for & I'll fetch it in a snap!
```

**Buttons:**
- "What Can I Ask Buddy?" → Category Menu
- OR add text input below for free-form

---

### **BLOCK 3: Category Menu (This is the key!)**

**Talk Block with Buttons:**
```
🐕 ASK Buddy!®

Here are a Few Types of Items I Can Fetch!
Just ASK!

**Local Info:**
• Restaurants
• Places to Stay
• Local Events
• Places to Party
• Local Amusements
• Local Nature Trails & Hikes
• Local Entertainment
• Local Art, History & Museum

**Venue Info:**
• Venue Food & Drinks
• Venue Bathrooms
• Venue Shopping
• Venue Activities
• Venue Events & Schedule
• Venue Info
```

**Buttons (create 8+ buttons):**
Each button sets `selected_category` variable and goes to search

Examples:
- "Restaurants" → sets category="restaurant" → API call
- "Parks & Nature" → sets category="park" → API call
- "Entertainment" → sets category="entertainment" → API call

**OR Free Text Input:**
- Text input field: "Ask anything"
- Saves to `search_query` → Content Filter

---

### **BLOCK 4: Content Filter**

**Javascript Block:**
```javascript
const banned = [
  'adult', 'tobacco', 'vape', 'vaping', 'dispensary',
  'cannabis', 'marijuana', 'weed', 'firearms', 'guns',
  'weapons', 'strip club', 'liquor store', 'smoke shop',
  '18+', '21+'
];

const query = (search_query || '').toLowerCase();

for (const keyword of banned) {
  if (query.includes(keyword)) {
    content_filtered = true;
    return;
  }
}

content_filtered = false;
```

**Then: Condition Block**
- If `content_filtered == true` → "Woof! I'm a family-friendly guide!"
- Else → Google Places API Call

---

### **BLOCK 5: Google Places API Call**

**API Block:**

**Method:** POST

**URL:** `https://places.googleapis.com/v1/places:searchText`

**Headers:**
```
Content-Type: application/json
X-Goog-Api-Key: {GOOGLE_PLACES_API_KEY}
X-Goog-FieldMask: places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.googleMapsUri,places.currentOpeningHours
```

**Body (JSON):**
```json
{
  "textQuery": "{search_query} in {city_name}",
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

**Save Response:**
- Save `places` array to `places_results`

---

### **BLOCK 6: Post-API Filter (Family-Friendly)**

**Javascript Block:**
```javascript
const results = places_results || [];

const bannedTypes = [
  'liquor_store', 'casino', 'night_club', 'bar',
  'tobacco_shop', 'adult_entertainment'
];

const filtered = results.filter(place => {
  if (place.types) {
    const hasBanned = place.types.some(type => bannedTypes.includes(type));
    if (hasBanned) return false;
  }

  const name = (place.displayName?.text || '').toLowerCase();
  if (name.includes('dispensary') || name.includes('vape') || name.includes('liquor')) {
    return false;
  }

  return true;
});

places_results = filtered;
result_count = filtered.length;
```

---

### **BLOCK 7: Display Results**

**Condition:**
- If `result_count > 0` → Show results
- Else → "Hmm, I couldn't find that. Try asking differently!"

**Results Display - Talk Block:**
```
🎉 Here are {result_count} great options I found!

{#each places_results}
**{this.displayName.text}**
⭐ {this.rating} ({this.userRatingCount} reviews)
📍 {this.formattedAddress}
{#if this.currentOpeningHours.openNow}🟢 Open Now{else}🔴 Closed{/if}
[Get Directions]({this.googleMapsUri})

{/each}

Want to search for something else?
```

**Buttons:**
- "Search Again" → Back to Welcome/Categories
- "CLOSE & GO" → End

---

### **BLOCK 8: End**

**Talk Block:**
```
Thanks for exploring {city_name} with me! Come back anytime! 🐕
```

**End Block**

---

## 🎨 **STYLING NOTES:**

From the PDF design:
- Use yellow/gold for Buddy's speech bubbles
- Include Buddy mascot image (dog with guide vest)
- Blue buttons for primary actions
- Keep it friendly and conversational

---

## ✅ **TESTING CHECKLIST:**

- [ ] Sponsor page appears if enabled
- [ ] Category menu shows all options
- [ ] Free-form search works
- [ ] Content filter blocks bad words
- [ ] API returns real places
- [ ] Post-filter removes inappropriate places
- [ ] Results display with ratings/hours
- [ ] Can search again
- [ ] Family-friendly throughout

---

**Now let's build this in Voiceflow!** 🚀
