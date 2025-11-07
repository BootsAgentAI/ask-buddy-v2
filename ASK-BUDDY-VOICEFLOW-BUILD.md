# Ask Buddy - Voiceflow Implementation Guide

## 🎯 Project Overview
Ask Buddy is a local city guide chatbot that helps users discover restaurants, events, shopping, and local information using real-time Google Places API data with visual cards and images.

**Target Markets:** Cities, Sports Venues, College Campuses, Hospital Campuses, Vacation Destinations

---

## 📋 Core Requirements

### User Experience Flow
1. **Welcome Screen**
   - Header: "Let's Explore [City Name]"
   - Subline: "Your City. Your Guide. Your Buddy."
   - Large Buddy logo
   - Intro: "Hi I'm Buddy! Your Official Local City Guide! Just ask me what you're looking for & I'll go fetch it in a snap!"
   - Two main CTAs:
     - "Latest City Info" button
     - "Find Fun Events" button

2. **Conversation Flow**
   - Natural language search (e.g., "find pizza with 4 star ratings")
   - Real-time Google Places API results
   - Display images and details
   - Allow redirect to location while continuing conversation
   - Filter by: open/closed, ratings, type

3. **Content Categories**
   - Food & Drinks
   - Shopping
   - Events
   - Local Entertainment
   - Nature Trails & Hikes
   - Art, History & Museums
   - Places to Stay
   - Venue-specific info (if applicable)

### Technical Requirements
- ✅ Google Places API integration (free tier)
- ✅ Real-time image fetching from Places API
- ✅ Knowledge Base for city-specific URLs/websites
- ✅ Guardrails to prevent hallucination
- ✅ Family-friendly content filtering
- ✅ Sponsorship display system

### Content Rules (AI Guardrails)
1. **Family-Friendly Only** - NO adult content, tobacco, or firearms
2. **Scope-based**:
   - Venue: All venue information
   - City: Nearby places + city info
   - Campus/Hospital: Nearby places + campus/hospital info
3. **Radius**: Configurable per deployment (TBD based on client needs)
4. **Accuracy**: Only return verified Google Places data - NO hallucinations

---

## 🏗️ Voiceflow Architecture

### Variables Needed
```javascript
// Location & Context
{city_name}           // e.g., "Valparaiso"
{venue_name}          // e.g., "Wintrust Crossroads"
{deployment_type}     // "city" | "venue" | "campus" | "hospital"
{search_radius}       // e.g., 5000 (meters)
{user_location}       // lat/long if available

// Search Parameters
{search_query}        // User's search text
{search_category}     // "food" | "drinks" | "shopping" | "events" | "info"
{min_rating}          // e.g., 4.0
{open_now}            // true/false
{price_level}         // 0-4 (free to expensive)

// API Response Data
{places_results}      // Array of places from Google
{selected_place}      // Currently viewing place
{place_images}        // Array of image URLs
{place_details}       // Full place details

// Sponsorship
{sponsor_name}        // e.g., "Pepsi"
{sponsor_logo}        // Logo URL
{show_sponsor_page}   // true/false
}
```

### Knowledge Base Structure
**Create separate KB documents for:**
1. **City Information** (scraped from official city website)
   - Events calendar
   - City news
   - Emergency info
   - City services

2. **Venue Information** (if venue deployment)
   - Venue map
   - Operating hours
   - Parking info
   - Rules & policies

3. **Filtered Business List** (optional for sponsored businesses)
   - Pre-approved local businesses
   - Sponsorship tier
   - Special promotions

---

## 🔌 Google Places API Integration

### API Setup
1. **Get API Key**: https://console.cloud.google.com/
   - Enable Places API (New)
   - Enable Places API (Legacy) for photos
   - No credit card required for basic usage

2. **API Endpoints to Use**:
   - **Text Search**: Find places by query
     ```
     POST https://places.googleapis.com/v1/places:searchText
     ```
   - **Place Details**: Get full details + photos
     ```
     GET https://places.googleapis.com/v1/places/{place_id}
     ```
   - **Place Photos**: Get images
     ```
     GET https://places.googleapis.com/v1/places/{place_id}/photos/{photo_reference}/media
     ```

