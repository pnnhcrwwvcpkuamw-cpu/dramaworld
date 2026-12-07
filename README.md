# DramaWorld — independent drama pages

## Files
- `index.html` — visual homepage and featured public playlist
- `catalog.html` — searchable and filterable drama catalogue
- `drama.html?id=1` — independent page for each catalogue entry
- `catalog.json` — catalogue data
- `app.js` and `styles.css` — site behavior and styling
- `about.html`, `privacy.html` — supporting pages

## Deploy
Upload **all files and folders** in this ZIP to the root of your GitHub Pages repository (the same level as `index.html`). Keep the filenames unchanged.

## Important playback limitation
Each title has its own DramaWorld URL. An individual video is embedded directly only when `verified_video_id` contains a confirmed public YouTube video ID and the uploader permits embedding. The current catalogue has no verified video IDs; for those entries the detail page clearly offers the official channel search instead of pretending an unrelated video is the selected drama.

The existing featured homepage playlist remains embedded. YouTube controls playback, ads, availability, sign-in prompts and embedding permissions.

The catalogue includes 100 rows, but some rows are genre discovery placeholders, not individually verified drama titles. Do not advertise all 100 as verified playable dramas until each entry has an exact verified video ID and permission to embed.

The language selector currently saves the selected language preference; full page translation is not yet implemented.
