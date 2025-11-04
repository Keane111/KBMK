"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <button
        onClick={() => router.push("/")}
        className="bg-gray-500 text-white px-4 py-2 rounded-md mb-4 hover:bg-gray-600"
      >
        ← Kembali ke Home
      </button>

      <h1 className="text-2xl font-bold mb-6 text-center">📅 Semua Event</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white"
          >
            {event.image_url && (
              <img
                src={event.image_url}
                alt={event.title}
                className="rounded-md w-full h-40 object-cover mb-3"
              />
            )}
            <h2 className="font-semibold text-lg mb-1">{event.title}</h2>
            <p className="text-gray-600 text-sm mb-2">{event.date}</p>
            <button
              onClick={() => router.push(`/events/${event.id}`)}
              className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
            >
              Lihat Detail
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
