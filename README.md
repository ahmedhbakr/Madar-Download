# Madar Download Page

A bilingual-ready Arabic landing page for the Madar Android APK. The APK is hosted on Google Drive, not in this repository.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then Save.
4. GitHub will show the public Pages URL after deployment.

## Enable real shared counters

The page displays a starting baseline of **1,000** plus counts stored by Google Apps Script. The baseline is a presentation offset, not a claim that 1,000 real visits/downloads have already happened.

1. Open https://script.google.com/ and create a new project.
2. Copy all code from `google-apps-script.js` into the editor and save.
3. Click **Deploy → New deployment**.
4. Select **Web app**.
5. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
6. Deploy and authorize the script. Copy the Web app URL ending in `/exec`.
7. Open `index.html` and replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in `COUNTER_API_URL` with that URL. Commit the change.

The visitor counter counts one visit per browser using localStorage. Clearing browser data or using another browser/device can count another visit. The download counter records each click on either download button. These are real aggregate event counts, not verified unique human identities or confirmed completed installations.

## APK download

The download buttons point to the Google Drive file ID currently supplied for Madar. Make sure the Drive file sharing is set to **Anyone with the link**.
