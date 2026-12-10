import React, { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Compass,
  Edit3,
  FileCode2,
  FolderPlus,
  Lightbulb,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Chapter, Curriculum, Grade, LessonSectionKey } from "../types";
import {
  buildChapterHtml5Document,
  downloadHtml5File,
  slugifyFilename,
} from "../utils/html5Export";

interface CurriculumTreeViewProps {
  curriculum: Curriculum;
  selectedGradeId: string;
  onSelectGrade: (gradeId: string) => void;
  onOpenLessonSection: (
    chapterId: string,
    lessonId: string,
    section: LessonSectionKey | "all"
  ) => void;
  onAddChapter: (title: string) => void;
  onRenameChapter: (chapterId: string, newTitle: string) => void;
  onDeleteChapter: (chapterId: string) => void;
  onAddLesson: (chapterId: string) => void;
  onDeleteLesson: (chapterId: string, lessonId: string) => void;
  onTriggerAiLessonImport: (chapterId: string) => void;
  onTriggerAiCurriculumImport: () => void;
  onRestoreDefaultSgk: () => void;
  onClearCurriculum: () => void;
  onNotify: (message: string) => void;
}

const SECTION_NODES: Array<{
  key: LessonSectionKey;
  label: string;
  icon: React.FC<{ size?: number; className?: string }>;
  accentClass: string;
}> = [
  {
    key: "theory",
    label: "Lý thuyết",
    icon: BookOpen,
    accentClass: "text-blue-700",
  },
  {
    key: "methods",
    label: "Phương pháp",
    icon: Compass,
    accentClass: "text-violet-700",
  },
  {
    key: "examples",
    label: "Ví dụ",
    icon: Lightbulb,
    accentClass: "text-emerald-700",
  },
  {
    key: "exercises",
    label: "Bài tập",
    icon: ClipboardList,
    accentClass: "text-amber-700",
  },
];

