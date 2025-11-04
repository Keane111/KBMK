"use client";

import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { VisionMission } from "@/components/vission-mission";
import ArticlesSection from "@/components/articles-section";
import EventsSection from "@/components/events/ui/events-section";
import { ContactSection } from "@/components/contact-section";
import { createClient } from "@supabase/supabase-js";
import React, { useEffect, useState } from "react";
import OrganizationStructure from "@/components/organization-structure";




// 🔗 buat koneksi Supabase
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Home() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 📦 fetch data event dari Supabase
  useEffect(() => {
    const fetchEvents = async () => {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("date", { ascending: true });

      if (error) {
        console.error("❌ Error fetching events:", error);
      } else {
        setEvents(data || []);
      }
      setLoading(false);
    };

    fetchEvents();
  }, []);

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <OrganizationStructure />
      <VisionMission />
      <ArticlesSection />
      

      {/* Event section */}
      {loading ? (
        <div className="text-center text-gray-500 py-10">Loading events...</div>
      ) : (
        <EventsSection events={events} />
      )}

      <ContactSection />
    </main>
  );
}
