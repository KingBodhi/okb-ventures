import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSession } from "@/lib/admin";
import { getAllPosts, createPost } from "@/lib/blog";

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
    const posts = getAllPosts();
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();

    if (!data.title || !data.slug || !data.content || !data.date) {
      return NextResponse.json(
        { error: "Missing required fields: title, slug, content, date" },
        { status: 400 }
      );
    }

    const id = createPost({
      title: data.title,
      slug: data.slug,
      date: data.date,
      content: data.content,
      subtitle: data.subtitle || null,
      image: data.image || null,
      status: data.status || "draft",
      category: data.category || "news",
    });

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Failed to create post:", error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
