# Batch 1: Articles 21–37 (17 articles)

## Project Context

You are working on **اقتصاد الشرق** (MENA Economy) — a Next.js Arabic economics analysis site.

- **Data file**: `src/data/articles.ts` — all articles are stored as TypeScript objects in a single array
- **Article interface**: `{ id, slug, category, tag, title, excerpt, date, readTime, image, content }`
- **Content format**: HTML string with `<p>`, `<h3>`, `<blockquote>`, and now `<img>` tags (rendered via `dangerouslySetInnerHTML`)
- **Article page**: `src/app/article/[slug]/page.tsx` — renders content inside `.article-content` div

## Your Task

Rewrite the `content` field of **articles with IDs 21 through 37** to match the writing style of **وضاح خنفر (Waddah Khanfar)**, former General Manager of Al Jazeera Network.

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
- Do NOT repeat the same image URL across articles
- The main article `image` field (hero image) stays as-is — these are additional in-body images

## Articles to Rewrite (IDs 21–37)

| ID | Slug | Title | Category |
|---|---|---|---|
| 21 | gaza-war-reshaping-regional-economy | اقتصاد الحرب: كيف أعادت نيران غزة رسم خريطة الاقتصاد الإقليمي | جيوسياسة اقتصادية |
| 22 | saudi-russia-oil-alliance-fractures | التحالف السعودي-الروسي في أوبك+: زواج مصلحة يتصدّع من الداخل | النفط والطاقة |
| 23 | gulf-sovereign-wealth-global-power | صناديق الثروة الخليجية: حين يتحوّل المال إلى نفوذ عالمي | الأسواق المالية |
| 24 | turkey-sanctions-bypass-hub | تركيا بوابة العقوبات: كيف تحوّلت أنقرة إلى ممر التفاف اقتصادي عالمي؟ | التجارة الدولية |
| 25 | food-weaponization-middle-east | تسليح الغذاء: حين يتحوّل القمح إلى سلاح في حروب الشرق الأوسط | جيوسياسة اقتصادية |
| 26 | new-silk-road-arab-ports | طريق الحرير الجديد والموانئ العربية: بوابة بكين إلى ثلاث قارات | الملاحة البحرية |
| 27 | dollar-strength-arab-purchasing-power | جبروت الدولار: كيف يسحق صعود العملة الأمريكية القدرة الشرائية العربية؟ | التضخم والأسعار |
| 28 | energy-transition-myth-wartime | وهم الانتقال الطاقوي في زمن الحروب: لماذا يتراجع العالم عن وعوده المناخية؟ | النفط والطاقة |
| 29 | africa-arab-trade-forgotten-corridor | التجارة العربية-الأفريقية: الممر المنسي الذي يستيقظ ببطء | التجارة الدولية |
| 30 | water-wars-next-economic-battlefield | حروب المياه القادمة: الساحة الاقتصادية التي ستُعيد تشكيل خرائط المنطقة | جيوسياسة اقتصادية |
| 31 | dollar-hegemony-crumbling-edges | حافات الانهيار: هل يتآكل عرش الدولار من أطرافه؟ | العملات والنقد |
| 32 | ai-reshaping-global-labor-markets | الموجة التي لا تُرى: كيف يعيد الذكاء الاصطناعي تشكيل خريطة العمل العالمية | التكنولوجيا والاقتصاد |
| 33 | china-deflation-global-impact | التنين يبرد: كيف يُصدّر الانكماش الصيني أزماته إلى العالم | الاقتصاد العالمي |
| 34 | global-debt-crisis-looming | ثلاثمائة ترليون دولار من الديون: العالم يسير على حافة لا يراها | الاقتصاد العالمي |
| 35 | deglobalization-new-trade-blocs | نهاية عصر: كيف تتفكك العولمة إلى جُزر اقتصادية متناحرة | التجارة الدولية |
| 36 | europe-energy-crisis-reindustrialization | أوروبا بعد الغاز الروسي: قارة تبحث عن هويتها الصناعية | الاقتصاد العالمي |
| 37 | cbdc-digital-currencies-power | حروب النقود الرقمية: من سيتحكم في محفظتك القادمة؟ | العملات والنقد |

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
