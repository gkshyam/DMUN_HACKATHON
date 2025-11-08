# Changes and Additions to DMUN Foundation Website

This document outlines all the changes made to the website across all milestones. Use this as a reference to understand what was modified and where to find the new features.

## New Files Created

### Authentication & User Management
- `src/context/AuthContext.jsx` - Handles user authentication, user management, and messaging system. Stores data in localStorage.
- `src/pages/ExecutivesLogin.jsx` - Login page for DMUN executives. Only accepts @dmun.org email addresses.
- `src/pages/ExecutivesDashboard.jsx` - Dashboard for executives with tabs for messages, user management, sending messages, and site rules management.

### Document Evaluation
- `src/pages/DocumentAssistant.jsx` - Document evaluation tool that analyzes MUN documents (Position Papers, Draft Resolutions, Working Papers, Op-Eds) and provides feedback with scoring.

### Executive Leadership
- `src/pages/ExecutiveLeadership.jsx` - Page showcasing the executive team with photos, names, titles, descriptions, and contact links.

### Site Orchestration
- `src/context/UserTypeContext.jsx` - Manages user type detection (delegate, parent, educator) and rule-based site customization.
- `src/components/UserTypeBanner.jsx` - Dynamic banner component that displays different messages based on user type.

### Documentation
- `MILESTONE1_ANALYSIS.md` - Analysis of the current website with recommendations and gaps identified.
- `TEST_COMMANDS.md` - Guide for running and testing the project locally.

## Modified Files

### Core Application
- `src/App.jsx` - Added AuthProvider and UserTypeProvider wrappers. Added routes for:
  - `/executives/login` - Executive login page
  - `/executives/dashboard` - Executive dashboard
  - `/document-assistant` - Document evaluation tool
  - `/executive-leadership` - Executive leadership page
  - Added UserTypeBanner component

### Footer Component
- `src/components/Footer.jsx` - Complete redesign:
  - Made more compact and professional
  - Reorganized into 3-column grid layout
  - Updated contact information to match requirements
  - Improved mobile responsiveness
  - Better visual hierarchy with section titles
  - Smaller logo size (80px instead of 100px)
  - Reduced padding and spacing throughout

### Menu Component
- `src/components/MenuDrawer.jsx` - Restructured menu:
  - Changed from 3 columns to 2 columns
  - Added section titles (About, Programs & Initiatives, Get Involved, Resources)
  - Reduced font sizes (from 2.5rem to 1.5rem for links)
  - Better organization with categories
  - Improved hover effects
  - Removed "Contact Us" from action buttons

### Search Functionality
- `src/pages/Newsroom.jsx` - Enhanced search:
  - Added semantic search with synonym matching
  - Implemented typo handling using Levenshtein distance algorithm
  - Added relevance scoring system
  - Results sorted by relevance
  - Better error messages when no results found

### Styling
- `src/App.css` - Added CSS class for banner support:
  - `.main-content.has-banner` - Adjusts padding when banner is visible

## What Each Milestone Changed

### Milestone 1: Case Study Analysis
**File Created:** `MILESTONE1_ANALYSIS.md`
- Analysis document with website review
- Identified gaps and areas for improvement
- Comparison with other MUN websites
- Recommendations for enhancements

**Where to see:** Just read the analysis document in the root directory.

### Milestone 2: Footer Enhancement
**File Modified:** `src/components/Footer.jsx`
- Complete footer redesign
- More compact layout
- Better organization

**Where to see:** Scroll to the bottom of any page on the website. The footer now has:
- Smaller logo
- Organized contact section
- Quick links section
- Social media icons
- All content preserved but better organized

### Milestone 3a: Menu Layout Restructuring
**File Modified:** `src/components/MenuDrawer.jsx`
- Menu organized into categories
- Smaller font sizes
- Section titles added

**Where to see:** Click the "Menu" button in the top right of the header. You'll see:
- Menu items organized under section titles
- Smaller, less overwhelming layout
- Better visual hierarchy

### Milestone 3b: Executives Login System
**Files Created:**
- `src/context/AuthContext.jsx`
- `src/pages/ExecutivesLogin.jsx`
- `src/pages/ExecutivesDashboard.jsx`

**File Modified:** `src/App.jsx` (added routes)

**Where to see:**
1. Navigate to: `http://localhost:5173/executives/login`
2. Login with any of these test accounts:
   - `jaewon.choi@dmun.org` (Lead - can do everything)
   - `harshan.mv@dmun.org` (Co-Lead - can send messages, view users)
   - `ishaan.bajaj@dmun.org` (User - can only view messages)
3. After login, you'll see the dashboard with tabs for:
   - Messages
   - User Management (Lead only)
   - Send Message (Lead and Co-Lead)
   - Site Rules (Lead only)

**Features to test:**
- Lead can add new users
- Lead can assign Co-Lead role
- Lead and Co-Lead can send messages
- Users can view messages and respond with buttons

