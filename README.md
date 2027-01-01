# ZooPLAY Landing Page

A responsive static landing page for the ZooPLAY Android app. Built with HTML, CSS, JavaScript and Bootstrap 5; no build command or framework runtime is required.

## Deploy to Vercel

1. Import `ironhooks/zooplay` into Vercel.
2. Select **Other** as the framework preset.
3. Set the project root to `./` (repository root).
4. Leave Build Command and Output Directory empty; no build is required.
5. Deploy.

The repository root contains `index.html`, `css/`, `js/`, and `vercel.json`.

## APK download links

Both buttons are configured in `js/main.js`: GitHub direct download and Google Drive fallback. Update those values when publishing a new APK.

## Assets

Place the supplied image files in these paths to enable the logo, screenshots and installation guide:

- `assets/images/logo.png`
- `assets/images/screenshots/home.webp`, `menu.webp`, `settings.webp`
- `assets/images/install/1.webp` through `6.webp`

Third-party CDN assets (Bootstrap, Bootstrap Icons and Google Fonts) require internet access.
