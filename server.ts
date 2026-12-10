import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = "gemini-4-hydrogen";

const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "application/pdf",
]);

const MAX_BASE64_LENGTH = 20 * 1024 * 1024; // ~15MB file encoded in base64

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("MISSING_API_KEY");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

type FileValidationResult =
  | { ok: true; data: string; mime: string; message?: undefined }
  | { ok: false; message: string; data?: undefined; mime?: undefined };

function validateFilePayload(
  base64Data: unknown,
  mimeType: unknown
): FileValidationResult {
  if (typeof base64Data !== "string" || base64Data.length === 0) {
    return { ok: false, message: "Thiếu dữ liệu tệp tải lên." };
  }
  if (base64Data.length > MAX_BASE64_LENGTH) {
    return { ok: false, message: "Tệp quá lớn (tối đa khoảng 15MB)." };
  }
  if (typeof mimeType !== "string" || !ALLOWED_MIME_TYPES.has(mimeType)) {
    return {
      ok: false,
      message: "Định dạng tệp không được hỗ trợ. Vui lòng chọn ảnh (PNG/JPG/WEBP) hoặc PDF.",
    };
  }
  return { ok: true, data: base64Data, mime: mimeType };
}

function handleGeminiError(res: express.Response, error: unknown, fallbackMsg: string) {
  console.error("Gemini API error:", error);
  if (error instanceof Error && error.message === "MISSING_API_KEY") {
    res.status(500).json({
      error: "Chưa cấu hình khóa API Gemini trong Settings > Secrets.",
    });
    return;
  }
  const msg = error instanceof Error ? error.message : String(error);
  if (msg.includes("403") || msg.includes("API_KEY_INVALID") || msg.includes("PERMISSION_DENIED")) {
    res.status(403).json({
      error: "Khóa API Gemini không hợp lệ. Vui lòng kiểm tra trong Settings > Secrets.",
    });
    return;
  }
  if (msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) {
    res.status(429).json({
      error: "Đã vượt giới hạn lượt gọi AI. Vui lòng thử lại sau ít phút.",
    });
    return;
  }
  res.status(502).json({ error: fallbackMsg });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "25mb" }));

  // 1. Import a full lesson (theory + methods + 5 examples + 5 exercises) in HTML5 + MathJax from Image/PDF
  app.post("/api/ai/import-lesson", async (req, res) => {
    const validated = validateFilePayload(req.body?.base64Data, req.body?.mimeType);
    if (!validated.ok) {
      res.status(400).json({ error: validated.message });
      return;
    }

    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: {
          parts: [
            {
              text:
                "Bạn là giáo viên Toán THPT biên soạn theo chương trình GDPT 2018. " +
                "Hãy trích xuất nội dung bài học từ tài liệu đính kèm và phân loại rõ 4 phần theo chuẩn HTML5 ngữ nghĩa + MathJax: " +
                "(1) theory: Lý thuyết trọng tâm (<section class=\"math-section\">, <h3>, <p>, <ul>, <table>, <div class=\"formula-box\">), " +
                "(2) methods: Phương pháp giải các dạng toán trọng tâm (<section class=\"math-methods\"> với từng <div class=\"method-item\"><h4>Dạng ...</h4><p>...</p></div>), " +
                "(3) examples: 5 ví dụ minh họa (<article class=\"example-item\">) kèm lời giải chi tiết bọc trong <details open><summary>Lời giải chi tiết</summary>...</details>, " +
                "(4) exercises: 5 bài tập rèn luyện (<article class=\"exercise-item\">) kèm hướng dẫn giải bọc trong <details><summary>Đáp án &amp; Hướng dẫn giải</summary>...</details>. " +
                "QUY TẮC MATHJAX: dùng \\(...\\) cho công thức nội dòng và \\[...\\] cho công thức khối. Không dùng thẻ <script> hay inline style. Ngôn ngữ: Tiếng Việt.",
            },
            {
              inlineData: {
                data: validated.data,
                mimeType: validated.mime,
              },
            },
          ],
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Tiêu đề bài học" },
              theory: { type: Type.STRING, description: "Nội dung Lý thuyết dạng HTML5 + MathJax" },
              methods: { type: Type.STRING, description: "Nội dung Phương pháp giải dạng HTML5 + MathJax" },
              examples: { type: Type.STRING, description: "5 ví dụ minh họa dạng HTML5 + MathJax" },
              exercises: { type: Type.STRING, description: "5 bài tập rèn luyện dạng HTML5 + MathJax" },
            },
            required: ["title", "theory", "methods", "examples", "exercises"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (error) {
      handleGeminiError(res, error, "Không thể trích xuất bài học từ tài liệu. Vui lòng thử lại.");
    }
  });

  // 2. Import curriculum structure (chapters & lessons) from Image/PDF
  app.post("/api/ai/import-curriculum", async (req, res) => {
    const validated = validateFilePayload(req.body?.base64Data, req.body?.mimeType);
    if (!validated.ok) {
      res.status(400).json({ error: validated.message });
      return;
    }

    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: {
          parts: [
            {
              text:
                "Hãy trích xuất chính xác danh mục các Chương và Bài học Toán THPT (chương trình GDPT 2018) từ mục lục trong tệp đính kèm. " +
                "Ngôn ngữ: Tiếng Việt. Trả về JSON đúng lược đồ yêu cầu.",
            },
            {
              inlineData: {
                data: validated.data,
                mimeType: validated.mime,
              },
            },
          ],
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              chapters: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    lessons: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                        },
                        required: ["title"],
                      },
                    },
                  },
                  required: ["title", "lessons"],
                },
              },
            },
            required: ["chapters"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (error) {
      handleGeminiError(res, error, "Không thể trích xuất danh mục chương/bài. Vui lòng thử lại.");
    }
  });

  // 3. Generate SGK-aligned Theory + Methods + 5 Examples + 5 Exercises in HTML5 + MathJax
  app.post("/api/ai/generate-lesson", async (req, res) => {
    const gradeTitle = typeof req.body?.gradeTitle === "string" ? req.body.gradeTitle.trim().slice(0, 120) : "";
    const chapterTitle = typeof req.body?.chapterTitle === "string" ? req.body.chapterTitle.trim().slice(0, 200) : "";
    const lessonTitle = typeof req.body?.lessonTitle === "string" ? req.body.lessonTitle.trim().slice(0, 200) : "";

    if (!lessonTitle) {
      res.status(400).json({ error: "Thiếu tiêu đề bài học để biên soạn." });
      return;
    }

    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents:
          `Biên soạn nội dung bài học bám sát SGK Toán THPT chương trình GDPT 2018:\n` +
          `- Khối: ${gradeTitle || "Toán THPT"}\n` +
          `- Chương: ${chapterTitle || "Chuyên đề Toán THPT"}\n` +
          `- Bài học: ${lessonTitle}\n\n` +
          `Yêu cầu đầu ra JSON gồm 4 trường HTML5 ngữ nghĩa + chuẩn MathJax:\n` +
          `1. theory: Lý thuyết trọng tâm ngắn gọn, chuẩn xác (dùng <section class="math-section">, <h3>, <p>, <ul>, <table>, <div class="formula-box">).\n` +
          `2. methods: Phương pháp giải chi tiết theo từng dạng toán (<section class="math-methods"> với 2-4 khối <div class="method-item"><h4>Dạng ...</h4><p>...</p></div>).\n` +
          `3. examples: Đúng 5 ví dụ minh họa bám sát SGK từ cơ bản đến nâng cao, có lời giải từng bước trong <article class="example-item"> và <details open><summary>Lời giải chi tiết</summary>...</details>.\n` +
          `4. exercises: Đúng 5 bài tập rèn luyện đa dạng trong <article class="exercise-item"> với <details><summary>Đáp án &amp; Hướng dẫn giải</summary>...</details>.\n` +
          `Dùng \\(...\\) cho công thức nội dòng và \\[...\\] cho công thức khối. Không dùng <script> hay inline style.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              theory: { type: Type.STRING },
              methods: { type: Type.STRING },
              examples: { type: Type.STRING },
              exercises: { type: Type.STRING },
            },
            required: ["theory", "methods", "examples", "exercises"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (error) {
      handleGeminiError(res, error, "Không thể biên soạn nội dung bằng AI. Vui lòng thử lại.");
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
