# Quick Reference

## Start Development
```bash
npm install
npm run dev
# Visit http://localhost:3000
```

## Deploy to Vercel
```bash
# Option 1: Using CLI
npm install -g vercel
vercel

# Option 2: Via GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/progress-tracker.git
git push -u origin main
# Then visit vercel.com and import the repo
```

## Build for Production
```bash
npm run build
npm start
```

## File Locations

| File | Purpose |
|------|---------|
| `app/page.js` | Main tracker component |
| `app/layout.js` | App layout & metadata |
| `package.json` | Dependencies & scripts |
| `vercel.json` | Vercel deployment config |
| `public/favicon.svg` | App icon |

## Important Notes

✨ **All data is stored locally** - No backend needed
🚀 **Ready to deploy** - Works on Vercel out of the box
📱 **Fully responsive** - Looks great on all devices
🎨 **Dark theme** - Modern, eye-friendly design
⚡ **Lightning fast** - No external dependencies slowing it down

## Environment

- **Node.js**: 18 or higher
- **Package Manager**: npm or yarn
- **Browser**: Any modern browser

## Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [React Hooks Documentation](https://react.dev/reference/react/hooks)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

---

**Questions?** See README.md or GETTING_STARTED.md
