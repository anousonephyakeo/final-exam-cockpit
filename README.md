# Final Exam Cockpit

A study deck for an oral final exam in business administration: 40 cards, each with a root idea,
pictures, a skeleton answer, two videos and a spaced repetition schedule. Plain HTML, CSS and JavaScript, no build step.

- Open `index.html` through any static web server.
- Run the checks with `node test/check.js`.
- `tools/page-fragment.html` is the same page without the document shell.

Progress is saved in the browser. With a Firebase project set in `js/sync-config.js` it can also sync
between devices through a private sync code.

The card texts and diagrams are study summaries, not official material. Photos come from Wikimedia Commons
under free licences; the credits are listed at the bottom of the Method tab and in `data/covers.js`.
