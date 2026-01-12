import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { destroySession } from "@/lib/admin";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("okbv_admin_session")?.value;

    if (token) {
      destroySession(token);
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set("okbv_admin_session", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { error: "Logout failed" },
      { status: 500 }
    );
  }
}
