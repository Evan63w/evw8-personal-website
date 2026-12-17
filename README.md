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
- Add resume
