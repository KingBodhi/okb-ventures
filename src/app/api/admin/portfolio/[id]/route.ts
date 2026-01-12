import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSession } from "@/lib/admin";
import { updateCompany, deleteCompany } from "@/lib/portfolio";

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

    updateCompany(parseInt(id), {
      name: data.name,
      slug: data.slug,
      category: data.category,
      sector: data.sector,
      status: data.status,
      stage: data.stage,
      tagline: data.tagline,
      description: data.description,
      website: data.website,
      logo_url: data.logo_url,
      founded_year: data.founded_year,
      location: data.location,
      featured: data.featured ? 1 : 0,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update company:", error);
    return NextResponse.json({ error: "Failed to update company" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    deleteCompany(parseInt(id));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete company:", error);
    return NextResponse.json({ error: "Failed to delete company" }, { status: 500 });
  }
}