### Milestone 4: Document Draft Assistant
**File Created:** `src/pages/DocumentAssistant.jsx`

**File Modified:** `src/App.jsx` (added route)

**Where to see:**
1. Navigate to: `http://localhost:5173/document-assistant`
2. Select a document type (Position Paper, Draft Resolution, Working Paper, or Op-Ed)
3. Upload a file (PDF, DOC, DOCX, or TXT)
4. Click "Evaluate Document"
5. View the score and feedback

**Features:**
- Evaluates documents based on MUN ROP rules
- Provides constructive feedback
- Scores out of 100
- Handles multiple file formats
- Shows evaluation criteria

### Milestone 5: Executive Leadership Page
**File Created:** `src/pages/ExecutiveLeadership.jsx`

**File Modified:** `src/App.jsx` (added route)

**Where to see:**
1. Navigate to: `http://localhost:5173/executive-leadership`
2. View executive team profiles with:
   - Photos
   - Names and titles
   - Descriptions
   - Contact links (LinkedIn, Email)

**Note:** The page uses placeholder images. Make sure the image files exist in the public folder or update the image paths.

### Milestone 6: Search Enhancement
**File Modified:** `src/pages/Newsroom.jsx`

**Where to see:**
1. Use the search bar in the header (top right)
2. Try searching with:
   - Semantic terms: "program" (will find "programs", "initiatives")
   - Typos: "progrm" (will still find "program")
   - Related terms: "news" (will find "articles", "updates")
3. Results are ranked by relevance

**Features:**
- Semantic understanding
- Typo correction
- Relevance scoring
- Better result ranking

### Milestone 7: Rule-Based Site Orchestration
**Files Created:**
- `src/context/UserTypeContext.jsx`
- `src/components/UserTypeBanner.jsx`

**Files Modified:**
- `src/App.jsx` (added UserTypeProvider and UserTypeBanner)
- `src/pages/ExecutivesDashboard.jsx` (added Site Rules tab)

**Where to see:**
1. Login as Lead: `http://localhost:5173/executives/login` (use `jaewon.choi@dmun.org`)
2. Go to Dashboard → Site Rules tab
3. View or modify rules for different user types
4. Rules control:
   - Banner messages for different user types
   - Content modifications
   - Dynamic layout changes

**How it works:**
- System detects user type (delegate, parent, educator)
- Shows different banners based on user type
- Lead can upload JSON rules to customize the experience
- Banners appear below the header when rules are active

**To test banners:**
- The system auto-detects user type based on navigation
- Or you can manually set user type in localStorage
- Different banners show for delegates, parents, and educators

## How to Access Everything

### Running the Project
```bash
npm install
npm run dev
```

### Key URLs to Test
- Home: `http://localhost:5173/`
- Executives Login: `http://localhost:5173/executives/login`
- Executives Dashboard: `http://localhost:5173/executives/dashboard`
- Document Assistant: `http://localhost:5173/document-assistant`
- Executive Leadership: `http://localhost:5173/executive-leadership`
- Newsroom (with search): `http://localhost:5173/newsroom`

### Test Accounts
All passwords are optional (simplified auth for demo):
- Lead: `jaewon.choi@dmun.org`
- Co-Lead: `harshan.mv@dmun.org`
- User: `ishaan.bajaj@dmun.org`

### Quick Test Checklist
1. ✅ Footer - Scroll to bottom of any page
2. ✅ Menu - Click Menu button in header
3. ✅ Login - Go to `/executives/login`
4. ✅ Dashboard - Login and explore tabs
5. ✅ Document Assistant - Go to `/document-assistant`
6. ✅ Leadership Page - Go to `/executive-leadership`
7. ✅ Search - Use search bar in header
8. ✅ Rules - Login as Lead → Site Rules tab

## Technical Notes

- All data stored in localStorage (no backend required)
- Authentication is simplified for demo purposes
- Document evaluation works best with text files
- Search uses client-side semantic matching
- Rules are stored in localStorage and can be exported/imported as JSON
- User type detection is automatic but can be manually set

## File Structure Summary

```
src/
├── components/
│   ├── Footer.jsx (MODIFIED)
│   ├── MenuDrawer.jsx (MODIFIED)
│   └── UserTypeBanner.jsx (NEW)
├── context/
│   ├── AuthContext.jsx (NEW)
│   └── UserTypeContext.jsx (NEW)
├── pages/
│   ├── ExecutivesLogin.jsx (NEW)
│   ├── ExecutivesDashboard.jsx (NEW)
│   ├── DocumentAssistant.jsx (NEW)
│   ├── ExecutiveLeadership.jsx (NEW)
│   └── Newsroom.jsx (MODIFIED)
├── App.jsx (MODIFIED)
└── App.css (MODIFIED)
```

All changes maintain the existing code structure and style. No comments were added to the code as requested.

