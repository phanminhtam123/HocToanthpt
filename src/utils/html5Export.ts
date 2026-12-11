import DOMPurify from "dompurify";
import { Chapter, Lesson, LessonSectionKey } from "../types";

const ALLOWED_TAGS = [
  "article",
  "section",
  "header",
  "footer",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "br",
  "hr",
  "ul",
  "ol",
  "li",
  "dl",
  "dt",
  "dd",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "caption",
  "figure",
  "figcaption",
  "details",
  "summary",
  "blockquote",
  "pre",
  "code",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "mark",
  "small",
  "sub",
  "sup",
  "div",
  "span",
  "svg",
  "g",
  "rect",
  "line",
  "path",
  "circle",
  "polygon",
  "text",
  "tspan",
];

const ALLOWED_ATTR = [
  "class",
  "open",
  "colspan",
  "rowspan",
  "scope",
  "start",
  "type",
  "viewBox",
  "width",
  "height",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "d",
  "points",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-dasharray",
  "stroke-linecap",
  "stroke-linejoin",
  "text-anchor",
  "dominant-baseline",
  "font-size",
  "font-weight",
  "font-family",
  "role",
  "aria-label",
];

/**
 * Sanitizes HTML5 content so only safe semantic markup and static vector math diagrams are rendered or exported.
 */
export function sanitizeMathHtml(rawHtml: string): string {
  return DOMPurify.sanitize(rawHtml || "", {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    FORBID_TAGS: [
      "script",
      "style",
      "iframe",
      "object",
      "embed",
      "form",
      "input",
      "foreignObject",
      "animate",
      "set",
    ],
    FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "style"],
  });
}

function escapeHtmlText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const SECTION_META: Record<
  LessonSectionKey,
  { label: string; shortLabel: string; heading: string }
> = {
  theory: {
    label: "Lý thuyết",
    shortLabel: "Lý thuyết",
    heading: "I. Lý thuyết trọng tâm",
  },
  methods: {
    label: "Phương pháp giải",
    shortLabel: "Phương pháp",
    heading: "II. Phương pháp giải",
  },
  examples: {
    label: "Ví dụ minh họa",
    shortLabel: "Ví dụ",
    heading: "III. Ví dụ minh họa",
  },
  exercises: {
    label: "Bài tập rèn luyện",
    shortLabel: "Bài tập",
    heading: "IV. Bài tập rèn luyện",
  },
};

const STANDALONE_HTML5_STYLES = `
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --ink: #0f172a;
      --muted: #475569;
      --border: #e2e8f0;
      --accent: #1d4ed8;
      --accent-soft: #eff6ff;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px 16px 64px;
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.7;
    }
    main {
      max-width: 840px;
      margin: 0 auto;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px 28px;
    }
    header.doc-header {
      border-bottom: 1px solid var(--border);
      padding-bottom: 18px;
      margin-bottom: 28px;
    }
    .doc-kicker {
      font-size: 13px;
      color: var(--muted);
      margin: 0 0 8px;
    }
    h1 {
      font-size: 28px;
      line-height: 1.25;
      margin: 0;
      letter-spacing: -0.02em;
    }
    h2.section-heading {
      font-size: 19px;
      color: var(--accent);
      margin: 32px 0 14px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border);
    }
    h3 { font-size: 16px; margin: 20px 0 8px; color: var(--ink); }
    h4 { font-size: 15px; margin: 0 0 8px; color: var(--ink); }
    p { margin: 8px 0; }
    ul, ol { padding-left: 22px; margin: 8px 0 14px; }
    li { margin: 4px 0; }
    .formula-box {
      background: var(--accent-soft);
      border: 1px solid #bfdbfe;
      border-radius: 12px;
      padding: 14px 18px;
      margin: 14px 0;
      overflow-x: auto;
    }
    .method-item {
      background: #f5f3ff;
      border: 1px solid #ddd6fe;
      border-radius: 12px;
      padding: 14px 18px;
      margin: 12px 0;
    }
    .sub-method-box {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 12px 15px;
      margin: 10px 0;
    }
    .sub-method-box h5 {
      font-size: 14.5px;
      font-weight: 700;
      color: #4c1d95;
      margin: 0 0 6px;
    }
    .horner-figure {
      margin: 12px 0;
      padding: 12px;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      overflow-x: auto;
    }
    .horner-figure svg {
      display: block;
      width: 100%;
      max-width: 680px;
      height: auto;
      margin: 0 auto;
    }
    .horner-figure figcaption {
      margin-top: 8px;
      font-size: 13px;
      color: var(--muted);
      text-align: center;
    }
    .example-item, .exercise-item {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px 18px;
      margin: 14px 0;
      background: #ffffff;
    }
    details {
      margin-top: 12px;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 14px;
      background: #f8fafc;
    }
    summary {
      cursor: pointer;
      font-weight: 600;
      color: var(--accent);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 14px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid var(--border);
      padding: 10px 12px;
      text-align: left;
    }
    th { background: #f1f5f9; font-weight: 600; }
    mjx-container { overflow-x: auto; overflow-y: hidden; max-width: 100%; }
`;

