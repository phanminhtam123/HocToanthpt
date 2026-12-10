/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  Download,
  Loader2,
  Upload,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  CURRICULUM_VERSION,
  INITIAL_CURRICULUM,
  normalizeCurriculum,
} from "./constants";
import { Chapter, Curriculum, Lesson, LessonSectionKey } from "./types";
import { CurriculumTreeView } from "./components/CurriculumTreeView";
import { DetailTabKey, LessonDetailView } from "./components/LessonDetailView";
import { ConfirmDialog } from "./components/ConfirmDialog";

const STORAGE_KEY = "math-curriculum-2018";

interface PendingConfirm {
  title: string;
  message: string;
  confirmLabel: string;
  danger?: boolean;
  onConfirm: () => void;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Không thể đọc tệp đã chọn."));
    reader.readAsDataURL(file);
  });
}

export default function App() {
  const [curriculum, setCurriculum] = useState<Curriculum>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return normalizeCurriculum(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load curriculum from localStorage:", e);
    }
    return INITIAL_CURRICULUM;
  });

  const [selectedGradeId, setSelectedGradeId] = useState<string>("grade-10");
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [activeDetailTab, setActiveDetailTab] = useState<DetailTabKey>("all");
  const [currentView, setCurrentView] = useState<"list" | "detail">("list");
  const [isEditing, setIsEditing] = useState(false);

  const [aiStatusMessage, setAiStatusMessage] = useState<string | null>(null);
  const [toast, setToast] = useState<{ text: string; isError?: boolean } | null>(null);
  const [confirmState, setConfirmState] = useState<PendingConfirm | null>(null);

  const backupFileInputRef = useRef<HTMLInputElement>(null);
  const aiLessonFileInputRef = useRef<HTMLInputElement>(null);
  const aiCurriculumFileInputRef = useRef<HTMLInputElement>(null);
  const aiTargetChapterIdRef = useRef<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (text: string, isError = false) => {
    setToast({ text, isError });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3800);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculum));
    } catch (e) {
      console.error("Failed to save curriculum:", e);
    }
  }, [curriculum]);

  const selectedGrade = curriculum.grades.find((g) => g.id === selectedGradeId);
  const selectedChapter = selectedGrade?.chapters.find(
    (c) => c.id === selectedChapterId
  );
  const selectedLesson = selectedChapter?.lessons.find(
    (l) => l.id === selectedLessonId
  );

  // --- Tree CRUD Handlers ---

  const handleOpenLessonSection = (
    chapterId: string,
    lessonId: string,
    section: LessonSectionKey | "all"
  ) => {
    setSelectedChapterId(chapterId);
    setSelectedLessonId(lessonId);
    setActiveDetailTab(section);
    setIsEditing(false);
    setCurrentView("detail");
  };

  const handleAddChapter = (title: string) => {
    const newChapter: Chapter = {
      id: `chapter-${Date.now()}`,
      title,
      lessons: [],
    };
    setCurriculum((prev) => ({
      ...prev,
      grades: prev.grades.map((g) =>
        g.id === selectedGradeId
          ? { ...g, chapters: [...g.chapters, newChapter] }
          : g
      ),
    }));
    showToast(`Đã thêm "${title}".`);
  };

  const handleRenameChapter = (chapterId: string, newTitle: string) => {
    setCurriculum((prev) => ({
      ...prev,
      grades: prev.grades.map((g) =>
        g.id === selectedGradeId
          ? {
              ...g,
              chapters: g.chapters.map((c) =>
                c.id === chapterId ? { ...c, title: newTitle } : c
              ),
            }
          : g
      ),
    }));
    showToast("Đã cập nhật tên chương.");
  };

  const handleDeleteChapter = (chapterId: string) => {
    const target = selectedGrade?.chapters.find((c) => c.id === chapterId);
    setConfirmState({
      title: "Xóa chương khỏi danh mục?",
      message: `Toàn bộ ${target?.lessons.length ?? 0} bài học trong "${target?.title || "chương này"}" sẽ bị xóa.`,
      confirmLabel: "Xóa chương",
      danger: true,
      onConfirm: () => {
        setCurriculum((prev) => ({
          ...prev,
          grades: prev.grades.map((g) =>
            g.id === selectedGradeId
              ? { ...g, chapters: g.chapters.filter((c) => c.id !== chapterId) }
              : g
          ),
        }));
        if (selectedChapterId === chapterId) {
          setSelectedChapterId(null);
          setSelectedLessonId(null);
          setCurrentView("list");
        }
        setConfirmState(null);
        showToast("Đã xóa chương.");
      },
    });
  };

  const handleAddLesson = (chapterId: string) => {
    const newId = `lesson-${Date.now()}`;
    const today = new Date().toLocaleDateString("vi-VN");
    const newLesson: Lesson = {
      id: newId,
      title: "Bài học mới",
      theory: `<section class="math-section">\n  <h3>1. Kiến thức trọng tâm</h3>\n  <p>Nhập lý thuyết chuẩn HTML5 và công thức MathJax \\(f(x) = ax + b\\).</p>\n</section>`,
      methods: `<section class="math-methods">\n  <div class="method-item">\n    <h4>Dạng 1. Phương pháp giải cơ bản</h4>\n    <p>Nhập quy trình các bước giải bài toán và công thức vận dụng.</p>\n  </div>\n</section>`,
      examples: `<section class="math-examples">\n  <article class="example-item">\n    <h4>Ví dụ 1</h4>\n    <p>Nhập đề bài ví dụ minh họa...</p>\n    <details open>\n      <summary>Lời giải chi tiết</summary>\n      <p>Nhập các bước giải...</p>\n    </details>\n  </article>\n</section>`,
      exercises: `<section class="math-exercises">\n  <article class="exercise-item">\n    <h4>Bài tập 1</h4>\n    <p>Nhập đề bài tập vận dụng...</p>\n    <details>\n      <summary>Đáp án &amp; Hướng dẫn giải</summary>\n      <p>Nhập đáp án...</p>\n    </details>\n  </article>\n</section>`,
      updatedAt: today,
    };

    setCurriculum((prev) => ({
      ...prev,
      grades: prev.grades.map((g) =>
        g.id === selectedGradeId
          ? {
              ...g,
              chapters: g.chapters.map((c) =>
                c.id === chapterId
                  ? { ...c, lessons: [...c.lessons, newLesson] }
                  : c
              ),
            }
          : g
      ),
    }));

    setSelectedChapterId(chapterId);
    setSelectedLessonId(newId);
    setActiveDetailTab("theory");
    setIsEditing(true);
    setCurrentView("detail");
  };

  const handleDeleteLesson = (chapterId: string, lessonId: string) => {
    const ch = selectedGrade?.chapters.find((c) => c.id === chapterId);
    const target = ch?.lessons.find((l) => l.id === lessonId);
    setConfirmState({
      title: "Xóa bài học?",
      message: `Bạn có chắc muốn xóa "${target?.title || "bài học này"}" khỏi danh mục?`,
      confirmLabel: "Xóa bài",
      danger: true,
      onConfirm: () => {
        setCurriculum((prev) => ({
          ...prev,
          grades: prev.grades.map((g) =>
            g.id === selectedGradeId
              ? {
                  ...g,
                  chapters: g.chapters.map((c) =>
                    c.id === chapterId
                      ? { ...c, lessons: c.lessons.filter((l) => l.id !== lessonId) }
                      : c
                  ),
                }
              : g
          ),
        }));
        if (selectedLessonId === lessonId) {
          setSelectedLessonId(null);
          setCurrentView("list");
        }
        setConfirmState(null);
        showToast("Đã xóa bài học.");
      },
    });
  };

  const handleSaveLessonEdit = (updated: {
    title: string;
    theory: string;
    methods: string;
    examples: string;
    exercises: string;
  }) => {
    if (!selectedGradeId || !selectedChapterId || !selectedLessonId) return;
    const today = new Date().toLocaleDateString("vi-VN");

    setCurriculum((prev) => ({
      ...prev,
      grades: prev.grades.map((g) =>
        g.id === selectedGradeId
          ? {
              ...g,
              chapters: g.chapters.map((c) =>
                c.id === selectedChapterId
                  ? {
                      ...c,
                      lessons: c.lessons.map((l) =>
                        l.id === selectedLessonId
                          ? { ...l, ...updated, updatedAt: today }
                          : l
                      ),
                    }
                  : c
              ),
            }
          : g
      ),
    }));
    setIsEditing(false);
    showToast("Đã lưu nội dung HTML5 + MathJax.");
  };

  const handleRestoreDefaultSgk = () => {
    setConfirmState({
      title: "Khôi phục danh mục chuẩn SGK 2018?",
      message:
        "Danh mục Toán 10, 11, 12 sẽ được khôi phục về bộ SGK GDPT 2018 mẫu gồm đầy đủ Lý thuyết, Phương pháp giải, 5 Ví dụ minh họa và 5 Bài tập rèn luyện (HTML5 + MathJax). Hãy sao lưu trước nếu bạn có dữ liệu riêng.",
      confirmLabel: "Khôi phục SGK",
      danger: false,
      onConfirm: () => {
        setCurriculum(INITIAL_CURRICULUM);
        setSelectedChapterId(null);
        setSelectedLessonId(null);
        setCurrentView("list");
        setIsEditing(false);
        setConfirmState(null);
        showToast("Đã khôi phục bộ danh mục SGK Toán THPT 2018.");
      },
    });
  };

  const handleClearCurriculum = () => {
    setConfirmState({
      title: "Xóa toàn bộ danh mục?",
      message:
        "Tất cả chương và bài học ở cả 3 khối lớp sẽ bị xóa sạch. Hành động này không thể hoàn tác trừ khi bạn đã tải tệp sao lưu JSON.",
      confirmLabel: "Xóa toàn bộ",
      danger: true,
      onConfirm: () => {
        setCurriculum((prev) => ({
          version: CURRICULUM_VERSION,
          grades: prev.grades.map((g) => ({ ...g, chapters: [] })),
        }));
        setSelectedChapterId(null);
        setSelectedLessonId(null);
        setCurrentView("list");
        setIsEditing(false);
        setConfirmState(null);
        showToast("Đã xóa toàn bộ danh mục.");
      },
    });
  };

  // --- Backup & Restore JSON ---

  const exportBackupJson = () => {
    const blob = new Blob([JSON.stringify(curriculum, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "toan_thpt_2018_backup.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Đã tải tệp sao lưu dữ liệu (.json).");
  };

  const importBackupJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(String(e.target?.result || ""));
        if (!parsed || !Array.isArray(parsed.grades)) {
          showToast("Tệp sao lưu không đúng cấu trúc dữ liệu.", true);
          return;
        }
        setCurriculum(normalizeCurriculum(parsed));
        setCurrentView("list");
        setSelectedLessonId(null);
        showToast("Đã phục hồi dữ liệu thành công!");
      } catch {
        showToast("Không thể đọc tệp sao lưu JSON.", true);
      } finally {
        if (backupFileInputRef.current) backupFileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  };

  // --- Server-Side AI Endpoints ---

  const handleAiLessonImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const targetChapterId = aiTargetChapterIdRef.current;
    if (!file || !targetChapterId) return;

    setAiStatusMessage("Đang trích xuất Lý thuyết, Ví dụ, Bài tập theo chuẩn HTML5 + MathJax...");
    try {
      const base64Data = await readFileAsBase64(file);
      const res = await fetch("/api/ai/import-lesson", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Data, mimeType: file.type }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Không thể trích xuất bài học bằng AI.");
      }

      const newId = `lesson-ai-${Date.now()}`;
      const newLesson: Lesson = {
        id: newId,
        title: data.title || "Bài học từ tài liệu",
        theory: data.theory || "",
        methods: data.methods || "",
        examples: data.examples || "",
        exercises: data.exercises || "",
        updatedAt: new Date().toLocaleDateString("vi-VN"),
      };

      setCurriculum((prev) => ({
        ...prev,
        grades: prev.grades.map((g) =>
          g.id === selectedGradeId
            ? {
                ...g,
                chapters: g.chapters.map((c) =>
                  c.id === targetChapterId
                    ? { ...c, lessons: [...c.lessons, newLesson] }
                    : c
                ),
              }
            : g
        ),
      }));

      setSelectedChapterId(targetChapterId);
      setSelectedLessonId(newId);
      setActiveDetailTab("all");
      setIsEditing(false);
      setCurrentView("detail");
      showToast(`Đã nhập bài "${newLesson.title}" chuẩn HTML5 + MathJax.`);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Lỗi xử lý tài liệu bằng AI.",
        true
      );
    } finally {
      setAiStatusMessage(null);
      if (aiLessonFileInputRef.current) aiLessonFileInputRef.current.value = "";
    }
  };

  const handleAiCurriculumImport = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file || !selectedGradeId) return;

    setAiStatusMessage("Đang trích xuất danh mục Chương và Bài từ mục lục...");
    try {
      const base64Data = await readFileAsBase64(file);
      const res = await fetch("/api/ai/import-curriculum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Data, mimeType: file.type }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Không thể trích xuất danh mục bằng AI.");
      }

      if (!Array.isArray(data.chapters) || data.chapters.length === 0) {
        showToast("Không tìm thấy chương/bài nào trong tài liệu.", true);
        return;
      }

      const now = Date.now();
      const newChapters: Chapter[] = data.chapters.map((c: any, cIdx: number) => ({
        id: `chapter-ai-${now}-${cIdx}`,
        title: c.title || `Chương ${cIdx + 1}`,
        lessons: (Array.isArray(c.lessons) ? c.lessons : []).map(
          (l: any, lIdx: number) => ({
            id: `lesson-ai-${now}-${cIdx}-${lIdx}`,
            title: l.title || `Bài ${lIdx + 1}`,
            theory: `<section class="math-section"><p>Chưa có nội dung lý thuyết. Nhấn <strong>AI soạn SGK</strong> hoặc <strong>Sửa</strong> để cập nhật.</p></section>`,
            methods: `<section class="math-methods"><p>Chưa có phương pháp giải.</p></section>`,
            examples: `<section class="math-examples"><p>Chưa có ví dụ minh họa.</p></section>`,
            exercises: `<section class="math-exercises"><p>Chưa có bài tập vận dụng.</p></section>`,
          })
        ),
      }));

      setCurriculum((prev) => ({
        ...prev,
        grades: prev.grades.map((g) =>
          g.id === selectedGradeId
            ? { ...g, chapters: [...g.chapters, ...newChapters] }
            : g
        ),
      }));
      showToast(`Đã bổ sung ${newChapters.length} chương mới vào ${selectedGrade?.title || "danh mục"}.`);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Lỗi trích xuất mục lục bằng AI.",
        true
      );
    } finally {
      setAiStatusMessage(null);
      if (aiCurriculumFileInputRef.current) {
        aiCurriculumFileInputRef.current.value = "";
      }
    }
  };

  const handleAiGenerateLesson = async () => {
    if (!selectedGrade || !selectedChapter || !selectedLesson) return;

    setAiStatusMessage(`AI đang biên soạn "${selectedLesson.title}" theo chuẩn HTML5 + MathJax...`);
    try {
      const res = await fetch("/api/ai/generate-lesson", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gradeTitle: selectedGrade.title,
          chapterTitle: selectedChapter.title,
          lessonTitle: selectedLesson.title,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Không thể biên soạn bài học bằng AI.");
      }

      handleSaveLessonEdit({
        title: selectedLesson.title,
        theory: data.theory || selectedLesson.theory,
        methods: data.methods || selectedLesson.methods || "",
        examples: data.examples || selectedLesson.examples,
        exercises: data.exercises || selectedLesson.exercises,
      });
      showToast("Đã biên soạn Lý thuyết, Phương pháp giải, 5 Ví dụ và 5 Bài tập chuẩn HTML5 + MathJax.");
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Lỗi khi biên soạn bài học bằng AI.",
        true
      );
    } finally {
      setAiStatusMessage(null);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50 text-slate-900">
      {/* Slim Mobile-First Top Bar */}
      <header className="h-13 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-4 shrink-0 z-40">
        <div className="flex items-center gap-2 min-w-0">
          {currentView === "detail" ? (
            <button
              type="button"
              onClick={() => {
                setCurrentView("list");
                setIsEditing(false);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 -ml-1 text-sm font-semibold text-slate-700 hover:text-blue-700 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft size={18} />
              <span>Danh mục</span>
            </button>
          ) : (
            <span className="text-sm font-bold text-slate-900 whitespace-nowrap shrink-0">
              Danh mục SGK 2018
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={exportBackupJson}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
            title="Sao lưu toàn bộ dữ liệu (JSON)"
          >
            <Download size={15} />
            <span className="hidden sm:inline">Sao lưu</span>
          </button>
          <button
            type="button"
            onClick={() => backupFileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
            title="Phục hồi dữ liệu từ file JSON"
          >
            <Upload size={15} />
            <span className="hidden sm:inline">Phục hồi</span>
          </button>
        </div>
      </header>

      {/* Single-Column View Transition Container */}
      <main className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {currentView === "list" ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.16 }}
              className="h-full"
            >
              <CurriculumTreeView
                curriculum={curriculum}
                selectedGradeId={selectedGradeId}
                onSelectGrade={setSelectedGradeId}
                onOpenLessonSection={handleOpenLessonSection}
                onAddChapter={handleAddChapter}
                onRenameChapter={handleRenameChapter}
                onDeleteChapter={handleDeleteChapter}
                onAddLesson={handleAddLesson}
                onDeleteLesson={handleDeleteLesson}
                onTriggerAiLessonImport={(chapterId) => {
                  aiTargetChapterIdRef.current = chapterId;
                  aiLessonFileInputRef.current?.click();
                }}
                onTriggerAiCurriculumImport={() =>
                  aiCurriculumFileInputRef.current?.click()
                }
                onRestoreDefaultSgk={handleRestoreDefaultSgk}
                onClearCurriculum={handleClearCurriculum}
                onNotify={(msg) => showToast(msg)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.16 }}
              className="h-full"
            >
              {selectedGrade && selectedChapter && selectedLesson ? (
                <LessonDetailView
                  key={selectedLesson.id}
                  gradeTitle={selectedGrade.title}
                  chapterTitle={selectedChapter.title}
                  lesson={selectedLesson}
                  activeTab={activeDetailTab}
                  onChangeTab={setActiveDetailTab}
                  isEditing={isEditing}
                  onStartEdit={() => setIsEditing(true)}
                  onCancelEdit={() => setIsEditing(false)}
                  onSaveEdit={handleSaveLessonEdit}
                  onAiGenerateLesson={handleAiGenerateLesson}
                  onNotify={(msg) => showToast(msg)}
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <p className="text-sm font-medium text-slate-600">
                    Chưa chọn bài học nào.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCurrentView("list")}
                    className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl"
                  >
                    Quay lại cây danh mục
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* AI Processing Overlay */}
      <AnimatePresence>
        {aiStatusMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/85 backdrop-blur-xs z-[100] flex flex-col items-center justify-center p-6 text-center space-y-4"
          >
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg">
              <Loader2 className="text-blue-700 animate-spin" size={32} />
            </div>
            <p className="text-sm font-semibold text-slate-800 max-w-sm">
              {aiStatusMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.16 }}
            role="status"
            className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[120] max-w-[92vw] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium shadow-lg border ${
              toast.isError
                ? "bg-rose-50 text-rose-800 border-rose-200"
                : "bg-slate-900 text-white border-slate-800"
            }`}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={!!confirmState}
        title={confirmState?.title || ""}
        message={confirmState?.message || ""}
        confirmLabel={confirmState?.confirmLabel}
        danger={confirmState?.danger}
        onConfirm={() => confirmState?.onConfirm()}
        onCancel={() => setConfirmState(null)}
      />

      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={backupFileInputRef}
        onChange={importBackupJson}
        className="hidden"
        accept=".json,application/json"
      />
      <input
        type="file"
        ref={aiLessonFileInputRef}
        onChange={handleAiLessonImport}
        className="hidden"
        accept="image/*,application/pdf"
      />
      <input
        type="file"
        ref={aiCurriculumFileInputRef}
        onChange={handleAiCurriculumImport}
        className="hidden"
        accept="image/*,application/pdf"
      />
    </div>
  );
}
