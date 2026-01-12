import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSession } from "@/lib/admin";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("okbv_admin_session")?.value;

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const session = getSession(token);
    if (!session) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        username: session.admin.username,
        email: session.admin.email,
      },
    });
  } catch (error) {
    console.error("Session check error:", error);
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }
}
