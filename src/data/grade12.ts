import { Grade } from "../types";
import { GRADE_12_TAP_1_CHAPTERS } from "./grade12_t1";
import { GRADE_12_TAP_2_CHAPTERS } from "./grade12_t2";
import { enrichChapters } from "./lessonBuilder";
import { ENRICHMENT_G12_T1 } from "./enrichment_g12_t1";
import { ENRICHMENT_G12_T2 } from "./enrichment_g12_t2";

export const GRADE_12: Grade = {
  id: "grade-12",
  title: "Toán 12",
  chapters: [
    ...enrichChapters(GRADE_12_TAP_1_CHAPTERS, ENRICHMENT_G12_T1),
    ...enrichChapters(GRADE_12_TAP_2_CHAPTERS, ENRICHMENT_G12_T2),
  ],
};
