"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Article {
  id: string;
  title: string;
  content: string;
  category: string;
  image_url: string;
  author: string;
  created_at: string;
}

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error(err));
  }, []);

 
  const handleClick = (id: string) => {
    router.push(`/articles/${id}`);
  };

 
  const handleBack = () => {
    router.push("/#articles");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      
      <div className="max-w-6xl mx-auto mb-8">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold transition"
        >
          ← Kembali
        </button>
      </div>

      <h1 className="text-4xl font-bold text-center mb-10">
        📰 Artikel & News
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {articles.map((article) => (
          <div
            key={article.id}
            onClick={() => handleClick(article.id)}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
          >
            <img
              src={article.image_url || "https://placehold.co/600x400?text=No+Image"}

              alt={article.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <span className="text-sm text-red-600 font-semibold uppercase">
                {article.category}
              </span>
              <h2 className="text-xl font-bold mt-2 mb-3">
                {article.title}
              </h2>
              <p className="text-gray-700 text-sm mb-4">
  {(() => {
  
    const firstParagraphMatch = article.content.match(/<p>(.*?)<\/p>/);
    const firstParagraph = firstParagraphMatch
      ? firstParagraphMatch[1]
      : article.content;

    
    const textOnly = firstParagraph.replace(/<[^>]+>/g, "");

    
    const words = textOnly.split(/\s+/).filter(Boolean);

   
    const preview = words.slice(0, 20).join(" ");

    
    return words.length > 20 ? preview + "..." : preview;
  })()}
</p>


              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>✍️ {article.author}</span>
                <span>
                  📅 {new Date(article.created_at).toLocaleDateString("id-ID")}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {articles.length === 0 && (
        <p className="text-center text-gray-500 mt-20">Belum ada artikel 😔</p>
      )}
    </div>
  );
}
