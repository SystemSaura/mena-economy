# Batch 2: Articles 1–20 (20 articles)

## Project Context

You are working on **اقتصاد الشرق** (MENA Economy) — a Next.js Arabic economics analysis site.

- **Data file**: `src/data/articles.ts` — all articles are stored as TypeScript objects in a single array
- **Article interface**: `{ id, slug, category, tag, title, excerpt, date, readTime, image, content }`
- **Content format**: HTML string with `<p>`, `<h3>`, `<blockquote>`, and now `<img>` tags (rendered via `dangerouslySetInnerHTML`)
- **Article page**: `src/app/article/[slug]/page.tsx` — renders content inside `.article-content` div

## Your Task

Rewrite the `content` field of **articles with IDs 1 through 20** to match the writing style of **وضاح خنفر (Waddah Khanfar)**, former General Manager of Al Jazeera Network.

Each article must be **at least 1,500 words** and include **at least 3 inline images**.

Also update the `readTime` field to reflect the new longer content (estimate ~200 words/minute for Arabic).

## Waddah Khanfar Writing Style Guide

You must deeply emulate these characteristics:

### Opening Technique
- Never starts with dry facts. Opens with a **philosophical observation**, a **historical parallel**, or a **vivid scene** that frames the entire analysis
- First paragraph establishes the **emotional and intellectual gravity** of the topic
- Uses the technique of "zoom in on a detail, then zoom out to reveal the whole landscape"

### Rhetorical Architecture
- **Metaphor-driven titles and headers**: e.g. "زواج مصلحة يتصدّع من الداخل", "عنق الزجاجة الذي يتحكم بمصير الطاقة"
- **Layered argumentation**: presents the surface narrative, then peels back layers to reveal the deeper structural forces
- **Dialectical tension**: frames issues as contradictions — "ما يجمعه الخوف من الخسارة لا يصمد أمام إغراءات الربح"
- **Rhetorical questions** used sparingly but powerfully to punctuate key turning points

### Sentence Style
- Long, flowing sentences with embedded clauses, creating a sense of **sweeping panoramic analysis**
- Alternates between **long analytical sentences** and **short, punchy declarations** for dramatic effect
- Uses the Arabic dash (—) extensively for parenthetical depth
- Favors present tense narration even when discussing historical events, creating **immediacy**

### Analytical Depth
- **Geopolitical triangulation**: always connects at least 3 actors/forces in any analysis
- **Historical consciousness**: weaves in Ottoman, colonial, Cold War, and post-9/11 parallels
- **Structural analysis**: looks beyond events to underlying systems — "الاقتصاد قرار سياسي بامتياز"
- **Power mapping**: identifies who benefits, who loses, and what hidden agendas drive public positions
- Uses **specific data points** (percentages, dollar figures, dates) embedded naturally within narrative prose — never as bullet points or dry statistics

### Paragraph Architecture
- Each section (under an `<h3>`) should be **3-5 substantial paragraphs**
- Paragraphs are **long and dense** (8-15 lines each), not short blog-style snippets
- Each paragraph builds on the previous one — there's a clear **argumentative flow**
- Sections don't just describe — they **analyze, contextualize, and project forward**

### Closing Style
- Ends with a **sweeping philosophical reflection** that elevates the specific topic to a universal truth
- Often closes with a **memorable aphorism** or **provocative question** that lingers
- The final paragraph should feel like a **conclusion to an intellectual journey**, not a summary

### Emotional Register
- Serious, authoritative, but not cold — there is **moral passion** underneath the analysis
- Shows **empathy for affected populations** without being sentimental
- **Controlled anger** at injustice surfaces through word choice rather than explicit statements
- Maintains **journalistic dignity** — never polemical or preachy

## Image Requirements

Each article must contain **at least 3 images** embedded within the content HTML.

Use this format for inline images:

```html
<img src="https://images.unsplash.com/photo-XXXXXXXXX?w=800&q=80" alt="وصف عربي للصورة" />
```

**Rules for images:**
- Use real, valid Unsplash photo URLs (you can use any `photo-` ID from Unsplash)
- Each image should have a descriptive Arabic `alt` text
- Place images **between sections** (after an `</p>` and before an `<h3>`) to break up the text naturally
- Choose images that are **thematically relevant** to the surrounding content (e.g., oil rigs for energy articles, port cranes for maritime, city skylines for financial markets)
- Do NOT repeat the same image URL across articles or reuse hero image URLs
- The main article `image` field (hero image) stays as-is — these are additional in-body images

## Articles to Rewrite (IDs 1–20)

