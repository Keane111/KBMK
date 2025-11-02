import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> } // 🟢 ubah tipe params jadi Promise
) {
  const { id } = await context.params; // 🟢 tunggu sampai params selesai di-resolve

  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("❌ Error fetching article:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  console.log("✅ Article found:", data);
  return NextResponse.json(data, { status: 200 });
}
