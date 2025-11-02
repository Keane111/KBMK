"use client";

import React from "react";

export default function EventsSection({ events }: { events: any[] }) {
  if (events.length === 0)
    return (
      <div className="text-center text-gray-600 py-20">
        Belum ada event yang akan datang.
      </div>
    );

  const [first, ...rest] = events;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Bagian Judul */}
      <h2 className="text-5xl font-bold text-red mt-4 mb-12 text-center">
        Events
      </h2>

      {/* Bagian Upcoming */}
      <h1 className="text-3xl font-bold text-red-700 mb-6">Upcoming</h1>
      <div className="grid md:grid-cols-3 gap-8 items-stretch">
        {/* Event utama */}
        {first && (
          <div className="md:col-span-2 border-2 border-red-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-full h-72 overflow-hidden">
              <img
                src={first.image_url || "/placeholder.png"}
                alt={first.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <h2 className="text-2xl font-semibold mb-2">{first.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {first.description?.slice(0, 200) || "Tidak ada deskripsi."}
              </p>
            </div>
          </div>
        )}

        {/* Event kecil */}
        <div className="flex flex-col gap-6">
          {rest.slice(0, 2).map((ev) => (
            <div
              key={ev.id}
              className="flex border-2 border-red-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-1/2 h-40 overflow-hidden">
                <img
                  src={ev.image_url || "/placeholder.png"}
                  alt={ev.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4 w-1/2 flex flex-col justify-between">
                <h3 className="font-semibold text-lg">{ev.title}</h3>
                <p className="text-xs text-gray-600 line-clamp-4 leading-snug">
                  {ev.description?.slice(0, 120) || "Tidak ada deskripsi."}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
