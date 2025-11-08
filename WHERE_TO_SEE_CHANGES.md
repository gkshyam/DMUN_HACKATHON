# Where to See Changes - Milestone by Milestone

Quick reference guide for finding and testing each milestone's changes.

## Milestone 1: Case Study Analysis
**Location:** Root directory file
- Open `MILESTONE1_ANALYSIS.md` in the project root
- This is a documentation file, not a code change
- Contains analysis, gaps identified, and recommendations

## Milestone 2: Footer Enhancement
**Location:** Bottom of every page
**How to see:**
1. Go to any page (home, about, programs, etc.)
2. Scroll all the way to the bottom
3. You'll see the redesigned footer with:
   - Compact 3-column layout
   - Organized contact information
   - Quick links section
   - Social media icons
   - Smaller logo (80px)

**What changed:**
- More professional appearance
- Better spacing and organization
- Updated contact info format
- Improved mobile responsiveness

## Milestone 3a: Menu Layout Restructuring
**Location:** Header menu button
**How to see:**
1. Click the "Menu" button in the top right of the header
2. The full-page menu will open showing:
   - Organized sections with titles:
     * About
     * Programs & Initiatives
     * Get Involved
     * Resources
   - Smaller font sizes (less overwhelming)
   - Better visual hierarchy
   - Hover effects on links

**What changed:**
- Menu items grouped into logical categories
- Reduced font size from 2.5rem to 1.5rem
- Added section titles for organization
- Changed from 3 columns to 2 columns

## Milestone 3b: Executives Login System
**Location:** Separate pages
**How to access:**
1. **Login Page:** Navigate to `http://localhost:5173/executives/login`
   - Try logging in with:
     * `jaewon.choi@dmun.org` (Lead)
     * `harshan.mv@dmun.org` (Co-Lead)
     * `ishaan.bajaj@dmun.org` (User)
   - Only @dmun.org emails are accepted

2. **Dashboard:** After login, you'll be redirected to `/executives/dashboard`
   - **Messages Tab:** View all messages
   - **User Management Tab (Lead only):** Add new users, assign Co-Lead
   - **Send Message Tab (Lead/Co-Lead):** Send messages to users
   - **Site Rules Tab (Lead only):** Upload and manage site rules

**What to test:**
- Login with different roles
- Lead: Add a new user, assign Co-Lead role
- Lead/Co-Lead: Send a message
- User: View messages, use response buttons

## Milestone 4: Document Draft Assistant
**Location:** Dedicated page
**How to access:**
1. Navigate to `http://localhost:5173/document-assistant`
2. Select document type:
   - Position Paper
   - Draft Resolution
   - Working Paper
   - Op-Ed
3. Upload a file (PDF, DOC, DOCX, or TXT)
4. Click "Evaluate Document"
5. View results:
   - Score out of 100
   - Detailed feedback
   - Evaluation criteria

**What it does:**
- Analyzes document structure
- Checks for required elements
- Provides constructive feedback
- Scores based on MUN ROP rules

## Milestone 5: Executive Leadership Page
**Location:** Dedicated page
**How to access:**
1. Navigate to `http://localhost:5173/executive-leadership`
2. View executive team:
   - Jaewon Choi - Founder & Executive Director
   - Harshan M V - Deputy Executive Director
   - Ishaan Bajaj - Programs Associate
3. Each profile shows:
   - Photo
   - Name and title
   - Description
   - Contact links (LinkedIn, Email)

**Note:** Make sure image files exist in public folder or update paths in the code.

## Milestone 6: Search Enhancement
**Location:** Header search bar
**How to test:**
1. Look for the search icon/button in the top right header
2. Click it to open the search input
3. Try these searches:
   - **Semantic:** Type "program" - finds "programs", "initiatives"
   - **Typo:** Type "progrm" - still finds "program"
   - **Related:** Type "news" - finds "articles", "updates", "press releases"
4. Press Enter to see results
5. Results are ranked by relevance

**What changed:**
- Semantic understanding (finds related terms)
- Typo correction (handles misspellings)
- Relevance scoring (best matches first)
- Better result presentation

**Test it on:** Any page, then navigate to newsroom to see search results.

## Milestone 7: Rule-Based Site Orchestration
**Location:** Multiple places
**How to see:**

1. **Banner (if rules are active):**
   - Appears below the header on all pages
   - Different messages for different user types:
     * Delegates: Conference registration banners
     * Parents: Educational content banners
     * Educators: Resource banners

2. **Rule Management:**
   - Login as Lead: `http://localhost:5173/executives/login`
   - Go to Dashboard → **Site Rules** tab
   - View current rules (JSON format)
   - Modify and upload new rules
   - Rules control banners and content modifications

**How it works:**
- System auto-detects user type based on navigation patterns
- Or manually set in localStorage: `localStorage.setItem('dmun_user_type', 'delegate')`
- Banners show/hide based on rules
- Lead can customize rules via dashboard

**To test banners:**
- Set user type in browser console:
  ```javascript
  localStorage.setItem('dmun_user_type', 'delegate') // or 'parent' or 'educator'
  ```
- Refresh page to see banner
- Different user types show different banners

## Quick Access URLs

When running `npm run dev`, access these URLs:

```
http://localhost:5173/                              - Home page
http://localhost:5173/executives/login              - Login page
http://localhost:5173/executives/dashboard          - Dashboard (after login)
http://localhost:5173/document-assistant            - Document evaluator
http://localhost:5173/executive-leadership         - Leadership page
http://localhost:5173/newsroom                      - Newsroom (with search)
```

## Visual Changes Summary

**Footer:** Scroll to bottom → See compact, organized footer
**Menu:** Click Menu button → See categorized menu
**Login:** Go to /executives/login → See login form
**Dashboard:** Login → See tabs for messages, users, rules
**Document Tool:** Go to /document-assistant → Upload and evaluate
**Leadership:** Go to /executive-leadership → See team profiles
**Search:** Use header search → See semantic results
**Banners:** Set user type → See dynamic banners

## Testing Order Recommendation

1. Start with visual changes (Footer, Menu) - easiest to see
2. Test Login system (Milestone 3b)
3. Try Document Assistant (Milestone 4)
4. Check Leadership page (Milestone 5)
5. Test Search (Milestone 6)
6. Configure Rules (Milestone 7)

All changes are live and functional. No backend setup required - everything uses localStorage for demo purposes.

