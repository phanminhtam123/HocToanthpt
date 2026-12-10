import { Grade } from "../types";
import { GRADE_11_TAP_1_CHAPTERS } from "./grade11_t1";
import { GRADE_11_TAP_2_CHAPTERS } from "./grade11_t2";
import { enrichChapters } from "./lessonBuilder";
import { ENRICHMENT_G11_T1 } from "./enrichment_g11_t1";
import { ENRICHMENT_G11_T2 } from "./enrichment_g11_t2";

export const GRADE_11: Grade = {
  id: "grade-11",
  title: "Toán 11",
  chapters: [
    ...enrichChapters(GRADE_11_TAP_1_CHAPTERS, ENRICHMENT_G11_T1),
    ...enrichChapters(GRADE_11_TAP_2_CHAPTERS, ENRICHMENT_G11_T2),
  ],
};
