"use client";
import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

// ✅ Supabase setup
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function EventAdminPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [eventType, setEventType] = useState("Seminar");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [events, setEvents] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  // 🔹 Ambil data event
  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setEvents(data || []);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // 🔹 Upload foto baru ke bucket Supabase
  const uploadImage = async (file: File, oldImageUrl?: string) => {
    const filePath = `Events/${Date.now()}_${file.name}`;
    const bucket = supabase.storage.from("Events");

    // Hapus gambar lama
    if (oldImageUrl) {
      try {
        const oldPath = oldImageUrl.split("/Events/")[1];
        await bucket.remove([oldPath]);
      } catch (err) {
        console.warn("Gagal hapus foto lama:", err);
      }
    }

    const { error } = await bucket.upload(filePath, file);
    if (error) throw error;

    const { data } = bucket.getPublicUrl(filePath);
    return data.publicUrl;
  };

  // 🔹 Submit (Tambah atau Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !date || !description) {
      alert("❌ Semua kolom wajib diisi!");
      return;
    }

    setIsSubmitting(true);

    try {
      let image_url = "";

      if (imageFile) {
        image_url = await uploadImage(imageFile);
      }

      if (editingId) {
        // 🔁 Update event
        const { data: oldData } = await supabase
          .from("events")
          .select("image_url")
          .eq("id", editingId)
          .single();

        const { error: updateError } = await supabase
          .from("events")
          .update({
            title,
            description,
            event_type: eventType,
            location,
            date,
            image_url: image_url || oldData?.image_url,
          })
          .eq("id", editingId);

        if (updateError) throw updateError;
        alert("✅ Event berhasil diperbarui!");
      } else {
        // ➕ Tambah event baru
        const { error } = await supabase.from("events").insert([
          {
            title,
            description,
            event_type: eventType,
            location,
            date,
            image_url,
            created_at: new Date().toISOString(),
          },
        ]);
        if (error) throw error;
        alert("✅ Event baru berhasil ditambahkan!");
      }

      // Reset form
      setTitle("");
      setEventType("Seminar");
      setLocation("");
      setDate("");
      setDescription("");
      setImageFile(null);
      setEditingId(null);
      fetchEvents();
    } catch (error: any) {
      console.error(error);
      alert("❌ Gagal menyimpan event: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 🔹 Edit event
  const handleEdit = (ev: any) => {
    setEditingId(ev.id);
    setTitle(ev.title);
    setEventType(ev.event_type);
    setLocation(ev.location);
    setDate(ev.date);
    setDescription(ev.description);
    setPreview(ev.image_url || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 🔹 Hapus event
  const handleDelete = async (id: string, image_url: string) => {
    if (!confirm("Yakin ingin menghapus event ini?")) return;

    try {
      // hapus data di database
      const { error } = await supabase.from("events").delete().eq("id", id);
      if (error) throw error;

      // hapus foto dari storage
      if (image_url) {
        const bucket = supabase.storage.from("Events");
        const path = image_url.split("/Events/")[1];
        await bucket.remove([path]);
      }

      alert("🗑️ Event berhasil dihapus!");
      fetchEvents();
    } catch (err) {
      console.error(err);
      alert("❌ Gagal menghapus event");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => router.push("/")}
        className="bg-gray-500 text-white px-4 py-2 rounded-md mb-4 hover:bg-gray-600"
      >
        ← Kembali ke Home
      </button>

      <h1 className="text-2xl font-bold mb-4">
        🎉 {editingId ? "Edit Event" : "Tambah Event"}
      </h1>

      {/* Form Event */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Judul Event</label>
          <input
            type="text"
            className="w-full border rounded-md p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Masukkan judul event..."
          />
        </div>

        <div>
          <label className="block font-medium">Jenis Event</label>
          <select
            className="w-full border rounded-md p-2"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
          >
            <option value="Seminar">Seminar</option>
            <option value="Workshop">Workshop</option>
            <option value="Festival">Festival</option>
            <option value="Religi">Religi</option>
            <option value="Other">Lainnya</option>
          </select>
        </div>

        <div>
          <label className="block font-medium">Lokasi</label>
          <input
            type="text"
            className="w-full border rounded-md p-2"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Lokasi event..."
          />
        </div>

        <div>
          <label className="block font-medium">Tanggal Event</label>
          <input
            type="date"
            className="w-full border rounded-md p-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-medium">Deskripsi</label>
          <textarea
            className="w-full border rounded-md p-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Masukkan deskripsi singkat..."
          />
        </div>

        <div>
          <label className="block font-medium">Upload Gambar</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setImageFile(file);
                setPreview(URL.createObjectURL(file));
              }
            }}
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-64 h-40 object-cover rounded mt-2"
            />
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700"
        >
          {isSubmitting
            ? "Menyimpan..."
            : editingId
            ? "Perbarui Event"
            : "Publikasikan Event"}
        </button>
      </form>

      {/* Daftar Event */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-3">📅 Daftar Event</h2>
        {events.length === 0 ? (
          <p className="text-gray-500">Belum ada event.</p>
        ) : (
          <div className="space-y-4">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="border rounded-lg p-4 shadow-sm flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-lg">{ev.title}</h3>
                  <p className="text-sm text-gray-600">
                    {ev.event_type} • {ev.location} •{" "}
                    {new Date(ev.date).toLocaleDateString("id-ID")}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(ev)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ev.id, ev.image_url)}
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
}
