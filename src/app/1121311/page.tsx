"use client";
import React, { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css";

// ✅ Supabase setup
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const Page = () => {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("artikel");
  const [author, setAuthor] = useState("Admin");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [article, setArticle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [articles, setArticles] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  // ✅ Quill setup with custom image uploader
  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image"],
          ["clean"],
        ],
        handlers: {
          image: async function (this: any) {
            const input = document.createElement("input");
            input.setAttribute("type", "file");
            input.setAttribute("accept", "image/*");
            input.click();

            input.onchange = async () => {
              const file = input.files?.[0];
              if (!file) return;

              try {
                const filePath = `articles/${Date.now()}_${file.name}`;
                const { error } = await supabase.storage
                  .from("articles")
                  .upload(filePath, file);

                if (error) throw error;

                const { data } = supabase.storage
                  .from("articles")
                  .getPublicUrl(filePath);

                const range = this.quill.getSelection(true);
                this.quill.insertEmbed(range.index, "image", data.publicUrl);
              } catch (err) {
                alert(
                  "❌ Gagal upload gambar di editor: " + (err as Error).message
                );
              }
            };
          },
        },
      },
    }),
    []
  );

  // ✅ Fetch artikel dari Supabase
  const fetchArticles = async () => {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setArticles(data || []);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // ✅ Tambah / Update artikel
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !article) {
      alert("Semua kolom wajib diisi!");
      return;
    }

    setIsSubmitting(true);
    try {
      let imageUrl = "";

      // 🔹 Upload gambar baru jika ada
      if (imageFile) {
        const filePath = `articles/${Date.now()}_${imageFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from("articles")
          .upload(filePath, imageFile);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from("articles")
          .getPublicUrl(filePath);

        imageUrl = data.publicUrl;
      }

      if (editingId) {
        // 🔹 Ambil data lama supaya gambar lama tidak hilang
        const { data: oldData, error: fetchError } = await supabase
          .from("articles")
          .select("image_url")
          .eq("id", editingId)
          .single();

        if (fetchError) throw fetchError;

        // 🔁 Update artikel
        const updates: any = {
          title,
          category,
          author,
          content: article,
          image_url: imageUrl || oldData?.image_url, // gunakan lama jika tidak upload baru
        };

        const { error: updateError } = await supabase
          .from("articles")
          .update(updates)
          .eq("id", editingId);

        if (updateError) throw updateError;

        alert("✅ Artikel berhasil diperbarui!");
        router.push("/"); // balik ke home
      } else {
        // ➕ Tambah artikel baru
        const { error } = await supabase.from("articles").insert([
          {
            title,
            category,
            author,
            image_url: imageUrl,
            content: article,
            created_at: new Date().toISOString(),
          },
        ]);

        if (error) throw error;

        alert("✅ Artikel berhasil dipublikasikan!");
      }

      // Reset form
      setTitle("");
      setArticle("");
      setImageFile(null);
      setEditingId(null);
      fetchArticles();
    } catch (error) {
      console.error(error);
      alert("❌ Gagal menyimpan artikel: " + (error as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ Hapus artikel
  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus artikel ini?")) return;

    const { error } = await supabase.from("articles").delete().eq("id", id);
    if (error) {
      alert("❌ Gagal menghapus artikel.");
    } else {
      alert("🗑️ Artikel berhasil dihapus!");
      fetchArticles();
    }
  };

  // ✅ Edit artikel (prefill form)
  const handleEdit = (art: any) => {
    setEditingId(art.id);
    setTitle(art.title);
    setCategory(art.category);
    setAuthor(art.author);
    setArticle(art.content);
    setImageFile(null); // biar user bisa upload baru
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Tombol kembali ke Home */}
      <button
        onClick={() => router.push("/")}
        className="bg-gray-500 text-white px-4 py-2 rounded-md mb-4 hover:bg-gray-600"
      >
        ← Kembali ke Home
      </button>

      <h1 className="text-2xl font-bold mb-4 text-gray-800">
        ✍️ {editingId ? "Edit Artikel" : "Tambah Artikel / News"}
      </h1>

      {/* Form Tambah/Edit */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Judul */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Judul</label>
          <input
            type="text"
            className="w-full border rounded-md p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Masukkan judul artikel..."
            required
          />
        </div>

        {/* Kategori */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Kategori</label>
          <select
            className="w-full border rounded-md p-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="artikel">Artikel</option>
            <option value="news">News</option>
          </select>
        </div>

        {/* Penulis */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Penulis</label>
          <input
            type="text"
            className="w-full border rounded-md p-2"
            value={author}
            readOnly
          />
        </div>

        {/* Upload gambar utama */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">
            Upload Gambar Utama
          </label>
          <div className="border-dashed border-2 rounded-md p-3 text-center">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
              className="block mx-auto"
            />
          </div>
        </div>

        {/* Isi Artikel */}
        <div>
          <label className="block font-medium text-gray-700 mb-2">
            Isi Artikel
          </label>
          <ReactQuill
            theme="snow"
            value={article}
            onChange={setArticle}
            modules={modules}
            placeholder="Tulis isi artikel di sini..."
          />
        </div>

        {/* Tombol Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Menyimpan..."
            : editingId
            ? "Perbarui Artikel"
            : "Publikasikan Artikel"}
        </button>
      </form>

      {/* Daftar Artikel */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-3 text-gray-800">
          📚 Daftar Artikel
        </h2>
        {articles.length === 0 ? (
          <p className="text-gray-500">Belum ada artikel.</p>
        ) : (
          <div className="space-y-4">
            {articles.map((art) => (
              <div
                key={art.id}
                className="border rounded-lg p-4 shadow-sm flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-lg">{art.title}</h3>
                  <p className="text-sm text-gray-600">
                    {art.category} • {art.author}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(art)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(art.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
  