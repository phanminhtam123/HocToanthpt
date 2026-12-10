export type LessonSectionKey = "theory" | "methods" | "examples" | "exercises";

export interface Lesson {
  id: string;
  title: string;
  /** Semantic HTML5 + MathJax (\(...\), \[...\]) */
  theory: string;
  /** Semantic HTML5 + MathJax problem-solving methods */
  methods?: string;
  /** Semantic HTML5 + MathJax worked examples */
  examples: string;
  /** Semantic HTML5 + MathJax practice exercises with solutions */
  exercises: string;
  /** Optional legacy field for importing older JSON backups */
  content?: string;
  updatedAt?: string;
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Grade {
  id: string;
  title: string;
  chapters: Chapter[];
}

export interface Curriculum {
  version?: number;
  grades: Grade[];
}
