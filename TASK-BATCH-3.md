# Batch 3: Articles 38–50 + CSS & Image Styling (13 articles + styling)

## Project Context

You are working on **اقتصاد الشرق** (MENA Economy) — a Next.js Arabic economics analysis site.

- **Data file**: `src/data/articles.ts` — all articles are stored as TypeScript objects in a single array
- **Article interface**: `{ id, slug, category, tag, title, excerpt, date, readTime, image, content }`
- **Content format**: HTML string with `<p>`, `<h3>`, `<blockquote>`, and now `<img>` tags (rendered via `dangerouslySetInnerHTML`)
- **Article page**: `src/app/article/[slug]/page.tsx` — renders content inside `.article-content` div
- **Global CSS**: `src/app/globals.css` — contains `.article-content` styles

## Your Task (Two Parts)

### Part 1: Rewrite Articles 38–50

Rewrite the `content` field of **articles with IDs 38 through 50** to match the writing style of **وضاح خنفر (Waddah Khanfar)**, former General Manager of Al Jazeera Network.

Each article must be **at least 1,500 words** and include **at least 3 inline images**.

Also update the `readTime` field to reflect the new longer content (estimate ~200 words/minute for Arabic).

### Part 2: Add CSS for Inline Images

The current `.article-content` styles in `src/app/globals.css` have **no styling for `<img>` tags**. You need to add styles so inline images look professional within articles. Add these styles to `globals.css`:

```css
.article-content img {
  width: 100%;
  height: auto;
  border-radius: 0.5rem;
  margin: 2rem 0;
  object-fit: cover;
  max-height: 400px;
}

.article-content figure {
  margin: 2.5rem 0;
}

.article-content figcaption {
  text-align: center;
  font-size: 0.85rem;
  color: #888;
  margin-top: 0.5rem;
}
```

Feel free to refine these styles to match the site's aesthetic. The site uses a minimal, serious editorial design with amber (#b45309) as the accent color.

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
- Choose images that are **thematically relevant** to the surrounding content (e.g., oil rigs for energy articles, shipping for trade, factories for economy)
- Do NOT repeat the same image URL across articles or reuse hero image URLs
- The main article `image` field (hero image) stays as-is — these are additional in-body images

## Articles to Rewrite (IDs 38–50)

| ID | Slug | Title | Category |
|---|---|---|---|
| 38 | africa-rising-or-sinking | أفريقيا بين وعد الصعود ولعنة الاستخراج: قارة على مفترق | الاقتصاد العالمي |
| 39 | fed-interest-rates-global-tremors | حين يتنفس الاحتياطي الفيدرالي، يختنق العالم: جغرافيا أسعار الفائدة | الأسواق المالية |
| 40 | global-food-crisis-structural | المجاعة المُصنّعة: لماذا يجوع العالم رغم وفرة الإنتاج؟ | الاقتصاد العالمي |
| 41 | india-economic-superpower-illusion | الهند: صعود القوة الخامسة أم سراب الأرقام الكبرى؟ | الاقتصاد العالمي |
| 42 | japan-zombie-economy-awakening | ثلاثون عامًا من السبات: هل يستيقظ الاقتصاد الياباني أخيرًا؟ | الأسواق المالية |
| 43 | green-transition-winners-losers | الانتقال الأخضر: ثورة اقتصادية تحت غطاء بيئي | المناخ والاقتصاد |
| 44 | latin-america-pink-tide-economics | أمريكا اللاتينية والموجة الوردية: هل ينجح اليسار حيث فشل اليمين؟ | الاقتصاد العالمي |
| 45 | global-housing-crisis | الجدران تتحدث: أزمة الإسكان العالمية وانهيار وعد الطبقة الوسطى | الاقتصاد العالمي |
| 46 | global-supply-chains-weaponized | تسليح سلاسل التوريد: حين تصبح التجارة ساحة حرب | التجارة الدولية |
| 47 | inequality-global-wealth-gap | عالم الواحد بالمائة: كيف تتركّز ثروة الأرض في أيدٍ تُعدّ على الأصابع | الاقتصاد العالمي |
| 48 | south-korea-cultural-economic-power | كوريا الجنوبية: حين تصبح الثقافة سلاحًا اقتصاديًا | الاقتصاد العالمي |
| 49 | water-wars-economics | حروب الماء القادمة: حين يصبح النهر أغلى من النفط | المناخ والاقتصاد |
| 50 | trump-tariffs-new-world-disorder | ترامب والرسوم الجمركية: رجل واحد يُعيد كتابة قواعد التجارة العالمية | التجارة الدولية |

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
- [ ] (Part 2) CSS for `.article-content img` added to `globals.css`
