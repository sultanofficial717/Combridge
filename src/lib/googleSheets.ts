import fs from "fs";
import path from "path";

export interface FormSubmissionPayload {
  formType: "contact" | "creator" | "waitlist";
  data: Record<string, any>;
  timestamp?: string;
}

export async function submitToGoogleSheets(payload: FormSubmissionPayload): Promise<{ success: boolean; message: string }> {
  const timestamp = new Date().toISOString();
  const formattedPayload = {
    ...payload,
    timestamp,
  };

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;

  // 1. Backup to local disk store so form data is never lost
  try {
    const dataDir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const logFile = path.join(dataDir, "submissions.json");
    let existingLogs: any[] = [];
    if (fs.existsSync(logFile)) {
      try {
        const fileContent = fs.readFileSync(logFile, "utf-8");
        existingLogs = JSON.parse(fileContent);
      } catch (err) {
        existingLogs = [];
      }
    }
    existingLogs.push(formattedPayload);
    fs.writeFileSync(logFile, JSON.stringify(existingLogs, null, 2), "utf-8");
  } catch (logErr) {
    console.error("Local submission logging error:", logErr);
  }

  // 2. Forward to Google Sheets Webhook / Apps Script if URL is configured
  if (webhookUrl && webhookUrl.startsWith("http")) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedPayload),
      });

      if (!response.ok) {
        console.warn(`Google Sheet webhook returned status ${response.status}`);
      }
      return { success: true, message: "Submission saved to Google Sheet & Database" };
    } catch (error) {
      console.error("Failed to post to Google Sheets Webhook:", error);
      return { success: true, message: "Saved to local database backup" };
    }
  }

  return { success: true, message: "Submission saved to local database log (Set GOOGLE_SHEET_WEBHOOK_URL to sync with live Google Sheet)" };
}
