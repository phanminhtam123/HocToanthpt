import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  ClipboardList,
  Code2,
  Compass,
  Copy,
  Download,
  Edit3,
  Eye,
  Lightbulb,
  Save,
  Sparkles,
  X,
} from "lucide-react";
import { Lesson, LessonSectionKey } from "../types";
import { MathJaxHtmlRenderer } from "./MathJaxHtmlRenderer";
import {
  buildLessonHtml5Document,
  downloadHtml5File,
  SECTION_META,
  slugifyFilename,
} from "../utils/html5Export";

export type DetailTabKey = "all" | LessonSectionKey | "html5";

interface LessonDetailViewProps {
  gradeTitle: string;
  chapterTitle: string;
  lesson: Lesson;
  activeTab: DetailTabKey;
  onChangeTab: (tab: DetailTabKey) => void;
  isEditing: boolean;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSaveEdit: (updated: {
    title: string;
    theory: string;
    methods: string;
    examples: string;
    exercises: string;
  }) => void;
  onAiGenerateLesson: () => void;
  onNotify: (message: string) => void;
}

const SNIPPETS: Array<{ label: string; code: string }> = [
  { label: "\\( ... \\)", code: " \\(x^2 + 1\\) " },
  { label: "\\[ ... \\]", code: "\n\\[ \\int_{a}^{b} f(x)\\,dx = F(b) - F(a) \\]\n" },
  {
    label: "Hộp công thức",
    code: `\n<div class="formula-box">\n  \\[ a^2 + b^2 = c^2 \\]\n</div>\n`,
  },
  {
    label: "Dạng toán & PP giải",
    code: `\n<div class="method-item">\n  <h4>Dạng 1. Tên dạng toán</h4>\n  <p>Bước 1: ... Bước 2: ...</p>\n</div>\n`,
  },
  {
    label: "Ví dụ + Lời giải",
    code: `\n<article class="example-item">\n  <h4>Ví dụ</h4>\n  <p>Đề bài...</p>\n  <details open>\n    <summary>Lời giải chi tiết</summary>\n    <p>Lời giải với công thức \\(y = ax + b\\).</p>\n  </details>\n</article>\n`,
  },
  {
    label: "Bài tập + Đáp án",
    code: `\n<article class="exercise-item">\n  <h4>Bài tập</h4>\n  <p>Đề bài...</p>\n  <details>\n    <summary>Đáp án &amp; Hướng dẫn giải</summary>\n    <p>Hướng dẫn giải...</p>\n  </details>\n</article>\n`,
  },
];