function wrapStandaloneHtml5(title: string, kicker: string, bodyInnerHtml: string): string {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtmlText(title)}</title>
  <script>
    window.MathJax = {
      tex: {
        inlineMath: [['\\\\(', '\\\\)'], ['$', '$']],
        displayMath: [['\\\\[', '\\\\]'], ['$$', '$$']],
        processEscapes: true,
        packages: {'[+]': ['ams']}
      },
      options: {
        skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
      }
    };
  </script>
  <script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
  <style>${STANDALONE_HTML5_STYLES}  </style>
</head>
<body>
  <main>
    <header class="doc-header">
      <p class="doc-kicker">${escapeHtmlText(kicker)}</p>
      <h1>${escapeHtmlText(title)}</h1>
    </header>
${bodyInnerHtml}
  </main>
</body>
</html>`;
}

export function buildLessonHtml5Document(
  gradeTitle: string,
  chapterTitle: string,
  lesson: Lesson,
  section: LessonSectionKey | "all" = "all"
): string {
  const sectionsToInclude: LessonSectionKey[] =
    section === "all" ? ["theory", "methods", "examples", "exercises"] : [section];

  const blocks = sectionsToInclude
    .map((key) => {
      const safeBody = sanitizeMathHtml(lesson[key] || "");
      return `    <section data-section="${key}">
      <h2 class="section-heading">${SECTION_META[key].heading}</h2>
      ${safeBody}
    </section>`;
    })
    .join("\n\n");

  const docTitle =
    section === "all"
      ? `${lesson.title} — ${gradeTitle}`
      : `${lesson.title} (${SECTION_META[section].label}) — ${gradeTitle}`;

  return wrapStandaloneHtml5(
    docTitle,
    `${gradeTitle} · ${chapterTitle} · Chương trình GDPT 2018`,
    blocks
  );
}

export function buildChapterHtml5Document(gradeTitle: string, chapter: Chapter): string {
  const lessonsHtml = chapter.lessons
    .map((lesson, idx) => {
      const theory = sanitizeMathHtml(lesson.theory || "");
      const methods = sanitizeMathHtml(lesson.methods || "");
      const examples = sanitizeMathHtml(lesson.examples || "");
      const exercises = sanitizeMathHtml(lesson.exercises || "");
      return `    <article class="lesson-article" id="lesson-${idx + 1}">
      <h2 class="section-heading">${escapeHtmlText(lesson.title)}</h2>
      <section data-section="theory">
        <h3>I. Lý thuyết trọng tâm</h3>
        ${theory}
      </section>
      <section data-section="methods">
        <h3>II. Phương pháp giải</h3>
        ${methods}
      </section>
      <section data-section="examples">
        <h3>III. Ví dụ minh họa</h3>
        ${examples}
      </section>
      <section data-section="exercises">
        <h3>IV. Bài tập rèn luyện</h3>
        ${exercises}
      </section>
    </article>`;
    })
    .join("\n\n    <hr />\n\n");

  return wrapStandaloneHtml5(
    `${chapter.title} — ${gradeTitle}`,
    `${gradeTitle} · SGK Toán THPT (GDPT 2018) · HTML5 + MathJax`,
    lessonsHtml
  );
}

export function slugifyFilename(name: string): string {
  return (
    name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 64) || "toan-thpt"
  );
}

export function downloadHtml5File(filename: string, htmlContent: string): void {
  const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".html") ? filename : `${filename}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
