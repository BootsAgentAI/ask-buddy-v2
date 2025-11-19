# 🎨 Visual Testing Checklist

Use this checklist to ensure everything works correctly when testing Ask Buddy AI locally.

---

## Pre-Testing Setup ✅

- [ ] Created `.env` file from `.env.example`
- [ ] Added Claude API key to `.env`
- [ ] Added Google Places API key to `.env`
- [ ] Verified `.env` is NOT in git status
- [ ] Ran `npm install` (dependencies installed)
- [ ] Started server with `npm start`
- [ ] Server shows "Configured ✓" for both API keys

---

## Screen 1: Welcome Screen 🏠

**URL:** `http://localhost:3000`

### Visual Elements to Check:
- [ ] **Title displays:** "Welcome to [Your City Name]!"
- [ ] **Buddy logo visible:** Large yellow circle with 🐕 emoji or logo image
- [ ] **"ASK Buddy!®" text** in yellow/gold color
- [ ] **Description text** is readable and centered
- [ ] **"Get Started" button** is visible and yellow
- [ ] **Four feature boxes** displayed in 2x2 grid:
  - ✨ Personalized recommendations
  - 🗺️ Real-time local info
  - ❤️ Save your favorites
  - 🎯 Smart suggestions

### Interactions to Test:
- [ ] Hover over "Get Started" button (should lift slightly)
- [ ] Click "Get Started" button → Should go to onboarding

**Screenshot this screen** for reference

---

## Screen 2: Onboarding Screen 📝

### Visual Elements to Check:
- [ ] **Title:** "Let's Get to Know You!"
- [ ] **Subtitle:** "Help me personalize your experience"
- [ ] **Buddy icon** (🐕) at top
- [ ] **Name input field** with placeholder "What should I call you?"

### Preference Sections:

#### Dietary Preferences
- [ ] Label: "Dietary Preferences"
- [ ] Five chips visible:
  - 🥗 Vegetarian
  - 🌱 Vegan
  - 🌾 Gluten-Free
  - 🕌 Halal
  - ✡️ Kosher
- [ ] Can click multiple chips
- [ ] Clicked chips turn yellow/gold
- [ ] Can unclick chips

#### Interests
- [ ] Label: "Interests"
- [ ] Six chips visible:
  - 🍽️ Food
  - 🛍️ Shopping
  - 🎬 Entertainment
  - 🌳 Outdoor
  - 🎨 Culture
  - 🌃 Nightlife
- [ ] Can click multiple chips
- [ ] Clicked chips turn yellow/gold

#### Price Range
- [ ] Label: "Price Range"
- [ ] Four chips visible:
  - 💰 Budget
  - 💰💰 Moderate
  - 💰💰💰 Upscale
  - 🌟 Any
- [ ] Can only select ONE chip
- [ ] Selecting new chip deselects previous

### Interactions to Test:
- [ ] Type name in input field
- [ ] Select some dietary preferences
- [ ] Select some interests
- [ ] Select a price range
- [ ] Click "Continue" button → Should go to main app
- [ ] OR click "Skip for now" → Should go to main app with defaults

**Screenshot this screen** with some selections

---

## Screen 3: Main Chat Interface 💬

### Header Section
- [ ] **Yellow/gold gradient header** at top
- [ ] **Buddy avatar** (circular, white background, 🐕 emoji)
- [ ] **"Buddy" title** next to avatar
- [ ] **Subtitle:** "Your [City Name] Guide"
- [ ] **Three icon buttons** on right:
  - 👤 Profile button
  - ❤️ Favorites button
  - 📱 QR Code button
- [ ] All buttons have slight background color
- [ ] Hover effect on buttons (should brighten/scale)

### Quick Actions Bar
- [ ] **Gray bar below header** with pill-shaped buttons
- [ ] **At least 4 buttons visible:**
  - 🍽️ Restaurants
  - ☕ Coffee
  - 🌳 Parks
  - 🛍️ Shopping
- [ ] Buttons scroll horizontally if many
- [ ] Hover effect on buttons (yellow tint)

### Chat Area
- [ ] **Light gray background**
- [ ] **Initial message from Buddy:**
  - Small Buddy avatar on left (🐕)
  - Yellow speech bubble
  - Text: "Hey there! I'm Buddy..."
- [ ] Message is left-aligned
- [ ] Scrollable area

### Input Section (Bottom)
- [ ] **White background**
- [ ] **Text input field:**
  - Rounded rectangle
  - Placeholder: "Ask me anything..."
  - Gray border (turns yellow on focus)
- [ ] **Send button:**
  - Circular
  - Yellow background
  - Arrow icon (➤)
  - Right side of input

**Screenshot this screen**

---

## Testing Conversations 💬

### Test 1: Simple Search Query

**Action:** Type "Find pizza" and press Enter (or click Send)

**Expected Results:**
- [ ] Your message appears on right side:
  - Dark bubble
  - White text
  - "Find pizza"
