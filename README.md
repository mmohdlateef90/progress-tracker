# Lateef's Progress Tracker

A modern, dark-themed progress tracker application built with Next.js and React. Track your learning, projects, tools, and client work with an intuitive interface. All data is stored locally using browser localStorage.

## Features

- **Categorized Tracking**: Organize entries into Skills & Techniques, Projects, Tools & Software, and Client Work
- **Status Management**: Track progress with In Progress, Done, and On Hold statuses
- **Statistics Dashboard**: View total entries, completion percentage, and status breakdown
- **Smart Filtering**: Filter by category and status
- **Dark Theme**: Modern, eye-friendly dark interface with custom typography
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Local Storage**: All data persists in your browser - no backend required

## Tech Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Storage**: Browser localStorage
- **Styling**: CSS-in-JS (inline styles)
- **Fonts**: DM Mono, Syne from Google Fonts (loaded with `next/font` in layout)

> **Note:** the main page uses a client-side mount guard (`mounted` state) to avoid hydration mismatches since it reads from `localStorage`. This keeps SSR and client markup identical until the component mounts.


## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or download** this repository
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Production Build

To create an optimized production build:

```bash
npm run build
npm start
```

## Deployment to Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. Follow the prompts and your app will be live in seconds!

### Option 2: Deploy via GitHub

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/progress-tracker.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

### Option 3: Deploy via Vercel Web UI

1. Go to [vercel.com](https://vercel.com) and sign up/log in
2. Click "New Project"
3. Upload the project folder directly
4. Click "Deploy"

## How to Use

### Adding Entries
1. Click the **"+ New Entry"** button
2. Fill in:
   - **Title**: What you learned or worked on
   - **Category**: Select from Skills, Projects, Tools, or Client Work
   - **Status**: Choose In Progress, Done, or On Hold
   - **Notes**: Describe what you learned
   - **Outcome**: Document the result or takeaway

3. Click **"Add Entry"** to save

### Editing Entries
1. Click **"Edit"** on any entry card
2. Modify the information
3. Click **"Save Changes"**

### Deleting Entries
1. Click **"Delete"** on any entry card
2. The entry will be removed with a smooth animation

### Filtering
- Use category filters to view specific types of entries
- Use status filters to focus on In Progress, Done, or On Hold items
- Combine filters for more refined views

## Data & Privacy

- **All data is stored locally** in your browser's localStorage
- No data is sent to any server
- Data persists across browser sessions
- To export data: Open browser DevTools → Console → `JSON.stringify(JSON.parse(localStorage.getItem('tracker-entries')))`
- To clear all data: Open browser DevTools → Storage → localStorage → Delete all

## Browser Support

Works on all modern browsers that support:
- ES6+
- localStorage API
- CSS Grid and Flexbox

## Project Structure

```
progress-tracker/
├── app/
│   ├── layout.js          # Root layout with metadata
│   └── page.js            # Main tracker component
├── package.json           # Dependencies
├── next.config.js         # Next.js configuration
├── jsconfig.json          # Path aliases
├── vercel.json            # Vercel deployment config
└── .gitignore            # Git ignore rules
```

## Environment Variables

Currently, this project doesn't require any environment variables. It works completely client-side with localStorage.

## Performance

- **Lightweight**: Minimal dependencies
- **Fast**: Instant local operations
- **Optimized**: Next.js automatic optimization

## License

MIT

## Support

For issues or questions:
1. Check the browser console for error messages
2. Verify localStorage is enabled in your browser
3. Try clearing browser cache if experiencing issues

---

Built with ❤️ for tracking growth and progress.
