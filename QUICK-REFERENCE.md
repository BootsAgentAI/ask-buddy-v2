# 🐕 Ask Buddy AI - Quick Reference Card

**For Safe Development & Testing**

---

## 🚀 Super Quick Start (3 Steps)

```bash
# 1. Setup (interactive, asks for API keys)
./setup-safe.sh

# 2. Start server
npm start

# 3. Open browser
http://localhost:3000
```

Done! 🎉

---

## 🔑 Manual API Key Setup

```bash
# Create .env file
cp .env.example .env

# Edit with your favorite editor
nano .env
# or
code .env

# Add your keys:
CLAUDE_API_KEY=sk-ant-api03-YOUR-KEY
GOOGLE_PLACES_API_KEY=AIzaSyYOUR-KEY
```

**Get Keys From:**
- Claude: https://console.anthropic.com/settings/keys
- Google: https://console.cloud.google.com/apis/credentials

---

## ✅ Security Checklist (Before EVERY Commit!)

```bash
# ✅ Verify .env is NOT tracked
git status
# Should NOT see .env in the list

# ✅ Verify .env is gitignored
cat .gitignore | grep .env
# Should see ".env" listed

# ✅ Check no keys in tracked files
git grep -i "sk-ant-api03"
git grep -i "AIzaSy"
# Should return nothing
```

---

## 🧪 Testing Commands

```bash
# Automated testing helper
./test-local.sh

# Manual testing
npm start
# Then open: http://localhost:3000

# Development mode (auto-restart)
npm run dev

# Stop server
Ctrl + C
```

---

## 📝 Editing Code Safely

### ✅ DO:
```bash
# Edit code files (NOT .env!)
code src/services/claudeService.js

# Test locally
npm start

# Commit code changes
git add src/
git commit -m "Your changes"
git push
```

### ❌ DON'T:
```bash
# NEVER commit .env
git add .env  # ❌ DON'T DO THIS!

# NEVER put API keys in code
const key = "sk-ant-api03-..."  # ❌ DON'T DO THIS!
```

---

## 🎯 Testing Quick Checks

### 1. Welcome Screen
- [ ] City name displays
- [ ] "Get Started" button works

### 2. Chat Works
- [ ] Type "Find pizza"
- [ ] See Buddy respond
- [ ] See place cards with photos

### 3. Features Work
- [ ] Save favorites (❤️ button)
- [ ] Profile modal (👤 button)
- [ ] QR code (📱 button)

**Full checklist:** See `VISUAL-TESTING-CHECKLIST.md`

---

## 🔧 Common Fixes

### Server won't start
```bash
npm install
npm start
```

### API key error
```bash
# Check .env has correct keys
cat .env | grep API_KEY

# Restart server
Ctrl + C
npm start
```

### Port already in use
```bash
# Kill process on port 3000
kill $(lsof -t -i:3000)
npm start
```

### Database error
```bash
# Reset database
rm -rf data/askbuddy.db
npm start
```

---

## 📁 Important Files

| File | Purpose | Commit? |
|------|---------|---------|
| `.env` | Your API keys | ❌ NEVER |
| `.env.example` | Template | ✅ Yes |
| `src/**/*.js` | Code files | ✅ Yes |
| `public/**/*` | Frontend | ✅ Yes |
| `data/askbuddy.db` | Database | ❌ No |
| `node_modules/` | Dependencies | ❌ No |

---

## 🆘 Emergency: I Committed API Keys!

```bash
# 1. ROTATE KEYS IMMEDIATELY
# - Go to Claude console, delete key, create new
# - Go to Google console, regenerate key

# 2. Remove from git (if last commit)
git reset --hard HEAD~1

# 3. Add new keys to .env
nano .env

# 4. Never use old keys again!
```

---

## 📚 Full Documentation

- **Security Guide:** `SAFE-DEVELOPMENT-GUIDE.md`
- **Testing Guide:** `VISUAL-TESTING-CHECKLIST.md`
- **Quick Start:** `QUICK-START-AI.md`
- **Full Docs:** `README-AI-VERSION.md`
- **Implementation:** `IMPLEMENTATION-SUMMARY.md`

---

## 💡 Pro Tips

### Customize City
```bash
# Edit .env
nano .env

# Change these:
CITY_NAME=Chicago
CITY_LATITUDE=41.8781
CITY_LONGITUDE=-87.6298
```

### Change Buddy's Personality
```bash
# Edit this file:
src/services/claudeService.js

# Find: this.systemPrompt =
# Modify the personality text
```

### Add Content Filters
```bash
# Edit this file:
src/middleware/contentFilter.js

# Add keywords to BANNED_KEYWORDS array
```

---

## 🎨 Visual Testing Shortcuts

```bash
# Test search
Type: "Find pizza"
Expect: 5 place cards with photos

# Test filter
Type: "Find smoke shops"
Expect: Family-friendly message, no results

# Test favorites
Click: 🤍 Save button
Expect: Turns red ❤️

# Test QR code
Click: 📱 button
Expect: QR code appears
```

---

## ⚡ Development Workflow

```bash
# 1. Make changes to code
code src/services/claudeService.js

# 2. Test locally
npm start
# Open http://localhost:3000

# 3. Verify security
git status  # .env should NOT appear

# 4. Commit (code only!)
git add src/
git commit -m "feat: Updated personality"

# 5. Push
git push origin your-branch
```

---

## 🔒 Security Rules (NEVER FORGET!)

1. ✅ `.env` must be in `.gitignore`
2. ❌ NEVER commit `.env` file
3. ❌ NEVER put API keys in code
4. ✅ ALWAYS use `process.env.KEY_NAME`
5. ✅ ALWAYS check `git status` before commit
6. ✅ Rotate API keys every 90 days

---

## 📞 Help Resources

**If something breaks:**

1. Check server terminal for errors
2. Check browser console (F12)
3. Read `SAFE-DEVELOPMENT-GUIDE.md`
4. Check troubleshooting section

**Still stuck?**
- Restart server: `Ctrl+C` then `npm start`
- Hard refresh browser: `Ctrl+Shift+R`
- Reset database: `rm data/askbuddy.db`
- Reinstall: `rm -rf node_modules && npm install`

---

## ✨ Success Indicators

You're doing it right if:

- ✅ Server shows "Configured ✓" for both API keys
- ✅ `.env` never appears in `git status`
- ✅ App works in browser
- ✅ Buddy responds to queries
- ✅ Place cards show up
- ✅ No errors in console

---

## 🎉 You're Ready!

With this reference card, you can:
- ✅ Safely add API keys
- ✅ Test locally with confidence
- ✅ Edit code securely
- ✅ Troubleshoot issues
- ✅ Never expose secrets

**Keep this card handy while developing!**

**Happy coding with Buddy! 🐕**
