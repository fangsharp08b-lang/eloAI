# eloAI website

This is a plain static website (HTML, CSS, JavaScript, and SVG). It has no Hatchable dependency and no build step.

## Website files

- `index.html` — landing page
- `terms.html` — Terms of Service
- `privacy.html` — Privacy Policy
- `config.js` — download link, version, and support email
- `assets/` — styles, scripts, and logo

## Publish with GitHub Pages

1. Open this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**, then save.
5. After GitHub Pages finishes publishing, the site address should be:
   `https://fangsharp08b-lang.github.io/eloAI/`

## Connect the Windows installer

The 117 MB Windows installer is distributed separately from the website as a GitHub Release asset. Do not paste the EXE's local computer path into the HTML; visitors need a public HTTPS download URL.

1. Open the repository's **Releases** page and choose **Draft a new release**.
2. Create tag `v1.0.6` and title it `eloAI 1.0.6`.
3. Attach the exact file `eloAI-Setup-1.0.6.exe` and publish the release.
4. Open `config.js` and set `downloadUrl` to:
   `https://github.com/fangsharp08b-lang/eloAI/releases/latest/download/eloAI-Setup-1.0.6.exe`
5. Commit the updated `config.js`. The download button will then become active.

The download button stays disabled until `downloadUrl` is set, to avoid sending visitors to a missing file.

## Before launch

- Add a real support email to `supportEmail` in `config.js`.
- Review the Terms and Privacy pages against the app's actual features, providers, data handling, retention, and account behavior.
- Test the published site and the installer download from another browser or device.

## Preview locally

Open `index.html` in a browser. The installer button stays disabled until a real HTTPS download URL is configured.
