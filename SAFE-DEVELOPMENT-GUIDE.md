# 🔒 Safe Development Guide - Ask Buddy AI

## ⚠️ API Key Security - Critical Information

**NEVER commit API keys to git!** This guide shows you how to keep them safe.

---

## Part 1: Adding API Keys Safely ✅

### Step 1: Verify .gitignore Protection

First, let's verify your `.env` file is protected:

```bash
# Check that .env is in .gitignore
cat .gitignore | grep .env
```

You should see `.env` listed. This means git will **never** track this file.

### Step 2: Create Your .env File

The `.env.example` file is a template. Let's create the real one:

```bash
# Create .env from the example
cp .env.example .env
```

### Step 3: Add Your API Keys

Open the `.env` file in a text editor:

```bash
# Option 1: Use nano (simple terminal editor)
nano .env

# Option 2: Use vim
vim .env

# Option 3: Use VS Code (if available)
code .env
```

**Edit the file to look like this:**

```env
# Claude AI API Key (from https://console.anthropic.com/settings/keys)
CLAUDE_API_KEY=sk-ant-api03-YOUR-ACTUAL-KEY-HERE

# Google Places API Key (from https://console.cloud.google.com/apis/credentials)
GOOGLE_PLACES_API_KEY=AIzaSyYOUR-ACTUAL-KEY-HERE

# City Configuration
CITY_NAME=Valparaiso
CITY_LATITUDE=41.4839
CITY_LONGITUDE=-87.0611
SEARCH_RADIUS=5000

# Server Configuration
PORT=3000
BASE_URL=http://localhost:3000

# Optional: Deployment type
DEPLOYMENT_TYPE=city
```

**Save and exit:**
- In nano: Press `Ctrl + X`, then `Y`, then `Enter`
- In vim: Press `Esc`, type `:wq`, press `Enter`
- In VS Code: Press `Ctrl + S` (or `Cmd + S` on Mac)

### Step 4: Verify .env is NOT Tracked by Git

This is CRITICAL - let's verify:

```bash
# Check git status
git status

# Your .env file should NOT appear in the list!
# If you see .env listed, STOP and follow the fix below
```

**If .env appears in git status (emergency fix):**

```bash
# Remove from git tracking (but keep the file)
git rm --cached .env

# Verify .gitignore has .env
echo ".env" >> .gitignore

# Commit the .gitignore update
git add .gitignore
git commit -m "chore: Ensure .env is gitignored"
git push
```

### Step 5: Double-Check Security

```bash
# This command should show NOTHING about .env
git ls-files | grep .env

# If it shows .env, the file is tracked (bad!)
# If it shows nothing or only .env.example, you're safe (good!)
```

---

## Part 2: Getting Your API Keys 🔑

### Get Claude AI API Key

1. **Visit:** https://console.anthropic.com/settings/keys
2. **Sign in** or create an account
3. **Click:** "Create Key"
4. **Copy** the key (starts with `sk-ant-api03-`)
5. **Paste** into your `.env` file

**Security Tips:**
- Don't share this key with anyone
- Rotate keys every 90 days
- Set up usage limits in the console

### Get Google Places API Key

1. **Visit:** https://console.cloud.google.com/
2. **Create a project** (or select existing)
3. **Go to:** APIs & Services → Credentials
4. **Click:** "Create Credentials" → "API Key"
5. **Copy** the key (starts with `AIzaSy`)
6. **Important:** Enable these APIs:
   - Places API (New)
   - Places API (for photos)
7. **Recommended:** Restrict the key:
   - API restrictions: Limit to Places APIs only
   - Application restrictions: Add your domain

**Security Tips:**
- Set up billing alerts
- Restrict API key to specific APIs
- Monitor usage regularly

---

## Part 3: Editing Code Safely 📝

### Safe Editing Workflow

**Rule #1:** Never put API keys directly in code files!

**Rule #2:** Always use `process.env.YOUR_KEY_NAME`

**Rule #3:** Test changes locally before committing

### Example: Changing Buddy's Personality

**File to edit:** `src/services/claudeService.js`

```bash
# Open the file
code src/services/claudeService.js
# or
nano src/services/claudeService.js
```

**Find this section (around line 13):**

```javascript
this.systemPrompt = `You are Buddy, the official AI city guide for ${this.cityName}! 🐕

