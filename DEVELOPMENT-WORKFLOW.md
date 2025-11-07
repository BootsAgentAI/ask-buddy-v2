# Ask Buddy Development Workflow

This document explains how to effectively request changes, track progress, and work with Claude Code or other developers on Ask Buddy.

---

## Table of Contents
1. [How to Request Changes](#how-to-request-changes)
2. [Using Templates](#using-templates)
3. [Working with Claude Code](#working-with-claude-code)
4. [Client Requirements Process](#client-requirements-process)
5. [Testing & Feedback Loop](#testing--feedback-loop)
6. [Project Organization](#project-organization)

---

## How to Request Changes

### Quick Reference: When to Use Which Template

| What You Need | Use This Template | Example |
|--------------|-------------------|---------|
| **New capability** | `FEATURE-REQUEST-TEMPLATE.md` | "Add voice search" |
| **Visual/UI fix** | `DESIGN-CHANGE-TEMPLATE.md` | "Logo not showing" |
| **Design update** | `DESIGN-CHANGE-TEMPLATE.md` | "Change button color to blue" |
| **Bug report** | `DESIGN-CHANGE-TEMPLATE.md` | "Search breaks on mobile" |

---

## Using Templates

### Method 1: Copy Template to New File

```bash
# For a new feature request
cp FEATURE-REQUEST-TEMPLATE.md requests/feature-voice-search.md

# For a design change
cp DESIGN-CHANGE-TEMPLATE.md requests/design-fix-logo.md
```

Then edit the new file with your specific details.

### Method 2: Direct Communication with Claude Code

When working with Claude Code, you can reference the templates verbally:

**Good request example:**
> "I have a feature request. I want to add a 'Save Favorites' button so users can bookmark their favorite places. It should appear on each place card. High priority for the next client demo. See FEATURE-REQUEST-TEMPLATE.md for full structure."

**Even better - use the template structure:**
> **Feature:** Save Favorites
>
> **Problem:** Users can't remember great places they found
>
> **Solution:** Add heart icon button to each place card. Clicking saves to browser localStorage. Add "My Favorites" view to see saved places.
>
> **Priority:** High - client demo next week
>
> **Acceptance Criteria:**
> - Heart icon on each place card
> - Click to save/unsave
> - Persists across browser sessions
> - "My Favorites" button in header
> - Works on mobile and desktop

---

## Working with Claude Code

### Best Practices for Clear Communication

#### ✅ DO:

1. **Be specific about what you want to change:**
   - ❌ "The logo doesn't work"
   - ✅ "The Buddy logo in the chat header shows a broken image. It should display the logo from this URL: [paste URL]"

2. **Provide visual references:**
   - Attach screenshots
   - Share mockups or sketches
   - Link to examples you like

3. **Explain the 'why' behind changes:**
   - ❌ "Make the button bigger"
   - ✅ "Make the button bigger (60px height instead of 40px) because clients on mobile struggle to tap it"

4. **Set clear priorities:**
   - "This is critical for tomorrow's demo"
   - "This is a nice-to-have for version 2.0"

5. **Test incrementally:**
   - Request one change at a time
   - Test before moving to next change
   - Confirm it works before adding complexity

#### ❌ DON'T:

1. **Don't assume context:**
   - ❌ "Fix the button" (which button?)
   - ✅ "Fix the 'Send' button in the chat input area"

2. **Don't batch too many requests:**
   - Instead of 10 changes at once, do 2-3 and test
   - Easier to troubleshoot if something breaks

3. **Don't skip testing:**
   - Always test after changes
   - Report what works AND what doesn't

---

## Client Requirements Process

### Step 1: Gather Requirements
Use these questions when meeting with clients:

**Functional Requirements:**
- What should the chatbot do?
- What searches/categories are most important?
- Are there specific businesses to feature?
- What content should be blocked?

**Design Requirements:**
- Do you have brand colors? (Get hex codes)
- Do you have logos? (Get high-res files or URLs)
- Any specific fonts?
- Mobile vs desktop priority?

**Business Requirements:**
- Launch deadline?
- Expected user volume? (affects API costs)
- Budget for API usage?
- Integration needs? (embed on website, etc.)

### Step 2: Document Requirements
Create a new file: `requests/client-[client-name]-requirements.md`

```markdown
# Client: [Name]
**Date:** [Date]
**Deadline:** [Launch date]
**Contact:** [Name, email]

## Functional Requirements
- Feature 1
- Feature 2

## Design Requirements
- Brand colors: #123456, #789abc
- Logo: [URL or file path]

## Cities/Locations
- City 1: Lat/Long
- City 2: Lat/Long

## Blocked Content (if different from default)
- [Any additional restrictions]

## Success Metrics
- What defines success for this client?
```

### Step 3: Create Feature Tickets
Break down client requirements into individual feature requests:

```bash
# Example: Client wants multi-city support
cp FEATURE-REQUEST-TEMPLATE.md requests/feature-multi-city-selector.md
```

### Step 4: Prioritize & Execute
Work with Claude Code on highest priority items first.

---

## Testing & Feedback Loop

### After Each Change:

1. **Test the specific change:**
   ```bash
   # Refresh browser
   open "ask-buddy-conversational 3.html"
   ```

2. **Document the result:**
   - ✅ Works as expected
   - ⚠️ Partially works (explain)
   - ❌ Doesn't work (explain error)

3. **Request adjustments:**
   Use DESIGN-CHANGE-TEMPLATE.md if further refinement needed

### Testing Checklist:

Before declaring something "done," test:

- [ ] **Desktop browser** (Chrome, Safari, Firefox)
- [ ] **Mobile browser** (iPhone Safari, Android Chrome)
- [ ] **Search functionality** (try 3-5 different searches)
- [ ] **Content filtering** (try blocked keyword like "dispensary")
- [ ] **Error handling** (what happens with no results?)
- [ ] **API key working** (places show with images?)
- [ ] **Visual appearance** (matches design requirements?)

---

## Project Organization

### File Structure for Requests

```
Ask-Buddy/
├── requests/                           # All change requests
│   ├── active/                         # Currently working on
│   │   ├── feature-voice-search.md
│   │   └── design-fix-mobile-buttons.md
│   ├── completed/                      # Done and tested
│   │   └── feature-save-favorites.md
│   ├── backlog/                        # Future enhancements
│   │   └── feature-multi-language.md
│   └── client-[name]-requirements.md   # Client-specific needs
├── FEATURE-REQUEST-TEMPLATE.md
├── DESIGN-CHANGE-TEMPLATE.md
└── DEVELOPMENT-WORKFLOW.md             # This file
```

### Creating This Structure:

```bash
cd ~/Desktop/Projects/Ask-Buddy
mkdir -p requests/active requests/completed requests/backlog
```

---

## Communication Examples

### Example 1: Simple Design Fix

**You:**
> "The Buddy logo isn't showing up. I uploaded it to Google Cloud Storage and the URL is in Damara.txt. Can you update the HTML file to use that URL?"

**Claude Code will:**
1. Find the URL in Damara.txt
2. Locate logo references in HTML
3. Update the URLs
4. Ask you to test

**You confirm:**
> "Works perfectly! The logo now shows everywhere."

---

### Example 2: Client Feature Request

**You:**
> "I have a new client who needs Ask Buddy for Chicago. They want:
> - City name: Chicago
> - Coordinates: 41.8781, -87.6298
> - Brand color: #0051BA (Chicago Cubs blue)
> - Block content: Add 'gambling' and 'casino' to banned list
> - Welcome message: 'Welcome to the Windy City!'
>
> Priority: High - demo next Friday"

**Claude Code will:**
1. Update city configuration
2. Modify brand colors in CSS
3. Add to content filter
4. Update welcome message
5. Create a test version
6. Ask you to review

**You test and respond:**
> "Great! Two changes:
> 1. Welcome message should say 'Chicago' not 'Windy City'
> 2. The brand blue is too dark, can we lighten it by 20%?"

**Claude Code adjusts and asks you to test again**

---

### Example 3: Complex Feature Request

**You:**
> "Using the FEATURE-REQUEST-TEMPLATE structure:
>
> **Feature:** User Location Detection
>
> **Problem:** Users have to manually search within a city, but we want automatic detection
>
> **Solution:** Use browser geolocation API to detect user's location, then automatically set city and search radius
>
> **Priority:** Medium - would improve UX
>
> **Acceptance Criteria:**
> - On first visit, ask permission for location
> - If granted, detect city automatically
> - If denied, fall back to default city
> - User can manually change city anytime
> - Store preference in browser
>
> **Questions:**
> - How should we handle users between cities?
> - Should we let them manually override?"

**Claude Code will:**
1. Ask clarifying questions
2. Propose implementation approach
3. Show you a plan before coding
4. Implement incrementally
5. Test with you at each step

---

## Tips for Success

1. **Start small:** Perfect one feature before adding complexity
2. **Test often:** Catch issues early
3. **Document everything:** Future you will thank present you
4. **Use version control:** Commit working versions (we'll set up GitHub)
5. **Keep client communication separate:** Use dedicated files for each client
6. **Screenshot everything:** Visual evidence helps troubleshooting

---

## Quick Command Reference

```bash
# Open HTML demo for testing
open "ask-buddy-conversational 3.html"

# Create new feature request
cp FEATURE-REQUEST-TEMPLATE.md requests/active/feature-[name].md

# Create new design change request
cp DESIGN-CHANGE-TEMPLATE.md requests/active/design-[name].md

# Check git status
git status

# See what changed
git diff
```

---

## Getting Help

**When stuck, provide:**
1. What you're trying to do
2. What you expected
3. What actually happened
4. Screenshots or error messages
5. Which file/page is affected

**Example:**
> "I'm trying to change the button color to #0051BA in ask-buddy-conversational-3.html. I expected all buttons to turn blue, but only the Send button changed. The quick action buttons (Restaurants, Coffee, etc.) are still yellow. See attached screenshot."

This gives Claude Code (or any developer) exactly what's needed to help quickly.

---

## Next Steps

Now that you have this workflow:

1. ✅ Test the HTML demo with new logo
2. ✅ Document any issues using templates
3. Create the `requests/` folder structure
4. Start logging client requirements
5. Set up GitHub (we'll do this together safely)

**Let me know what you want to work on first!**
