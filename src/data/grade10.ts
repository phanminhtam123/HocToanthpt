import { Grade } from "../types";
import { GRADE_10_TAP_1_CHAPTERS } from "./grade10_t1";
import { GRADE_10_TAP_2_CHAPTERS } from "./grade10_t2";
import { enrichChapters } from "./lessonBuilder";
import { ENRICHMENT_G10_T1 } from "./enrichment_g10_t1";
import { ENRICHMENT_G10_T2 } from "./enrichment_g10_t2";

export const GRADE_10: Grade = {
  id: "grade-10",
  title: "Toán 10",
  chapters: [
    ...enrichChapters(GRADE_10_TAP_1_CHAPTERS, ENRICHMENT_G10_T1),
    ...enrichChapters(GRADE_10_TAP_2_CHAPTERS, ENRICHMENT_G10_T2),
  ],
};
