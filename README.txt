Annie0001111 V4 website package

This build keeps the V3 page layout and styling, uses the supplied Annie logo, and connects the Art Request form to the Formspree endpoint provided by Annie.

Files:
- index.html: website homepage (all sections are included in this single-page site)
- logo.webp: supplied Annie0001111 logo

Before publishing:
1. Open index.html locally and review it.
2. Formspree notifications go to the recipient configured in the Formspree account. Test only after publishing or using a safe test environment.
3. The current form sends text fields and reference-image URLs. Direct file uploads are intentionally not enabled because the current free Formspree plan does not support file uploads.
4. Guestbook is still a visual preview and is not connected to a database/moderation workflow. The music player is still an interface preview until audio files/URLs are added.
5. No files have been uploaded to GitHub Pages by this package build.

To publish on GitHub Pages, upload index.html and logo.webp to the repository root, then enable Settings > Pages > Deploy from a branch > main / root.
