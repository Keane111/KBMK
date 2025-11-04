import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const name = formData.get("name") as string;
    const position = formData.get("position") as string;
    const side = formData.get("side") as string;
    const level = Number(formData.get("level"));
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "Foto wajib diupload!" }, { status: 400 });
    }

    // upload ke Supabase Storage
    const fileName = `${Date.now()}_${file.name}`;
    const { error: uploadError } = await supabase.storage
      .from("organization-photos")
      .upload(fileName, file, { cacheControl: "3600", upsert: false });

    if (uploadError) throw uploadError;

    // dapatkan public URL
    const { data: publicData } = supabase.storage
      .from("organization-photos")
      .getPublicUrl(fileName);

    const image_url = publicData.publicUrl;

    // simpan ke tabel
    const { error: insertError } = await supabase
      .from("organization_structure")
      .insert([{ name, position, side, level, image_url }]);

    if (insertError) throw insertError;

    return NextResponse.json({ message: "Data berhasil ditambahkan" });
  } catch (err: any) {
    console.error("Add error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
