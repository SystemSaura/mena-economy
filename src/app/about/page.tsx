import Image from "next/image";
import Link from "next/link";
import { articles, categories } from "@/data/articles";

export default function AboutPage() {
  const totalWords = articles.reduce((acc, a) => {
    const text = a.content.replace(/<[^>]*>/g, "");
    return acc + text.split(/\s+/).length;
  }, 0);
  const wordCount = Math.floor(totalWords / 1000);

  const latestArticles = articles.slice(0, 4);

  const categoryCounts = categories.map((cat) => ({
    ...cat,
    count: articles.filter((a) => a.category === cat.id).length,
  }));

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
        <div className="shrink-0">
          <Image
            src="/author.png"
            alt="حسام بعكة"
            width={180}
            height={180}
            className="rounded-full author-ring"
          />
        </div>
        <div className="text-center md:text-right">
          <h1 className="text-4xl font-bold mb-2">حسام بعكة</h1>
          <p className="text-amber-700 font-medium text-[15px] mb-4">
            كاتب ومحلل اقتصادي
          </p>
          <p className="text-gray-500 leading-relaxed text-[15px] max-w-lg">
            أكتب عن الاقتصاد كما ينبغي أن يُقرأ: بعيدًا عن الضجيج، وقريبًا من
            الفهم. أسعى لتقديم تحليل عربي رصين يربط بين السياسة والمال
            والجغرافيا.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <div className="text-center py-6 border border-gray-100 rounded-lg">
          <p className="text-3xl font-bold text-gray-900">
            {articles.length}
          </p>
          <p className="text-[12px] text-gray-400 mt-1">مقال منشور</p>
        </div>
        <div className="text-center py-6 border border-gray-100 rounded-lg">
          <p className="text-3xl font-bold text-gray-900">
            {categories.length}
          </p>
          <p className="text-[12px] text-gray-400 mt-1">قسم متخصص</p>
        </div>
        <div className="text-center py-6 border border-gray-100 rounded-lg">
          <p className="text-3xl font-bold text-gray-900">+{wordCount}</p>
          <p className="text-[12px] text-gray-400 mt-1">ألف كلمة</p>
        </div>
        <div className="text-center py-6 border border-gray-100 rounded-lg">
          <p className="text-3xl font-bold text-gray-900">
            {new Date().getFullYear() - 2024}+
          </p>
          <p className="text-[12px] text-gray-400 mt-1">سنوات كتابة</p>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-line" />

      {/* About the Platform */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          عن المنصة
        </h2>
        <div className="text-gray-600 leading-[2.1] text-[16px] space-y-5">
          <p>
            <strong className="text-gray-800">اقتصاد الشرق</strong> منصة
            تحليلية مستقلة تقدم قراءات معمّقة تتجاوز الأخبار السريعة نحو الفهم
            العميق للتحولات الاقتصادية في المنطقة والعالم.
          </p>
          <p>
            من أسواق النفط والطاقة إلى التجارة الدولية والعملات الرقمية، نسعى
            لتقديم محتوى عربي رصين يليق بقارئ يبحث عن المعرفة لا الإثارة.
          </p>
          <p>
            نؤمن بأن الاقتصاد ليس أرقامًا جامدة، بل قصة حيّة تتشابك فيها
            السياسة والجغرافيا والثقافة. ولهذا نكتب بلغة تجمع بين الدقة
            الأكاديمية والسرد الصحفي الجذاب.
          </p>
        </div>
      </section>

      {/* Vision & Approach */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          الرؤية والمنهج
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border border-gray-100 rounded-lg">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mb-4">
              <span className="text-amber-700 text-lg">🔍</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">تحليل معمّق</h3>
            <p className="text-gray-500 text-[14px] leading-relaxed">
              نتجاوز العناوين السريعة نحو قراءة السياق الكامل، ونربط بين
              الأحداث الاقتصادية وجذورها السياسية والاجتماعية.
            </p>
          </div>
          <div className="p-6 border border-gray-100 rounded-lg">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mb-4">
              <span className="text-amber-700 text-lg">🌍</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">منظور إقليمي</h3>
            <p className="text-gray-500 text-[14px] leading-relaxed">
              نركّز على اقتصادات الشرق الأوسط وشمال أفريقيا مع ربطها
              بالتحولات الاقتصادية العالمية الكبرى.
            </p>
          </div>
          <div className="p-6 border border-gray-100 rounded-lg">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mb-4">
              <span className="text-amber-700 text-lg">📊</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">استقلالية تامة</h3>
            <p className="text-gray-500 text-[14px] leading-relaxed">
              لا نتبع أجندة سياسية أو تجارية. نكتب ما نراه صحيحًا، ونحلّل
              بناءً على البيانات والوقائع لا الانطباعات.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider-line" />

      {/* Categories / Areas of Focus */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          مجالات التغطية
        </h2>
        <div className="flex flex-wrap gap-3">
          {categoryCounts.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-100 rounded-lg text-[14px] text-gray-700 hover:border-amber-700 hover:text-amber-700 transition-colors"
            >
              <span>{cat.name}</span>
              <span className="text-[11px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                {cat.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">أحدث المقالات</h2>
          <Link
            href="/"
            className="text-[13px] text-amber-700 hover:underline"
          >
            عرض الكل ←
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {latestArticles.map((article) => (
            <Link
              key={article.id}
              href={`/article/${article.slug}`}
              className="group block p-5 border border-gray-100 rounded-lg hover:border-gray-200 transition-colors"
            >
              <span className="text-[11px] text-amber-700 font-medium">
                {article.tag}
              </span>
              <h3 className="font-bold text-gray-900 mt-1.5 mb-2 text-[15px] leading-relaxed group-hover:text-amber-800 transition-colors line-clamp-2">
                {article.title}
              </h3>
              <p className="text-gray-400 text-[13px] line-clamp-2 leading-relaxed">
                {article.excerpt}
              </p>
              <div className="flex items-center gap-3 mt-3 text-[11px] text-gray-400">
                <span>{article.date}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="divider-line" />

      {/* CTA */}
      <section className="text-center py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          ابدأ القراءة
        </h2>
        <p className="text-gray-500 text-[15px] mb-8 max-w-md mx-auto leading-relaxed">
          تصفّح مقالاتنا واكتشف تحليلات اقتصادية معمّقة تساعدك على فهم ما يحدث
          في المنطقة والعالم.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-block bg-gray-900 text-white px-8 py-2.5 rounded text-[13px] font-medium hover:bg-gray-800 transition-all"
          >
            تصفّح المقالات
          </Link>
          <Link
            href="/category/oil"
            className="inline-block border border-gray-200 text-gray-700 px-8 py-2.5 rounded text-[13px] font-medium hover:border-gray-900 hover:text-gray-900 transition-all"
          >
            النفط والطاقة
          </Link>
        </div>
      </section>
    </div>
  );
}
