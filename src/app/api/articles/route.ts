import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET() {
  console.log("🟢 Fetching from Supabase...");
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("❌ Supabase error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  console.log("✅ Supabase data:", data);
  return NextResponse.json(data, { status: 200 });
}


// export async function GET() {
//   const { data, error } = await supabase
//     .from("articles")
//     .select("*")
//     .order("created_at", { ascending: false });

//   if (error) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }

//   return NextResponse.json(data, { status: 200 });
// }

export async function POST(req: Request) {
  const body = await req.json();
  const { title, content, category, author, image_url } = body;

  if (!title || !content || !category || !author) {
    return NextResponse.json(
      { error: "Semua field wajib diisi." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase.from("articles").insert([
    {
      title,
      content,
      category,
      author,
      image_url,
    },
  ]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { message: "✅ Artikel berhasil ditambahkan", data },
    { status: 201 }
  );
}

// ✅ UPDATE artikel berdasarkan ID
export async function PUT(req: Request) {
  const body = await req.json();
  const { id, title, content, category, author, image_url } = body;

  if (!id) {
    return NextResponse.json(
      { error: "ID artikel wajib disertakan." },
      { status: 400 }
    );
  }

  const { error } = await supabase
    .from("articles")
    .update({ title, content, category, author, image_url })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "✏️ Artikel berhasil diperbarui." });
}

// ✅ DELETE artikel
export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json(
      { error: "ID artikel wajib disertakan." },
      { status: 400 }
    );
  }

  const { error } = await supabase.from("articles").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "🗑️ Artikel berhasil dihapus." });
}
