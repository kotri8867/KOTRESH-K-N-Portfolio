KOTRESH KN PORTFOLIO - HOW TO CONTROL YOUR WEBSITE
==================================================

THE EASY WAY: THE CONTROL PANEL
  1. Double-click  control-panel.html  (it opens in Chrome or Edge on your PC).
  2. Change anything. The preview on the right updates as you type.
     Use the Computer / Phone buttons above the preview to see both screens.
  3. Click  Connect folder  once and choose this portfolio folder.
     After that, Save changes writes straight into the folder.
  4. Open (or refresh) index.html to see the saved website.

  If you do not connect the folder, Save downloads a file named content.js.
  Copy it into this folder and replace the old content.js.
  Ctrl+S also saves.

WHAT YOU CAN CHANGE IN THE PANEL
  - Your name, photo, status line, intro, resume link, footer
  - About, Internship (with numbers), Projects (add, remove, reorder, screenshots)
  - Skills, Education, Certificates, Achievements, Contact buttons
  - Your own extra sections (Hobbies, Languages, Volunteering, anything)
  - Show, hide, rename and reorder every section
  - Menu words, button words and small labels
  - Fonts (any Google Font), text size, heading size, line spacing
  - Colors for light and dark theme
  - Page width, spacing, rounded corners, photo shape and size
  - Animations on or off, light/dark switch, page title and link preview text
  - Your own CSS for anything else

PUBLISH STRAIGHT TO YOUR LIVE WEBSITE (GitHub + Vercel)
  The "Publish to website" button sends your changes to your GitHub repository.
  Vercel then updates the live website by itself in about a minute.
  One-time setup, inside the panel (open the "Publish to website" box):
    1. GitHub: your photo > Settings > Developer settings > Personal access tokens
       > Fine-grained tokens > Generate new token.
    2. Repository access: Only select repositories > your portfolio repository.
    3. Permissions > Repository permissions > Contents: Read and write.
    4. Generate, copy the token, paste it into the panel, press Test connection.
  After that: edit, then press "Publish to website". That is all.
  Keep the token private. Tick "Remember the token" only on your own device.
  If it stops working, the token has expired: make a new one and paste it again.
  Tip: if control-panel.html is also in your repository, you can open
  yourwebsite.vercel.app/control-panel.html on any device (even your phone),
  paste the token there once, and edit and publish from anywhere.

PLACEHOLDERS
  Text in [square brackets] is a placeholder and shows in yellow.
  Replace it and delete the brackets. When all is done, switch off
  "Highlight placeholder text" in Layout and behavior.

PHOTO AND SCREENSHOTS
  Use the Choose image buttons in the panel. Images are made small and stored
  inside content.js, so there are no extra image files to manage.

RESUME
  Upload your resume to Google Drive, set sharing to "Anyone with the link",
  and paste that link into the Resume link box. Or type resume.pdf and keep
  the file in this folder. Clear the box to hide the button.

FILES
  index.html        the website page
  style.css         the base design
  script.js         builds the page from your content
  content.js        ALL your text, photo and settings (the panel edits this)
  control-panel.html  your control panel (for you only)
  README.txt        this file

PUT IT ONLINE (free)
  Netlify: drag this whole folder onto app.netlify.com/drop
  GitHub Pages: upload the files to a repository and turn on Pages.
  The control panel only changes your files. After saving in the panel,
  upload the new content.js again (just that one file) to update the live site.
  You can leave control-panel.html out of the upload if you want it private.

BACKUP
  Keep a copy of this folder. Download copy in the panel saves a backup of content.js.
