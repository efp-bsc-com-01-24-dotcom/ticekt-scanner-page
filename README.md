# Ticket Scanner

A responsive product landing page for Ticket Scanner, an Android ticket-validation app. Built with React, Vite, Tailwind CSS, and Lucide icons.

## Run locally

1. Install [Node.js](https://nodejs.org/) 20.19+.
2. Install dependencies:

   ```sh
   npm install
   ```

3. Optional: copy `.env.example` to `.env.local` and set your release details.
4. Start the development server:

   ```sh
   npm run dev
   ```

5. Create and locally preview a production build:

   ```sh
   npm run build
   npm run preview
   ```

## Configure the app release

The website does not include or pretend to download an APK. Until a real release asset is configured, the APK button stays disabled and explains that a release is pending.

Set these Vite environment variables in `.env.local` for local development and in the Vercel project settings for deployment:

| Variable | Purpose | Example |
| --- | --- | --- |
| `VITE_APK_DOWNLOAD_URL` | Direct APK asset URL from a GitHub Release | `https://github.com/owner/repo/releases/latest/download/ticket-scanner.apk` |
| `VITE_GITHUB_REPO_URL` | Public repository page | `https://github.com/owner/repo` |
| `VITE_APP_VERSION` | Version shown in the download card | `1.2.0` |
| `VITE_APK_FILE_SIZE` | Release APK size shown in the download card | `18 MB` |
| `VITE_MIN_ANDROID_VERSION` | Minimum supported Android version | `Android 8.0+` |

The APK button is enabled only for an HTTPS GitHub Releases APK asset URL, either the latest-release form above or a versioned URL such as `https://github.com/owner/repo/releases/download/v1.2.0/ticket-scanner.apk`. The example `your-org` / `ticket-scanner` values are placeholders: replace them with your actual repository and asset before deployment. The GitHub repository link remains non-clickable until a real owner/repository URL is configured.

Vite embeds every `VITE_*` value into the public frontend bundle. Use these variables only for public release metadata and URLs—never put credentials, private tokens, or secrets in them. Restart the dev server after changing local environment variables. Do not configure a download URL until the release asset exists.

## Replace the preview placeholders

The gallery deliberately contains labelled placeholders, not fabricated app screenshots. In `src/App.jsx`, replace the placeholder content in `AppPreview` with `<img>` elements for approved screenshots, and add the image files under `public/`. Use descriptive `alt` text and preserve the device-frame layout.

## Official app icon

The supplied Ticket Scanner icon is stored unchanged at `public/ticket-scanner-icon.png`. The navigation and footer brands, phone mockup app icon, download details, About illustration, and browser favicon all use this asset.

## Deploy to Vercel

1. Push the project to a GitHub repository and import it in [Vercel](https://vercel.com/new).
2. Vercel detects Vite automatically. The build command is `npm run build`; the output directory is `dist`.
3. Add the release environment variables under **Project Settings → Environment Variables** when the APK release is ready. Set them for the deployment environments you use.
4. Deploy or redeploy the project after changing environment variables; Vite reads them at build time.

No server-side functions or rewrite configuration are required for this static Vite site.
