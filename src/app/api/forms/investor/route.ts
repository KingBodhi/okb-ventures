import { NextResponse } from "next/server";
import { saveInvestorInquiry } from "@/lib/forms";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Basic validation
    if (!data.email || !data.message) {
      return NextResponse.json(
        { error: "Missing required fields: email, message" },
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

    const id = saveInvestorInquiry({
      first_name: data.first_name || null,
      last_name: data.last_name || null,
      email: data.email,
      phone: data.phone || null,
      organization: data.organization || null,
      investor_type: data.investor_type || null,
      investment_interest: data.investment_interest || null,
      message: data.message,
    });

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Failed to save investor inquiry:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}