### Voiceflow API Block Configuration

#### Block 1: Search Places
**API Request**:
```json
{
  "method": "POST",
  "url": "https://places.googleapis.com/v1/places:searchText",
  "headers": {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": "YOUR_GOOGLE_API_KEY",
    "X-Goog-FieldMask": "places.displayName,places.formattedAddress,places.rating,places.priceLevel,places.photos,places.currentOpeningHours,places.googleMapsUri,places.id"
  },
  "body": {
    "textQuery": "{search_query} in {city_name}",
    "locationBias": {
      "circle": {
        "center": {
          "latitude": 41.4839,
          "longitude": -87.0611
        },
        "radius": "{search_radius}"
      }
    },
    "minRating": "{min_rating}",
    "openNow": "{open_now}",
    "priceLevels": ["{price_level}"],
    "maxResultCount": 10
  }
}
```

**Response Mapping**:
```javascript
// Save to {places_results}
{places_results} = response.places

// Loop through and create carousel cards
```

#### Block 2: Get Place Photos
**API Request**:
```json
{
  "method": "GET",
  "url": "https://places.googleapis.com/v1/{photo_name}/media",
  "headers": {
    "X-Goog-Api-Key": "YOUR_GOOGLE_API_KEY"
  },
  "params": {
    "maxWidthPx": 800,
    "maxHeightPx": 600
  }
}
```

---

## 💬 Conversation Flow Design

### Flow 1: Welcome & Initialization
```
START
  ├─ Show Welcome Card
  │   ├─ Display: "Let's Explore {city_name}!"
  │   ├─ Display: Buddy logo
  │   ├─ Display: Welcome message
  │   └─ Buttons: ["Latest City Info", "Find Fun Events", "What Can I Ask Buddy?"]
  │
  ├─ Set Variables
  │   ├─ {city_name} = "Valparaiso"
  │   ├─ {deployment_type} = "city"
  │   └─ {search_radius} = 5000
  │
  └─ Wait for User Input
```

### Flow 2: Search Handler
```
CAPTURE {search_query}
  ├─ Intent Recognition
  │   ├─ [Food/Restaurant] → {search_category} = "food"
  │   ├─ [Shopping] → {search_category} = "shopping"
  │   ├─ [Events] → {search_category} = "events"
  │   └─ [General Info] → Query Knowledge Base
  │
  ├─ Extract Parameters (using AI Set block)
  │   ├─ Extract {min_rating} from query
  │   ├─ Extract {open_now} from query
  │   └─ Extract {price_level} from query
  │
  ├─ Content Filter Check (Guardrail)
  │   ├─ IF contains("adult", "tobacco", "firearms", "bar", "dispensary")
  │   │   └─ Response: "I'm a family-friendly guide! Let me help you find something else."
  │   └─ ELSE → Continue
  │
  ├─ Call Google Places API
  │   ├─ Build query: "{search_category} {search_query} in {city_name}"
  │   └─ GET results → {places_results}
  │
  ├─ IF {places_results} is empty
  │   ├─ Response: "Hmm, I couldn't find that. Try asking differently!"
  │   └─ Suggest alternatives
  │
  └─ ELSE → Display Results (Flow 3)
```

### Flow 3: Display Results with Images
```
DISPLAY RESULTS
  ├─ Loop through {places_results}
  │   ├─ For each place:
  │   │   ├─ Get place photos
  │   │   ├─ Create Card:
  │   │   │   ├─ Image: First photo
  │   │   │   ├─ Title: {place.displayName}
  │   │   │   ├─ Rating: {place.rating} ⭐
  │   │   │   ├─ Address: {place.formattedAddress}
  │   │   │   ├─ Status: "Open Now" or "Closed"
  │   │   │   └─ Button: "Get Directions" → {place.googleMapsUri}
  │   │   └─ Add to carousel
  │
  ├─ Show Carousel with all results
  │
  ├─ Response: "Here are {count} great options! Want to see more details or search for something else?"
  │
  └─ Buttons: ["Search Again", "Refine Results", "Show More"]
```

