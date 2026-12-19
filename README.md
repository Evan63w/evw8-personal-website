# Evan Waite's Personal Website 
My own website - in progress!

## GitHub Pages Deployment

## Local Development

To run the portal locally:

```bash
# Using Python 3
python3 -m http.server 8000

# Then open http://localhost:8000 in your browser
```

Or simply open `index.html` in your browser (though a local server is recommended to avoid CORS issues).

The Contact Me tab links to GitHub, LinkedIn, and email. These details are public
when the website is published.

The Projects tab highlights selected repositories. Edit the `projects` list in
`app.js` to update its descriptions and links.

## VGC tracker

The VGC Tracker is available from the navigation bar. Its initial results come from
[`vgc/results.json`](vgc/results.json), which is public along with this repository.
To publish changes for all visitors, export a backup from the tracker, replace that
file with the exported JSON, and deploy the updated website. Do not put anything
private in that file. Keep a separate backup before replacing it.

Tracker edits and imports are saved only in the current browser and are not
automatically uploaded. When the published file changes, browsers without local
edits load the new version automatically. If a browser has separate edits, the
tracker keeps them and offers a button to replace them with the published results;
export a backup first. The original [tournament journal](tournaments.html), its
import tools and its browser data remain separate and available.

Serve the site over HTTP as described above: the tracker loads its JSON and sprite
index using `fetch`, which does not work reliably from a `file://` URL.

## Pokemon Event Locator

The Pokemon Event Locator tab searches for nearby League Challenges and Cups.
It defaults to VGC events within 25 miles of Seattle over the next 90 days; change
the game, coordinates, country, dates, event types, or radius in the form. The
optional location button asks the browser for permission.

The browser fetches events directly from [Pokedata](https://pokedata.ovh/), sending
the selected country and game but not the search coordinates. Only events in that
country are searched. Results may be incomplete or out of date; check the official
listing before traveling. No backend is needed, but the feed must remain available
and allow cross-origin requests. Serve the site over HTTP for the module to load.

## Golf rounds

The Golf tab reads [`golf-rounds.json`](golf-rounds.json), a public JSON array,
and shows the newest dates first. Add rounds manually and publish the file to
update the site. Each entry needs `course` (text), `date` (`YYYY-MM-DD`), and
`score` (positive whole-number strokes). Optional fields are `holes` (9 or 18),
`differential` (the score differential shown by GHIN), `inactiveSeason` (true
for an inactive-season score), and `notes` (text). For example:

```json
[{"course": "Example Golf Course", "date": "2026-01-15", "score": 45, "holes": 9, "differential": 29.1}]
```

For same-day scores, keep the order shown in GHIN, newest first. The estimated
handicap is the average of the lowest eight differentials among the latest 20
eligible scores, rounded to one decimal and capped at 54. Inactive-season scores
are excluded; if a recent eligible score lacks a differential or fewer than 20
eligible scores are available, no estimate is shown. This is not an official
Handicap Index: GHIN may apply caps, exceptional-score or committee adjustments.
Use GHIN's displayed differentials for nine-hole scores rather than calculating
them from nine-hole strokes.

The list does not connect to GHIN, 18Birdies, or the separate Golf Rounds iPhone
app. Anything added to this file will be public.

## Project Structure

```
react-portal/
├── index.html      # Main HTML file
├── app.js          # React components and logic
├── styles.css      # Styling and animations
└── README.md       # This file
```

## Technologies Used

- React 18 (via CDN)
- Vanilla CSS with modern features
- No build process required
- No dependencies to install

## TODO
- Implement Node.js when adding connection to AWS
