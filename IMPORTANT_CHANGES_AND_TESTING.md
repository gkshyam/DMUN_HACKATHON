# Important Changes & Testing Guide

## 🔑 Login Credentials

**All passwords are optional** (simplified auth for demo - just enter any password or leave blank)

### Test Accounts:
1. **Lead (Full Access)**
   - Email: `jaewon.choi@dmun.org`
   - Can: Add users, assign Co-Lead, send messages, manage site rules

2. **Co-Lead (Limited Admin)**
   - Email: `harshan.mv@dmun.org`
   - Can: Send messages, view users (cannot add users or assign Co-Lead)

3. **User (View Only)**
   - Email: `ishaan.bajaj@dmun.org`
   - Can: View messages, respond with buttons (Yes/No/Maybe/Discussion Needed)

## ⚠️ Important Changes Made

### 1. Footer Redesign (Milestone 2)
**File Changed:** `src/components/Footer.jsx`
- Made footer more compact and professional
- Reorganized into 3 columns
- Updated contact info format
- **Where to see:** Scroll to bottom of any page

### 2. Menu Restructuring (Milestone 3a)
**File Changed:** `src/components/MenuDrawer.jsx`
- Organized menu into categories with section titles
- Reduced font sizes (less overwhelming)
- Changed from 3 columns to 2 columns
- **Where to see:** Click "Menu" button in header

### 3. Executives Login System (Milestone 3b)
**New Files:**
- `src/context/AuthContext.jsx`
- `src/pages/ExecutivesLogin.jsx`
- `src/pages/ExecutivesDashboard.jsx`
- **Where to see:** `/executives/login` and `/executives/dashboard`

### 4. Document Assistant (Milestone 4)
**New File:** `src/pages/DocumentAssistant.jsx`
- **Where to see:** `/document-assistant`
- Upload documents and get evaluation feedback

### 5. Executive Leadership Page (Milestone 5)
**New File:** `src/pages/ExecutiveLeadership.jsx`
- **Where to see:** `/executive-leadership`
- Shows team profiles with photos and links

### 6. Search Enhancement (Milestone 6)
**File Changed:** `src/pages/Newsroom.jsx`
- Added semantic search and typo handling
- **Where to see:** Use search bar in header

### 7. Rule-Based Site Orchestration (Milestone 7)
**New Files:**
- `src/context/UserTypeContext.jsx`
- `src/components/UserTypeBanner.jsx`
- **Where to see:** Login as Lead → Dashboard → Site Rules tab

## 🧪 How to Test Each Milestone

### Setup First
```bash
npm install
npm run dev
```
Server starts at: `http://localhost:5173`

---

### Milestone 1: Case Study Analysis
**What:** Documentation only
**How to test:**
- Open `MILESTONE1_ANALYSIS.md` in root directory
- Read the analysis document
- **No code changes to test**

---

### Milestone 2: Footer Enhancement
**What:** Footer redesign
**How to test:**
1. Go to any page (home, about, programs, etc.)
2. Scroll all the way to the bottom
3. **Check:**
   - Footer is more compact
   - 3-column layout (Logo, Contact, Quick Links)
   - Contact info matches requirements
   - Mobile responsive

**Expected:** Professional, organized footer with all content preserved

---

### Milestone 3a: Menu Layout Restructuring
**What:** Menu reorganization
**How to test:**
1. Click "Menu" button in top right of header
2. **Check:**
   - Menu has section titles (About, Programs & Initiatives, Get Involved, Resources)
   - Font sizes are smaller (less overwhelming)
   - Better organization
   - Hover effects work

**Expected:** Organized menu with categories, easier to navigate

---

### Milestone 3b: Executives Login System
**What:** Login page with user management
**How to test:**

**Step 1: Login**
1. Go to: `http://localhost:5173/executives/login`
2. Try logging in with:
   - `jaewon.choi@dmun.org` (any password)
   - `harshan.mv@dmun.org` (any password)
   - `ishaan.bajaj@dmun.org` (any password)
3. **Check:** Only @dmun.org emails are accepted

**Step 2: Test as Lead (jaewon.choi@dmun.org)**
1. After login, you'll see dashboard
2. **Messages Tab:**
   - View all messages
   - Can send messages
3. **User Management Tab:**
   - Add new user (name, email@dmun.org, title)
   - Assign Co-Lead role to users
4. **Send Message Tab:**
   - Send messages to all users or specific user
5. **Site Rules Tab:**
   - View current rules (JSON)
   - Upload/modify rules

**Step 3: Test as Co-Lead (harshan.mv@dmun.org)**
1. Login and check dashboard
2. **Can do:**
   - View messages
   - Send messages
   - View users (but cannot add users)
3. **Cannot do:**
   - Add users
   - Assign Co-Lead
   - Manage site rules

**Step 4: Test as User (ishaan.bajaj@dmun.org)**
1. Login and check dashboard
2. **Can do:**
   - View messages
   - Respond with buttons (Yes/No/Maybe/Discussion Needed)
3. **Cannot do:**
   - Send messages
   - View user management
   - Access site rules

**Expected:** Role-based access control working correctly

---

