# 📊 Google Sheets Form Sync Integration Guide

All form submissions across **The Comridge** platform (Contact Form, Creator Program Applications, and Waitlist Signups) are automatically processed by the Next.js API route `/api/submit-form`.

Data is automatically backed up to local database logs (`/data/submissions.json`) and instantly forwarded to your live **Google Sheet** when configured.

---

## 🚀 How to Connect Your Google Sheet in 3 Simple Steps

### Step 1: Open Google Sheets & Create a Script
1. Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet (e.g. named **"Comridge Form Leads"**).
2. Click **Extensions** in the top menu bar → Select **Apps Script**.

---

### Step 2: Paste the Apps Script Code
Delete any existing code in `Code.gs` and paste the following Google Apps Script code:

```javascript
function doPost(e) {
  try {
    var contents = JSON.parse(e.postData.contents);
    var formType = contents.formType || "Unknown";
    var timestamp = contents.timestamp || new Date().toISOString();
    var data = contents.data || {};

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = formType.toUpperCase() + "_LEADS";
    var sheet = ss.getSheetByName(sheetName);

    // Create sheet tab if it doesn't exist
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow(["Timestamp", "Form Type", "Name", "Email", "Phone / Details", "Full Data JSON"]);
      sheet.getRange(1, 1, 1, 6).setFontWeight("bold").setBackground("#b7ff33");
    }

    // Prepare row entry
    var name = data.name || "N/A";
    var email = data.email || "N/A";
    var details = data.phone || data.subject || data.niche || data.university || "N/A";
    var rawJson = JSON.stringify(data);

    sheet.appendRow([timestamp, formType, name, email, details, rawJson]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", message: "Row added" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", error: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

---

### Step 3: Deploy as Web App & Add to `.env.local`
1. Click **Deploy** (top right) → **New deployment**.
2. Click the gear icon ⚙️ next to *Select type* → Select **Web app**.
3. Set **Execute as**: `Me`.
4. Set **Who has access**: `Anyone`.
5. Click **Deploy** and authorize access.
6. Copy the **Web App URL** (starts with `https://script.google.com/macros/s/...`).

7. Open or create `.env.local` in your project root (`C:\Users\Hp\Combridge\.env.local`) and add:
```env
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

---

## 📁 Local Backup Database
Even if your Google Sheet is offline or pending setup, all form submissions are continuously saved to disk in:
`C:\Users\Hp\Combridge\data\submissions.json`
