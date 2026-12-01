# Profile assets

## Profile photograph

The Home page hero avatar uses `/images/profile.jpg` automatically.

1. Save your photograph as `public/images/profile.jpg` (JPG, ideally square, at least 600 × 600 px).
2. No code changes are needed. The hero avatar applies `object-fit: cover` and centred positioning.

Until that file exists, the hero avatar shows a clean avatar icon with no broken-image icon.

## CV

No CV file is present yet, so the Download CV button is hidden.

1. Save your CV as `public/documents/Desire-Chimtsitsi-CV.pdf`.
2. In `src/data/profile.js`, set `cvPath` to `/documents/Desire-Chimtsitsi-CV.pdf`.

The Download CV button appears only after `cvPath` is set to a real file path.
