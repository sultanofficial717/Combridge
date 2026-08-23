import { NextResponse } from "next/server";
import { submitToGoogleSheets } from "@/lib/googleSheets";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const formType = body.formType || (body.data && body.data.formType) || "general";
    
    // Extract data payload whether nested or flat
    const data = body.data ? { ...body.data } : { ...body };
    // Remove duplicate top-level formType/data keys from raw data payload
    delete data.data;

    if (!formType) {
      return NextResponse.json(
        { error: "Invalid form submission payload. Missing formType." },
        { status: 400 }
      );
    }

    const result = await submitToGoogleSheets({ formType, data });
    return NextResponse.json({
      success: true,
      message: result.message,
      sheetResponse: result.sheetResponse,
    });
  } catch (error: any) {
    console.error("API /submit-form error:", error);
    return NextResponse.json(
      { error: "Failed to process form submission", details: error?.message || String(error) },
      { status: 500 }
    );
  }
}
