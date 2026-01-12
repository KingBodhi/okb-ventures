import { NextResponse } from "next/server";
import { saveFounderPitch } from "@/lib/forms";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Basic validation
    if (!data.email || !data.company_name || !data.pitch_summary) {
      return NextResponse.json(
        { error: "Missing required fields: email, company_name, pitch_summary" },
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

    const id = saveFounderPitch({
      first_name: data.first_name || null,
      last_name: data.last_name || null,
      email: data.email,
      company_name: data.company_name,
      website: data.website || null,
      stage: data.stage || null,
      sector: data.sector || null,
      location: data.location || null,
      funding_amount: data.funding_amount || null,
      pitch_summary: data.pitch_summary,
      deck_url: data.deck_url || null,
    });

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Failed to save pitch:", error);
    return NextResponse.json(
      { error: "Failed to submit pitch" },
      { status: 500 }
    );
  }
}
