CHRISTMAS SURPRISE WEBSITE — FIXED VERSION

The message, letter, Christmas wishes, story and final message are now
embedded directly in script.js. They no longer depend on fetching
content.json, so those sections work when opened locally or hosted.

Keep these files together:
- index.html
- style.css
- animations.css
- script.js

Add your own media files to this same folder using these exact names:
- video.mp4          (your portrait phone video)
- poster.jpg         (optional video poster)
- cartoon-couple.png
- future.jpg
- welcome.jpg
- 1.jpg, 2.jpg, 3.jpg, 4.jpg
- music.mp3          (optional background music)

IMPORTANT:
The personal memory photos are not included in the code you provided.
Add your actual photos with the filenames above to display them.
If a photo is missing, a camera placeholder will appear instead of
leaving the memory gallery blank.

The video player is portrait-first (9:16) and uses object-fit: contain,
so the full phone video remains visible without being cropped.

To preview on a computer:
1. Keep all files and your media in one folder.
2. Open a terminal in this folder.
3. Run: python -m http.server 8000
4. Open http://localhost:8000

To open on a phone on the same Wi-Fi:
1. Run the server on your computer.
2. Find your computer's local IP address.
3. Visit http://YOUR-COMPUTER-IP:8000 on the phone.

To share outside your Wi-Fi, upload the complete folder to a static
hosting service such as GitHub Pages, Netlify, or Cloudflare Pages.
