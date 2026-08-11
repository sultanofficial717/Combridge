import { NextResponse } from "next/server";
import { submitToGoogleSheets } from "@/lib/googleSheets";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { formType, data } = body;

    if (!formType || !data) {
      return NextResponse.json(
        { error: "Invalid form submission payload. Missing formType or data." },
        { status: 400 }
      );
    }

    const result = await submitToGoogleSheets({ formType, data });
    return NextResponse.json({ success: true, message: result.message });
  } catch (error: any) {
    console.error("API /submit-form error:", error);
    return NextResponse.json(
      { error: "Failed to process form submission", details: error.message },
      { status: 500 }
    );
  }
}