- [ ] Buddy avatar + 3 bouncing dots appear (typing indicator)
- [ ] After 1-2 seconds, Buddy responds:
  - Yellow bubble on left
  - Text like: "Woof! Let me fetch some great pizza spots..."
- [ ] After 2-3 more seconds, **place cards appear:**
  - 3-5 cards showing pizza restaurants
  - Each card has:
    - Photo at top (or gray placeholder)
    - Restaurant name in bold
    - Star rating (⭐⭐⭐⭐)
    - Number like "4.5" and "(123 reviews)"
    - Address with 📍 icon
    - Status badge (🟢 Open Now or 🔴 Closed)
    - Two buttons: "Get Directions 🗺️" and "🤍 Save"

**Screenshot:** Capture the conversation with place cards

### Test 2: Natural Language Query

**Action:** Type "I'm hungry, what's good for lunch?"

**Expected Results:**
- [ ] Your message appears
- [ ] Buddy typing indicator
- [ ] Buddy responds conversationally:
  - Might ask: "What type of food are you in the mood for?"
  - OR might suggest some lunch options
- [ ] Response is friendly and natural (not robotic)

### Test 3: Follow-up Conversation

**Action:** Reply to Buddy (e.g., "Italian food")

**Expected Results:**
- [ ] Buddy responds contextually
- [ ] Shows Italian restaurant results
- [ ] Remembers the conversation context

### Test 4: Content Filter Test

**Action:** Type "Find smoke shops"

**Expected Results:**
- [ ] Your message appears
- [ ] Buddy responds with family-friendly message:
  - "Woof! 🐕 I'm a family-friendly guide..."
  - Suggests alternative searches
- [ ] NO place results shown
- [ ] Message is polite and helpful

**Screenshot:** Capture the filtered response

### Test 5: Preference-Aware Search

**If you selected vegetarian in onboarding:**

**Action:** Type "Find restaurants"

**Expected Results:**
- [ ] Buddy might mention vegetarian options
- [ ] OR shows vegetarian-friendly restaurants
- [ ] Demonstrates it remembers your preferences

---

## Testing Interactive Features 🎯

### Quick Action Buttons

**Action:** Click "☕ Coffee" quick action button

**Expected Results:**
- [ ] Input field auto-fills with "Find coffee"
- [ ] Message sent automatically
- [ ] Results show coffee shops
- [ ] Works same as typing manually

### Save to Favorites

**Action:** Click "🤍 Save" button on any place card

**Expected Results:**
- [ ] Button changes to "❤️ Saved"
- [ ] Button turns red
- [ ] Buddy sends a confirmation message
- [ ] Text like: "Added [Place Name] to your favorites! ❤️"

**Screenshot:** Capture saved place with red button

### Profile Modal

**Action:** Click 👤 button in header

**Expected Results:**
- [ ] Modal slides up from bottom
- [ ] Dark overlay behind modal
- [ ] Modal has yellow header
- [ ] Shows your profile information:
  - Name
  - Dietary Preferences
  - Interests
  - Price Range
- [ ] "Reset Session" button at bottom (red)
- [ ] Close button (×) in header
- [ ] Click × or outside modal to close

**Screenshot:** Profile modal open

### Favorites Modal

**Action:** Click ❤️ button in header

**Expected Results:**
- [ ] Modal opens with yellow header
- [ ] Title: "Your Favorites ❤️"
- [ ] If no favorites: "No favorites yet! Save places you love."
- [ ] If have favorites: List of saved places with:
  - Place name
  - Address
  - "Get Directions" link
- [ ] Can close modal

**Screenshot:** Favorites modal (with or without items)

### QR Code Modal

**Action:** Click 📱 button in header

**Expected Results:**
- [ ] Modal opens
- [ ] Title: "Share Ask Buddy 📱"
- [ ] Text: "Scan to access on mobile"
- [ ] QR code image displays (black/white squares)
- [ ] URL shown below QR code
- [ ] URL shows: http://localhost:3000 (or your BASE_URL)

**Screenshot:** QR code modal

---

## Testing Proactive Suggestions 🌟

**Note:** This feature appears after a few searches

**Action:**
1. Perform 3-4 different searches
2. Wait 10 seconds
3. Look for suggestions banner

**Expected Results:**
- [ ] Blue banner appears below quick actions
- [ ] Has ✨ icon
- [ ] Shows text suggestion from Buddy
- [ ] Suggestion is relevant to:
  - Time of day (morning = breakfast, evening = dinner)
  - Your preferences
  - Your search history
- [ ] Has × button to close
- [ ] Can dismiss banner

**Screenshot:** Suggestions banner visible

---

## Mobile Responsive Testing 📱

**Action:** Resize browser window to mobile size (narrow)

**Expected Results:**
- [ ] Layout adjusts to single column
- [ ] Header buttons still accessible
- [ ] Chat bubbles not too wide
- [ ] Input field and send button responsive
- [ ] Place cards stack vertically
- [ ] All features still work
- [ ] Text is readable (not too small)
- [ ] No horizontal scrolling

**Screenshot:** Mobile view

