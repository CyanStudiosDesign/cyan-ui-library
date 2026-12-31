import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      slug?: string;
    };
    revalidatePath("/blogs");
    revalidatePath("/sitemap.xml");
    if (body.slug) {
      revalidatePath(`/blogs/${body.slug}`);
    }
    return NextResponse.json({ revalidated: true });
  } catch {
    return NextResponse.json({ revalidated: false }, { status: 500 });
  }
}
