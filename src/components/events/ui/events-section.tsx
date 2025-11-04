"use client";

import { useRouter } from "next/navigation";

export default function EventsSection({ events }: { events: any[] }) {
  const router = useRouter();

  if (!events || events.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        Belum ada event tersedia.
      </div>
    );
  }

  // ambil hanya 3 event terbaru buat di Home
  const displayedEvents = events.slice(0, 3);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">🎉 Event Terbaru</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {displayedEvents.map((event) => (
            <div
              key={event.id}
              className="border rounded-xl bg-white shadow hover:shadow-md transition p-4 flex flex-col justify-between"
            >
              {event.image_url && (
                <img
                  src={event.image_url}
                  alt={event.title}
                  className="rounded-lg w-full h-40 object-cover mb-3"
                />
              )}

              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{event.date}</p>
              <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                {event.description?.replace(/<[^>]*>?/gm, "").slice(0, 100)}...
              </p>

              <button
                onClick={() => router.push(`/events/${event.id}`)}
                className="mt-auto bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
              >
                Lihat Detail
              </button>
            </div>
          ))}
        </div>

        {/* Tombol Lihat Semua */}
        <div className="text-center mt-8">
          <button
            onClick={() => router.push("/events")}
            className="bg-gray-700 text-white px-6 py-2 rounded-md hover:bg-gray-800 transition"
          >
            Lihat Semua Event
          </button>
        </div>
      </div>
    </section>
  );
}
