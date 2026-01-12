import { NextResponse } from "next/server";
import { saveContactSubmission } from "@/lib/forms";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Basic validation
    if (!data.email || !data.subject || !data.message) {
      return NextResponse.json(
        { error: "Missing required fields: email, subject, message" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const id = saveContactSubmission({
      first_name: data.first_name || null,
      last_name: data.last_name || null,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Failed to save contact submission:", error);
    return NextResponse.json(
      { error: "Failed to submit message" },
      { status: 500 }
    );
  }
}
