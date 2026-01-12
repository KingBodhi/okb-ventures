import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSession } from "@/lib/admin";
import {
  getAllInvestorInquiries,
  getAllFounderPitches,
  getAllContacts,
  getSubmissionStats,
} from "@/lib/forms";

async function checkAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("okbv_admin_session")?.value;
  if (!token) return false;
  return !!getSession(token);
}

export async function GET(request: Request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");

    if (type === "investors") {
      return NextResponse.json(getAllInvestorInquiries());
    } else if (type === "pitches") {
      return NextResponse.json(getAllFounderPitches());
    } else if (type === "contacts") {
      return NextResponse.json(getAllContacts());
    } else if (type === "stats") {
      return NextResponse.json(getSubmissionStats());
    }

    // Return all
    return NextResponse.json({
      investors: getAllInvestorInquiries(),
      pitches: getAllFounderPitches(),
      contacts: getAllContacts(),
      stats: getSubmissionStats(),
    });
  } catch (error) {
    console.error("Failed to fetch submissions:", error);
    return NextResponse.json({ error: "Failed to fetch submissions" }, { status: 500 });
  }
}
