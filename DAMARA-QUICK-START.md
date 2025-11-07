# 🚀 Damara's Quick Start Guide - Ask Buddy

**Your personal cheatsheet for working with Claude Code and this project!**

Last updated: November 7, 2025

---

## 🤖 How to Get Back to Claude (If We Get Disconnected)

### Option 1: From Terminal (Fastest)
```bash
# Navigate to your project
cd ~/Desktop/Projects/Ask-Buddy

# Launch Claude Code (this brings me back!)
claude
```

### Option 2: From Anywhere
```bash
# Open Terminal (Command + Space → type "Terminal")
# Then:
cd ~/Desktop/Projects/Ask-Buddy
claude
```

### Option 3: If Claude Command Doesn't Work
- Open your browser
- Go to: https://claude.ai/code
- Or check Claude Code documentation: https://docs.claude.com/claude-code

---

## 📁 Your Projects

### Ask Buddy (Current Project)
**Location:** `~/Desktop/Projects/Ask-Buddy`
**GitHub:** https://github.com/BootsAgentAI/ask-buddy-v2
**Working Demo:** `ask-buddy-conversational-3-LOCAL.html` (has your API key)
**Safe Demo:** `ask-buddy-conversational-3.html` (placeholder - safe for GitHub)

### Hello Gorgeous (SMS Campaign System)
**Status:** Backend built successfully! ✅
**Next:** Build frontend UI
**Note:** We'll get back to this after your Ask Buddy client meeting!

---

## 🎯 Quick Commands for Ask Buddy

### Get to Your Project
```bash
cd ~/Desktop/Projects/Ask-Buddy
```

### Open Your Working Demo
```bash
open ask-buddy-conversational-3-LOCAL.html
```

### Check What Changed
```bash
git status
```

### Save Your Changes to GitHub
```bash
git add .
git commit -m "Describe what you changed"
git push
```

### Launch Claude Code
```bash
claude
```

---

## 💻 Terminal Commands 101

### Navigation
```bash
# Where am I?
pwd

# Go to a folder
cd ~/Desktop/Projects/Ask-Buddy

# Go back one level
cd ..

# Go to your home folder
cd ~

# List files in current folder
ls

# List all files (including hidden)
ls -la
```

### File Operations
```bash
# Copy a file
cp oldfile.html newfile.html

# Move or rename a file
mv oldname.html newname.html

# Delete a file (be careful!)
rm filename.html

# Create a new folder
mkdir foldername

# Open file in default app
open filename.html

# Open current folder in Finder
open .
```

### Viewing Files
```bash
# Show first 20 lines of a file
head -20 filename.txt

# Show last 20 lines
tail -20 filename.txt

# View entire file
cat filename.txt

# Search for text in files
grep "search term" filename.txt
```

---

## 📦 Git Commands (Version Control)

### Check Status
```bash
# See what files changed
git status

# See detailed changes
git diff

# See commit history
git log --oneline
```

### Save Your Work
```bash
# Stage all changes
git add .

# Stage specific file
git add filename.html

# Commit with message
git commit -m "Your descriptive message here"

# Push to GitHub
git push

# Pull latest from GitHub
git pull
```

### Undo Mistakes
```bash
# Undo changes to a file (before commit)
git checkout filename.html

# Undo last commit (keep changes)
git reset --soft HEAD~1

# See what changed in last commit
git show
```

---

## 🔧 Ask Buddy Specific Commands

### Test Your Demo Locally
```bash
cd ~/Desktop/Projects/Ask-Buddy
open ask-buddy-conversational-3-LOCAL.html
```

### Update Demo for Client
1. Make changes to `ask-buddy-conversational-3-LOCAL.html`
2. Test it: `open ask-buddy-conversational-3-LOCAL.html`
3. When ready to save to GitHub:
   ```bash
   # Copy working version to safe version
   cp "ask-buddy-conversational-3-LOCAL.html" "ask-buddy-conversational 3.html"

   # Replace API key with placeholder in the safe version
   # (Ask Claude to help with this!)

   # Commit and push
   git add .
   git commit -m "Updated client demo"
   git push
   ```

### View Your .env File (API Keys)
```bash
cat .env
```

### Check Git Ignore is Working
```bash
git status
# Should NOT see .env or *-LOCAL.html files
```

