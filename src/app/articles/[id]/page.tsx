"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Article {
  id: string;
  title: string;
  content: string;
  category: string;
  image_url: string;
  author: string;
  created_at: string;
}

export default function ArticleDetailPage() {
  const [article, setArticle] = useState<Article | null>(null);
  const { id } = useParams();
  const router = useRouter();

  useEffect(() => {
    if (!id) return;
    fetch(`/api/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!article) {
    return <p className="text-center text-gray-500 mt-20">Memuat artikel...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.push("/articles")}
          className="text-blue-600 hover:text-blue-800 font-semibold mb-6"
        >
          ← Kembali
        </button>

        <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
        <div className="flex items-center justify-between text-gray-500 text-sm mb-6">
          <span>✍️ {article.author}</span>
          <span>📅 {new Date(article.created_at).toLocaleDateString("id-ID")}</span>
        </div>

        {article.image_url && (
          <img
            src={article.image_url}
            alt={article.title}
            className="w-full rounded-xl mb-8 shadow-md"
          />
        )}

        
        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>
    </div>
  );
}