export const LessonDetailView: React.FC<LessonDetailViewProps> = ({
  gradeTitle,
  chapterTitle,
  lesson,
  activeTab,
  onChangeTab,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onAiGenerateLesson,
  onNotify,
}) => {
  const [editTitle, setEditTitle] = useState(lesson.title);
  const [editTheory, setEditTheory] = useState(lesson.theory);
  const [editMethods, setEditMethods] = useState(lesson.methods || "");
  const [editExamples, setEditExamples] = useState(lesson.examples);
  const [editExercises, setEditExercises] = useState(lesson.exercises);
  const [editSection, setEditSection] = useState<LessonSectionKey>(
    activeTab === "methods" || activeTab === "examples" || activeTab === "exercises"
      ? activeTab
      : "theory"
  );
  const [showLivePreview, setShowLivePreview] = useState(false);
  const [htmlExportScope, setHtmlExportScope] = useState<LessonSectionKey | "all">("all");
  const [copiedHtml, setCopiedHtml] = useState(false);

  const openEditor = () => {
    setEditTitle(lesson.title);
    setEditTheory(lesson.theory);
    setEditMethods(lesson.methods || "");
    setEditExamples(lesson.examples);
    setEditExercises(lesson.exercises);
    setEditSection(
      activeTab === "methods" || activeTab === "examples" || activeTab === "exercises"
        ? activeTab
        : "theory"
    );
    setShowLivePreview(false);
    onStartEdit();
  };

  const activeEditorValue =
    editSection === "theory"
      ? editTheory
      : editSection === "methods"
      ? editMethods
      : editSection === "examples"
      ? editExamples
      : editExercises;

  const setActiveEditorValue = (val: string) => {
    if (editSection === "theory") setEditTheory(val);
    else if (editSection === "methods") setEditMethods(val);
    else if (editSection === "examples") setEditExamples(val);
    else setEditExercises(val);
  };

  const insertSnippet = (snippet: string) => {
    setActiveEditorValue(`${activeEditorValue}${snippet}`);
  };

  const generatedHtml5 = useMemo(
    () => buildLessonHtml5Document(gradeTitle, chapterTitle, lesson, htmlExportScope),
    [gradeTitle, chapterTitle, lesson, htmlExportScope]
  );

  const handleCopyHtml5 = async () => {
    try {
      await navigator.clipboard.writeText(generatedHtml5);
      setCopiedHtml(true);
      onNotify("Đã sao chép mã nguồn HTML5 + MathJax.");
      window.setTimeout(() => setCopiedHtml(false), 2000);
    } catch {
      onNotify("Không thể tự động sao chép. Vui lòng chọn và sao chép trực tiếp.");
    }
  };

  const handleDownloadHtml5 = (scope: LessonSectionKey | "all" = htmlExportScope) => {
    const doc = buildLessonHtml5Document(gradeTitle, chapterTitle, lesson, scope);
    const suffix = scope === "all" ? "toan-bai" : scope;
    downloadHtml5File(
      `${slugifyFilename(gradeTitle)}-${slugifyFilename(lesson.title)}-${suffix}.html`,
      doc
    );
    onNotify("Đã tải xuống tệp HTML5 chuẩn MathJax.");
  };

  const tabs: Array<{
    key: DetailTabKey;
    label: string;
    icon?: React.FC<{ size?: number; className?: string }>;
  }> = [
    { key: "all", label: "Toàn bài" },
    { key: "theory", label: "Lý thuyết", icon: BookOpen },
    { key: "methods", label: "Phương pháp", icon: Compass },
    { key: "examples", label: "Ví dụ", icon: Lightbulb },
    { key: "exercises", label: "Bài tập", icon: ClipboardList },
    { key: "html5", label: "Mã HTML5", icon: Code2 },
  ];

  return (
    <div className="h-full flex flex-col max-w-3xl mx-auto w-full bg-white border-x border-slate-200/80">
      {/* Lesson Header & Tabs */}
      <div className="px-4 sm:px-6 pt-4 pb-3 border-b border-slate-200 bg-white shrink-0 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="text-xs text-slate-500 truncate">
              <span>{gradeTitle}</span>
              <span aria-hidden="true"> · </span>
              <span>{chapterTitle}</span>
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug text-balance">
              {lesson.title}
            </h2>
          </div>

          {!isEditing ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onAiGenerateLesson}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors whitespace-nowrap shrink-0"
                title="AI biên soạn Lý thuyết, Ví dụ, Bài tập bám sát SGK"
              >
                <Sparkles size={14} />
                <span className="hidden sm:inline">AI soạn SGK</span>
              </button>
              <button
                type="button"
                onClick={openEditor}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Edit3 size={14} />
                <span>Sửa</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onCancelEdit}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <X size={14} />
                <span>Hủy</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onSaveEdit({
                    title: editTitle.trim() || lesson.title,
                    theory: editTheory,
                    methods: editMethods,
                    examples: editExamples,
                    exercises: editExercises,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Save size={14} />
                <span>Lưu</span>
              </button>
            </div>
          )}
        </div>

        {/* Section Tabs (View Mode) */}
        {!isEditing && (
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 custom-scrollbar">
            {tabs.map(({ key, label, icon: Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onChangeTab(key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    active
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                  }`}
                >
                  {Icon && <Icon size={13} />}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 custom-scrollbar">
        {isEditing ? (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="lesson-title-input"
                className="block text-xs font-semibold text-slate-600"
              >
                Tiêu đề bài học
              </label>
              <input
                id="lesson-title-input"
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:border-blue-600"
              />
            </div>

            {/* Editor section selector + live preview toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
                {(["theory", "methods", "examples", "exercises"] as LessonSectionKey[]).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setEditSection(sec)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      editSection === sec
                        ? "bg-white text-blue-700 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {SECTION_META[sec].label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowLivePreview((p) => !p)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  showLivePreview
                    ? "bg-blue-50 border-blue-200 text-blue-700"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {showLivePreview ? <Code2 size={14} /> : <Eye size={14} />}
                <span>{showLivePreview ? "Sửa mã HTML5" : "Xem trước MathJax"}</span>
              </button>
            </div>

            {!showLivePreview && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {SNIPPETS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => insertSnippet(s.code)}
                    className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    + {s.label}
                  </button>
                ))}
              </div>
            )}

            {showLivePreview ? (
              <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white min-h-[340px]">
                <MathJaxHtmlRenderer html={activeEditorValue} />
              </div>
            ) : (
              <textarea
                value={activeEditorValue}
                onChange={(e) => setActiveEditorValue(e.target.value)}
                placeholder="Nhập mã HTML5 và công thức MathJax (\(...\) hoặc \[...\])..."
                className="w-full h-[52vh] p-3.5 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs sm:text-sm leading-relaxed text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600 resize-y"
              />
            )}

            <p className="text-xs text-slate-500">
              Hỗ trợ thẻ HTML5 ngữ nghĩa (<code>&lt;section&gt;</code>,{" "}
              <code>&lt;details&gt;</code>, <code>&lt;table&gt;</code>,{" "}
              <code>&lt;div class=&quot;formula-box&quot;&gt;</code>) và công thức chuẩn MathJax{" "}
              <code>\(...\)</code> / <code>\[...\]</code>.
            </p>
          </div>
        ) : activeTab === "html5" ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
                {(
                  [
                    { key: "all", label: "Toàn bài" },
                    { key: "theory", label: "Lý thuyết" },
                    { key: "methods", label: "Phương pháp" },
                    { key: "examples", label: "Ví dụ" },
                    { key: "exercises", label: "Bài tập" },
                  ] as Array<{ key: LessonSectionKey | "all"; label: string }>
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setHtmlExportScope(item.key)}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      htmlExportScope === item.key
                        ? "bg-white text-blue-700 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyHtml5}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedHtml ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  <span>{copiedHtml ? "Đã chép" : "Sao chép"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadHtml5(htmlExportScope)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <Download size={14} />
                  <span>Tải .html</span>
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs leading-relaxed overflow-x-auto max-h-[62vh] custom-scrollbar select-all">
              <code>{generatedHtml5}</code>
            </pre>
          </div>
        ) : (
          <div className="space-y-8 pb-8">
            {(activeTab === "all" || activeTab === "theory") && (
              <section className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <h3 className="text-base font-bold text-blue-700 flex items-center gap-2">
                    <BookOpen size={17} />
                    <span>{SECTION_META.theory.heading}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleDownloadHtml5("theory")}
                    className="text-xs font-semibold text-slate-500 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    Xuất HTML5
                  </button>
                </div>
                <MathJaxHtmlRenderer html={lesson.theory} />
              </section>
            )}

            {(activeTab === "all" || activeTab === "methods") && (
              <section className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <h3 className="text-base font-bold text-violet-700 flex items-center gap-2">
                    <Compass size={17} />
                    <span>{SECTION_META.methods.heading}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleDownloadHtml5("methods")}
                    className="text-xs font-semibold text-slate-500 hover:text-violet-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    Xuất HTML5
                  </button>
                </div>
                <MathJaxHtmlRenderer
                  html={
                    lesson.methods ||
                    `<section class="math-methods"><p>Chưa có phương pháp giải cho bài học này. Nhấn <strong>Sửa</strong> hoặc <strong>AI soạn SGK</strong> để bổ sung.</p></section>`
                  }
                />
              </section>
            )}

            {(activeTab === "all" || activeTab === "examples") && (
              <section className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <h3 className="text-base font-bold text-emerald-700 flex items-center gap-2">
                    <Lightbulb size={17} />
                    <span>{SECTION_META.examples.heading}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleDownloadHtml5("examples")}
                    className="text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    Xuất HTML5
                  </button>
                </div>
                <MathJaxHtmlRenderer html={lesson.examples} />
              </section>
            )}

            {(activeTab === "all" || activeTab === "exercises") && (
              <section className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <h3 className="text-base font-bold text-amber-700 flex items-center gap-2">
                    <ClipboardList size={17} />
                    <span>{SECTION_META.exercises.heading}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleDownloadHtml5("exercises")}
                    className="text-xs font-semibold text-slate-500 hover:text-amber-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    Xuất HTML5
                  </button>
                </div>
                <MathJaxHtmlRenderer html={lesson.exercises} />
              </section>
            )}

            {/* Quick footer metadata & export action */}
            <footer className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <span>Đầu ra HTML5</span>
                <span aria-hidden="true">·</span>
                <span>Chuẩn MathJax 3</span>
                {lesson.updatedAt && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Cập nhật {lesson.updatedAt}</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDownloadHtml5("all")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Download size={13} />
                <span>Tải toàn bài (.html)</span>
              </button>
            </footer>
          </div>
        )}
      </div>
    </div>
  );
};
