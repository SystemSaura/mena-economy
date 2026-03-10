import { articles, categories } from "@/data/articles";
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

function getByCategory(catId: string, count: number, exclude: number[] = []) {
  return articles
    .filter((a) => a.category === catId && !exclude.includes(a.id))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

export default function Home() {
  const sorted = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const hero = sorted[0];
  const secondary = sorted.slice(1, 3);
  const used = [hero.id, ...secondary.map((a) => a.id)];

  // Category sections
  const geopolitics = getByCategory("geopolitics", 5, used);
  used.push(...geopolitics.map((a) => a.id));

  const oil = getByCategory("oil", 4, used);
  used.push(...oil.map((a) => a.id));

  const markets = getByCategory("markets", 4, used);
  used.push(...markets.map((a) => a.id));

  const trade = getByCategory("trade", 4, used);
  used.push(...trade.map((a) => a.id));

  const globalEcon = getByCategory("global-economy", 6, used);
  used.push(...globalEcon.map((a) => a.id));

  // Featured pull quote — pick a strong article
  const featureQuote = sorted.find(a => a.id === 34) || geopolitics[0] || sorted[3];

  // Remaining articles not yet shown
  const remaining = sorted.filter((a) => !used.includes(a.id));

  return (
    <div>
      {/* ═══════════ AUTHOR INTRO ═══════════ */}
      <section className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/about" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
            <Image
              src="/author.png"
              alt="حسام بعكة"
              width={56}
              height={56}
              className="rounded-full author-ring flex-shrink-0"
            />
            <div>
              <p className="font-bold text-lg text-gray-900">حسام بعكة</p>
              <p className="text-[13px] text-gray-500 leading-relaxed">
                ما وراء الأرقام — قراءات في اقتصاد القوة والجغرافيا
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* ═══════════ HERO ZONE ═══════════ */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-4">
        <div className="grid lg:grid-cols-12 gap-4">
          {/* Main hero */}
          <Link
            href={`/article/${hero.slug}`}
            className="lg:col-span-7 group block relative overflow-hidden rounded-lg aspect-[16/10] lg:aspect-auto lg:min-h-[480px]"
          >
            <img
              src={hero.image}
              alt={hero.title}
              className="absolute inset-0 w-full h-full object-cover img-zoom"
            />
            <div className="hero-overlay absolute inset-0" />
            <div className="absolute bottom-0 right-0 left-0 p-8">
              <span className="inline-block text-amber-400 text-[11px] font-semibold tracking-wide mb-3 uppercase">
                {hero.tag}
              </span>
              <h2 className="text-white text-2xl md:text-[32px] font-bold leading-[1.7] mb-3 group-hover:text-amber-300 transition-colors">
                {hero.title}
              </h2>
              <p className="text-gray-300 text-[15px] leading-relaxed max-w-2xl line-clamp-2">
                {hero.excerpt}
              </p>
              <p className="text-gray-500 text-xs mt-4">{formatDate(hero.date)}</p>
            </div>
          </Link>

          {/* Secondary stack */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {secondary.map((article) => (
              <Link
                key={article.id}
                href={`/article/${article.slug}`}
                className="group block relative overflow-hidden rounded-lg flex-1 min-h-[230px]"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
                <div className="hero-overlay absolute inset-0" />
                <div className="absolute bottom-0 right-0 left-0 p-6">
                  <span className="text-amber-400 text-[10px] font-semibold tracking-wide uppercase">
                    {article.tag}
                  </span>
                  <h3 className="text-white text-[18px] font-bold leading-[1.7] mt-1.5 group-hover:text-amber-300 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-[11px] mt-2">{formatDate(article.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TICKER ═══════════ */}
      <section className="border-y border-gray-100 bg-gray-50/60">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6 overflow-x-auto no-scrollbar">
          <span className="flex-shrink-0 text-[11px] font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded">
            آخر التحليلات
          </span>
          {sorted.slice(0, 8).map((a, i) => (
            <Link
              key={a.id}
              href={`/article/${a.slug}`}
              className="flex-shrink-0 text-[13px] text-gray-600 hover:text-amber-800 transition-colors whitespace-nowrap"
            >
              {a.title}
              {i < 7 && <span className="text-gray-200 mr-6">|</span>}
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════ CATEGORIES NAV ═══════════ */}
      <section className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const count = articles.filter((a) => a.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className="flex-shrink-0 px-4 py-1.5 border border-gray-200 hover:border-amber-600 hover:text-amber-800 rounded-full text-[13px] font-medium text-gray-600 transition-all"
              >
                {cat.name}
                <span className="text-gray-300 mr-1.5 text-[11px]">{count}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ═══════════ GEOPOLITICS: Feature + List ═══════════ */}
      {geopolitics.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-8">
          <SectionHeader title="جيوسياسة اقتصادية" href="/category/geopolitics" />
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Lead article — large */}
            {geopolitics[0] && (
              <div className="lg:col-span-7">
                <Link
                  href={`/article/${geopolitics[0].slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-4">
                    <img
                      src={geopolitics[0].image}
                      alt={geopolitics[0].title}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <h3 className="text-xl font-bold leading-[1.8] group-hover:text-amber-800 transition-colors">
                    {geopolitics[0].title}
                  </h3>
                  <p className="text-[14px] text-gray-500 leading-[1.9] mt-2 line-clamp-3">
                    {geopolitics[0].excerpt}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-3">{formatDate(geopolitics[0].date)} · {geopolitics[0].readTime}</p>
                </Link>
              </div>
            )}
            {/* Side list — compact */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-gray-100">
              {geopolitics.slice(1).map((a) => (
                <Link
                  key={a.id}
                  href={`/article/${a.slug}`}
                  className="group flex gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="relative w-28 h-20 flex-shrink-0 overflow-hidden rounded">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[15px] font-bold leading-[1.8] group-hover:text-amber-800 transition-colors line-clamp-2">
                      {a.title}
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-1">{formatDate(a.date)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════ EDITORIAL HIGHLIGHT ═══════════ */}
      {featureQuote && (
        <section className="editorial-highlight my-4">
          <div className="max-w-7xl mx-auto px-6 py-14">
            <Link href={`/article/${featureQuote.slug}`} className="block group">
              <div className="max-w-3xl">
                <span className="text-amber-600 text-[11px] font-semibold tracking-wide uppercase">
                  قراءة مميزة
                </span>
                <blockquote className="text-[22px] md:text-[26px] font-bold leading-[1.9] mt-4 text-gray-900 group-hover:text-amber-900 transition-colors">
                  {featureQuote.title}
                </blockquote>
                <p className="text-gray-500 text-[15px] leading-[1.9] mt-4 max-w-2xl">
                  {featureQuote.excerpt}
                </p>
                <div className="flex items-center gap-3 mt-6">
                  <Image
                    src="/author.png"
                    alt="حسام بعكة"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <span className="text-[13px] text-gray-500">حسام بعكة · {featureQuote.readTime}</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ═══════════ OIL & ENERGY: Horizontal cards ═══════════ */}
      {oil.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-8">
          <SectionHeader title="النفط والطاقة" href="/category/oil" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {oil.map((a) => (
              <Link
                key={a.id}
                href={`/article/${a.slug}`}
                className="group block card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-3">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <span className="text-[10px] text-amber-700 font-semibold">{a.tag}</span>
                <h4 className="text-[15px] font-bold leading-[1.8] mt-1 group-hover:text-amber-800 transition-colors line-clamp-2">
                  {a.title}
                </h4>
                <p className="text-[12px] text-gray-400 mt-2">{formatDate(a.date)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ═══════════ MARKETS: 2-col feature ═══════════ */}
      {markets.length > 0 && (
        <section className="bg-gray-50/50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6 py-10">
            <SectionHeader title="الأسواق المالية" href="/category/markets" />
            <div className="grid md:grid-cols-2 gap-8">
              {/* First article — large with excerpt */}
              {markets[0] && (
                <Link
                  href={`/article/${markets[0].slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-4">
                    <img
                      src={markets[0].image}
                      alt={markets[0].title}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <h3 className="text-lg font-bold leading-[1.8] group-hover:text-amber-800 transition-colors">
                    {markets[0].title}
                  </h3>
                  <p className="text-[13px] text-gray-500 leading-[1.9] mt-2 line-clamp-2">
                    {markets[0].excerpt}
                  </p>
                </Link>
              )}
              {/* Remaining — stacked list */}
              <div className="flex flex-col divide-y divide-gray-200">
                {markets.slice(1).map((a) => (
                  <Link
                    key={a.id}
                    href={`/article/${a.slug}`}
                    className="group flex gap-4 py-5 first:pt-0 last:pb-0"
                  >
                    <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                      <img
                        src={a.image}
                        alt={a.title}
                        className="w-full h-full object-cover img-zoom"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[15px] font-bold leading-[1.8] group-hover:text-amber-800 transition-colors">
                        {a.title}
                      </h4>
                      <p className="text-[12px] text-gray-400 mt-1.5">{formatDate(a.date)} · {a.readTime}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════ TRADE: Wide image + text overlay ═══════════ */}
      {trade.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-10">
          <SectionHeader title="التجارة الدولية" href="/category/trade" />
          <div className="grid md:grid-cols-2 gap-5">
            {trade.map((a) => (
              <Link
                key={a.id}
                href={`/article/${a.slug}`}
                className="group block relative overflow-hidden rounded-lg aspect-[16/9]"
              >
                <img
                  src={a.image}
                  alt={a.title}
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
                <div className="hero-overlay absolute inset-0" />
                <div className="absolute bottom-0 right-0 left-0 p-6">
                  <span className="text-amber-400 text-[10px] font-semibold tracking-wide uppercase">
                    {a.tag}
                  </span>
                  <h4 className="text-white text-[17px] font-bold leading-[1.7] mt-1.5 group-hover:text-amber-300 transition-colors">
                    {a.title}
                  </h4>
                  <p className="text-gray-400 text-[12px] mt-2">{formatDate(a.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ═══════════ GLOBAL ECONOMY: Magazine grid ═══════════ */}
      {globalEcon.length > 0 && (
        <section className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-white">الاقتصاد العالمي</h2>
              <Link
                href="/category/global-economy"
                className="text-[12px] text-amber-400 hover:text-amber-300 font-medium transition-colors"
              >
                جميع المقالات ←
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {/* First — spans full width on mobile, large card */}
              {globalEcon[0] && (
                <Link
                  href={`/article/${globalEcon[0].slug}`}
                  className="md:col-span-2 md:row-span-2 group block relative overflow-hidden rounded-lg min-h-[360px]"
                >
                  <img
                    src={globalEcon[0].image}
                    alt={globalEcon[0].title}
                    className="absolute inset-0 w-full h-full object-cover img-zoom"
                  />
                  <div className="hero-overlay absolute inset-0" />
                  <div className="absolute bottom-0 right-0 left-0 p-8">
                    <h3 className="text-white text-xl md:text-[24px] font-bold leading-[1.8] group-hover:text-amber-300 transition-colors">
                      {globalEcon[0].title}
                    </h3>
                    <p className="text-gray-300 text-[14px] leading-relaxed mt-3 line-clamp-2">
                      {globalEcon[0].excerpt}
                    </p>
                    <p className="text-gray-500 text-[11px] mt-3">{formatDate(globalEcon[0].date)}</p>
                  </div>
                </Link>
              )}
              {/* Side cards */}
              {globalEcon.slice(1, 3).map((a) => (
                <Link
                  key={a.id}
                  href={`/article/${a.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg mb-3">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <h4 className="text-[15px] font-bold leading-[1.8] text-white group-hover:text-amber-300 transition-colors">
                    {a.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1.5">{formatDate(a.date)}</p>
                </Link>
              ))}
              {/* Bottom row */}
              {globalEcon.slice(3).map((a) => (
                <Link
                  key={a.id}
                  href={`/article/${a.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg mb-3">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <h4 className="text-[15px] font-bold leading-[1.8] text-white group-hover:text-amber-300 transition-colors">
                    {a.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1.5">{formatDate(a.date)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════ AUTHOR MIDPOINT ═══════════ */}

      {/* ═══════════ REMAINING ARTICLES: Alternating layouts ═══════════ */}
      {remaining.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-10">
          <h2 className="text-lg font-bold mb-8 pb-3 border-b border-gray-200">المزيد من التحليلات</h2>

          {/* First row: 3-col cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {remaining.slice(0, 3).map((a) => (
              <Link
                key={a.id}
                href={`/article/${a.slug}`}
                className="group block card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg mb-3">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <span className="text-[10px] text-amber-700 font-semibold">{a.tag}</span>
                <h4 className="text-[15px] font-bold leading-[1.8] mt-1 group-hover:text-amber-800 transition-colors">
                  {a.title}
                </h4>
                <p className="text-[12px] text-gray-400 leading-relaxed mt-1.5 line-clamp-2">
                  {a.excerpt}
                </p>
              </Link>
            ))}
          </div>

          {/* Second row: Horizontal list style */}
          <div className="flex flex-col divide-y divide-gray-100 mb-10">
            {remaining.slice(3, 8).map((a) => (
              <Link
                key={a.id}
                href={`/article/${a.slug}`}
                className="group flex gap-5 py-5 first:pt-0"
              >
                <div className="relative w-36 h-24 md:w-44 md:h-28 flex-shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-amber-700 font-semibold">{a.tag}</span>
                  <h4 className="text-[16px] font-bold leading-[1.8] mt-0.5 group-hover:text-amber-800 transition-colors">
                    {a.title}
                  </h4>
                  <p className="text-[13px] text-gray-400 leading-relaxed mt-1 line-clamp-2 hidden md:block">
                    {a.excerpt}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-2">{formatDate(a.date)} · {a.readTime}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Third row: 4-col compact grid */}
          {remaining.length > 8 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {remaining.slice(8).map((a) => (
                <Link
                  key={a.id}
                  href={`/article/${a.slug}`}
                  className="group block card-hover"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-3">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <span className="text-[10px] text-amber-700 font-semibold">{a.tag}</span>
                  <h4 className="text-[14px] font-bold leading-[1.8] mt-1 group-hover:text-amber-800 transition-colors line-clamp-2">
                    {a.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 mt-1.5">{formatDate(a.date)}</p>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

/* ─── Section header component ─── */
function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-200">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      <Link
        href={href}
        className="text-[12px] text-amber-700 hover:text-amber-900 font-medium transition-colors"
      >
        جميع المقالات ←
      </Link>
    </div>
  );
}
