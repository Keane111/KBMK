"use client";

import { useEffect, useState } from "react";

interface Member {
  id: number;
  name: string;
  role: string;
  image_url: string;
  order_level: number;
  side: "left" | "center" | "right" | null;
}

export default function OrganizationStructure() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/organization")
      .then((res) => res.json())
      .then((data) => {
        setMembers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-8 text-gray-500">Loading...</p>;

  // Grup berdasarkan order_level
  const grouped = members.reduce((acc: any, member) => {
    acc[member.order_level] = acc[member.order_level] || [];
    acc[member.order_level].push(member);
    return acc;
  }, {});

  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl font-bold text-red-700 mb-10">Organization Structure</h2>

      <div className="flex flex-col gap-12 items-center">
        {Object.keys(grouped)
          .sort((a, b) => Number(a) - Number(b))
          .map((level) => (
            <div
              key={level}
              className="flex flex-wrap justify-center gap-12 max-w-5xl"
            >
              {grouped[level]
                .sort((a: Member, b: Member) => {
                  const sideOrder = { left: 1, center: 2, right: 3 };
                  return (sideOrder[a.side ?? "center"] ?? 2) - (sideOrder[b.side ?? "center"] ?? 2);
                })
                .map((member: Member) => (
                  <div
                    key={member.id}
                    className="flex flex-col items-center text-center"
                  >
                   <img
  src={member.image_url || "/placeholder.png"}
  alt={member.name}
  className="w-40 h-40 object-cover rounded-xl border-4 border-red-700 shadow-lg"
/>

                    <p className="font-bold mt-3 text-red-700">{member.role}</p>
                    <p className="text-gray-600">{member.name}</p>
                  </div>
                ))}
            </div>
          ))}
      </div>
    </section>
  );
}