### Milestone 4: Document Draft Assistant
**What:** Document evaluation tool
**How to test:**
1. Go to: `http://localhost:5173/document-assistant`
2. Select document type:
   - Position Paper
   - Draft Resolution
   - Working Paper
   - Op-Ed
3. Upload a file:
   - PDF, DOC, DOCX, or TXT
   - Or paste text manually if file upload doesn't work
4. Click "Evaluate Document"
5. **Check:**
   - Score out of 100
   - Detailed feedback (positive, warnings, errors)
   - Evaluation criteria shown
   - Feedback is constructive

**Expected:** Document evaluated with score and feedback based on MUN ROP rules

---

### Milestone 5: Executive Leadership Page
**What:** Team profiles page
**How to test:**
1. Go to: `http://localhost:5173/executive-leadership`
2. **Check:**
   - Team member cards displayed
   - Photos, names, titles visible
   - Descriptions shown
   - Contact links (LinkedIn, Email) work
   - Responsive layout

**Note:** If images don't load, check that image files exist in `public/` folder:
- `jaewon-picture.jpg`
- `atharv-singh-professional.jpeg` (or update path)
- `jacob-picture.jpg` (or update path)

**Expected:** Professional team showcase page

---

### Milestone 6: Search Enhancement
**What:** Semantic search with typo handling
**How to test:**
1. Use search bar in header (top right)
2. Click search icon to open input
3. Try these searches:

**Test 1: Semantic Search**
- Search: "program"
- **Expected:** Finds "programs", "initiatives", related content

**Test 2: Typo Handling**
- Search: "progrm" (typo)
- **Expected:** Still finds "program" results

**Test 3: Related Terms**
- Search: "news"
- **Expected:** Finds "articles", "updates", "press releases"

**Test 4: Exact Match**
- Search: "advocacy"
- **Expected:** Finds advocacy-related pages and content

4. Press Enter to see results
5. **Check:**
   - Results are ranked by relevance
   - Typo handling works
   - Semantic matching works
   - Results show title and path

**Expected:** Smart search that understands intent and handles typos

---

### Milestone 7: Rule-Based Site Orchestration
**What:** Dynamic layout based on user type
**How to test:**

**Step 1: Set User Type**
Open browser console (F12) and run:
```javascript
// For delegate
localStorage.setItem('dmun_user_type', 'delegate')

// For parent
localStorage.setItem('dmun_user_type', 'parent')

// For educator
localStorage.setItem('dmun_user_type', 'educator')
```
Then refresh the page

**Step 2: Check Banners**
1. After setting user type, refresh page
2. **Check:**
   - Banner appears below header (if rules are active)
   - Different messages for different user types:
     * Delegate: Conference registration banner
     * Parent: Educational content banner
     * Educator: Resource banner
3. Click "×" to dismiss banner

**Step 3: Manage Rules (Lead Only)**
1. Login as Lead: `jaewon.choi@dmun.org`
2. Go to Dashboard → **Site Rules** tab
3. **Check:**
   - Current rules displayed (JSON format)
   - Can modify rules
   - Can upload new rules
4. Example rule format:
```json
[
  {
    "userType": "delegate",
    "banner": {
      "show": true,
      "text": "Register for our next conference!",
      "link": "/programs",
      "color": "#44b8f3"
    },
    "content": {
      "modifyWording": false
    }
  }
]
```

**Expected:** Different banners/content based on user type, rules manageable by Lead

---

## 📋 Quick Test Checklist

Run through this checklist to verify everything works:

- [ ] Footer looks professional and compact (scroll to bottom)
- [ ] Menu is organized with categories (click Menu button)
- [ ] Can login with @dmun.org emails only
- [ ] Lead can add users and assign Co-Lead
- [ ] Co-Lead can send messages but not add users
- [ ] User can only view messages
- [ ] Document assistant evaluates documents
- [ ] Leadership page shows team profiles
- [ ] Search handles typos and semantic matching
- [ ] Banners appear based on user type
- [ ] Lead can manage site rules

## 🚨 Important Notes

1. **No Backend Required:** Everything uses localStorage for demo
2. **Passwords Optional:** Just enter email, password can be anything
3. **Image Paths:** Update image paths in ExecutiveLeadership.jsx if images don't load
4. **File Upload:** Document assistant works best with text files
5. **User Type:** Set manually in console for testing banners

## 🔗 Quick Access URLs

```
http://localhost:5173/                              - Home
http://localhost:5173/executives/login              - Login
http://localhost:5173/executives/dashboard          - Dashboard (after login)
http://localhost:5173/document-assistant            - Document tool
http://localhost:5173/executive-leadership         - Leadership page
http://localhost:5173/newsroom                      - Newsroom (with search)
```

## 🐛 Troubleshooting

**Login not working?**
- Make sure email ends with @dmun.org
- Check browser console for errors

**Banners not showing?**
- Set user type in localStorage (see Milestone 7 testing)
- Check that rules exist in localStorage

**Document upload not working?**
- Try pasting text manually
- Check file format (PDF/DOC/DOCX/TXT)

**Images not loading?**
- Check image paths in ExecutiveLeadership.jsx
- Make sure image files exist in public/ folder

