# Ankit Kumar

Use Node 24 and npm ci, then npm run dev. Open http://localhost:3000.

## Editing
- Update project links, milestones, and SunGrid stages in src/data.ts.
- Edit the introduction, award and personal story in src/app/page.tsx.
- Navigation and motion live in src/interactive.tsx. Edit responsive styling in src/app/style.css.
- Replace only sanitized images in public. Keep source materials in the ignored assets folder.
- Set SITE_URL to the final origin without a trailing slash before a public build. Check social.jpg and the metadata in src/app/layout.tsx.

## Verification
Run npm run lint, npm run typecheck and npm run build. Check keyboard and reduced motion behavior, then inspect the responsive layout from 320 to 1920 pixels. The local testing script assets/check.cjs uses an installed Chrome and a server on port 3000.

Edit featured recognitions and the current project in src/recognition.tsx. Image captions and sizes live in src/evidence.tsx. See ASSET_CREDITS.md for provenance and assets/CONTENT_AUDIT.md for the private editorial review.