export const CurriculumTreeView: React.FC<CurriculumTreeViewProps> = ({
  curriculum,
  selectedGradeId,
  onSelectGrade,
  onOpenLessonSection,
  onAddChapter,
  onRenameChapter,
  onDeleteChapter,
  onAddLesson,
  onDeleteLesson,
  onTriggerAiLessonImport,
  onTriggerAiCurriculumImport,
  onRestoreDefaultSgk,
  onClearCurriculum,
  onNotify,
}) => {
  const selectedGrade: Grade | undefined = curriculum.grades.find(
    (g) => g.id === selectedGradeId
  );

  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});
  const [expandedLessons, setExpandedLessons] = useState<Record<string, boolean>>({});
  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);
  const [editChapterTitle, setEditChapterTitle] = useState("");
  const [isAddingChapter, setIsAddingChapter] = useState(false);
  const [newChapterTitle, setNewChapterTitle] = useState("");

  const toggleChapter = (chapterId: string) => {
    setCollapsedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const toggleLessonTree = (lessonId: string) => {
    setExpandedLessons((prev) => ({
      ...prev,
      [lessonId]: prev[lessonId] === undefined ? false : !prev[lessonId],
    }));
  };

  // Show the 3 child nodes (Lý thuyết / Ví dụ / Bài tập) expanded by default so the full Khối -> Chương -> Bài -> Mục tree is immediately scannable
  const isLessonExpanded = (lessonId: string) => expandedLessons[lessonId] !== false;

  const totalChapters = selectedGrade?.chapters.length ?? 0;
  const totalLessons =
    selectedGrade?.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0) ?? 0;

  const submitNewChapter = () => {
    const trimmed = newChapterTitle.trim();
    if (!trimmed) return;
    onAddChapter(trimmed);
    setNewChapterTitle("");
    setIsAddingChapter(false);
  };

  const handleExportChapter = (chapter: Chapter) => {
    if (!selectedGrade) return;
    const html = buildChapterHtml5Document(selectedGrade.title, chapter);
    downloadHtml5File(
      `${slugifyFilename(selectedGrade.title)}-${slugifyFilename(chapter.title)}.html`,
      html
    );
    onNotify(`Đã xuất file HTML5 + MathJax cho ${chapter.title}.`);
  };

  return (
    <div className="h-full flex flex-col max-w-3xl mx-auto w-full bg-white border-x border-slate-200/80">
      {/* Khối selector */}
      <div className="px-4 pt-3 pb-3 border-b border-slate-200 bg-white shrink-0 space-y-2.5">
        <div
          className="flex bg-slate-100 p-1 rounded-xl gap-1"
          role="tablist"
          aria-label="Chọn khối lớp"
        >
          {curriculum.grades.map((grade) => {
            const active = selectedGradeId === grade.id;
            return (
              <button
                key={grade.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectGrade(grade.id)}
                className={`flex-1 py-2 px-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-white text-blue-700 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {grade.title}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 tabular-nums truncate">
            <span>{totalChapters} chương</span>
            <span aria-hidden="true">·</span>
            <span>{totalLessons} bài</span>
            <span aria-hidden="true">·</span>
            <span>SGK GDPT 2018</span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setIsAddingChapter((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              title="Thêm chương mới"
            >
              <FolderPlus size={14} />
              <span>Thêm chương</span>
            </button>
            <button
              type="button"
              onClick={onTriggerAiCurriculumImport}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              title="Nhập mục lục chương và bài từ ảnh hoặc PDF bằng AI"
            >
              <Sparkles size={14} />
              <span>Mục lục AI</span>
            </button>
          </div>
        </div>

        {isAddingChapter && (
          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              autoFocus
              value={newChapterTitle}
              onChange={(e) => setNewChapterTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitNewChapter();
                if (e.key === "Escape") setIsAddingChapter(false);
              }}
              placeholder="Ví dụ: Chương VII: Phương pháp tọa độ trong mặt phẳng"
              className="flex-1 px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white"
            />
            <button
              type="button"
              onClick={submitNewChapter}
              className="px-3 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              Lưu
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAddingChapter(false);
                setNewChapterTitle("");
              }}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl"
              aria-label="Hủy thêm chương"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Tree Content */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 space-y-3 custom-scrollbar">
        {selectedGrade && selectedGrade.chapters.length === 0 ? (
          <div className="py-14 px-4 text-center space-y-4 border border-dashed border-slate-200 rounded-2xl bg-slate-50/70">
            <p className="text-sm text-slate-600">
              Chưa có chương nào trong <strong>{selectedGrade.title}</strong>.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setIsAddingChapter(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <FolderPlus size={14} />
                Thêm chương thủ công
              </button>
              <button
                type="button"
                onClick={onRestoreDefaultSgk}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <RotateCcw size={14} />
                Nạp bộ SGK 2018
              </button>
            </div>
          </div>
        ) : (
          selectedGrade?.chapters.map((chapter) => {
            const isCollapsed = !!collapsedChapters[chapter.id];
            const isEditingThis = editingChapterId === chapter.id;

            return (
              <section
                key={chapter.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                {/* Chapter Header Node */}
                <div className="px-3 py-2.5 bg-slate-50/80 border-b border-slate-200 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleChapter(chapter.id)}
                    className="p-1.5 -ml-1 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-lg transition-colors shrink-0"
                    aria-label={isCollapsed ? "Mở rộng chương" : "Thu gọn chương"}
                  >
                    {isCollapsed ? <ChevronRight size={17} /> : <ChevronDown size={17} />}
                  </button>

                  {isEditingThis ? (
                    <div className="flex-1 flex items-center gap-1.5 min-w-0">
                      <input
                        autoFocus
                        type="text"
                        value={editChapterTitle}
                        onChange={(e) => setEditChapterTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && editChapterTitle.trim()) {
                            onRenameChapter(chapter.id, editChapterTitle.trim());
                            setEditingChapterId(null);
                          }
                          if (e.key === "Escape") setEditingChapterId(null);
                        }}
                        className="flex-1 min-w-0 bg-white border border-blue-400 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (editChapterTitle.trim()) {
                            onRenameChapter(chapter.id, editChapterTitle.trim());
                          }
                          setEditingChapterId(null);
                        }}
                        className="p-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shrink-0"
                        title="Lưu tên chương"
                      >
                        <Check size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingChapterId(null)}
                        className="p-1.5 text-slate-500 hover:bg-slate-200 rounded-lg shrink-0"
                        title="Hủy"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleChapter(chapter.id)}
                      className="flex-1 min-w-0 text-left"
                    >
                      <h2 className="text-sm font-bold text-slate-900 leading-snug">
                        {chapter.title}
                      </h2>
                      <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                        {chapter.lessons.length} bài học
                      </p>
                    </button>
                  )}

                  {!isEditingThis && (
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleExportChapter(chapter)}
                        className="p-2 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Xuất HTML5 + MathJax cả chương"
                      >
                        <FileCode2 size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingChapterId(chapter.id);
                          setEditChapterTitle(chapter.title);
                        }}
                        className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 rounded-lg transition-colors"
                        title="Đổi tên chương"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteChapter(chapter.id)}
                        className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Xóa chương"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Lessons Tree inside Chapter */}
                {!isCollapsed && (
                  <div className="divide-y divide-slate-100">
                    {chapter.lessons.map((lesson) => {
                      const expanded = isLessonExpanded(lesson.id);
                      return (
                        <div key={lesson.id} className="px-3 py-2">
                          {/* Lesson Node Row */}
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleLessonTree(lesson.id)}
                              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
                              aria-label={expanded ? "Thu gọn mục con" : "Mở rộng mục con"}
                            >
                              {expanded ? (
                                <ChevronDown size={15} />
                              ) : (
                                <ChevronRight size={15} />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => onOpenLessonSection(chapter.id, lesson.id, "all")}
                              className="flex-1 min-w-0 py-1.5 text-left text-sm font-semibold text-slate-800 hover:text-blue-700 transition-colors"
                            >
                              {lesson.title}
                            </button>

                            <button
                              type="button"
                              onClick={() => onDeleteLesson(chapter.id, lesson.id)}
                              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
                              title="Xóa bài học"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>

                          {/* Leaf Nodes: Lý thuyết / Phương pháp / Ví dụ / Bài tập */}
                          {expanded && (
                            <div className="ml-6 pl-3 mt-1 mb-1 border-l border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                              {SECTION_NODES.map(({ key, label, icon: Icon, accentClass }) => (
                                <button
                                  key={key}
                                  type="button"
                                  onClick={() =>
                                    onOpenLessonSection(chapter.id, lesson.id, key)
                                  }
                                  className="flex items-center justify-center sm:justify-start gap-1.5 px-2.5 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                                >
                                  <Icon size={14} className={`${accentClass} shrink-0`} />
                                  <span>{label}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {/* Add / AI Import Lesson Controls */}
                    <div className="p-2.5 bg-slate-50/50 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onAddLesson(chapter.id)}
                        className="flex items-center justify-center gap-1.5 py-2 px-3 bg-white border border-slate-200 text-slate-700 rounded-lg hover:border-blue-300 hover:text-blue-700 transition-colors text-xs font-semibold whitespace-nowrap shrink-0"
                      >
                        <Plus size={14} />
                        <span>Thêm bài</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onTriggerAiLessonImport(chapter.id)}
                        className="flex items-center justify-center gap-1.5 py-2 px-3 bg-white border border-slate-200 text-slate-700 rounded-lg hover:border-amber-300 hover:text-amber-700 transition-colors text-xs font-semibold whitespace-nowrap shrink-0"
                      >
                        <Sparkles size={14} />
                        <span>Nhập bài từ ảnh/PDF</span>
                      </button>
                    </div>
                  </div>
                )}
              </section>
            );
          })
        )}

        {/* Footer maintenance controls */}
        <div className="pt-4 pb-8 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onRestoreDefaultSgk}
            className="flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw size={14} />
            <span>Khôi phục danh mục SGK 2018</span>
          </button>
          <button
            type="button"
            onClick={onClearCurriculum}
            className="flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <Trash2 size={14} />
            <span>Xóa toàn bộ danh mục</span>
          </button>
        </div>
      </div>
    </div>
  );
};
