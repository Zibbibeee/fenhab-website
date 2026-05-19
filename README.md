# FENHAB Solutions Website

Static website for FENHAB Solutions Inc.

## Local Preview

Open the site with the included PowerShell server:

```powershell
.\start-server.ps1
```

Then visit:

```text
http://localhost:4173/en/
```

## Main Files

- `index.html` - page shell
- `app.js` - routes, page content, navigation, forms
- `styles.css` - site styling
- `locales/en.json` and `locales/fr.json` - English and French text
- `pictures/`, `hero/`, `live-pictures/` - image assets

## Updating The Website

1. Edit the files locally.
2. Preview with `.\start-server.ps1`.
3. Commit the changes with Git.
4. Push to GitHub.