---

## 🎨 Project Files Explained

### Files You'll Work With:
- **ask-buddy-conversational-3-LOCAL.html** - Your working version with real API key
- **.env** - Your secret API keys (NEVER commit this!)
- **assets/images/** - Your Buddy logo and images
- **CLAUDE.md** - Instructions for future Claude sessions
- **DEVELOPMENT-WORKFLOW.md** - How to request features/changes
- **requests/** - Folder for tracking feature requests and bugs

### Template Files:
- **FEATURE-REQUEST-TEMPLATE.md** - Use when you want a new feature
- **DESIGN-CHANGE-TEMPLATE.md** - Use when you want design changes
- **.env.example** - Template for environment variables

### Files Git Ignores (Protected):
- `.env` - Your API keys
- `*-LOCAL.html` - Working files with keys
- `.DS_Store` - Mac system files

---

## 🚨 Important Safety Reminders

### ✅ ALWAYS Safe:
- Committing `ask-buddy-conversational 3.html` (has placeholder API key)
- Pushing to GitHub after checking `git status`
- Using `.env` for API keys
- Working in `*-LOCAL.html` files for testing

### ❌ NEVER Do:
- Commit `.env` file
- Commit `*-LOCAL.html` files
- Push without checking `git status` first
- Share API keys in screenshots or chat

### 🔒 If You Accidentally Expose a Key:
1. Regenerate the key immediately
2. Delete the repository
3. Create fresh repository
4. Tell Claude - I'll help fix it!

---

## 📝 How to Work with Claude

### Starting a New Session
```bash
cd ~/Desktop/Projects/Ask-Buddy
claude
```

Then say: *"I'm working on Ask Buddy. Can you read CLAUDE.md to understand the project?"*

### Requesting Features
Use the templates we created:

**For new features:**
```bash
cp FEATURE-REQUEST-TEMPLATE.md requests/active/feature-your-idea.md
open requests/active/feature-your-idea.md
# Fill it out, then tell Claude about it
```

**For design changes:**
```bash
cp DESIGN-CHANGE-TEMPLATE.md requests/active/design-your-change.md
open requests/active/design-your-change.md
# Fill it out, then tell Claude about it
```

### Best Practices When Talking to Claude:
1. **Be specific:** "Change the button color to #0051BA" vs "make it look better"
2. **Use the templates:** Reference FEATURE-REQUEST-TEMPLATE structure
3. **Test and report:** "I tested it, here's what happened..."
4. **Ask questions:** No such thing as a dumb question!
5. **Reference files:** "In ask-buddy-conversational-3.html, line 758..."

---

## 🎯 Common Workflows

### Making Changes to Ask Buddy

```bash
# 1. Navigate to project
cd ~/Desktop/Projects/Ask-Buddy

# 2. Open Claude
claude

# 3. Tell Claude what you want to change

# 4. Test the changes
open ask-buddy-conversational-3-LOCAL.html

# 5. If it works, save to GitHub
git add .
git commit -m "Describe your changes"
git push
```

### Before Client Meeting

```bash
# 1. Test the demo
cd ~/Desktop/Projects/Ask-Buddy
open ask-buddy-conversational-3-LOCAL.html

# 2. Test these scenarios:
# - Logo appears
# - Search from welcome screen works
# - "Find coffee shops" returns results
# - Content filter blocks "dispensaries"
# - City says "Valparaiso" everywhere

# 3. Have backup ready:
# - GitHub: https://github.com/BootsAgentAI/ask-buddy-v2
# - Local file path written down
```

### After Making Updates

```bash
# Save to GitHub
git add .
git commit -m "Updated feature X based on client feedback"
git push

# Verify it's on GitHub
open https://github.com/BootsAgentAI/ask-buddy-v2
```

---

## 🔑 Where Your API Keys Live

### Stored Safely (Never Committed):
- **File:** `.env`
- **Location:** `~/Desktop/Projects/Ask-Buddy/.env`
- **Contains:**
  - `CLAUDE_API_KEY=sk-ant-api03-...`
  - `GOOGLE_PLACES_API_KEY=AIzaSy...`

### How to View Them:
```bash
cd ~/Desktop/Projects/Ask-Buddy
cat .env
```

### How to Update Them:
```bash
open -e .env
# TextEdit will open, make changes, save
```

---

## 📚 Reference Documentation

### Project Docs (In Your Folder):
- **CLAUDE.md** - Project architecture and how to work with Claude
- **DEVELOPMENT-WORKFLOW.md** - How to request changes professionally
- **README.md** - Project overview and features
- **ASK-BUDDY-SETUP-GUIDE.md** - Original Voiceflow setup guide

### Online Resources:
- **GitHub Repo:** https://github.com/BootsAgentAI/ask-buddy-v2
- **Claude Code Docs:** https://docs.claude.com/claude-code
- **Git Basics:** https://rogerdudler.github.io/git-guide/
- **Terminal Cheat Sheet:** https://github.com/0nn0/terminal-mac-cheatsheet

---

## 🆘 Troubleshooting

### "Claude command not found"
**Solution:** Claude Code might not be in your PATH. Try:
- Reinstalling Claude Code
- Or use the web version: https://claude.ai/code

### "Permission denied" when running commands
**Solution:** Add `sudo` before command (it will ask for your Mac password)
```bash
sudo your-command-here
```

### "Git push asks for password every time"
**Solution:** Your token might not be saved. In Terminal:
```bash
git config --global credential.helper osxkeychain
```
Then push again and enter your token once.

### "I don't see my changes on GitHub"
**Solution:** Make sure you pushed:
```bash
git status
# If it says "Your branch is ahead", you need to push:
git push
```

### "Logo still broken"
**Solution:**
1. Check logo file exists: `ls assets/images/`
2. Open the working demo: `open ask-buddy-conversational-3-LOCAL.html`
3. Ask Claude for help!

### "I accidentally committed .env file!"
**Solution:**
1. STOP! Don't push if you haven't yet.
2. Tell Claude immediately - I'll help remove it from git history
3. Regenerate all API keys
4. If already pushed, delete repository and create fresh one

---

## 💡 Pro Tips

### Terminal Shortcuts:
- **Tab:** Auto-complete file/folder names
- **↑ (Up Arrow):** Recall last command
- **↓ (Down Arrow):** Go forward through command history
- **Ctrl + C:** Stop/cancel current command
- **Command + K:** Clear terminal screen
- **Command + T:** New tab
- **Command + W:** Close current tab

### Git Shortcuts:
```bash
# Create shortcut for common commands
git config --global alias.st status
git config --global alias.co commit
git config --global alias.br branch

# Now you can use:
git st  # instead of git status
```

### Finder Tips:
- **Command + Shift + G:** Go to folder by path
- Type: `~/Desktop/Projects/Ask-Buddy`
- Instant navigation!

---

## 🎉 Your Wins Today!

- ✅ Secured your project after being hacked
- ✅ Regenerated API keys safely
- ✅ Fixed Buddy logo everywhere
- ✅ Added critical welcome screen search
- ✅ Created professional documentation
- ✅ Pushed to GitHub successfully
- ✅ Ready for client meeting!

---

## 📞 Quick Reference Card

**Print this or keep it visible:**

```
PROJECT: Ask Buddy
LOCATION: ~/Desktop/Projects/Ask-Buddy
GITHUB: https://github.com/BootsAgentAI/ask-buddy-v2

DEMO: open ask-buddy-conversational-3-LOCAL.html
CLAUDE: cd ~/Desktop/Projects/Ask-Buddy && claude
SAVE: git add . && git commit -m "message" && git push

KEYS SAFE: .env (NEVER commit!)
KEYS GITHUB: Placeholder (YOUR_API_KEY_HERE)
```

---

## 🌟 Remember

**You're not "non-technical" - you're learning and building!**

Every developer starts here. The difference is you're doing it RIGHT:
- ✅ Using version control
- ✅ Protecting secrets
- ✅ Documenting your work
- ✅ Asking questions
- ✅ Building real products

**I'm always here to help. We're partners in this! 💙**

---

## 🚀 Next Time We Work Together

Just say:
> "Hey Claude! I'm back working on Ask Buddy. Can you read CLAUDE.md and DAMARA-QUICK-START.md to catch up?"

And I'll know exactly where we left off!

---

**Made with ❤️ by Claude Code**
**Session Date: November 7, 2025**
**Your AI Partner: Claude (Anthropic)**
