import { Curriculum, Lesson } from "./types";
import { GRADE_10 } from "./data/grade10";
import { GRADE_11 } from "./data/grade11";
import { GRADE_12 } from "./data/grade12";

export const CURRICULUM_VERSION = 7;

export const INITIAL_CURRICULUM: Curriculum = {
  version: CURRICULUM_VERSION,
  grades: [GRADE_10, GRADE_11, GRADE_12],
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Converts legacy plain-text/LaTeX lesson content into semantic HTML5 + MathJax
 * while preserving user edits and enriching default SGK lessons when migrating.
 */
export function normalizeLesson(raw: Partial<Lesson>, fallback?: Lesson): Lesson {
  const hasStructured =
    typeof raw.theory === "string" ||
    typeof raw.methods === "string" ||
    typeof raw.examples === "string" ||
    typeof raw.exercises === "string";

  if (hasStructured) {
    return {
      id: raw.id || fallback?.id || `lesson-${Date.now()}`,
      title: raw.title || fallback?.title || "Bài học mới",
      theory: raw.theory ?? fallback?.theory ?? "",
      methods: raw.methods ?? fallback?.methods ?? "",
      examples: raw.examples ?? fallback?.examples ?? "",
      exercises: raw.exercises ?? fallback?.exercises ?? "",
      updatedAt: raw.updatedAt,
    };
  }

  // Legacy lesson (v1): had only `content`
  const legacyContent = (raw.content || "").trim();
  const paragraphs = legacyContent
    ? legacyContent
        .split(/\n{2,}/)
        .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br />")}</p>`)
        .join("\n")
    : "";

  return {
    id: raw.id || fallback?.id || `lesson-${Date.now()}`,
    title: raw.title || fallback?.title || "Bài học mới",
    theory: fallback?.theory || `<section class="math-section">\n${paragraphs}\n</section>`,
    methods:
      fallback?.methods ||
      `<section class="math-methods">\n  <p>Chưa có phương pháp giải cho bài học này. Nhấn <strong>Sửa</strong> hoặc <strong>AI soạn SGK</strong> để bổ sung.</p>\n</section>`,
    examples:
      fallback?.examples ||
      `<section class="math-examples">\n  <p>Chưa có ví dụ minh họa cho bài học này. Nhấn <strong>Sửa</strong> hoặc <strong>AI soạn SGK</strong> để bổ sung.</p>\n</section>`,
    exercises:
      fallback?.exercises ||
      `<section class="math-exercises">\n  <p>Chưa có bài tập vận dụng cho bài học này. Nhấn <strong>Sửa</strong> hoặc <strong>AI soạn SGK</strong> để bổ sung.</p>\n</section>`,
    updatedAt: raw.updatedAt,
  };
}

/**
 * Normalizes any loaded curriculum (localStorage or imported JSON backup).
 * Automatically upgrades v1–v5 stored data to v6 (adding Phương pháp giải + 5 Ví dụ + 5 Bài tập
 * to all built-in SGK lessons) while keeping custom user chapters and custom lessons intact.
 */
export function normalizeCurriculum(raw: any): Curriculum {
  if (!raw || !Array.isArray(raw.grades)) {
    return INITIAL_CURRICULUM;
  }

  const defaultLessonMap = new Map<string, Lesson>();
  for (const g of INITIAL_CURRICULUM.grades) {
    for (const c of g.chapters) {
      for (const l of c.lessons) {
        defaultLessonMap.set(l.id, l);
      }
    }
  }

  // Already at latest curriculum version
  if (raw.version >= CURRICULUM_VERSION) {
    return {
      version: CURRICULUM_VERSION,
      grades: raw.grades.map((g: any) => ({
        id: String(g.id || `grade-${Date.now()}`),
        title: String(g.title || "Khối lớp"),
        chapters: Array.isArray(g.chapters)
          ? g.chapters.map((c: any) => ({
              id: String(c.id || `chapter-${Date.now()}`),
              title: String(c.title || "Chương mới"),
              lessons: Array.isArray(c.lessons)
                ? c.lessons.map((l: any) => normalizeLesson(l, defaultLessonMap.get(l.id)))
                : [],
            }))
          : [],
      })),
    };
  }

  // Upgrade from v6: refresh built-in g11-c5-l16 (detailed factoring & Horner SVG diagram)
  if (raw.version === 6) {
    const updatedLesson = defaultLessonMap.get("g11-c5-l16");
    return {
      version: CURRICULUM_VERSION,
      grades: raw.grades.map((g: any) => ({
        id: String(g.id || `grade-${Date.now()}`),
        title: String(g.title || "Khối lớp"),
        chapters: Array.isArray(g.chapters)
          ? g.chapters.map((c: any) => ({
              id: String(c.id || `chapter-${Date.now()}`),
              title: String(c.title || "Chương mới"),
              lessons: Array.isArray(c.lessons)
                ? c.lessons.map((l: any) =>
                    l.id === "g11-c5-l16" && updatedLesson && !l.updatedAt
                      ? updatedLesson
                      : normalizeLesson(l, defaultLessonMap.get(l.id))
                  )
                : [],
            }))
          : [],
      })),
    };
  }

  // Upgrade from v4 or v5: full 3-grade TOC already exists; refresh built-in SGK lessons to latest
  // (methods + 5 examples + 5 exercises) unless user manually edited a lesson (`updatedAt` present),
  // while keeping all custom chapters and custom lessons intact.
  if (raw.version === 4 || raw.version === 5) {
    return {
      version: CURRICULUM_VERSION,
      grades: raw.grades.map((g: any) => ({
        id: String(g.id || `grade-${Date.now()}`),
        title: String(g.title || "Khối lớp"),
        chapters: Array.isArray(g.chapters)
          ? g.chapters.map((c: any) => ({
              id: String(c.id || `chapter-${Date.now()}`),
              title: String(c.title || "Chương mới"),
              lessons: Array.isArray(c.lessons)
                ? c.lessons.map((l: any) => {
                    const builtIn = defaultLessonMap.get(l.id);
                    if (builtIn && !l.updatedAt) {
                      return builtIn;
                    }
                    return normalizeLesson(l, builtIn);
                  })
                : [],
            }))
          : [],
      })),
    };
  }

  // Upgrade from v1, v2, or v3: preserve custom user chapters while replacing legacy default SGK tree with v6
  const upgradedGrades = INITIAL_CURRICULUM.grades.map((defaultGrade) => {
    const savedGrade = raw.grades.find((g: any) => g.id === defaultGrade.id);
    if (!savedGrade || !Array.isArray(savedGrade.chapters)) {
      return defaultGrade;
    }

    const gradePrefix =
      defaultGrade.id === "grade-10"
        ? "g10-"
        : defaultGrade.id === "grade-11"
        ? "g11-"
        : "g12-";

    const defaultChapterIds = new Set(defaultGrade.chapters.map((c) => c.id));
    const customChapters = savedGrade.chapters
      .filter(
        (c: any) =>
          !defaultChapterIds.has(c.id) &&
          !String(c.id || "").startsWith(gradePrefix)
      )
      .map((c: any) => ({
        id: String(c.id),
        title: String(c.title || "Chương tùy chỉnh"),
        lessons: Array.isArray(c.lessons)
          ? c.lessons.map((l: any) => normalizeLesson(l, defaultLessonMap.get(l.id)))
          : [],
      }));

    return {
      ...defaultGrade,
      chapters: [...defaultGrade.chapters, ...customChapters],
    };
  });

  return {
    version: CURRICULUM_VERSION,
    grades: upgradedGrades,
  };
}
