
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// 👇 fungsi untuk ambil data dari Supabase langsung (server-side)
async function getEvent(id: string) {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }
  return data;
}

// 👇 Server Component
export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ❗ Unwrap params pakai await
  const { id } = await params;

  // Ambil data event dari database
  const event = await getEvent(id);

  if (!event) {
    return <div className="text-center py-10">Event tidak ditemukan.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">{event.title}</h1>
      <p className="text-gray-500 mb-2">{new Date(event.date).toDateString()}</p>
      <img
        src={event.image_url}
        alt={event.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />
      <p className="text-lg text-gray-700">{event.description}</p>
      <div className="mt-8">
        <a
          href="/"
          className="text-blue-600 hover:underline font-medium"
        >
          ← Kembali ke Beranda
        </a>
      </div>
    </div>
  );
}
