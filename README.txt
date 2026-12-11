ASIIKI JAFARI JOSEPH - PORTFOLIO WEBSITE
========================================
This is a static HTML, CSS and JavaScript website (not a Django project).
Open index.html in a browser to preview. To serve it locally, run:

  python -m http.server 8000

Then visit http://127.0.0.1:8000.

FILES
  index.html        Portfolio landing page and all sections
  privacy.html      Privacy policy
  css/style.css     Dark theme, responsive layout and #FACC15 accent
  js/main.js        Mobile navigation, local password checker, contact form and PWA install
  manifest.webmanifest   Installable app metadata (name: Jafari)
  service-worker.js      Offline cache for the site
  assets/           Favicon and 192px/512px app icons
  projects/         Password checker Python example

BEFORE HOSTING
  1. Replace the LinkedIn placeholder in index.html with your profile URL.
  2. Add your CV as static/jafari.pdf (the About button links to static/jafari.pdf).
  3. Keep AW.jpeg, gra2.jpg, 12.jpeg and bb.jpeg beside index.html, or update their image paths.
  4. Check your WhatsApp number in index.html and js/main.js.
  5. Host the site over HTTPS; mobile PWA installation requires a secure connection.
  6. Upload the files while preserving the folder structure.

The contact form opens WhatsApp for the visitor to review and send a message.
The password checker runs entirely in the visitor's browser.
Visitors can install Jafari from Android's browser prompt or use the browser's
Add to Home Screen option on iPhone/iPad. The install requires the manifest,
service worker, icons and all listed site assets to remain available.
