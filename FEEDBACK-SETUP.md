# Anonymous feedback – setup

The **Tell us what you thought** card at the bottom of the guide sends answers to a Google Sheet. It goes through a small Google Apps Script that belongs to that Sheet.

Guests never sign in. The script never receives or stores a name, email, phone number or device details. It saves only the **date**, not the time, so a response can't be matched to who left when.

The page needs one setting: `FEEDBACK_URL`, near the top of the `EDIT EVENT CONTENT HERE` block in `index.html`. While it's empty, the button says **Feedback opens soon**.

## One-time setup (about 5 minutes, on a computer)

**1. Create the Sheet**
- Go to https://sheets.new and name it, for example *GoaNJ Christmas Ball 2026 – Feedback*.

**2. Add the script**
- In the Sheet, click **Extensions → Apps Script**.
- Rename the project (top left) to *GoaNJ feedback*.
- Delete the sample code, paste everything from `feedback-apps-script.gs`, and click **Save** (💾).

**3. Build the tabs and approve access, once**
- In the function dropdown at the top, pick **setup** and click **Run**.
- Click **Review permissions** and choose your account.
- You'll see *"Google hasn't verified this app"*. Click **Advanced → Go to GoaNJ feedback (unsafe) → Allow**. This is normal for your own script.
- The Sheet now has two tabs:
  - **Responses**: one row per guest.
  - **Summary**: number of responses, average stars, counts for each aspect, and the "next year" answers. It updates by itself.

**4. Publish it as a web app**
- Click **Deploy → New deployment**, then ⚙️ next to *Select type*, then **Web app**.
- Fill in:
  - Description: `v1`
  - Execute as: **Me**
  - Who has access: **Anyone**
- Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.
- To check it's working, open that URL in a browser. You should see `{"ok":true,"status":"GoaNJ feedback is running"}`.

**5. Connect the page**
- In `index.html`, set `const FEEDBACK_URL="https://script.google.com/macros/s/…/exec";`
- Push to GitHub, then send one test response from your phone.
- Delete the test row from the **Responses** tab afterwards.

## Good to know

- **The thank-you is remembered.** After sending, a phone shows *Thank you!* each time the guide is opened, with a *Send more feedback* link if someone wants to add more.
- **Changing the script later:** use **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. That keeps the same URL.
- **Closing feedback:** in Apps Script, use **Manage deployments → Archive**. Or set `FEEDBACK_URL=""` in the page.
- **Moving to the GoaNJ Google account:** make a copy of the Sheet while signed in as GoaNJ (**File → Make a copy**; the script is copied with it). Then repeat steps 3–5 in the copy and paste in the new URL.
