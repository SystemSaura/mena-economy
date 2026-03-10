import { articles, categories } from "@/data/articles";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "مقال غير موجود" };
  return {
    title: `${article.title} | اقتصاد الشرق`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) notFound();

  const categoryName =
    categories.find((c) => c.id === article.category)?.name || article.tag;

  const related = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <div className="relative w-full h-[55vh] md:h-[60vh] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute bottom-0 right-0 left-0">
          <div className="max-w-3xl mx-auto px-6 pb-12">
            <div className="flex items-center gap-2 text-[12px] text-white/50 mb-4">
              <Link href="/" className="hover:text-white transition-colors">الرئيسية</Link>
              <span>/</span>
              <Link href={`/category/${article.category}`} className="hover:text-white transition-colors">
                {categoryName}
              </Link>
            </div>
            <span className="text-amber-400 text-[11px] font-semibold tracking-wide uppercase">
              {article.tag}
            </span>
            <h1 className="text-white text-3xl md:text-[36px] font-bold leading-[1.6] mt-2">
              {article.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Article body */}
      <article className="max-w-3xl mx-auto px-6">
        {/* Floating author bar */}
        <div className="flex items-center gap-4 py-5 px-6 -mt-7 relative z-10 bg-white rounded-md shadow-lg border border-gray-100 mb-10">
          <Image
            src="/author.png"
            alt="حسام بعكة"
            width={48}
            height={48}
            className="rounded-full author-ring flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-gray-900 text-[15px]">حسام بعكة</p>
            <p className="text-[12px] text-gray-400">
              {formatDate(article.date)} · {article.readTime}
            </p>
          </div>
        </div>

        {/* Lead */}
        <p className="text-xl md:text-[22px] text-gray-600 leading-[2] mb-10 pr-5 border-r-3 border-amber-700" style={{ borderRightWidth: "3px", borderRightColor: "#b45309" }}>
          {article.excerpt}
        </p>

        {/* Content */}
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="divider-line" />

        {/* Author end box */}
        <div className="my-10 py-8 px-6 border border-gray-100 rounded-md flex items-start gap-5">
          <Image
            src="/author.png"
            alt="حسام بعكة"
            width={72}
            height={72}
            className="rounded-full author-ring flex-shrink-0"
          />
          <div>
            <p className="font-bold text-lg text-gray-900">حسام بعكة</p>
            <p className="text-[13px] text-gray-500 leading-[1.9] mt-1">
              كاتب ومحلل اقتصادي متخصص في شؤون الشرق الأوسط والاقتصاد العالمي.
              يقدم تحليلات معمّقة تربط بين الجيوسياسة والأسواق والتحولات الاقتصادية الكبرى.
            </p>
            <Link href="/about" className="text-[13px] text-amber-700 font-medium mt-2 inline-block hover:text-amber-900 transition-colors">
              المزيد عن الكاتب
            </Link>
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-t border-gray-100">
          <h2 className="text-lg font-bold mb-6">مقالات ذات صلة</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/article/${r.slug}`}
                className="group block card-hover"
              >
                <div className="relative aspect-video overflow-hidden rounded-md mb-3">
                  <img
                    src={r.image}
                    alt={r.title}
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <span className="text-[10px] text-amber-700 font-semibold">{r.tag}</span>
                <h3 className="text-[14px] font-bold leading-[1.8] mt-1 group-hover:text-amber-800 transition-colors">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
