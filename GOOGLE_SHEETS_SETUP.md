# 📊 Google Sheets Form Sync Integration Guide

All form submissions across **The Comridge** platform (Creator Program Applications, Campus Ambassador Applications, Contact Form, and Waitlist Signups) are automatically processed by the Next.js API route `/api/submit-form`.

Data is automatically backed up to local database logs (`/data/submissions.json`) and instantly forwarded to your live **Google Sheet** when connected.

---

## 🚀 How to Connect Your Google Sheet in 3 Simple Steps

### Step 1: Open Google Sheets & Create Apps Script
1. Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet (e.g. named **"Comridge Leads"**).
2. Click **Extensions** in the top menu bar → Select **Apps Script**.

---

### Step 2: Paste the Apps Script Code
Delete any existing code in `Code.gs` and paste the following Google Apps Script code:

```javascript
function doPost(e) {
  try {
    var contents = {};
    if (e && e.postData && e.postData.contents) {
      contents = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      contents = e.parameter;
    }
    
    var formType = contents.formType || (contents.data && contents.data.formType) || "general";
    var timestamp = contents.timestamp || new Date().toISOString();
    var data = contents.data || contents;

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = formType.toUpperCase() + "_LEADS";
    var sheet = ss.getSheetByName(sheetName);

    // Create sheet tab if it doesn't exist yet with proper column headers
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      if (formType.toLowerCase() === "creator") {
        sheet.appendRow([
          "Timestamp",
          "Name",
          "Email",
          "Phone",
          "Niche",
          "Follower Count",
          "Portfolio Link",
          "Social Profiles",
          "Work Description"
        ]);
      } else if (formType.toLowerCase() === "ambassador") {
        sheet.appendRow([
          "Timestamp",
          "Name",
          "Email",
          "Phone",
          "University",
          "Academic Program",
          "Year of Study",
          "Social Profiles",
          "Ambassador Reason"
        ]);
      } else if (formType.toLowerCase() === "contact") {
        sheet.appendRow([
          "Timestamp",
          "Name",
          "Email",
          "Phone",
          "Company",
          "Subject",
          "Message"
        ]);
      } else {
        sheet.appendRow(["Timestamp", "Form Type", "Name", "Email", "Details", "Raw JSON"]);
      }
      
      // Style Header row with bold text and neon lime background
      sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight("bold").setBackground("#b7ff33");
    }

    // Append formatted row based on form type
    if (formType.toLowerCase() === "creator") {
      sheet.appendRow([
        timestamp,
        data.name || "",
        data.email || "",
        data.phone || "",
        data.niche || "",
        data.followerCount || data.followers || "",
        data.portfolioLink || data.portfolio || "",
        data.socialProfiles || data.socials || "",
        data.workDescription || data.pitch || ""
      ]);
    } else if (formType.toLowerCase() === "ambassador") {
      sheet.appendRow([
        timestamp,
        data.name || "",
        data.email || "",
        data.phone || "",
        data.university || "",
        data.academicProgram || data.program || "",
        data.yearOfStudy || data.year || "",
        data.socialProfiles || data.socials || "",
        data.ambassadorReason || data.pitch || ""
      ]);
    } else if (formType.toLowerCase() === "contact") {
      sheet.appendRow([
        timestamp,
        data.name || "",
        data.email || "",
        data.phone || "",
        data.company || "",
        data.subject || "",
        data.message || ""
      ]);
    } else {
      sheet.appendRow([
        timestamp,
        formType,
        data.name || "N/A",
        data.email || "N/A",
        data.phone || data.subject || "N/A",
        JSON.stringify(data)
      ]);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ success: true, message: "Row added to " + sheetName })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.toString() })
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

7. Open `.env.local` in your project root (`C:\Users\Hp\Combridge\.env.local`) and configure:
```env
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/AKfycbzqwg-h9hH--UbaRskghCYZ21Stf77pgLFsRLDSedAZs97yChDBGqNdLsIuAaCA0v3xlA/exec
```

---

## 📁 Local Backup Database
Even if your Google Sheet is offline or pending setup, all form submissions are continuously saved to disk in:
`C:\Users\Hp\Combridge\data\submissions.json`