### Flow 4: Knowledge Base Queries
```
KNOWLEDGE BASE QUERY
  ├─ User asks: "What events are happening?"
  │   └─ Query KB: "city_events"
  │
  ├─ User asks: "Where can I park?"
  │   └─ Query KB: "parking_info"
  │
  ├─ User asks: "City news?"
  │   └─ Query KB: "city_news"
  │
  └─ Response: Format KB answer + offer related searches
```

### Flow 5: Sponsorship Integration
```
SPONSORSHIP DISPLAY
  ├─ IF {show_sponsor_page} = true
  │   ├─ Show Sponsor Welcome Screen
  │   │   ├─ "Welcome to {venue_name}!"
  │   │   ├─ Display Buddy logo
  │   │   ├─ Display: "Welcome to: [Venue Logo]"
  │   │   ├─ Display: "Sponsored By: [Sponsor Logo]"
  │   │   └─ Buttons: ["Our Sponsors", "Find Fun Things To Do!", "Explore Our Community!"]
  │
  ├─ IF sponsored business in results
  │   └─ Add badge: "⭐ Featured Partner"
  │
  └─ Track: Sponsor impressions & clicks
```

---

## 🛡️ Guardrails & Safety

### 1. Content Filtering (Pre-API)
```javascript
// Voiceflow Code Block
const bannedKeywords = [
  'adult', 'tobacco', 'vape', 'dispensary', 'cannabis',
  'marijuana', 'firearms', 'guns', 'weapons', 'strip club',
  'liquor store', 'smoke shop', '18+', '21+'
];

const query = '{search_query}'.toLowerCase();

// Check for banned content
for (const keyword of bannedKeywords) {
  if (query.includes(keyword)) {
    return {
      filtered: true,
      message: "I'm a family-friendly guide! Let me help you find something fun for everyone! 🐕"
    };
  }
}

return { filtered: false };
```

### 2. Result Filtering (Post-API)
```javascript
// Filter results after Google Places API
const results = {places_results};
const filtered = results.filter(place => {
  // Remove if any banned types
  const bannedTypes = ['liquor_store', 'casino', 'night_club', 'tobacco_shop'];
  if (place.types?.some(type => bannedTypes.includes(type))) {
    return false;
  }

  // Remove if name contains banned keywords
  const name = place.displayName.text.toLowerCase();
  if (name.includes('dispensary') || name.includes('vape')) {
    return false;
  }

  return true;
});

{places_results} = filtered;
```

### 3. Anti-Hallucination Rules
```
ALWAYS ENFORCE:
1. ✅ ONLY show results from Google Places API
2. ✅ If API returns empty → Say "I couldn't find that"
3. ✅ Never invent addresses, hours, or details
4. ✅ For city info → ONLY use Knowledge Base
5. ✅ If KB has no answer → "I don't have that info yet, but you can check [city website]"
6. ❌ NEVER guess or make up information
```

---

## 🎨 UI Components

### Card Templates

#### Welcome Card (Custom UI)
```json
{
  "type": "card",
  "title": "Let's Explore {city_name}!",
  "subtitle": "Your City. Your Guide. Your Buddy.",
  "imageUrl": "https://your-cdn.com/buddy-logo-large.png",
  "description": "Hi I'm Buddy! Your Official Local City Guide! Just ask me what you're looking for & I'll go fetch it in a snap!",
  "buttons": [
    {
      "label": "Latest City Info",
      "action": "trigger_flow",
      "payload": "city_info"
    },
    {
      "label": "Find Fun Events",
      "action": "trigger_flow",
      "payload": "find_events"
    },
    {
      "label": "What Can I Ask Buddy?",
      "action": "show_menu"
    }
  ]
}
```

#### Place Result Card
```json
{
  "type": "carousel",
  "cards": [
    {
      "imageUrl": "{place.photos[0].url}",
      "title": "{place.displayName}",
      "subtitle": "⭐ {place.rating} • {place.priceLevel}",
      "description": "{place.formattedAddress}\n{place.openingHours.status}",
      "buttons": [
        {
          "label": "Get Directions 🗺️",
          "action": "open_url",
          "url": "{place.googleMapsUri}"
        },
        {
          "label": "More Details",
          "action": "show_details",
          "payload": "{place.id}"
        }
      ]
    }
  ]
}
```

