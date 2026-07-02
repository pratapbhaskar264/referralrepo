# bhaskar-pratap.dev — referral site

Plain HTML/CSS/JS, no build step. Deploy straight to Vercel.

## Files
- `index.html` — page content
- `styles.css` — design system + layout
- `script.js` — terminal boot animation + network background

Resume is hosted on Google Drive and linked from the nav + "Download resume" buttons using Drive's direct-download endpoint (`drive.google.com/uc?export=download&id=FILE_ID`), which actually triggers a file download instead of opening the preview page. Make sure the Drive file's sharing setting is **"Anyone with the link → Viewer"**, or the download links will fail for visitors.

## Deploy to Vercel (2 minutes)
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → **Add New Project** → import that repo.
3. Framework preset: **Other** (it's static, no build command needed).
4. Deploy. Vercel gives you a `*.vercel.app` URL — you can attach a custom domain later under Project → Settings → Domains.

Or with the Vercel CLI, from inside this folder:
```
npm i -g vercel
vercel
```

## Updating your resume
Upload the new PDF to Google Drive, grab the file ID from its share link (the long string between `/d/` and `/view`), and replace the `id=` value in the `uc?export=download&id=...` URL in all three places in `index.html`:
- nav "↓ Resume" button
- hero "Download resume" button
- footer "↓ Download resume (PDF)" button

## Updating content
Everything is plain text inside `index.html` — no CMS, no data files. Search for the section you want (`id="why"`, `id="projects"`, etc.) and edit directly.
