import { Chapter, Lesson } from "../types";

export interface LessonEnrichment {
  /** Array of [Method Title, Method Steps / Formula in HTML5 + MathJax] */
  methods: Array<[string, string]>;
  /** Additional worked examples [Heading, Statement, Solution] appended after existing Ví dụ 1 */
  extraExamples: Array<[string, string, string]>;
  /** Additional practice exercises [Heading, Statement, Answer/Solution] appended after existing Bài tập 1 */
  extraExercises: Array<[string, string, string]>;
}

export type EnrichmentMap = Record<string, LessonEnrichment>;

export function buildMethodsHtml(methods: Array<[string, string]>): string {
  const blockTagRegex = /^\s*<(p|div|ul|ol|figure|table|h[1-6]|section|article|blockquote)\b/i;
  const items = methods
    .map(([heading, body], idx) => {
      const formattedBody = blockTagRegex.test(body) ? body : `<p>${body}</p>`;
      return `  <div class="method-item">\n    <h4>Dạng ${idx + 1}. ${heading}</h4>\n    ${formattedBody}\n  </div>`;
    })
    .join("\n");
  return `<section class="math-methods">\n${items}\n</section>`;
}

function appendArticlesToSection(
  existingHtml: string,
  sectionClass: string,
  articlesHtml: string
): string {
  const trimmed = (existingHtml || "").trim();
  const closingTag = "</section>";
  if (trimmed.endsWith(closingTag)) {
    return `${trimmed.slice(0, -closingTag.length)}\n${articlesHtml}\n</section>`;
  }
  return `<section class="${sectionClass}">\n${trimmed}\n${articlesHtml}\n</section>`;
}

export function enrichChapters(
  chapters: Chapter[],
  enrichmentMap: EnrichmentMap
): Chapter[] {
  return chapters.map((chapter) => ({
    ...chapter,
    lessons: chapter.lessons.map((lesson): Lesson => {
      const enrich = enrichmentMap[lesson.id];
      if (!enrich) return lesson;

      const methodsHtml = lesson.methods || buildMethodsHtml(enrich.methods);

      const extraExamplesHtml = enrich.extraExamples
        .map(
          ([title, prompt, solution]) =>
            `  <article class="example-item">\n    <h4>${title}</h4>\n    <p>${prompt}</p>\n    <details open>\n      <summary>Lời giải chi tiết</summary>\n      <p>${solution}</p>\n    </details>\n  </article>`
        )
        .join("\n");

      const extraExercisesHtml = enrich.extraExercises
        .map(
          ([title, prompt, solution]) =>
            `  <article class="exercise-item">\n    <h4>${title}</h4>\n    <p>${prompt}</p>\n    <details>\n      <summary>Đáp án &amp; Hướng dẫn giải</summary>\n      <p>${solution}</p>\n    </details>\n  </article>`
        )
        .join("\n");

      return {
        ...lesson,
        methods: methodsHtml,
        examples: extraExamplesHtml
          ? appendArticlesToSection(lesson.examples, "math-examples", extraExamplesHtml)
          : lesson.examples,
        exercises: extraExercisesHtml
          ? appendArticlesToSection(lesson.exercises, "math-exercises", extraExercisesHtml)
          : lesson.exercises,
      };
    }),
  }));
}
