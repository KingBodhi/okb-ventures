import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSession } from "@/lib/admin";
import { updatePost, deletePost } from "@/lib/blog";

async function checkAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("okbv_admin_session")?.value;
  if (!token) return false;
  return !!getSession(token);
}

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const data = await request.json();

    updatePost(parseInt(id), {
      title: data.title,
      slug: data.slug,
      date: data.date,
      content: data.content,
      subtitle: data.subtitle,
      image: data.image,
      status: data.status,
      category: data.category,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update post:", error);
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    deletePost(parseInt(id));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete post:", error);
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
  }
}
