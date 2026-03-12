# Deployment and Fix Plan

1. **Fix hydration error** - Add client mount guard in `app/page.js` to ensure content only renders on client.
2. **Address Vercel build issues**
   - Escape apostrophe in header text.
   - Remove custom font import from page and move to `next/font` in layout.
3. **Configure fonts correctly** - Use `next/font/google` in `app/layout.js` and remove manual `<link>` tag.
4. **Deploy to Vercel** - Ensure `next build` succeeds locally before pushing.
5. **Documentation** - Update README/DEPLOY with any notes about hydration guard or font handling.
