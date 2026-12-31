ST. JOSEPH THE WORKER WEARVILL NEW YEAR 2027 PHOTOBOOTH
Enhanced version: filters, emoji accents, mobile-friendly layout, Google Drive upload

WHAT'S INCLUDED
- Code.gs: Google Apps Script server code that saves PNG strips to Google Drive.
- christmas-photobooth.html: photobooth web app.
- Photo filters: Original, Warm New Year, Vintage, Black & White, Bright, Soft Glow, Cool New Year.
- Six New Year strip themes, three timed photos, retake, custom footer, event date and logo upload.
- Drive folder QR code option.
- Responsive layout for computers and smartphones.

IMPORTANT
The ZIP must be installed as a Google Apps Script web app. Do not open the HTML file directly from your computer; direct file opening will not provide Google Drive upload.

INSTALL ON GOOGLE DRIVE (one-time setup)
1. Sign in to the Google account where you want the photo strips stored.
2. Visit https://script.google.com and click New project.
3. Open Code.gs in the ZIP. Copy all its contents into the Apps Script editor, replacing the starter code.
4. Click + beside Files, choose HTML, and name the file exactly: christmas-photobooth
5. Open christmas-photobooth.html in the ZIP. Copy all its contents into that HTML file.
6. Save the project. Give the project a clear name, such as Wearvill New Year 2027 Photobooth.
7. Click Deploy > New deployment. Select the gear icon and choose Web app.
8. Set Execute as: Me.
9. Set Who has access to the level appropriate for your event. If guests need to open the booth without signing in, you may need a broad access setting; check your organization's Google Workspace restrictions.
10. Click Deploy. Review and approve the Google permission request so the script can create files in your Drive.
11. Copy the Web app URL ending in /exec. Open it in Chrome or Edge and allow camera access.
12. Keep the /exec URL. For later code updates, use Deploy > Manage deployments > Edit, then deploy a new version.

WHERE PHOTOS ARE SAVED
The first accepted photo strip automatically creates this folder in the Google account that authorized the script:
ST. JOSEPH THE WORKER WEARVILL NEW YEAR 2027 - Photo Strips
Every later accepted strip is saved in that same folder. Each photo strip is a PNG image.

HOW TO USE ON A SMARTPHONE
1. On the phone, sign in to the same Google account used when deploying the script.
2. Open the saved Web app /exec URL in Chrome (Android) or Safari (iPhone).
3. Allow camera access when prompted. If prompted, choose the front or rear camera.
4. Take the photos, choose a filter, preview, then tap Accept & Save to Drive.
5. Open the Google Drive app, sign in to that same account, and open the folder named above. Refresh if the newest file does not appear immediately.
6. Optional: add the web app URL to the phone home screen using the browser's Add to Home Screen option.

SMARTPHONE CAMERA NOTE
Camera access generally requires the deployed HTTPS web app URL and browser permission. Some phones or embedded in-app browsers may not support the camera reliably. Use the phone's regular browser. If the camera fails, try Chrome or Safari and check site camera permissions. A desktop webcam remains the recommended setup for a staffed event booth.

QR CODE AND PRIVACY
In Settings, paste the Google Drive folder link to display a QR code. To let guests view photos by scanning it, open the folder's Share settings and set General access to Anyone with the link / Viewer, if your Google account permits it. WARNING: anyone who obtains that link may view the photos in that folder. Do not enable public link access if the photos are private or guests have not consented. You can instead keep the folder private and use the Google Drive app while signed in to the owner account. The QR code is only a shortcut to the folder; it does not change sharing permissions.

SETTINGS
- Filter, strip design, footer, logo, Drive folder link and event date can be saved in the browser's local storage on that device.
- Local browser settings do not automatically sync between the computer and phone. Set them separately on each device.
- Drive uploads go to the Google account that authorized the Apps Script deployment, not necessarily the account currently signed into a guest's browser.

TEST BEFORE EVENT DAY
1. Deploy and open the app.
2. Test camera permission.
3. Take a sample strip and click Accept & Save to Drive.
4. Confirm the PNG appears in the Drive folder.
5. Test the web app URL on the actual phone and confirm camera and upload work.
6. Decide whether the QR folder should be public or private before displaying it to guests.

TROUBLESHOOTING
- Camera unavailable: use the deployed HTTPS URL, allow camera access, and use Chrome/Edge/Safari rather than an embedded browser.
- Upload error: confirm the script was authorized and deployed as Execute as Me; redeploy after code changes.
- Can't see a photo on phone: confirm the phone is signed into the same Google account, open the correct Drive folder, and refresh.
- QR does not work: check the folder URL and its sharing permissions.
