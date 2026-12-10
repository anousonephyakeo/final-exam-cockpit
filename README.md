# Final Exam Cockpit

A study deck for an oral final exam in business administration: 40 cards, each built from one undisputed fact
up to its root idea, with a case from tech or cybersecurity, pictures, a skeleton answer, a short answer (the note to
write on the exam paper and the sentences to say for each point), two videos and a spaced repetition schedule.
Quick-fire rounds ask about the cards already played, and every card can copy a prompt that turns an AI chat into the
examiner. Plain HTML, CSS and JavaScript, no build step.

- Open `index.html` through any static web server.
- Run the checks with `node test/check.js`.
- The page is written in `tools/page-fragment.html`. After changing it, or any script or stylesheet, run `node tools/make-page.js` to rebuild `index.html`.
- `firestore.rules` holds the database rules for sync. Deploy them with `firebase deploy --only firestore:rules`.

Progress is saved in the browser. With a Firebase project set in `js/sync-config.js` it can also sync
between devices through a private sync code.

The card texts and diagrams are study summaries, not official material. Photos come from Wikimedia Commons
under free licences; the credits are listed at the bottom of the Method tab and in `data/covers.js`.