---

## Error Handling Tests 🚨

### Test 1: Empty Message

**Action:** Click Send without typing anything

**Expected Result:**
- [ ] Nothing happens (button disabled or no action)

### Test 2: Very Long Message

**Action:** Type a very long message (500+ characters)

**Expected Result:**
- [ ] Message sends
- [ ] Displays properly in chat
- [ ] Buddy responds appropriately

### Test 3: Special Characters

**Action:** Type message with emojis and special characters: "Find 🍕 & 🍔 places!"

**Expected Result:**
- [ ] Message displays correctly
- [ ] Emojis show properly
- [ ] Buddy understands and responds

### Test 4: No Results Found

**Action:** Type "Find underwater restaurants" (unlikely to exist)

**Expected Result:**
- [ ] Buddy responds politely
- [ ] Message like: "Hmm, I couldn't find anything..."
- [ ] Suggests trying different search
- [ ] No error message or crash

---

## Performance Checks ⚡

- [ ] **Initial load:** Page loads in < 3 seconds
- [ ] **Message send:** Response appears within 2-5 seconds
- [ ] **Place cards:** Load with photos within 1-2 seconds
- [ ] **Typing indicator:** Appears immediately when sending
- [ ] **Smooth scrolling:** Chat auto-scrolls to latest message
- [ ] **No freezing:** App remains responsive during API calls
- [ ] **Animations:** Smooth fade-in for messages and cards

---

## Browser Console Check 🔍

**Action:** Open browser console (F12 → Console tab)

**Expected Results:**
- [ ] See: "🐕 Ask Buddy loaded successfully!"
- [ ] See: "🐕 Ask Buddy initializing..."
- [ ] NO red error messages
- [ ] May see: "✓ User session created"
- [ ] May see: "Returning cached results for: [query]"

**If you see errors:**
- Check terminal where server is running
- Verify API keys in .env
- Check SAFE-DEVELOPMENT-GUIDE.md troubleshooting section

---

## Server Console Check 💻

**Action:** Look at terminal where `npm start` is running

**Expected Messages:**
```
🐕 Ask Buddy server running on http://localhost:3000
📍 Serving: [Your City]
🔑 Claude API Key: Configured ✓
🗺️  Google Places API Key: Configured ✓
```

**During usage, should see:**
- "✓ User session created"
- "✓ Preferences updated"
- API request logs
- "Returning cached results" (on repeat queries)

**Should NOT see:**
- "Claude API error"
- "Google Places API error"
- "ECONNREFUSED"
- Any red error text

---

## Final Checklist Summary ✅

### Must Work:
- [x] Welcome screen displays
- [x] Can complete onboarding
- [x] Can send messages
- [x] Claude AI responds naturally
- [x] Place search works
- [x] Place cards show with photos
- [x] Can save favorites
- [x] Profile modal opens
- [x] Favorites modal opens
- [x] QR code generates
- [x] Content filtering works
- [x] Mobile responsive

### Nice to Have:
- [x] Suggestions banner appears (after activity)
- [x] Quick actions are personalized
- [x] Smooth animations throughout
- [x] Fast response times

---

## Taking Screenshots 📸

**Recommended screenshots to save:**
1. Welcome screen
2. Onboarding with selections
3. Main chat interface
4. Conversation with place cards
5. Saved favorite (red heart)
6. Profile modal
7. Favorites modal
8. QR code modal
9. Suggestions banner
10. Mobile view

**Purpose:** Document that everything works and looks good!

---

## If Something Doesn't Work 🔧

**Check these in order:**

1. **Server running?**
   - Look at terminal
   - Should show "server running"

2. **API keys correct?**
   - Open .env file
   - Verify keys are pasted correctly
   - No extra spaces or quotes

3. **Browser console errors?**
   - Press F12
   - Look at Console tab
   - Note any red errors

4. **Server console errors?**
   - Check terminal output
   - Look for error messages

5. **Try restarting:**
   - Stop server (Ctrl+C)
   - Run `npm start` again
   - Hard refresh browser (Ctrl+Shift+R)

6. **Still stuck?**
   - Read SAFE-DEVELOPMENT-GUIDE.md
   - Check troubleshooting section
   - Verify Node.js version (need 18+)

---

## Success Criteria 🎉

Your local testing is successful if:

✅ All screens display correctly
✅ Can search and get results
✅ Place cards show with information
✅ Can save favorites
✅ All modals open and work
✅ Buddy responds naturally
✅ Content filter blocks inappropriate content
✅ Mobile view works
✅ No console errors
✅ Server shows "Configured ✓" for API keys

**If all the above work: You're ready to use Ask Buddy! 🐕**

---

## Next Steps After Testing ✨

1. **Use it naturally** - Search for real places you want to find
2. **Build history** - Do several searches to activate learning
3. **Try proactive mode** - Wait for suggestions to appear
4. **Customize** - Change city, personality, or features
5. **Deploy** - Put it online for others to use!

**Congratulations on successfully testing Ask Buddy AI! 🎊**
