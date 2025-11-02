"use client";
import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import EventsSection from "./ui/events-section";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("date", { ascending: true });

      if (error) {
        console.error("❌ Supabase Error:", error);
      } else {
        console.log("✅ Data fetched:", data);
      }

      setEvents(data || []);
    };

    fetchData();
  }, []);

  return <EventsSection events={events} />;
}