| ID | Slug | Title | Category |
|---|---|---|---|
| 1 | opec-production-cuts-2026 | تخفيضات أوبك+ الجديدة: هل تنجح في إنقاذ أسعار النفط من الانهيار؟ | النفط والطاقة |
| 2 | saudi-green-hydrogen-vision | الهيدروجين الأخضر: رهان السعودية على مستقبل ما بعد النفط | النفط والطاقة |
| 3 | iraq-oil-revenue-crisis | العراق في مفترق طرق: أزمة إيرادات النفط تُهدد الاستقرار الاجتماعي | النفط والطاقة |
| 4 | fed-rate-impact-arab-markets | قرارات الفيدرالي الأمريكي: كيف تتأثر البورصات العربية بتغييرات أسعار الفائدة؟ | الأسواق المالية |
| 5 | dubai-crypto-hub | دبي عاصمة الكريبتو العربية: تنظيم ذكي أم مغامرة محسوبة؟ | الأسواق المالية |
| 6 | saudi-ipo-wave | موجة الاكتتابات السعودية: تداول تتحول إلى ثالث أكبر بورصة في الأسواق الناشئة | الأسواق المالية |
| 7 | us-china-trade-war-arab-impact | الحرب التجارية الأمريكية-الصينية: العرب بين نارين | التجارة الدولية |
| 8 | egypt-suez-revenues-decline | تراجع إيرادات قناة السويس: ضربة مزدوجة للاقتصاد المصري | التجارة الدولية |
| 9 | gcc-india-trade-corridor | الممر التجاري الخليجي-الهندي: شراكة القرن الحادي والعشرين | التجارة الدولية |
| 10 | iran-sanctions-shadow-economy | اقتصاد الظل الإيراني: كيف تتحايل طهران على العقوبات الغربية؟ | جيوسياسة اقتصادية |
| 11 | israel-war-economic-toll | الكلفة الاقتصادية للحرب: كيف أثر الصراع على اقتصادات المنطقة؟ | جيوسياسة اقتصادية |
| 12 | turkey-lira-crisis-spillover | انهيار الليرة التركية: تداعيات تتجاوز حدود أنقرة | جيوسياسة اقتصادية |
| 13 | brics-dollar-alternative | بريكس وحلم إزاحة الدولار: هل تنضم الدول العربية إلى النظام البديل؟ | جيوسياسة اقتصادية |
| 14 | hormuz-strait-oil-chokepoint | مضيق هرمز: عنق الزجاجة الذي يتحكم بمصير الطاقة العالمية | الملاحة البحرية |
| 15 | red-sea-crisis-global-trade | أزمة البحر الأحمر: كيف أعادت ميليشيا صغيرة رسم خطوط التجارة العالمية؟ | الملاحة البحرية |
| 16 | dubai-port-logistics-hub | ميناء جبل علي: كيف أصبحت دبي عقدة لوجستية عالمية لا غنى عنها؟ | الملاحة البحرية |
| 17 | egypt-inflation-bread-crisis | مصر: عندما يصبح رغيف الخبز مؤشرًا على أزمة اقتصادية عميقة | التضخم والأسعار |
| 18 | gcc-vat-cost-of-living | ضريبة القيمة المضافة في الخليج: بين ضرورة التنويع وغلاء المعيشة | التضخم والأسعار |
| 19 | lebanon-hyperinflation-lessons | لبنان: دروس من أسوأ أزمة تضخم في التاريخ العربي الحديث | التضخم والأسعار |
| 20 | global-food-prices-arab-world | أسعار الغذاء العالمية: لماذا يدفع العرب فاتورة أزمات لم يصنعوها؟ | التضخم والأسعار |

## Technical Notes

- Content is a **template literal** (backtick string) inside a TypeScript object
- Escape any backticks inside content with `\``
- Keep all other fields (`id`, `slug`, `category`, `tag`, `title`, `excerpt`, `date`, `image`) unchanged
- Only modify `content` and `readTime`
- The `excerpt` field can be lightly improved to match the new depth, but keep it to 1-2 sentences
- Ensure valid HTML — properly close all tags
- Do NOT add CSS classes to the HTML — the global styles handle formatting
- Test that the file compiles: `npm run build`

## Quality Checklist

Before finishing, verify each article:
- [ ] At least 1,500 words (count the Arabic text, excluding HTML tags)
- [ ] At least 3 inline `<img>` tags with unique Unsplash URLs and Arabic alt text
- [ ] At least 5-7 `<h3>` sections with evocative, metaphor-driven titles
- [ ] Opening paragraph uses Khanfar's philosophical/scene-setting technique
- [ ] Closing paragraph delivers a sweeping reflection or memorable aphorism
- [ ] Deep analytical content with geopolitical triangulation, historical parallels, specific data
- [ ] Long, dense paragraphs (not short blog-style snippets)
- [ ] `readTime` updated to reflect new length
- [ ] Valid TypeScript — no syntax errors in the template literal