PERSONALITY & VOICE:
- Enthusiastic, friendly, and helpful like a golden retriever
- Use dog-themed language naturally: "Woof!", "Let me fetch that for you!"
...
```

**Edit the personality as you like, then save.**

### Example: Changing City Configuration

**File to edit:** `.env` (your local file, never committed!)

```bash
nano .env
```

Change these values:

```env
CITY_NAME=Chicago
CITY_LATITUDE=41.8781
CITY_LONGITUDE=-87.6298
SEARCH_RADIUS=8000
```

### Example: Adding Content Filters

**File to edit:** `src/middleware/contentFilter.js`

```bash
code src/middleware/contentFilter.js
```

**Find the array (around line 1):**

```javascript
const BANNED_KEYWORDS = [
  'adult', 'tobacco', 'vape', 'dispensary', 'cannabis',
  // Add your own keywords here
  'your-keyword',
];
```

---

## Part 4: Testing Locally 🧪

### Step 1: Start the Server

```bash
# Make sure you're in the project directory
cd /home/user/ask-buddy-v2

# Start the server
npm start
```

**You should see:**
```
🐕 Ask Buddy server running on http://localhost:3000
📍 Serving: Valparaiso
🔑 Claude API Key: Configured ✓
🗺️  Google Places API Key: Configured ✓
```

**If you see "Missing ✗" for any API key:**
- Stop the server (Ctrl + C)
- Check your `.env` file
- Make sure keys are correctly pasted
- Restart the server

### Step 2: Open in Browser

**Option 1: From your terminal (if supported):**
```bash
# On Mac/Linux with GUI
open http://localhost:3000

# Or just note the URL
```

**Option 2: Manual:**
1. Open your web browser
2. Go to: `http://localhost:3000`

### Step 3: Test the App

**Visual Testing Checklist:**

1. **Welcome Screen**
   - [ ] See "Welcome to Your City!"
   - [ ] See Buddy logo (or dog emoji 🐕)
   - [ ] "Get Started" button works

2. **Onboarding**
   - [ ] Can click preference chips
   - [ ] Selected chips turn yellow
   - [ ] "Continue" button works

3. **Chat Interface**
   - [ ] See Buddy's greeting
   - [ ] Input field at bottom
   - [ ] Quick action buttons visible

4. **Test Conversations:**

   **Test 1: Simple Search**
   ```
   Type: "Find pizza"
   Expected: Buddy responds, then shows 3-5 pizza places with photos
   ```

   **Test 2: Natural Language**
   ```
   Type: "I'm hungry, what's good for lunch?"
   Expected: Buddy asks what type of food, or suggests options
   ```

   **Test 3: Content Filter**
   ```
   Type: "Find smoke shops"
   Expected: Buddy gives family-friendly response, no results shown
   ```

   **Test 4: Favorites**
   ```
   - Search for something
   - Click "Save" button on a place card
   - Click ❤️ button in header
   - Should see saved place
   ```

   **Test 5: QR Code**
   ```
   - Click 📱 button in header
   - Should see QR code generated
   ```

   **Test 6: Profile**
   ```
   - Click 👤 button in header
   - Should see your preferences
   ```

### Step 4: Watch the Console

Keep an eye on the terminal where the server is running:

**Good signs:**
```
✓ User session created
✓ Preferences updated
Returning cached results for: pizza
```

**Warning signs (need attention):**
```
Claude API error: Invalid API key
Google Places API error: 403
Error: ECONNREFUSED
```

### Step 5: Test API Endpoints Directly (Optional)

If you want to test the backend APIs:

```bash
# Test health check
curl http://localhost:3000/api/health

# Should return:
# {"success":true,"status":"healthy","timestamp":"...","city":"Valparaiso"}
```

---

## Part 5: Safe Development Workflow 🔄

### Making Changes Safely

**1. Create a backup branch (optional but recommended):**
```bash
git checkout -b my-custom-changes
```

**2. Make your code changes**
- Edit files (NOT .env)
- Save changes

**3. Test locally**
```bash
# Restart server to see changes
# Press Ctrl+C to stop
# Then run:
npm start

# Test in browser
```

**4. If changes work, commit them:**
```bash
# Check what changed
git status

# Add your changes (NOT .env!)
git add src/services/claudeService.js
# or add all code changes:
git add src/ public/

# Commit with a message
git commit -m "feat: Updated Buddy personality"

# Push to your branch
git push origin my-custom-changes
```

**5. NEVER commit .env:**
```bash
# If you accidentally staged .env:
git reset HEAD .env

# Double check before pushing:
git diff --cached
# This shows what you're about to commit
# Make sure NO API keys are visible!
```

---

## Part 6: Security Checklist ✅

Before any commit, verify:

- [ ] `.env` file is in `.gitignore`
- [ ] `.env` does NOT appear in `git status`
- [ ] No API keys in code files (only `process.env.VARIABLE_NAME`)
- [ ] Tested changes locally
- [ ] Server starts without errors
- [ ] App works in browser

### Emergency: I Accidentally Committed API Keys!

**If you committed API keys to git:**

1. **Immediately rotate the keys:**
   - Go to Claude AI console → Delete old key → Create new key
   - Go to Google Cloud console → Regenerate API key

