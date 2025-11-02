"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface Article {
  id: string;
  title: string;
  content: string;
  category: string;
  image_url: string;
  created_at: string;
}

export default function ArticleSection() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("❌ Gagal ambil artikel:", err));
  }, []);

  
  const latestArticles = articles.slice(0, 4);
  const mainArticle = latestArticles[0];
  const sideArticles = latestArticles.slice(1, 4);

  return (
    <section id="articles" className="py-16 px-6 scroll-mt-24 bg-neutral-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-white mt-10 mb-20 text-center">
          Articles & News
        </h2>

        {latestArticles.length === 0 ? (
          <p className="text-center text-gray-300">Belum ada artikel 😔</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* 🥇 Artikel utama */}
            {mainArticle && (
              <a
                href={`/articles/${mainArticle.id}`}
                className="block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="relative w-full h-72">
                  <Image
                    src={mainArticle.image_url || "/placeholder.jpg"}
                    alt={mainArticle.title}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "/placeholder.jpg";
                    }}
                  />
                </div>
                <div className="p-6">
                  <span className="text-red-600 font-semibold uppercase text-sm">
                    {mainArticle.category}
                  </span>
                  <h3 className="text-2xl font-bold mt-2 mb-3">
                    {mainArticle.title}
                  </h3>
                  <p className="text-gray-700 text-sm">
                    {(() => {
                      const firstParagraphMatch = mainArticle.content.match(/<p>(.*?)<\/p>/);
                      const firstParagraph = firstParagraphMatch ? firstParagraphMatch[1] : mainArticle.content;
                      const textOnly = firstParagraph.replace(/<[^>]+>/g, "");
                      const words = textOnly.split(/\s+/).filter(Boolean);
                      const preview = words.slice(0, 120).join(" ");
                      return words.length > 120 ? preview + "..." : preview;
                    })()}
                  </p>
                </div>
              </a>
            )}

           <div className="flex flex-col gap-6 justify-start">
              {sideArticles.length > 0 ? (
                sideArticles.map((article) => (
                  <a
                    key={article.id}
                    href={`/articles/${article.id}`}
                    className="flex bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.02] transition-transform duration-300 h-[130px]"
                  >
                    <div className="relative w-32 h-full flex-shrink-0">
                      <Image
                        src={article.image_url || "/placeholder.jpg"}
                        alt={article.title}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/placeholder.jpg";
                        }}
                      />
                    </div>
                    <div className="p-4 overflow-hidden">
                      <span className="text-red-600 font-semibold uppercase text-xs">
                        {article.category}
                      </span>
                      <h4 className="text-lg font-semibold mt-1 mb-1 truncate">
                        {article.title}
                      </h4>
                      <p className="text-gray-700 text-sm mb-4">
                        {(() => {
                          const firstParagraphMatch = article.content.match(/<p>(.*?)<\/p>/);
                          const firstParagraph = firstParagraphMatch ? firstParagraphMatch[1] : article.content;
                          const textOnly = firstParagraph.replace(/<[^>]+>/g, "");
                          const words = textOnly.split(/\s+/).filter(Boolean);
                          const preview = words.slice(0, 120).join(" ");
                          return words.length > 120 ? preview + "..." : preview;
                        })()}
                      </p> 
                    </div>
                  </a>
                ))
              ) : (
                <p className="text-gray-400 text-center italic">
                
                </p>
              )}
            </div>
          </div>
        )}

  =
        <div className="text-center mt-12">
          <a
            href="/articles"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            📚 Lihat Semua Artikel
          </a>
        </div>
      </div>
    </section>
  );
}
