"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      if (!id) return;
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("id", id)
        .single();

      if (error) console.error(error);
      else setEvent(data);
      setLoading(false);
    };
    fetchEvent();
  }, [id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!event) return <div className="text-center py-20">Event tidak ditemukan</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <img
        src={event.image_url || "/placeholder.png"}
        alt={event.title}
        className="w-full h-80 object-cover rounded-xl border-4 border-red-700 mb-6"
      />

      <h1 className="text-3xl font-bold text-red-700 mb-4">{event.title}</h1>
      <p className="text-gray-700 mb-6 whitespace-pre-line">{event.description}</p>

      <div className="text-sm text-gray-500">
        <p>
          📅 <strong>Tanggal:</strong>{" "}
          {event.date ? new Date(event.date).toLocaleDateString("id-ID") : "Belum ditentukan"}
        </p>
        <p>
          📍 <strong>Lokasi:</strong> {event.location || "Tidak ada lokasi"}
        </p>
      </div>
    </div>
  );
}
