import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSession } from "@/lib/admin";
import { getAllCompanies, createCompany } from "@/lib/portfolio";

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
    const companies = getAllCompanies();
    return NextResponse.json(companies);
  } catch (error) {
    console.error("Failed to fetch companies:", error);
    return NextResponse.json({ error: "Failed to fetch companies" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();

    if (!data.name || !data.slug || !data.category || !data.sector) {
      return NextResponse.json(
        { error: "Missing required fields: name, slug, category, sector" },
        { status: 400 }
      );
    }

    const id = createCompany({
      name: data.name,
      slug: data.slug,
      category: data.category,
      sector: data.sector,
      status: data.status || "building",
      stage: data.stage || null,
      tagline: data.tagline || null,
      description: data.description || null,
      website: data.website || null,
      logo_url: data.logo_url || null,
      founded_year: data.founded_year || null,
      location: data.location || null,
      featured: data.featured ? 1 : 0,
    });

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Failed to create company:", error);
    return NextResponse.json({ error: "Failed to create company" }, { status: 500 });
  }
}
