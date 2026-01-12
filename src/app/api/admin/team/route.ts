import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSession } from "@/lib/admin";
import { getAllMembers, createMember } from "@/lib/team";

async function checkAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("okbv_admin_session")?.value;
  if (!token) return false;
  return !!getSession(token);
}

export async function GET() {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const members = getAllMembers();
    return NextResponse.json(members);
  } catch (error) {
    console.error("Failed to fetch team members:", error);
    return NextResponse.json({ error: "Failed to fetch team members" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();

    if (!data.name || !data.title || !data.type) {
      return NextResponse.json(
        { error: "Missing required fields: name, title, type" },
        { status: 400 }
      );
    }

    const id = createMember({
      name: data.name,
      title: data.title,
      type: data.type,
      bio: data.bio || null,
      photo_url: data.photo_url || null,
      email: data.email || null,
      linkedin_url: data.linkedin_url || null,
      twitter_url: data.twitter_url || null,
      order_index: data.order_index || 0,
    });

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Failed to create team member:", error);
    return NextResponse.json({ error: "Failed to create team member" }, { status: 500 });
  }
}
