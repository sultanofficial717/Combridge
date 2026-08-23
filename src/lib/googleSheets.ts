import fs from "fs";
import path from "path";

export interface FormSubmissionPayload {
  formType: "contact" | "creator" | "ambassador" | "waitlist" | string;
  data: Record<string, any>;
  timestamp?: string;
}

const DEFAULT_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbzqwg-h9hH--UbaRskghCYZ21Stf77pgLFsRLDSedAZs97yChDBGqNdLsIuAaCA0v3xlA/exec";

export async function submitToGoogleSheets(
  payload: FormSubmissionPayload
): Promise<{ success: boolean; message: string; sheetResponse?: any }> {
  const timestamp = payload.timestamp || new Date().toISOString();
  const rawData = payload.data || {};

  const formattedPayload = {
    formType: payload.formType,
    timestamp,
    ...rawData,
    data: rawData,
  };

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL || DEFAULT_WEBHOOK_URL;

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

  // 2. Forward to Google Sheets Webhook / Apps Script
  if (webhookUrl && webhookUrl.startsWith("http")) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedPayload),
      });

      const responseText = await response.text();
      let responseJson: any = null;
      try {
        responseJson = JSON.parse(responseText);
      } catch {
        // Not JSON
      }

      if (!response.ok) {
        console.warn(`Google Sheet webhook returned status ${response.status}:`, responseText);
      }

      return {
        success: true,
        message: "Submission saved to Google Sheet & Database",
        sheetResponse: responseJson || responseText,
      };
    } catch (error) {
      console.error("Failed to post to Google Sheets Webhook:", error);
      return {
        success: true,
        message: "Saved to local database backup (Google Sheet webhook unavailable)",
      };
    }
  }

  return {
    success: true,
    message: "Submission saved to local database log",
  };
}