2. **Remove from git history:**
   ```bash
   # Remove the commit (if it's the last commit)
   git reset --hard HEAD~1

   # If already pushed, you'll need force push (DANGEROUS)
   # Only do this if you're sure:
   git push --force origin your-branch-name
   ```

3. **Update .env with new keys**

4. **Never use those old keys again**

---

## Part 7: Development Tools 🛠️

### Useful Commands

**Start server (normal):**
```bash
npm start
```

**Start server (auto-reload on changes):**
```bash
npm run dev
```

**Stop server:**
```
Press Ctrl + C in the terminal
```

**Check if server is running:**
```bash
curl http://localhost:3000/api/health
```

**View server logs:**
```bash
# Logs appear in the terminal where you ran npm start
# Watch for errors or API calls
```

**Reset database (if needed):**
```bash
# Stop the server first (Ctrl+C)
rm -rf data/askbuddy.db
# Restart server - database will be recreated
npm start
```

---

## Part 8: Troubleshooting 🔧

### Problem: "Claude API error: Invalid API key"

**Solution:**
1. Check `.env` file has correct `CLAUDE_API_KEY`
2. Key should start with `sk-ant-api03-`
3. No spaces or quotes around the key
4. Restart the server

### Problem: "Google Places API error: 403"

**Solution:**
1. Check `.env` file has correct `GOOGLE_PLACES_API_KEY`
2. Verify APIs are enabled in Google Cloud Console
3. Check API key restrictions (may be blocking localhost)
4. Ensure billing is enabled (free tier available)

### Problem: Can't connect to http://localhost:3000

**Solution:**
1. Check server is actually running in terminal
2. Try `http://127.0.0.1:3000` instead
3. Check PORT in `.env` (default 3000)
4. Make sure no other app is using port 3000

### Problem: Changes not appearing

**Solution:**
1. Stop server (Ctrl+C)
2. Restart server (npm start)
3. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
4. Clear browser cache if needed

### Problem: Database errors

**Solution:**
```bash
# Stop server
# Delete database
rm -rf data/askbuddy.db
# Restart server (will recreate database)
npm start
```

---

## Part 9: Visual Testing Screenshots 📸

When testing, you should see:

### Welcome Screen
- Buddy logo (🐕 emoji or image)
- "Welcome to [Your City]" title
- "Get Started" button
- Feature list (4 features in grid)

### Onboarding
- Preference chips you can click
- Selected chips turn yellow
- Multiple chips can be selected (dietary, interests)
- Single chip for price range

### Chat Interface
- Header with Buddy avatar and city name
- Three icon buttons (👤 ❤️ 📱)
- Quick action buttons below header
- Chat area with messages
- Input field at bottom with send button

### Place Cards
- Photo at top (if available)
- Place name in bold
- Star rating (⭐⭐⭐⭐⭐)
- Review count in gray
- Address with 📍 icon
- Green "🟢 Open Now" or Red "🔴 Closed" badge
- "Get Directions" and "Save" buttons

---

## Part 10: Final Safety Reminders 🛡️

### DO:
✅ Keep `.env` file local only
✅ Use `.env.example` for templates
✅ Test all changes locally first
✅ Commit code changes to git
✅ Use `process.env.VARIABLE` in code
✅ Rotate API keys regularly
✅ Set up billing alerts
✅ Monitor API usage

### DON'T:
❌ Commit `.env` file to git
❌ Put API keys directly in code
❌ Share API keys with others
❌ Push untested code
❌ Commit sensitive data
❌ Share `.env` file publicly
❌ Ignore security warnings

---

## Quick Reference Card 📋

```bash
# CREATE .ENV (FIRST TIME)
cp .env.example .env
nano .env  # Add your API keys
git status # Verify .env NOT listed

# START SERVER
npm start

# TEST IN BROWSER
open http://localhost:3000

# STOP SERVER
Ctrl + C

# MAKE CHANGES
code src/services/claudeService.js  # Edit code
npm start  # Restart to test

# COMMIT CHANGES (NOT .env!)
git add src/
git commit -m "Your message"
git push origin your-branch

# VERIFY SECURITY
git status  # .env should NOT appear
git diff --cached  # No API keys visible
```

---

## Need Help? 🆘

If you run into issues:

1. **Check the terminal** for error messages
2. **Check browser console** (F12 → Console tab)
3. **Verify `.env` file** has correct keys
4. **Try resetting** the database
5. **Restart** the server

---

## You're Ready! 🚀

You now know how to:
- ✅ Safely add API keys
- ✅ Edit code without exposing secrets
- ✅ Test locally with visual feedback
- ✅ Troubleshoot common issues
- ✅ Follow secure development practices

**Happy developing! 🐕**
