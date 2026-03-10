import { articles, categories } from "@/data/articles";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function generateStaticParams() {
  return categories.map((cat) => ({ id: cat.id }));
}

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = categories.find((c) => c.id === id);
  if (!category) notFound();

  const items = articles
    .filter((a) => a.category === id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-10">
        <Link href="/" className="text-[12px] text-gray-400 hover:text-gray-900 transition-colors">
          ← الرئيسية
        </Link>
        <h1 className="text-2xl font-bold mt-3">{category.name}</h1>
        <p className="text-[13px] text-gray-400 mt-1">{items.length} مقال</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
        {items.map((article) => (
          <Link
            key={article.id}
            href={`/article/${article.slug}`}
            className="group block card-hover"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-md mb-4">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover img-zoom"
              />
            </div>
            <span className="text-[11px] text-amber-700 font-semibold tracking-wide">
              {article.tag}
            </span>
            <h3 className="text-[16px] font-bold leading-[1.8] mt-1.5 mb-2 group-hover:text-amber-800 transition-colors">
              {article.title}
            </h3>
            <p className="text-[13px] text-gray-400 leading-relaxed line-clamp-2">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-gray-100">
              <Image
                src="/author.png"
                alt="حسام بعكة"
                width={22}
                height={22}
                className="rounded-full"
              />
              <span className="text-[11px] text-gray-400">حسام بعكة · {formatDate(article.date)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
