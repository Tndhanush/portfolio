# E. Dhanush — Portfolio

## Folder structure
```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── profile.jpg           → your photo (see below)
│   └── projects/
│       └── sandbox-preview.png  → preview image for the Sandbox project card
└── README.md
```

## Adding your photo
1. Save your photo as `profile.jpg` inside the `assets` folder.
2. Keep the filename exactly `profile.jpg` (or update the `src` in `index.html`, line with `id="profilePhoto"`).
3. A square photo (at least 400×400px) works best — it's cropped into a rounded gold-framed square.
4. Until a photo is added, the frame shows your initials ("ED") automatically.

## Project preview images
- The Sandbox Photography card already uses `assets/projects/sandbox-preview.png`.
- To add a preview image for the Appointment Booking card, save an image as `assets/projects/appointment-preview.png`, then in `index.html` replace the `<div class="proj-image proj-image-placeholder">...</div>` block for that project with:
  ```html
  <div class="proj-image">
    <img src="assets/projects/appointment-preview.png" alt="Online Appointment Booking System preview">
  </div>
  ```

## Running it
Just open `index.html` in any browser — no build step needed.

## Publishing it live (free)
- **GitHub Pages**: push this folder to a GitHub repo, then enable Pages in Settings → Pages.
- **Netlify / Vercel**: drag and drop this folder onto their dashboard.
