Annie0001111 V4.2 website package

This update keeps the V4.1 design and adds a real public Guestbook display area.

Guestbook workflow:
1. Visitors submit messages through the existing Formspree form.
2. Submissions arrive privately in Annie's Formspree notification inbox.
3. Annie reviews each message and gets permission before publishing it.
4. To publish an approved message, edit index.html and add an entry to the `approvedGuestbookMessages` array near the bottom of the script, using this format:
   { message: 'Your approved message here', date: 'December 2026' },
5. Upload the updated index.html to the repository root and commit. The approved message will then appear in the public Guestbook.

Important: This is a static GitHub Pages site. Formspree receives messages, but it does not automatically write them into the public page. Public display is intentionally manual so messages can be moderated. Never publish personal information, contact details, or a visitor's message without permission.

All six artwork image files and logo.webp remain beside index.html. Upload all files in this folder to the repository root, replacing the existing same-named files.
