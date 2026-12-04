# Google Sheets & Sign in with Google Setup Guide (Great TCM Clinic)

This folder powers the 100% static **Patient Feedback (`/feedback`) → Moderation Sheet → Public Reviews (`/reviews`)** workflow without any backend servers or database fees.

---

## Step 1: Create the Moderation Google Sheet
1. Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet named **`Great TCM Patient Reviews`**.
2. Rename the bottom tab from `Sheet1` to **`Reviews`** (or let `Code.gs` auto-create it on first request).
3. In **Extensions → Apps Script**, delete any starter code and paste the entire contents of [`Code.gs`](./Code.gs).
4. Save (`Cmd + S`).

---

## Step 2: Create a Google OAuth 2.0 Web Client ID (for Sign in with Google)
1. Open [Google Cloud Console](https://console.cloud.google.com/) and create/select a project (e.g., `great-tcm-web`).
2. Go to **APIs & Services → OAuth consent screen**:
   - Choose **External** (so any patient with a Google account can sign in).
   - App name: `杞子中醫診所 Great TCM`
   - Support email / Developer email: `great.tcm321@gmail.com`
3. Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   - Application type: **Web application**
   - **Authorized JavaScript origins** (add every origin where the site runs):
     - `http://localhost:5173` (local Vite dev)
     - `https://<your-github-username>.github.io` (GitHub Pages)
     - `https://www.greattcm.com` (production custom domain)
4. Copy the **Client ID** (`xxxxxx.apps.googleusercontent.com`).

---

## Step 3: Bind the Client ID inside Apps Script & Deploy Web App
1. Back in the Apps Script editor, click **Project Settings (gear icon) → Script Properties → Add script property**:
   - Property: `GOOGLE_CLIENT_ID`
   - Value: `<your OAuth Client ID>`
2. Click **Deploy → New deployment**:
   - Select type: **Web app**
   - Execute as: **Me** (`great.tcm321@gmail.com`)
   - Who has access: **Anyone**
3. Authorize Google Sheet & Mail permissions when prompted.
4. Copy the generated **Web App URL** (ends with `/exec`).

---

## Step 4: Configure Frontend Environment Variables
Create `.env.local` in the project root (or set Repository Secrets in GitHub Actions / Cloudflare Pages):

```env
VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
VITE_GAS_WEBAPP_URL=https://script.google.com/macros/s/your-deployment-id/exec
```

> **Note:** Leaving both variables empty lets the static site run seamlessly in local preview mode (rendering seed reviews and a clearly labeled Demo Sign-In button on `/feedback`).

---

## Step 5: Clinic Daily Moderation Workflow
1. Send patients the unlisted link after consultation (via WhatsApp):
   - Dr. Lau: `https://www.greattcm.com/feedback?doctor=lau`
   - Dr. Wong: `https://www.greattcm.com/feedback?doctor=wong`
   - Pre-fill specialty too: `https://www.greattcm.com/feedback?doctor=lau&specialty=acupuncture-pain`
2. When a patient submits:
   - Their review text is **copied to their clipboard synchronously** and they are guided to paste it onto Google Maps in 3 seconds.
   - Simultaneously, a row is saved to Google Sheets (`Approved = FALSE`) and an email alert arrives at `great.tcm321@gmail.com`.
3. To publish a review onto `/reviews`, simply tick the **`Approved` checkbox (Column B)** in Google Sheets. Private Google email & full Google name (Columns H–I) are **never** exposed by `doGet()`.
