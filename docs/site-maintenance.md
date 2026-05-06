# Site maintenance

Use this checklist before publishing PlayHirys static site updates.

## Pages

- Check `index.html`, `games.html`, `contributors.html`, `profile.html`, and
  `contact.html` after shared navigation changes.
- Keep wallet-related behavior in `js/wallet.js` tested on a fresh browser
  session.
- Verify CSS changes on both desktop and mobile widths.

## Content updates

- Keep game descriptions concise and link targets current.
- Add contributor or contact changes in the matching page instead of duplicating
  the same text across files.

## Deployment

Because this is a static site, a local browser pass is usually enough before
uploading the updated files.
