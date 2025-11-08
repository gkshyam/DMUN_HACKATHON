# Test Commands for DMUN Foundation Project

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Atharvsingh112/DMUN-Foundation.git
cd DMUN-Foundation
```

2. Install dependencies:
```bash
npm install
```

## Running the Project Locally

### Development Server
```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port).

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Testing All Milestones

### Milestone 1: Case Study Analysis
- Review the analysis document: `MILESTONE1_ANALYSIS.md`

### Milestone 2: Footer Enhancement
- Navigate to any page and scroll to the bottom
- Verify the footer is compact, professional, and responsive
- Check all links and contact information are preserved

### Milestone 3a: Menu Layout Restructuring
- Click the "Menu" button in the header
- Verify the menu is organized into categories with section titles
- Check that menu items are smaller and less overwhelming

### Milestone 3b: Executives Login
- Navigate to: `http://localhost:5173/executives/login`
- Test login with:
  - Email: `jaewon.choi@dmun.org` (Lead)
  - Email: `harshan.mv@dmun.org` (Co-Lead)
  - Email: `ishaan.bajaj@dmun.org` (User)
- Verify email validation (only @dmun.org allowed)
- Test user management (Lead only)
- Test Co-Lead assignment (Lead only)
- Test messaging system (Lead and Co-Lead can send, Users can view)

### Milestone 4: Document Assistant
- Navigate to: `http://localhost:5173/document-assistant`
- Upload a document (PDF, DOC, DOCX, or TXT)
- Select document type (Position Paper, Draft Resolution, Working Paper, Op-Ed)
- Verify evaluation and feedback
- Check scoring system

### Milestone 5: Executive Leadership
- Navigate to: `http://localhost:5173/executive-leadership`
- Verify staff profiles with photos, names, titles, and descriptions
- Check links to LinkedIn and email

### Milestone 6: Search Enhancement
- Use the search bar in the header
- Test semantic search (e.g., search "program" should find "programs", "initiatives")
- Test typo handling (e.g., "progrm" should find "program")
- Verify results are ranked by relevance

### Milestone 7: Rule-Based Site Orchestration
- Login as Lead: `http://localhost:5173/executives/login`
- Navigate to Dashboard > Site Rules tab
- Upload/modify rules for different user types
- Test banner display based on user type
- Verify dynamic content changes

## Default Test Accounts

### Lead (Full Access)
- Email: `jaewon.choi@dmun.org`
- Can: Add users, assign Co-Lead, send messages, manage rules

### Co-Lead (Limited Admin)
- Email: `harshan.mv@dmun.org`
- Can: Send messages, view users (cannot add users or assign Co-Lead)

### User (View Only)
- Email: `ishaan.bajaj@dmun.org`
- Can: View messages, respond with buttons (Yes/No/Maybe/Discussion Needed)

## Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically use the next available port.

### Build Errors
```bash
npm run build
```
Check the console for specific error messages.

### Missing Dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

## Project Structure

```
DMUN-Foundation/
├── src/
│   ├── components/        # Reusable components
│   ├── pages/            # Page components
│   ├── context/          # React contexts (Auth, UserType)
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
├── public/               # Static assets
├── package.json          # Dependencies
└── vite.config.js        # Vite configuration
```

## Key Features Implemented

1. ✅ Professional footer redesign
2. ✅ Restructured menu layout
3. ✅ Executives login with user management
4. ✅ Document evaluation assistant
5. ✅ Executive leadership page
6. ✅ Enhanced semantic search
7. ✅ Rule-based site orchestration

## Notes

- All data is stored in localStorage (for demo purposes)
- Authentication is simplified (no backend required)
- Document evaluation works best with text files
- Search uses semantic matching and typo correction
- Rules can be uploaded as JSON by the Lead

