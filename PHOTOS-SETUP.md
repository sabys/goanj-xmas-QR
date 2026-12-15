# Guest photo upload – setup

Guests tap **Share your photos** in the guide. That opens `photos.html`, where they pick photos with no app and no sign-in. Each photo is shrunk to about 0.5 MB on the phone, then a small Google Apps Script saves it into one Google Drive folder.

The page only needs one link to work: `UPLOAD_URL` at the top of `photos.html`. While that link is empty, the page shows "Photo sharing opens on the night of the ball".

## One-time setup (about 10 minutes, on a computer)

**1. Make the Drive folder**
- In Google Drive, create a folder, e.g. *GoaNJ Christmas Ball 2026 – Guest Photos*.
- Open the folder. Copy the ID from the address bar: the part after `/folders/`.
  `https://drive.google.com/drive/folders/`**`1AbC...xyz`**

**2. Create the script**
- Go to https://script.google.com and click **New project**.
- Rename it (top left) to *GoaNJ photo upload*.
- Delete the sample code, paste in everything from `photos-apps-script.gs`, and click **Save** (💾).

**3. Tell the script which folder to use**
- Click **Project Settings** (⚙️ on the left).
- At the bottom, under **Script properties**, click **Add script property**.
- Set Property to `FOLDER_ID`, set Value to the folder ID from step 1, and click **Save script properties**.

**4. Approve access, once**
- Go back to the **Editor** (`< >` on the left).
- In the function dropdown at the top, pick **testSetup** and click **Run**.
- Click **Review permissions** and choose your Google account.
- Google will warn *"Google hasn't verified this app"*. That's normal for your own script. Click **Advanced → Go to GoaNJ photo upload (unsafe) → Allow**.
- The log at the bottom should say *Photos will be saved to: …* with your folder's name.

**5. Publish it as a web app**
- Click **Deploy → New deployment**.
- Click ⚙️ next to *Select type* and choose **Web app**.
- Fill in:
  - Description: `v1`
  - Execute as: **Me**
  - Who has access: **Anyone**
- Click **Deploy**, then copy the **Web app URL**. It ends in `/exec`.
- Paste that URL into a browser. You should see `{"ok":true,"status":"GoaNJ photo upload is running"}`.

**6. Connect the page**
- Put the URL in `photos.html`: `const UPLOAD_URL = "https://script.google.com/macros/s/…/exec";`
- Push to GitHub, then test from an iPhone and an Android phone.

## Good to know

- **Changing the script later:** use **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. That keeps the same URL. If you use *New deployment* instead, you get a new URL that must go into `photos.html`.
- **Turning uploads off after the event:** set `UPLOAD_URL = ""` in `photos.html`. Or, in Apps Script, use **Manage deployments → Archive**.
- **File names** look like `2026-12-19 21.04.33 Saby D k3j9x2ab.jpg`: the time, the guest's name if they gave one, and a photo ID. The photo ID stops a retry from saving the same photo twice.
- **Nothing is public.** Guests can add photos but can't see the folder. Review the photos first, then share an album afterwards.
- **Videos aren't accepted.** They're too big for venue Wi-Fi.

## Moving to the GoaNJ Google account later

1. Sign in as the GoaNJ account and repeat steps 1–5. That gives you a new folder, a new script and a new URL.
2. Replace `UPLOAD_URL` in `photos.html` with the new URL and push. Nothing else changes.
3. Copy the photos already collected into the new folder. In Drive, select them all, then use **Download**, then upload them into the GoaNJ folder.
4. Archive the old deployment on your personal account.