#### Menu Card (What Can I Ask)
```json
{
  "type": "card",
  "title": "Here are a Few Types of Items I Can Fetch!",
  "description": "Just ASK!",
  "sections": [
    {
      "header": "Local Info",
      "items": [
        "• Restaurants",
        "• Places to Stay",
        "• Local Events",
        "• Places to Party",
        "• Local Amusements",
        "• Nature Trails & Hikes",
        "• Local Entertainment",
        "• Art, History & Museum"
      ]
    },
    {
      "header": "Venue Info",
      "items": [
        "• Venue Food & Drinks",
        "• Venue Bathrooms",
        "• Venue Shopping",
        "• Venue Activities",
        "• Venue Events & Schedule"
      ]
    }
  ],
  "buttons": [
    {
      "label": "CLOSE & GO",
      "action": "close"
    }
  ]
}
```

---

## 📚 Knowledge Base Setup

### Document 1: City Events
**Source URL**: Official city events calendar
**Content Structure**:
```markdown
# City Events

## Upcoming Events
- [Event Name] - [Date] - [Location] - [Link]

## Recurring Events
- [Event Name] - [Schedule] - [Details]

## Special Events This Month
- [Featured Events]
```

### Document 2: City Information
**Source URL**: Official city website, tourism site
**Content Structure**:
```markdown
# City Information

## About [City Name]
[City description]

## Emergency Information
- Police: [Number]
- Fire: [Number]
- Hospital: [Address]

## City Services
- City Hall: [Address] [Hours]
- Library: [Address] [Hours]
- Parks Department: [Contact]

## Parking
[Parking information]

## Transportation
[Public transit info]
```

### Document 3: Sponsor Information
```markdown
# Sponsor Directory

## [Sponsor Name]
- Category: [Food/Retail/Service]
- Locations: [Addresses]
- Special Offers: [Current promotions]
- Website: [URL]
```

---

## 🚀 Implementation Checklist

### Phase 1: Foundation (Week 1)
- [ ] Set up Google Places API
  - [ ] Get API key
  - [ ] Test API requests in Postman
  - [ ] Verify free tier limits
- [ ] Create Voiceflow project
  - [ ] Set up all variables
  - [ ] Create welcome flow
  - [ ] Build basic conversation structure

### Phase 2: Core Features (Week 2)
- [ ] Build search flow
  - [ ] Intent recognition
  - [ ] Parameter extraction
  - [ ] API integration
- [ ] Add content filtering
  - [ ] Pre-API keyword filter
  - [ ] Post-API result filter
  - [ ] Family-friendly enforcement
- [ ] Create result display
  - [ ] Build carousel cards
  - [ ] Add images
  - [ ] Format place details

### Phase 3: Knowledge Base (Week 3)
- [ ] Scrape city information
  - [ ] Events calendar
  - [ ] City services
  - [ ] Local news
- [ ] Create KB documents
- [ ] Test KB queries
- [ ] Add fallback responses

### Phase 4: Polish & Testing (Week 4)
- [ ] Add sponsorship display
- [ ] Create welcome/cover page variations
- [ ] Build "What Can I Ask" menu
- [ ] Add conversation persistence
- [ ] Test edge cases
- [ ] Add analytics tracking

---

## 🎯 Next Steps

**READY TO BUILD?** Here's what we'll do:

1. **I'll create the actual Voiceflow flow structure** (JSON export you can import)
2. **Set up your Google Places API** (step-by-step guide)
3. **Build the conversation logic** (all intents, conditions, API calls)
4. **Add the UI components** (cards, buttons, carousel)
5. **Implement guardrails** (content filtering code blocks)
6. **Set up Knowledge Base** (scrape and structure city data)

**Ready to start?** Tell me:
- What city should we start with? (e.g., Valparaiso)
- Do you have a Google Cloud account yet?
- Do you want me to build the full flow now?
