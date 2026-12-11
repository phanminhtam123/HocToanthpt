import { EnrichmentMap } from "./lessonBuilder";

export const ENRICHMENT_G11_T1: EnrichmentMap = {
  "g11-c1-l1": {
    methods: [
      [
        "Đổi đơn vị độ – radian và tính độ dài cung tròn",
        "\\(\\alpha\\text{ (rad)} = \\frac{\\pi}{180} a^\\circ\\); \\(a^\\circ = \\frac{180}{\\pi}\\alpha\\). Độ dài cung tròn bán kính \\(R\\) chắn góc \\(\\alpha\\text{ (rad)}\\) là \\(l = R\\alpha\\).",
      ],
      [
        "Tính giá trị lượng giác và xét dấu theo góc phần tư",
        "Xác định góc phần tư (I: tất cả dương; II: chỉ \\(\\sin\\) dương; III: chỉ \\(\\tan, \\cot\\) dương; IV: chỉ \\(\\cos\\) dương), rồi dùng các hằng đẳng thức lượng giác cơ bản và quan hệ góc đối, bù, phụ, hơn kém \\(\\pi\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Đổi độ sang radian và tính độ dài cung",
        "Đổi \\(135^\\circ\\) sang radian và tính độ dài cung chắn góc \\(135^\\circ\\) trên đường tròn bán kính \\(R = 8\\text{ cm}\\).",
        "\\(135^\\circ = 135 \\cdot \\frac{\\pi}{180} = \\frac{3\\pi}{4}\\) rad. Độ dài cung \\(l = R\\alpha = 8 \\cdot \\frac{3\\pi}{4} = 6\\pi \\approx 18{,}85\\text{ cm}\\).",
      ],
      [
        "Ví dụ 3. Tính giá trị lượng giác theo góc phần tư",
        "Cho \\(\\sin\\alpha = -\\frac{3}{5}\\) với \\(\\pi < \\alpha < \\frac{3\\pi}{2}\\). Tính \\(\\cos\\alpha\\) và \\(\\tan\\alpha\\).",
        "Góc phần tư III nên \\(\\cos\\alpha < 0\\). Do đó \\(\\cos\\alpha = -\\sqrt{1 - \\frac{9}{25}} = -\\frac{4}{5}\\), suy ra \\(\\tan\\alpha = \\frac{-3/5}{-4/5} = \\frac{3}{4}\\).",
      ],
      [
        "Ví dụ 4. Rút gọn biểu thức góc liên quan đặc biệt",
        "Rút gọn \\(A = \\sin\\left(\\frac{\\pi}{2} - x\\right) + \\cos(\\pi + x) - \\sin(-x) - \\sin x\\).",
        "\\(A = \\cos x - \\cos x + \\sin x - \\sin x = 0\\).",
      ],
      [
        "Ví dụ 5. Tính giá trị biểu thức theo \\(\\tan\\alpha\\)",
        "Cho \\(\\tan\\alpha = 2\\). Tính \\(P = \\frac{2\\sin^2\\alpha + 3\\sin\\alpha\\cos\\alpha}{\\cos^2\\alpha - \\sin^2\\alpha}\\).",
        "Chia tử và mẫu cho \\(\\cos^2\\alpha\\): \\(P = \\frac{2\\tan^2\\alpha + 3\\tan\\alpha}{1 - \\tan^2\\alpha} = \\frac{2(4) + 6}{1 - 4} = -\\frac{14}{3}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Đổi góc \\(\\frac{5\\pi}{6}\\) rad sang độ và góc \\(-210^\\circ\\) sang radian.",
        "\\(\\frac{5\\pi}{6} = 150^\\circ\\); \\(-210^\\circ = -\\frac{7\\pi}{6}\\) rad.",
      ],
      [
        "Bài tập 3",
        "Cho \\(\\cos\\alpha = \\frac{5}{13}\\) và \\(-\\frac{\\pi}{2} < \\alpha < 0\\). Tính \\(\\sin\\alpha\\) và \\(\\cot\\alpha\\).",
        "Góc phần tư IV nên \\(\\sin\\alpha = -\\frac{12}{13}\\), \\(\\cot\\alpha = -\\frac{5}{12}\\).",
      ],
      [
        "Bài tập 4",
        "Tính \\(B = \\cos\\frac{\\pi}{7} + \\cos\\frac{2\\pi}{7} + \\cos\\frac{5\\pi}{7} + \\cos\\frac{6\\pi}{7}\\).",
        "Vì \\(\\cos\\frac{6\\pi}{7} = -\\cos\\frac{\\pi}{7}\\) và \\(\\cos\\frac{5\\pi}{7} = -\\cos\\frac{2\\pi}{7}\\) nên \\(B = 0\\).",
      ],
      [
        "Bài tập 5",
        "Một bánh xe bán kính \\(30\\text{ cm}\\) quay được \\(120^\\circ\\). Hỏi một điểm trên vành bánh xe đi được quãng đường bao nhiêu?",
        "\\(120^\\circ = \\frac{2\\pi}{3}\\) rad \\(\\Rightarrow l = 30 \\cdot \\frac{2\\pi}{3} = 20\\pi \\approx 62{,}83\\text{ cm}\\).",
      ],
    ],
  },

  "g11-c1-l2": {
    methods: [
      [
        "Tính giá trị lượng giác góc không đặc biệt bằng công thức cộng và nhân đôi",
        "Tách góc thành tổng/hiệu các góc đặc biệt (như \\(15^\\circ = 45^\\circ - 30^\\circ\\), \\(75^\\circ = 45^\\circ + 30^\\circ\\)) rồi áp dụng công thức cộng; hoặc dùng \\(\\sin 2a = 2\\sin a\\cos a\\), \\(\\cos 2a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a\\).",
      ],
      [
        "Rút gọn và chứng minh đẳng thức bằng công thức biến đổi tích – tổng",
        "Áp dụng công thức biến đổi tổng thành tích (\\(\\sin a \\pm \\sin b\\), \\(\\cos a \\pm \\cos b\\)) để đặt nhân tử chung và triệt tiêu giữa tử với mẫu.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính \\(\\cos 75^\\circ\\) bằng công thức cộng",
        "Tính chính xác \\(\\cos 75^\\circ\\).",
        "\\(\\cos 75^\\circ = \\cos(45^\\circ + 30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ - \\sin 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{6} - \\sqrt{2}}{4}\\).",
      ],
      [
        "Ví dụ 3. Công thức nhân đôi",
        "Cho \\(\\sin a = \\frac{3}{5}\\) với \\(0 < a < \\frac{\\pi}{2}\\). Tính \\(\\sin 2a\\) và \\(\\cos 2a\\).",
        "\\(\\cos a = \\frac{4}{5}\\). Suy ra \\(\\sin 2a = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5} = \\frac{24}{25}\\); \\(\\cos 2a = 1 - 2\\left(\\frac{3}{5}\\right)^2 = \\frac{7}{25}\\).",
      ],
      [
        "Ví dụ 4. Biến đổi tổng thành tích để rút gọn",
        "Rút gọn \\(M = \\frac{\\sin 5x + \\sin 3x}{\\cos 5x + \\cos 3x}\\).",
        "\\(M = \\frac{2\\sin 4x \\cos x}{2\\cos 4x \\cos x} = \\tan 4x\\) (khi \\(\\cos 4x \\neq 0, \\cos x \\neq 0\\)).",
      ],
      [
        "Ví dụ 5. Biến đổi tích thành tổng",
        "Tính giá trị \\(K = \\sin 15^\\circ \\cos 75^\\circ\\).",
        "\\(K = \\frac{1}{2}[\\sin(15^\\circ+75^\\circ) + \\sin(15^\\circ-75^\\circ)] = \\frac{1}{2}(\\sin 90^\\circ - \\sin 60^\\circ) = \\frac{2 - \\sqrt{3}}{4}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính chính xác \\(\\tan 15^\\circ\\).",
        "\\(\\tan(45^\\circ - 30^\\circ) = \\frac{1 - 1/\\sqrt{3}}{1 + 1/\\sqrt{3}} = 2 - \\sqrt{3}\\).",
      ],
      [
        "Bài tập 3",
        "Cho \\(\\cos x = -\\frac{1}{3}\\). Tính \\(\\cos 2x\\).",
        "\\(\\cos 2x = 2\\cos^2 x - 1 = 2\\left(\\frac{1}{9}\\right) - 1 = -\\frac{7}{9}\\).",
      ],
      [
        "Bài tập 4",
        "Rút gọn biểu thức \\(A = \\cos\\left(x + \\frac{\\pi}{3}\\right) + \\cos\\left(x - \\frac{\\pi}{3}\\right)\\).",
        "\\(A = 2\\cos x \\cos\\frac{\\pi}{3} = \\cos x\\).",
      ],
      [
        "Bài tập 5",
        "Tính giá trị \\(P = \\sin\\frac{\\pi}{12}\\cos\\frac{\\pi}{12}\\).",
        "\\(P = \\frac{1}{2}\\sin\\frac{\\pi}{6} = \\frac{1}{4}\\).",
      ],
    ],
  },

  "g11-c1-l3": {
    methods: [
      [
        "Tìm tập xác định và xét tính chẵn, lẻ của hàm lượng giác",
        "Hàm \\(\\tan u\\) cần \\(u \\neq \\frac{\\pi}{2} + k\\pi\\); \\(\\cot u\\) cần \\(u \\neq k\\pi\\). Kiểm tra \\(D\\) đối xứng và so sánh \\(f(-x)\\) với \\(f(x)\\): \\(\\cos x\\) chẵn; \\(\\sin x, \\tan x, \\cot x\\) lẻ.",
      ],
      [
        "Tìm giá trị lớn nhất, giá trị nhỏ nhất của hàm số lượng giác",
        "Dùng đánh giá cơ bản \\(-1 \\le \\sin u \\le 1\\), \\(-1 \\le \\cos u \\le 1\\), \\(0 \\le \\sin^2 u \\le 1\\) để chặn hai đầu và chỉ ra điểm đạt dấu bằng.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm tập xác định hàm chứa \\(\\tan\\) và mẫu số",
        "Tìm tập xác định của \\(y = \\frac{1}{\\sin x} + \\tan 2x\\).",
        "Điều kiện: \\(\\sin x \\neq 0\\) và \\(\\cos 2x \\neq 0 \\Leftrightarrow x \\neq k\\pi\\) và \\(x \\neq \\frac{\\pi}{4} + \\frac{k\\pi}{2}\\) (\\(k \\in \\mathbb{Z}\\)).",
      ],
      [
        "Ví dụ 3. Xét tính chẵn, lẻ",
        "Xét tính chẵn, lẻ của hàm số \\(y = x\\sin x + \\cos 2x\\).",
        "Tập xác định \\(D = \\mathbb{R}\\) đối xứng. \\(f(-x) = (-x)\\sin(-x) + \\cos(-2x) = x\\sin x + \\cos 2x = f(x)\\). Vậy hàm số chẵn.",
      ],
      [
        "Ví dụ 4. Tìm GTLN, GTNN của hàm bậc nhất theo \\(\\sin, \\cos\\)",
        "Tìm GTLN và GTNN của \\(y = 3\\cos 2x - 5\\).",
        "Vì \\(-1 \\le \\cos 2x \\le 1 \\Rightarrow -8 \\le 3\\cos 2x - 5 \\le -2\\). Vậy \\(\\max y = -2\\) (khi \\(\\cos 2x = 1\\)), \\(\\min y = -8\\) (khi \\(\\cos 2x = -1\\)).",
      ],
      [
        "Ví dụ 5. Tìm chu kì tuần hoàn",
        "Tìm chu kì tuần hoàn của hàm số \\(y = \\sin 3x\\) và \\(y = \\tan\\frac{x}{2}\\).",
        "Với \\(y = \\sin 3x\\): \\(T = \\frac{2\\pi}{3}\\). Với \\(y = \\tan\\frac{x}{2}\\): \\(T = \\frac{\\pi}{1/2} = 2\\pi\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm tập xác định của hàm số \\(y = \\sqrt{1 - \\cos x}\\) và \\(y = \\frac{1}{1 - \\cos x}\\).",
        "Với \\(\\sqrt{1-\\cos x}\\): \\(D = \\mathbb{R}\\) (vì \\(\\cos x \\le 1\\)). Với \\(\\frac{1}{1-\\cos x}\\): \\(D = \\mathbb{R} \\setminus \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}\\).",
      ],
      [
        "Bài tập 3",
        "Tìm GTLN và GTNN của \\(y = 2\\sin^2 x + 1\\).",
        "Vì \\(0 \\le \\sin^2 x \\le 1 \\Rightarrow 1 \\le y \\le 3\\). Vậy \\(\\min y = 1, \\max y = 3\\).",
      ],
      [
        "Bài tập 4",
        "Xét tính chẵn, lẻ của hàm số \\(y = \\sin 2x - \\tan x\\).",
        "\\(f(-x) = -\\sin 2x + \\tan x = -f(x)\\) nên hàm số lẻ.",
      ],
      [
        "Bài tập 5",
        "Tìm GTLN và GTNN của \\(y = 2\\sqrt{\\sin x + 1} - 3\\).",
        "\\(0 \\le \\sin x + 1 \\le 2 \\Rightarrow -3 \\le y \\le 2\\sqrt{2} - 3\\).",
      ],
    ],
  },

  "g11-c1-l4": {
    methods: [
      [
        "Giải 4 phương trình lượng giác cơ bản",
        "\\(\\sin u = \\sin\\alpha \\Leftrightarrow u = \\alpha + k2\\pi\\) hoặc \\(u = \\pi - \\alpha + k2\\pi\\); \\(\\cos u = \\cos\\alpha \\Leftrightarrow u = \\pm\\alpha + k2\\pi\\); \\(\\tan u = \\tan\\alpha \\Leftrightarrow u = \\alpha + k\\pi\\); \\(\\cot u = \\cot\\alpha \\Leftrightarrow u = \\alpha + k\\pi\\) (\\(k \\in \\mathbb{Z}\\)).",
      ],
      [
        "Tìm nghiệm thuộc khoảng/đoạn cho trước",
        "Từ họ nghiệm theo \\(k \\in \\mathbb{Z}\\), đặt bất đẳng thức \\(a \\le x(k) \\le b\\), giải tìm các số nguyên \\(k\\) rồi thay ngược lại lấy nghiệm cụ thể.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Phương trình \\(\\cos u = m\\)",
        "Giải phương trình \\(2\\cos\\left(x - \\frac{\\pi}{3}\\right) = -1\\).",
        "\\(\\cos\\left(x - \\frac{\\pi}{3}\\right) = -\\frac{1}{2} = \\cos\\frac{2\\pi}{3} \\Leftrightarrow x - \\frac{\\pi}{3} = \\pm\\frac{2\\pi}{3} + k2\\pi \\Leftrightarrow x = \\pi + k2\\pi\\) hoặc \\(x = -\\frac{\\pi}{3} + k2\\pi\\) (\\(k \\in \\mathbb{Z}\\)).",
      ],
      [
        "Ví dụ 3. Phương trình \\(\\tan u = m\\)",
        "Giải phương trình \\(\\tan\\left(2x + \\frac{\\pi}{4}\\right) = \\sqrt{3}\\).",
        "\\(2x + \\frac{\\pi}{4} = \\frac{\\pi}{3} + k\\pi \\Leftrightarrow 2x = \\frac{\\pi}{12} + k\\pi \\Leftrightarrow x = \\frac{\\pi}{24} + \\frac{k\\pi}{2}\\) (\\(k \\in \\mathbb{Z}\\)).",
      ],
      [
        "Ví dụ 4. Đưa về phương trình tích",
        "Giải phương trình \\(\\sin 2x - \\cos x = 0\\).",
        "\\(2\\sin x\\cos x - \\cos x = 0 \\Leftrightarrow \\cos x(2\\sin x - 1) = 0 \\Leftrightarrow x = \\frac{\\pi}{2} + k\\pi\\) hoặc \\(x = \\frac{\\pi}{6} + k2\\pi\\) hoặc \\(x = \\frac{5\\pi}{6} + k2\\pi\\).",
      ],
      [
        "Ví dụ 5. Đếm số nghiệm trong đoạn \\([0; 2\\pi]\\)",
        "Tìm các nghiệm của phương trình \\(\\sin 2x = \\frac{1}{2}\\) trên đoạn \\([0; \\pi]\\).",
        "Họ 1: \\(x = \\frac{\\pi}{12} + k\\pi \\Rightarrow x = \\frac{\\pi}{12}\\). Họ 2: \\(x = \\frac{5\\pi}{12} + k\\pi \\Rightarrow x = \\frac{5\\pi}{12}\\). Có 2 nghiệm.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Giải phương trình \\(\\sin\\left(3x - \\frac{\\pi}{6}\\right) = 1\\).",
        "\\(3x - \\frac{\\pi}{6} = \\frac{\\pi}{2} + k2\\pi \\Leftrightarrow x = \\frac{2\\pi}{9} + \\frac{k2\\pi}{3}\\) (\\(k \\in \\mathbb{Z}\\)).",
      ],
      [
        "Bài tập 3",
        "Giải phương trình \\(\\cot x = -1\\).",
        "\\(x = -\\frac{\\pi}{4} + k\\pi\\) (\\(k \\in \\mathbb{Z}\\)).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(m\\) để phương trình \\(2\\sin x - m + 1 = 0\\) có nghiệm.",
        "\\(\\sin x = \\frac{m - 1}{2} \\in [-1; 1] \\Leftrightarrow -1 \\le m \\le 3\\).",
      ],
      [
        "Bài tập 5",
        "Tìm tổng các nghiệm của phương trình \\(\\cos x = 0\\) trên đoạn \\([0; 2\\pi]\\).",
        "Nghiệm: \\(\\frac{\\pi}{2}\\) và \\(\\frac{3\\pi}{2}\\). Tổng bằng \\(2\\pi\\).",
      ],
    ],
  },

  "g11-c1-review": {
    methods: [
      [
        "Biến đổi phương trình lượng giác đưa về phương trình bậc hai hoặc phương trình tích",
        "Dùng công thức nhân đôi \\(\\cos 2x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x\\) để quy về một hàm lượng giác duy nhất, đặt ẩn phụ \\(t \\in [-1; 1]\\).",
      ],
      [
        "Mô hình hóa dao động điều hòa và mực nước thủy triều",
        "Thay giá trị biên độ cực đại/cực tiểu vào \\(y = A\\cos(\\omega t + \\varphi) + B\\) để giải phương trình lượng giác tìm thời điểm \\(t\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Phương trình bậc hai theo \\(\\sin x\\)",
        "Giải phương trình \\(2\\sin^2 x - 3\\sin x + 1 = 0\\).",
        "\\(\\sin x = 1\\) hoặc \\(\\sin x = \\frac{1}{2} \\Leftrightarrow x = \\frac{\\pi}{2} + k2\\pi\\), \\(x = \\frac{\\pi}{6} + k2\\pi\\), \\(x = \\frac{5\\pi}{6} + k2\\pi\\).",
      ],
      [
        "Ví dụ 3. Dùng công thức nhân đôi giải phương trình",
        "Giải phương trình \\(\\cos 2x + 3\\cos x + 2 = 0\\).",
        "\\(2\\cos^2 x + 3\\cos x + 1 = 0 \\Leftrightarrow \\cos x = -1\\) hoặc \\(\\cos x = -\\frac{1}{2} \\Leftrightarrow x = \\pi + k2\\pi\\) hoặc \\(x = \\pm\\frac{2\\pi}{3} + k2\\pi\\).",
      ],
      [
        "Ví dụ 4. Tìm GTLN, GTNN biểu thức bậc hai theo \\(\\cos x\\)",
        "Tìm GTLN, GTNN của \\(y = \\cos^2 x - 2\\cos x + 3\\).",
        "Đặt \\(t = \\cos x \\in [-1; 1]\\), \\(y = (t - 1)^2 + 2\\). Trên \\([-1; 1]\\): \\(\\min y = 2\\) (tại \\(t = 1\\)), \\(\\max y = 6\\) (tại \\(t = -1\\)).",
      ],
      [
        "Ví dụ 5. Bài toán thực tế vòng đu quay",
        "Độ cao cabin đu quay sau \\(t\\) phút là \\(h(t) = 15 - 12\\cos\\left(\\frac{\\pi}{5}t\\right)\\) (m). Tìm độ cao lớn nhất và thời điểm đầu tiên đạt độ cao đó.",
        "\\(h_{\\max} = 15 + 12 = 27\\) m khi \\(\\cos\\left(\\frac{\\pi}{5}t\\right) = -1 \\Leftrightarrow \\frac{\\pi}{5}t = \\pi \\Leftrightarrow t = 5\\) phút.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Giải phương trình \\(\\cos 2x = \\sin x\\).",
        "\\(1 - 2\\sin^2 x = \\sin x \\Leftrightarrow 2\\sin^2 x + \\sin x - 1 = 0 \\Rightarrow \\sin x = \\frac{1}{2}\\) hoặc \\(\\sin x = -1\\).",
      ],
      [
        "Bài tập 3",
        "Tính \\(\\sin\\left(a + \\frac{\\pi}{4}\\right)\\) biết \\(\\sin a = \\frac{4}{5}\\) và \\(\\frac{\\pi}{2} < a < \\pi\\).",
        "\\(\\cos a = -\\frac{3}{5} \\Rightarrow \\sin\\left(a+\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}\\left(\\frac{4}{5} - \\frac{3}{5}\\right) = \\frac{\\sqrt{2}}{10}\\).",
      ],
      [
        "Bài tập 4",
        "Tìm tập xác định của hàm số \\(y = \\tan\\left(x - \\frac{\\pi}{6}\\right)\\).",
        "\\(x - \\frac{\\pi}{6} \\neq \\frac{\\pi}{2} + k\\pi \\Leftrightarrow x \\neq \\frac{2\\pi}{3} + k\\pi\\) (\\(k \\in \\mathbb{Z}\\)).",
      ],
      [
        "Bài tập 5",
        "Số nghiệm của phương trình \\(\\sin 3x = 0\\) trên đoạn \\([0; \\pi]\\) là bao nhiêu?",
        "\\(x = \\frac{k\\pi}{3} \\in [0; \\pi] \\Rightarrow k \\in \\{0; 1; 2; 3\\}\\), có 4 nghiệm.",
      ],
    ],
  },

  "g11-c2-l5": {
    methods: [
      [
        "Xét tính tăng, giảm của dãy số \\((u_n)\\)",
        "Cách 1: Xét hiệu \\(u_{n+1} - u_n\\) (dương là tăng, âm là giảm). Cách 2 (với \\(u_n > 0\\)): So sánh tỉ số \\(\\frac{u_{n+1}}{u_n}\\) với \\(1\\).",
      ],
      [
        "Xét tính bị chặn của dãy số",
        "Đánh giá biểu thức \\(u_n\\) (tách phần nguyên, dùng bất đẳng thức cơ bản) để tìm \\(m \\le u_n \\le M\\) với mọi \\(n \\in \\mathbb{N}^*\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Viết 5 số hạng đầu của dãy truy hồi",
        "Cho \\(u_1 = 2\\), \\(u_{n+1} = 2u_n - 1\\). Tính \\(u_2, u_3, u_4, u_5\\).",
        "\\(u_2 = 3, u_3 = 5, u_4 = 9, u_5 = 17\\) (dự đoán \\(u_n = 2^{n-1} + 1\\)).",
      ],
      [
        "Ví dụ 3. Xét tính tăng giảm bằng hiệu",
        "Xét tính tăng, giảm của dãy số \\(u_n = \\frac{2n - 1}{n + 1}\\).",
        "\\(u_{n+1} - u_n = \\frac{2n+1}{n+2} - \\frac{2n-1}{n+1} = \\frac{3}{(n+1)(n+2)} > 0\\). Vậy dãy số tăng.",
      ],
      [
        "Ví dụ 4. Xét tính tăng giảm bằng tỉ số",
        "Xét tính tăng, giảm của dãy \\(u_n = \\frac{3^n}{n!}\\).",
        "\\(\\frac{u_{n+1}}{u_n} = \\frac{3}{n+1}\\). Với \\(n \\ge 2\\) thì \\(\\frac{3}{n+1} \\le 1\\), còn \\(u_1 = 3, u_2 = 4{,}5, u_3 = 4{,}5, u_4 = 3{,}375\\) nên dãy không tăng cũng không giảm trên toàn bộ \\(\\mathbb{N}^*\\).",
      ],
      [
        "Ví dụ 5. Chứng minh dãy bị chặn",
        "Chứng minh dãy số \\(u_n = \\frac{n}{n + 2}\\) bị chặn.",
        "Với mọi \\(n \\ge 1\\): \\(u_n > 0\\) và \\(u_n = 1 - \\frac{2}{n+2} < 1\\). Vậy \\(0 < u_n < 1\\), dãy bị chặn.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(u_n = \\frac{n + 1}{2n + 1}\\). Số \\(\\frac{8}{15}\\) là số hạng thứ mấy của dãy?",
        "\\(\\frac{n+1}{2n+1} = \\frac{8}{15} \\Leftrightarrow 15n + 15 = 16n + 8 \\Leftrightarrow n = 7\\). Là số hạng thứ 7.",
      ],
      [
        "Bài tập 3",
        "Xét tính tăng, giảm của dãy số \\(u_n = 5 - 3n\\).",
        "\\(u_{n+1} - u_n = -3 < 0 \\Rightarrow\\) dãy số giảm.",
      ],
      [
        "Bài tập 4",
        "Chứng minh dãy \\(u_n = \\frac{2n + 3}{n + 1}\\) bị chặn trên bởi \\(3\\) và bị chặn dưới bởi \\(2\\).",
        "\\(u_n = 2 + \\frac{1}{n+1}\\). Vì \\(0 < \\frac{1}{n+1} \\le \\frac{1}{2} < 1\\) nên \\(2 < u_n < 3\\).",
      ],
      [
        "Bài tập 5",
        "Tìm \\(u_4\\) của dãy truy hồi \\(u_1 = 1, u_2 = 1, u_{n+2} = u_{n+1} + u_n\\).",
        "\\(u_3 = 2, u_4 = 3\\).",
      ],
    ],
  },

  "g11-c2-l6": {
    methods: [
      [
        "Tìm \\(u_1, d\\) của cấp số cộng từ hệ điều kiện",
        "Biểu diễn mọi số hạng theo \\(u_1\\) và \\(d\\) qua công thức \\(u_n = u_1 + (n-1)d\\), giải hệ phương trình hai ẩn tìm \\(u_1, d\\).",
      ],
      [
        "Tính tổng \\(n\\) số hạng đầu và tính chất ba số hạng liên tiếp",
        "\\(S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n-1)d]}{2}\\). Ba số \\(a, b, c\\) lập thành cấp số cộng \\(\\Leftrightarrow a + c = 2b\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm \\(u_1, d\\) từ hệ phương trình",
        "Cấp số cộng có \\(u_3 = 7\\) và \\(u_8 = 22\\). Tìm \\(u_1, d\\) và \\(u_{20}\\).",
        "\\(u_8 - u_3 = 5d = 15 \\Rightarrow d = 3\\). Suy ra \\(u_1 = 7 - 2(3) = 1\\) và \\(u_{20} = 1 + 19(3) = 58\\).",
      ],
      [
        "Ví dụ 3. Tính tổng \\(n\\) số hạng đầu",
        "Tính tổng \\(20\\) số hạng đầu của cấp số cộng có \\(u_1 = 5, d = 4\\).",
        "\\(S_{20} = \\frac{20[2(5) + 19(4)]}{2} = 10 \\times 86 = 860\\).",
      ],
      [
        "Ví dụ 4. Điều kiện 3 số lập thành cấp số cộng",
        "Tìm \\(x\\) để ba số \\(2x - 1;\\ x + 3;\\ 5x - 2\\) lập thành cấp số cộng.",
        "\\((2x - 1) + (5x - 2) = 2(x + 3) \\Leftrightarrow 7x - 3 = 2x + 6 \\Leftrightarrow x = \\frac{9}{5}\\).",
      ],
      [
        "Ví dụ 5. Bài toán xếp ghế khán đài",
        "Một rạp hát có 15 hàng ghế, hàng đầu có 18 ghế, mỗi hàng sau nhiều hơn hàng trước 2 ghế. Tính tổng số ghế trong rạp.",
        "Cấp số cộng \\(u_1 = 18, d = 2, n = 15\\): \\(S_{15} = \\frac{15[36 + 14(2)]}{2} = 15 \\times 32 = 480\\) ghế.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho cấp số cộng có \\(u_1 = -2, d = 5\\). Hỏi số \\(98\\) là số hạng thứ bao nhiêu?",
        "\\(-2 + 5(n - 1) = 98 \\Leftrightarrow n - 1 = 20 \\Leftrightarrow n = 21\\).",
      ],
      [
        "Bài tập 3",
        "Tìm \\(n\\) biết cấp số cộng \\(u_1 = 1, d = 2\\) có tổng \\(S_n = 144\\).",
        "\\(S_n = n^2 = 144 \\Rightarrow n = 12\\).",
      ],
      [
        "Bài tập 4",
        "Cho cấp số cộng có \\(u_2 + u_6 = 16\\). Tính \\(u_4\\).",
        "\\(u_2 + u_6 = 2u_4 = 16 \\Rightarrow u_4 = 8\\).",
      ],
      [
        "Bài tập 5",
        "Xen giữa số \\(4\\) và số \\(24\\) thêm \\(3\\) số để được cấp số cộng gồm 5 số hạng. Tìm 3 số đó.",
        "\\(u_1 = 4, u_5 = 24 \\Rightarrow d = 5\\). Ba số cần xen là \\(9; 14; 19\\).",
      ],
    ],
  },

  "g11-c2-l7": {
    methods: [
      [
        "Tìm \\(u_1, q\\) của cấp số nhân từ hệ điều kiện",
        "Đưa các số hạng về dạng \\(u_n = u_1 q^{n-1}\\), lấy tỉ số hai phương trình để khử \\(u_1\\) và tìm công bội \\(q\\).",
      ],
      [
        "Tính tổng \\(n\\) số hạng đầu và tính chất ba số liên tiếp",
        "\\(S_n = \\frac{u_1(1 - q^n)}{1 - q}\\) (với \\(q \\neq 1\\)). Ba số \\(a, b, c\\) lập thành cấp số nhân \\(\\Leftrightarrow ac = b^2\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm công bội và số hạng đầu",
        "Cấp số nhân có các số hạng dương, \\(u_2 = 6\\) và \\(u_5 = 48\\). Tìm \\(u_1, q\\).",
        "\\(\\frac{u_5}{u_2} = q^3 = 8 \\Rightarrow q = 2\\). Suy ra \\(u_1 = \\frac{6}{2} = 3\\).",
      ],
      [
        "Ví dụ 3. Tính tổng cấp số nhân",
        "Tính tổng \\(S = 1 + 2 + 2^2 + \\dots + 2^9\\).",
        "Cấp số nhân \\(u_1 = 1, q = 2, n = 10\\): \\(S_{10} = \\frac{1(1 - 2^{10})}{1 - 2} = 2^{10} - 1 = 1023\\).",
      ],
      [
        "Ví dụ 4. Điều kiện 3 số lập thành cấp số nhân",
        "Tìm \\(x\\) để ba số \\(x - 2;\\ x + 1;\\ x + 7\\) lập thành cấp số nhân.",
        "\\((x - 2)(x + 7) = (x + 1)^2 \\Leftrightarrow x^2 + 5x - 14 = x^2 + 2x + 1 \\Leftrightarrow 3x = 15 \\Leftrightarrow x = 5\\).",
      ],
      [
        "Ví dụ 5. Mô hình tăng trưởng vi khuẩn",
        "Một tế bào vi khuẩn cứ sau 20 phút lại phân đôi một lần. Hỏi sau 2 giờ (6 chu kì) từ 100 tế bào ban đầu sẽ có bao nhiêu tế bào?",
        "\\(N = 100 \\cdot 2^6 = 6400\\) tế bào.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho cấp số nhân \\(u_1 = 3, q = -2\\). Tính \\(u_6\\) và \\(S_6\\).",
        "\\(u_6 = 3(-2)^5 = -96\\); \\(S_6 = \\frac{3(1 - (-2)^6)}{1 - (-2)} = 1 - 64 = -63\\).",
      ],
      [
        "Bài tập 3",
        "Số \\(192\\) là số hạng thứ mấy của cấp số nhân \\(u_1 = 3, q = 2\\)?",
        "\\(3 \\cdot 2^{n-1} = 192 \\Leftrightarrow 2^{n-1} = 64 = 2^6 \\Rightarrow n = 7\\).",
      ],
      [
        "Bài tập 4",
        "Tính tổng \\(T = 1 + \\frac{1}{3} + \\frac{1}{9} + \\frac{1}{27} + \\frac{1}{81}\\).",
        "\\(T = \\frac{1 - (1/3)^5}{1 - 1/3} = \\frac{242/243}{2/3} = \\frac{121}{81}\\).",
      ],
      [
        "Bài tập 5",
        "Cho cấp số nhân có \\(u_1 = 2, u_4 = 54\\). Tìm \\(u_2\\) và \\(u_3\\).",
        "\\(q^3 = 27 \\Rightarrow q = 3\\). Vậy \\(u_2 = 6, u_3 = 18\\).",
      ],
    ],
  },

  "g11-c2-review": {
    methods: [
      [
        "Nhận diện bài toán thuộc CSC hay CSN",
        "Chênh lệch cố định (cộng thêm/bớt đi cùng một lượng) \\(\\rightarrow\\) CSC; tỉ lệ phần trăm hoặc gấp lên cố định \\(\\rightarrow\\) CSN.",
      ],
      [
        "Giải bài toán kết hợp CSC và CSN",
        "Thiết lập hệ phương trình từ đồng thời điều kiện \\(a+c=2b\\) (CSC) và \\(ac=b^2\\) (CSN).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Ba số vừa thuộc CSC vừa liên hệ CSN",
        "Ba số có tổng bằng \\(15\\) lập thành cấp số cộng. Nếu cộng thêm lần lượt \\(1; 4; 19\\) vào chúng thì được cấp số nhân. Tìm 3 số đó.",
        "Đặt 3 số là \\(5 - d, 5, 5 + d\\). Sau khi cộng: \\(6 - d, 9, 24 + d\\) là CSN \\(\\Rightarrow (6-d)(24+d) = 81 \\Leftrightarrow d^2 + 18d - 63 = 0 \\Rightarrow d = 3\\) hoặc \\(d = -21\\). Ba số là \\(2; 5; 8\\) hoặc \\(26; 5; -16\\).",
      ],
      [
        "Ví dụ 3. Tính tổng các số chia hết cho 3",
        "Tính tổng tất cả các số nguyên dương nhỏ hơn \\(100\\) và chia hết cho \\(3\\).",
        "CSC: \\(3, 6, \\dots, 99\\) có \\(33\\) số hạng. \\(S = \\frac{33(3 + 99)}{2} = 1683\\).",
      ],
      [
        "Ví dụ 4. Khấu hao giá trị máy móc",
        "Một chiếc xe giá \\(800\\) triệu đồng, mỗi năm giảm giá \\(10\\%\\) so với năm trước. Tính giá trị xe sau \\(4\\) năm.",
        "CSN với \\(q = 0{,}9\\): \\(V_4 = 800 \\cdot (0{,}9)^4 = 524{,}88\\) triệu đồng.",
      ],
      [
        "Ví dụ 5. Chứng minh dãy số cho bởi truy hồi đưa về CSN",
        "Cho \\(u_1 = 3, u_{n+1} = 2u_n - 1\\). Đặt \\(v_n = u_n - 1\\). Tìm công thức tổng quát \\(u_n\\).",
        "\\(v_{n+1} = u_{n+1} - 1 = 2(u_n - 1) = 2v_n\\) là CSN với \\(v_1 = 2, q = 2 \\Rightarrow v_n = 2^n \\Rightarrow u_n = 2^n + 1\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính tổng \\(10\\) số hạng đầu của cấp số nhân \\(u_1 = 5, q = -1\\).",
        "\\(S_{10} = \\frac{5(1 - (-1)^{10})}{1 - (-1)} = 0\\).",
      ],
      [
        "Bài tập 3",
        "Cho cấp số cộng có \\(S_5 = 35\\) và \\(u_1 = 3\\). Tìm công sai \\(d\\).",
        "\\(35 = \\frac{5(6 + 4d)}{2} \\Leftrightarrow 14 = 6 + 4d \\Leftrightarrow d = 2\\).",
      ],
      [
        "Bài tập 4",
        "Một quả bóng rơi từ độ cao \\(16\\) m, mỗi lần chạm đất nảy lên bằng \\(\\frac{1}{2}\\) độ cao trước đó. Tìm độ cao tối đa sau lần nảy thứ 5.",
        "\\(h_5 = 16 \\cdot \\left(\\frac{1}{2}\\right)^5 = 0{,}5\\) m.",
      ],
      [
        "Bài tập 5",
        "Tìm công thức tổng quát của dãy \\(u_1 = 2, u_{n+1} = 3u_n + 2\\).",
        "Đặt \\(v_n = u_n + 1 \\Rightarrow v_{n+1} = 3v_n, v_1 = 3 \\Rightarrow v_n = 3^n \\Rightarrow u_n = 3^n - 1\\).",
      ],
    ],
  },

  "g11-c3-l8": {
    methods: [
      [
        "Lập bảng tần số ghép nhóm từ mẫu số liệu gốc",
        "Chọn số nhóm \\(k\\) (thường 5–8 nhóm), độ dài mỗi nhóm \\(L \\ge \\frac{x_{\\max} - x_{\\min}}{k}\\), viết các nửa khoảng \\([a_i; a_{i+1})\\) liên tiếp và đếm tần số \\(m_i\\).",
      ],
      [
        "Hiệu chỉnh nhóm chưa liên tiếp và tìm giá trị đại diện",
        "Nếu các nhóm là số nguyên rời rạc \\([a; b]\\), hiệu chỉnh thành \\([a - 0{,}5; b + 0{,}5)\\). Giá trị đại diện nhóm \\([a_i; a_{i+1})\\) là \\(c_i = \\frac{a_i + a_{i+1}}{2}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Xác định giá trị đại diện và độ dài nhóm",
        "Bảng ghép nhóm chiều cao (cm): \\([150; 155)\\) có 4 bạn; \\([155; 160)\\) có 10 bạn; \\([160; 165)\\) có 6 bạn. Xác định độ dài nhóm và giá trị đại diện từng nhóm.",
        "Độ dài mỗi nhóm là \\(5\\). Giá trị đại diện lần lượt là \\(152{,}5;\\ 157{,}5;\\ 162{,}5\\).",
      ],
      [
        "Ví dụ 3. Hiệu chỉnh bảng ghép nhóm số nguyên",
        "Hiệu chỉnh các nhóm số ngày nghỉ \\([1; 3], [4; 6], [7; 9]\\) thành các nửa khoảng liên tiếp.",
        "Nhóm hiệu chỉnh: \\([0{,}5; 3{,}5),\\ [3{,}5; 6{,}5),\\ [6{,}5; 9{,}5)\\) với độ dài nhóm bằng \\(3\\).",
      ],
      [
        "Ví dụ 4. Tính cỡ mẫu và tần suất tương đối",
        "Bảng tần số có các nhóm với tần số lần lượt \\(5; 12; 18; 10; 5\\). Tính cỡ mẫu \\(n\\) và tỉ lệ phần trăm nhóm có tần số lớn nhất.",
        "Cỡ mẫu \\(n = 50\\). Nhóm lớn nhất có tần số \\(18\\), chiếm \\(\\frac{18}{50} = 36\\%\\).",
      ],
      [
        "Ví dụ 5. Đọc dữ liệu từ biểu đồ tần số ghép nhóm",
        "Một bảng thời gian hoàn thành bài (phút): \\([10;20): 6\\), \\([20;30): 14\\), \\([30;40): 12\\), \\([40;50): 8\\). Hỏi có bao nhiêu phần trăm học sinh làm xong dưới 30 phút?",
        "Số bạn dưới 30 phút là \\(6 + 14 = 20\\) trên tổng \\(40\\) bạn, chiếm \\(50\\%\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Một mẫu có \\(x_{\\min} = 12, x_{\\max} = 47\\). Nếu chia thành \\(5\\) nhóm có độ dài nguyên bằng nhau, nên chọn độ dài nhóm là bao nhiêu?",
        "\\(\\frac{47 - 12}{5} = 7\\), chọn độ dài \\(8\\) (ví dụ \\([12;20), [20;28), [28;36), [36;44), [44;52)\\)) để bao phủ cả \\(47\\).",
      ],
      [
        "Bài tập 3",
        "Tìm giá trị đại diện của các nhóm \\([20; 30), [30; 40), [40; 50)\\).",
        "\\(25; 35; 45\\).",
      ],
      [
        "Bài tập 4",
        "Hiệu chỉnh các nhóm điểm nguyên \\([0; 2], [3; 5], [6; 8]\\) thành nửa khoảng liên tiếp.",
        "\\([-0{,}5; 2{,}5), [2{,}5; 5{,}5), [5{,}5; 8{,}5)\\).",
      ],
      [
        "Bài tập 5",
        "Trong mẫu cỡ \\(n = 80\\), nhóm \\([160; 165)\\) chiếm \\(25\\%\\). Tìm tần số của nhóm này.",
        "\\(80 \\times 25\\% = 20\\).",
      ],
    ],
  },

  "g11-c3-l9": {
    methods: [
      [
        "Tính số trung bình và mốt của mẫu số liệu ghép nhóm",
        "\\(\\bar{x} = \\frac{\\sum m_i c_i}{n}\\). Mốt \\(M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}(u_{m+1} - u_m)\\) với nhóm \\([u_m; u_{m+1})\\) có tần số lớn nhất.",
      ],
      [
        "Tính trung vị và tứ phân vị \\(Q_1, Q_2, Q_3\\) ghép nhóm",
        "Tìm nhóm \\([u_p; u_{p+1})\\) chứa \\(Q_k\\) (tại vị trí \\(\\frac{kn}{4}\\)), áp dụng \\(Q_k = u_p + \\frac{\\frac{kn}{4} - C}{n_p}(u_{p+1} - u_p)\\), trong đó \\(C\\) là tần số tích lũy các nhóm trước nhóm \\(p\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính số trung bình ghép nhóm",
        "Cho bảng: \\([0; 10): 4\\), \\([10; 20): 6\\), \\([20; 30): 10\\). Tính \\(\\bar{x}\\).",
        "Giá trị đại diện: \\(5; 15; 25\\); \\(n = 20\\). \\(\\bar{x} = \\frac{4(5) + 6(15) + 10(25)}{20} = \\frac{360}{20} = 18\\).",
      ],
      [
        "Ví dụ 3. Tính trung vị \\(M_e\\)",
        "Với bảng ở Ví dụ 2, tính trung vị \\(M_e\\).",
        "\\(\\frac{n}{2} = 10\\), tần số tích lũy đến nhóm 2 đúng bằng \\(4 + 6 = 10\\), nên nhóm chứa trung vị là \\([10;20)\\) (hoặc đầu mút \\(20\\)): \\(M_e = 10 + \\frac{10 - 4}{6} \\cdot 10 = 20\\).",
      ],
      [
        "Ví dụ 4. Tính mốt \\(M_o\\)",
        "Bảng điểm: \\([4;6): 5\\), \\([6;8): 15\\), \\([8;10): 10\\). Tìm mốt \\(M_o\\).",
        "Nhóm chứa mốt \\([6;8)\\) (\\(n_m=15, n_{m-1}=5, n_{m+1}=10\\)): \\(M_o = 6 + \\frac{15 - 5}{(15 - 5) + (15 - 10)} \\cdot 2 = 6 + \\frac{20}{15} = \\frac{22}{3} \\approx 7{,}33\\).",
      ],
      [
        "Ví dụ 5. Tính tứ phân vị \\(Q_1\\) và \\(Q_3\\)",
        "Cho bảng cỡ \\(n = 40\\): \\([0;10): 8\\), \\([10;20): 12\\), \\([20;30): 14\\), \\([30;40): 6\\). Tính \\(Q_1, Q_3\\).",
        "\\(Q_1\\) (vị trí 10, nhóm \\([10;20)\\)): \\(Q_1 = 10 + \\frac{10 - 8}{12} \\cdot 10 = 11{,}67\\). \\(Q_3\\) (vị trí 30, nhóm \\([20;30)\\)): \\(Q_3 = 20 + \\frac{30 - 20}{14} \\cdot 10 \\approx 27{,}14\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính số trung bình của mẫu: \\([2;4): 3\\), \\([4;6): 5\\), \\([6;8): 2\\).",
        "\\(\\bar{x} = \\frac{3(3) + 5(5) + 2(7)}{10} = 4{,}8\\).",
      ],
      [
        "Bài tập 3",
        "Tìm trung vị của mẫu: \\([10;20): 6\\), \\([20;30): 10\\), \\([30;40): 4\\).",
        "\\(n = 20, \\frac{n}{2} = 10\\), nhóm \\([20;30)\\): \\(M_e = 20 + \\frac{10 - 6}{10} \\cdot 10 = 24\\).",
      ],
      [
        "Bài tập 4",
        "Tìm mốt của mẫu ở Bài tập 3.",
        "Nhóm \\([20;30)\\): \\(M_o = 20 + \\frac{10 - 6}{(10 - 6) + (10 - 4)} \\cdot 10 = 24\\).",
      ],
      [
        "Bài tập 5",
        "Tìm \\(Q_1\\) và \\(Q_3\\) của mẫu ở Bài tập 3.",
        "\\(Q_1 = 10 + \\frac{5 - 0}{6} \\cdot 10 \\approx 18{,}33\\); \\(Q_3 = 20 + \\frac{15 - 6}{10} \\cdot 10 = 29\\).",
      ],
    ],
  },

  "g11-c3-review": {
    methods: [
      [
        "Bảng tần số tích lũy để xác định nhanh nhóm chứa \\(Q_1, M_e, Q_3\\)",
        "Cộng dồn cột tần số tích lũy \\(cf_i\\), so sánh với \\(\\frac{n}{4}, \\frac{n}{2}, \\frac{3n}{4}\\) để chọn chính xác nhóm trước khi áp dụng công thức nội suy tuyến tính.",
      ],
      [
        "Ý nghĩa các số đặc trưng trong so sánh hai mẫu số liệu",
        "Dùng \\(\\bar{x}\\) hoặc \\(M_e\\) để so sánh mức độ chung của hai tập đoàn/lớp học; dùng \\(M_o\\) để xác định mức phổ biến nhất (như cỡ quần áo, khung giờ cao điểm).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính trọn bộ \\(\\bar{x}, M_e, M_o\\)",
        "Mẫu thời gian chạy 100m (giây): \\([12;13): 4\\), \\([13;14): 12\\), \\([14;15): 8\\), \\([15;16): 6\\). Tính \\(\\bar{x}, M_e, M_o\\).",
        "\\(n = 30\\). \\(\\bar{x} = \\frac{4(12{,}5)+12(13{,}5)+8(14{,}5)+6(15{,}5)}{30} = 14{,}03\\). \\(M_e = 13 + \\frac{15-4}{12} \\cdot 1 \\approx 13{,}92\\). \\(M_o = 13 + \\frac{8}{8+4} \\cdot 1 \\approx 13{,}67\\).",
      ],
      [
        "Ví dụ 3. Xác định ngưỡng top 25% bằng \\(Q_3\\)",
        "Điểm thi của 40 thí sinh: \\([0;4): 6\\), \\([4;6): 10\\), \\([6;8): 16\\), \\([8;10): 8\\). Muốn chọn 25% thí sinh điểm cao nhất thì điểm chuẩn xấp xỉ là bao nhiêu?",
        "Điểm chuẩn chính là \\(Q_3\\) (vị trí \\(30\\), thuộc nhóm \\([6;8)\\)): \\(Q_3 = 6 + \\frac{30 - 16}{16} \\cdot 2 = 7{,}75\\) điểm.",
      ],
      [
        "Ví dụ 4. Tìm tần số ẩn khi biết số trung bình",
        "Bảng ghép nhóm \\([0;2): 2\\), \\([2;4): x\\), \\([4;6): 3\\) có số trung bình \\(\\bar{x} = 3{,}2\\). Tìm \\(x\\).",
        "\\(\\frac{2(1) + 3x + 3(5)}{5 + x} = 3{,}2 \\Leftrightarrow 17 + 3x = 16 + 3{,}2x \\Leftrightarrow 0{,}2x = 1 \\Leftrightarrow x = 5\\).",
      ],
      [
        "Ví dụ 5. Trường hợp nhóm chứa mốt ở đầu bảng",
        "Cho bảng: \\([0;5): 12\\), \\([5;10): 8\\), \\([10;15): 4\\). Tính mốt \\(M_o\\) (quy ước \\(n_0 = 0\\)).",
        "\\(M_o = 0 + \\frac{12 - 0}{(12 - 0) + (12 - 8)} \\cdot 5 = \\frac{60}{16} = 3{,}75\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính trung vị của bảng ghép nhóm: \\([15;20): 5\\), \\([20;25): 9\\), \\([25;30): 6\\).",
        "\\(n = 20, \\frac{n}{2} = 10\\): \\(M_e = 20 + \\frac{10 - 5}{9} \\cdot 5 \\approx 22{,}78\\).",
      ],
      [
        "Bài tập 3",
        "Tính mốt của bảng ở Bài tập 2.",
        "\\(M_o = 20 + \\frac{9 - 5}{(9 - 5) + (9 - 6)} \\cdot 5 = 20 + \\frac{20}{7} \\approx 22{,}86\\).",
      ],
      [
        "Bài tập 4",
        "Tính số trung bình của bảng ở Bài tập 2.",
        "\\(\\bar{x} = \\frac{5(17{,}5) + 9(22{,}5) + 6(27{,}5)}{20} = 22{,}75\\).",
      ],
      [
        "Bài tập 5",
        "Một bảng ghép nhóm có \\(n = 60\\). Hỏi tứ phân vị thứ nhất \\(Q_1\\) và thứ ba \\(Q_3\\) tương ứng với vị trí tích lũy nào?",
        "\\(Q_1\\) tương ứng vị trí \\(\\frac{60}{4} = 15\\); \\(Q_3\\) tương ứng vị trí \\(\\frac{3 \\cdot 60}{4} = 45\\).",
      ],
    ],
  },

  "g11-c4-l10": {
    methods: [
      [
        "Tìm giao tuyến của hai mặt phẳng \\((P)\\) và \\((Q)\\)",
        "Tìm hai điểm chung phân biệt \\(A, B\\) cùng thuộc \\((P)\\) và \\((Q)\\) (thường tìm 1 điểm chung có sẵn và 1 điểm chung là giao của hai đường thẳng đồng phẳng). Giao tuyến là đường thẳng \\(AB\\).",
      ],
      [
        "Tìm giao điểm của đường thẳng \\(d\\) và mặt phẳng \\((P)\\)",
        "Chọn mặt phẳng phụ \\((Q) \\supset d\\), tìm giao tuyến \\(\\Delta = (P) \\cap (Q)\\), giao điểm cần tìm là \\(I = d \\cap \\Delta\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm giao tuyến hai mặt chéo hình chóp",
        "Cho hình chóp \\(S.ABCD\\) có đáy là tứ giác lồi (\\(AB\\) cắt \\(CD\\) tại \\(E\\)). Tìm giao tuyến của \\((SAB)\\) và \\((SCD)\\).",
        "Điểm chung thứ nhất là \\(S\\). Trong mặt phẳng đáy, \\(E = AB \\cap CD\\) thuộc cả \\((SAB)\\) và \\((SCD)\\). Vậy \\((SAB) \\cap (SCD) = SE\\).",
      ],
      [
        "Ví dụ 3. Tìm giao điểm đường thẳng với mặt phẳng",
        "Cho tứ diện \\(ABCD\\), \\(M\\) là trung điểm \\(AB\\), \\(N\\) thuộc cạnh \\(AC\\) sao cho \\(AN = 2NC\\). Tìm giao điểm của \\(MN\\) và \\((BCD)\\).",
        "Trong mặt phẳng \\((ABC)\\), vì \\(\\frac{AM}{AB} = \\frac{1}{2} \\neq \\frac{2}{3} = \\frac{AN}{AC}\\) nên \\(MN\\) cắt \\(BC\\) tại \\(I\\). Do \\(I \\in BC \\subset (BCD)\\) nên \\(I = MN \\cap (BCD)\\).",
      ],
      [
        "Ví dụ 4. Chứng minh 3 điểm thẳng hàng trong không gian",
        "Cho tứ diện \\(ABCD\\), mặt phẳng \\((\\alpha)\\) cắt các cạnh \\(AB, AC, BD, CD\\) lần lượt tại \\(M, N, P, Q\\). Gọi \\(E = MN \\cap BC\\), \\(F = PQ \\cap BC\\). Chứng minh \\(E \\equiv F\\) và nếu thêm điểm chung thứ 3 \\(K\\) của \\((\\alpha)\\) và \\((BCD)\\) thì \\(E, P, Q\\) thẳng hàng.",
        "Cả \\(E, P, Q\\) đều thuộc giao tuyến của \\((\\alpha)\\) và \\((BCD)\\) nên thẳng hàng.",
      ],
      [
        "Ví dụ 5. Đếm số mặt phẳng xác định bởi các điểm",
        "Cho \\(4\\) điểm không đồng phẳng \\(A, B, C, D\\). Xác định được bao nhiêu mặt phẳng đi qua 3 trong 4 điểm đó?",
        "Mỗi bộ 3 điểm không thẳng hàng xác định duy nhất một mặt phẳng, nên có \\(C_4^3 = 4\\) mặt phẳng.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABCD\\) đáy là hình thang (\\(AB \\parallel CD, AB > CD\\)). Gọi \\(O = AC \\cap BD\\). Tìm giao tuyến của \\((SAC)\\) và \\((SBD)\\).",
        "Hai điểm chung là \\(S\\) và \\(O\\), nên giao tuyến là \\(SO\\).",
      ],
      [
        "Bài tập 3",
        "Cho hình chóp \\(S.ABCD\\), \\(M\\) là điểm nằm trong cạnh \\(SC\\). Tìm giao điểm của \\(AM\\) với mặt phẳng \\((SBD)\\).",
        "Xét mặt phẳng phụ \\((SAC) \\supset AM\\). Giao tuyến \\((SAC) \\cap (SBD) = SO\\) (với \\(O = AC \\cap BD\\)). Giao điểm là \\(I = AM \\cap SO\\).",
      ],
      [
        "Bài tập 4",
        "Cho 3 đường thẳng đôi một cắt nhau nhưng không cùng nằm trong một mặt phẳng. Chứng minh 3 đường thẳng đó đồng quy.",
        "Gọi 3 đường là \\(a, b, c\\). \\((a,b)\\) và \\((b,c)\\) cắt nhau theo \\(b\\), giao điểm \\(I = a \\cap c\\) nằm trên cả hai mặt phẳng nên \\(I \\in b\\). Vậy \\(a, b, c\\) đồng quy tại \\(I\\).",
      ],
      [
        "Bài tập 5",
        "Tứ diện có bao nhiêu đỉnh, bao nhiêu cạnh và bao nhiêu mặt?",
        "Có \\(4\\) đỉnh, \\(6\\) cạnh và \\(4\\) mặt tam giác.",
      ],
    ],
  },

  "g11-c4-l11": {
    methods: [
      [
        "Chứng minh hai đường thẳng song song trong không gian",
        "Dùng đường trung bình trong tam giác, tính chất hình bình hành, định lí Ta-lét trong mặt phẳng chứa hai đường, hoặc dùng tính chất bắc cầu (cùng song song với đường thứ ba).",
      ],
      [
        "Tìm giao tuyến của hai mặt phẳng chứa hai đường thẳng song song",
        "Nếu \\((P) \\supset a\\), \\((Q) \\supset b\\), \\(a \\parallel b\\) và \\(S \\in (P) \\cap (Q)\\) thì giao tuyến là đường thẳng \\(Sx \\parallel a \\parallel b\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Giao tuyến song song trong hình chóp đáy hình bình hành",
        "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành. Tìm giao tuyến của \\((SAB)\\) và \\((SCD)\\).",
        "Ta có \\(S\\) là điểm chung; \\(AB \\subset (SAB), CD \\subset (SCD)\\) và \\(AB \\parallel CD\\). Suy ra giao tuyến là đường thẳng \\(Sx\\) qua \\(S\\) và song song với \\(AB\\).",
      ],
      [
        "Ví dụ 3. Thiết diện hình bình hành trong tứ diện",
        "Cho tứ diện \\(ABCD\\), gọi \\(M, N, P, Q\\) lần lượt là trung điểm \\(AB, BC, CD, DA\\). Chứng minh \\(MNPQ\\) là hình bình hành.",
        "\\(MN\\) là đường trung bình \\(\\triangle ABC \\Rightarrow MN \\parallel AC, MN = \\frac{1}{2}AC\\). Tương tự \\(PQ \\parallel AC, PQ = \\frac{1}{2}AC\\). Suy ra \\(MN \\parallel PQ\\) và \\(MN = PQ\\), nên \\(MNPQ\\) là hình bình hành.",
      ],
      [
        "Ví dụ 4. Phân biệt hai đường thẳng chéo nhau và song song",
        "Trong hình chóp \\(S.ABCD\\) đáy hình thang \\(AB \\parallel CD\\), xét vị trí tương đối của \\(SA\\) và \\(CD\\).",
        "\\(SA\\) cắt \\((ABCD)\\) tại \\(A \\notin CD\\) và \\(CD \\subset (ABCD)\\) nên \\(SA\\) và \\(CD\\) chéo nhau.",
      ],
      [
        "Ví dụ 5. Chứng minh giao tuyến song song qua trung điểm",
        "Cho hình chóp \\(S.ABCD\\) đáy hình bình hành, \\(M\\) là trung điểm \\(SA\\). Tìm giao tuyến của \\((MBC)\\) và \\((SAD)\\).",
        "\\(M\\) chung; \\(BC \\parallel AD\\) nên giao tuyến là đường thẳng \\(MN\\) qua \\(M\\) song song \\(AD\\) (với \\(N\\) là trung điểm \\(SD\\)).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABCD\\) đáy hình bình hành. Tìm giao tuyến của \\((SAD)\\) và \\((SBC)\\).",
        "Đường thẳng \\(Sy\\) đi qua \\(S\\) và song song với \\(AD\\) (và \\(BC\\)).",
      ],
      [
        "Bài tập 3",
        "Trong tứ diện \\(ABCD\\), gọi \\(G_1, G_2\\) là trọng tâm \\(\\triangle ABC\\) và \\(\\triangle ABD\\). Chứng minh \\(G_1 G_2 \\parallel CD\\).",
        "Gọi \\(M\\) là trung điểm \\(AB\\). Trong \\(\\triangle MCD\\): \\(\\frac{MG_1}{MC} = \\frac{MG_2}{MD} = \\frac{1}{3} \\Rightarrow G_1 G_2 \\parallel CD\\).",
      ],
      [
        "Bài tập 4",
        "Cho hai đường thẳng \\(a, b\\) chéo nhau. Có bao nhiêu mặt phẳng chứa cả \\(a\\) và \\(b\\)?",
        "Không có mặt phẳng nào (\\(0\\) mặt phẳng), theo định nghĩa hai đường thẳng chéo nhau.",
      ],
      [
        "Bài tập 5",
        "Trong hình lập phương \\(ABCD.A'B'C'D'\\), kể tên các cạnh song song với \\(AB\\).",
        "Có 3 cạnh: \\(CD, A'B', C'D'\\).",
      ],
    ],
  },

  "g11-c4-l12": {
    methods: [
      [
        "Chứng minh đường thẳng \\(d\\) song song với mặt phẳng \\((P)\\)",
        "Chỉ ra \\(d \\not\\subset (P)\\) và tìm một đường thẳng \\(d' \\subset (P)\\) sao cho \\(d \\parallel d'\\) (thường dùng đường trung bình, định lí Ta-lét hoặc cạnh đối hình bình hành).",
      ],
      [
        "Dựng giao tuyến khi biết đường thẳng song song mặt phẳng",
        "Nếu \\(d \\parallel (P)\\) và mặt phẳng \\((Q)\\) chứa \\(d\\) cắt \\((P)\\) theo giao tuyến \\(\\Delta\\) thì \\(\\Delta \\parallel d\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Dùng đường trung bình chứng minh \\(d \\parallel (P)\\)",
        "Cho hình chóp \\(S.ABCD\\) đáy hình bình hành tâm \\(O\\), \\(M\\) là trung điểm \\(SC\\). Chứng minh \\(OM \\parallel (SAD)\\).",
        "Trong \\(\\triangle SAC\\), \\(OM\\) là đường trung bình nên \\(OM \\parallel SA\\). Mà \\(SA \\subset (SAD)\\), \\(OM \\not\\subset (SAD)\\) nên \\(OM \\parallel (SAD)\\).",
      ],
      [
        "Ví dụ 3. Dùng trọng tâm chứng minh song song mặt phẳng",
        "Cho tứ diện \\(ABCD\\), \\(G\\) là trọng tâm \\(\\triangle BCD\\), \\(M\\) thuộc \\(AB\\) sao cho \\(BM = 2MA\\). Chứng minh \\(MG \\parallel (ACD)\\).",
        "Gọi \\(I\\) là trung điểm \\(CD\\). Trong \\(\\triangle ABI\\): \\(\\frac{BG}{BI} = \\frac{BM}{BA} = \\frac{2}{3} \\Rightarrow MG \\parallel AI \\subset (ACD)\\). Vậy \\(MG \\parallel (ACD)\\).",
      ],
      [
        "Ví dụ 4. Tìm thiết diện song song với một đường thẳng",
        "Cho tứ diện \\(ABCD\\). Mặt phẳng \\((\\alpha)\\) qua trung điểm \\(M\\) của \\(AB\\) và song song với \\(AC, BD\\). Thiết diện cắt bởi \\((\\alpha)\\) là hình gì?",
        "\\((\\alpha)\\) cắt \\((ABC)\\) theo \\(MN \\parallel AC\\), cắt \\((BCD)\\) theo \\(NP \\parallel BD\\), cắt \\((ACD)\\) theo \\(PQ \\parallel AC\\). Tứ giác \\(MNPQ\\) có các cạnh đối song song nên là hình bình hành.",
      ],
      [
        "Ví dụ 5. Hai mặt phẳng cùng song song một đường thẳng",
        "Nếu hai mặt phẳng \\((P)\\) và \\((Q)\\) cắt nhau theo giao tuyến \\(\\Delta\\) và cùng song song với đường thẳng \\(d\\) thì quan hệ giữa \\(\\Delta\\) và \\(d\\) là gì?",
        "Theo định lí trong SGK, giao tuyến \\(\\Delta\\) song song với \\(d\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABCD\\) đáy hình bình hành tâm \\(O\\), \\(N\\) là trung điểm \\(SB\\). Chứng minh \\(ON \\parallel (SCD)\\).",
        "\\(ON\\) là đường trung bình \\(\\triangle SBD \\Rightarrow ON \\parallel SD \\subset (SCD) \\Rightarrow ON \\parallel (SCD)\\).",
      ],
      [
        "Bài tập 3",
        "Cho hình chóp \\(S.ABCD\\) đáy hình thang \\(AB \\parallel CD\\). Chứng minh \\(CD \\parallel (SAB)\\).",
        "\\(CD \\parallel AB\\), \\(AB \\subset (SAB)\\), \\(CD \\not\\subset (SAB) \\Rightarrow CD \\parallel (SAB)\\).",
      ],
      [
        "Bài tập 4",
        "Cho tứ diện \\(ABCD\\), \\(M, N\\) là trung điểm \\(AB, AC\\). Chứng minh \\(MN \\parallel (BCD)\\).",
        "\\(MN \\parallel BC \\subset (BCD) \\Rightarrow MN \\parallel (BCD)\\).",
      ],
      [
        "Bài tập 5",
        "Nếu đường thẳng \\(a \\parallel (P)\\) và đường thẳng \\(b \\subset (P)\\), thì \\(a\\) và \\(b\\) có nhất thiết song song không?",
        "Không nhất thiết: \\(a\\) và \\(b\\) có thể song song hoặc chéo nhau.",
      ],
    ],
  },

  "g11-c4-l13": {
    methods: [
      [
        "Chứng minh hai mặt phẳng \\((P) \\parallel (Q)\\)",
        "Tìm hai đường thẳng cắt nhau \\(a, b \\subset (P)\\) sao cho \\(a \\parallel (Q)\\) và \\(b \\parallel (Q)\\) (hoặc \\(a \\parallel a', b \\parallel b'\\) với \\(a', b' \\subset (Q)\\)).",
      ],
      [
        "Vận dụng tính chất hình lăng trụ, hình hộp và định lí Ta-lét trong không gian",
        "Mặt phẳng thứ ba cắt hai mặt phẳng song song theo hai giao tuyến song song. Ba mặt phẳng song song chắn trên hai cát tuyến bất kì các đoạn thẳng tương ứng tỉ lệ.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Chứng minh hai mặt phẳng song song trong hình chóp",
        "Cho hình chóp \\(S.ABCD\\) đáy hình bình hành tâm \\(O\\); \\(M, N\\) là trung điểm \\(SA, SD\\). Chứng minh \\((OMN) \\parallel (SBC)\\).",
        "Ta có \\(MN \\parallel AD \\parallel BC \\Rightarrow MN \\parallel (SBC)\\) và \\(OM \\parallel SC \\Rightarrow OM \\parallel (SBC)\\). Vì \\(MN \\cap OM = M\\) nên \\((OMN) \\parallel (SBC)\\).",
      ],
      [
        "Ví dụ 3. Song song trong hình hộp",
        "Cho hình hộp \\(ABCD.A'B'C'D'\\). Chứng minh \\((BDA') \\parallel (B'D'C)\\).",
        "Ta có \\(BD \\parallel B'D'\\) và \\(A'D \\parallel B'C\\) (vì \\(A'B'CD\\) là hình bình hành). Hai cặp đường cắt nhau tương ứng song song nên \\((BDA') \\parallel (B'D'C)\\).",
      ],
      [
        "Ví dụ 4. Ứng dụng định lí Ta-lét trong không gian",
        "Ba mặt phẳng song song \\((P), (Q), (R)\\) cắt hai đường thẳng \\(d_1, d_2\\) lần lượt tại \\(A, B, C\\) và \\(A', B', C'\\). Biết \\(AB = 4, BC = 6, A'B' = 6\\). Tính \\(B'C'\\).",
        "Theo định lí Ta-lét trong không gian: \\(\\frac{AB}{BC} = \\frac{A'B'}{B'C'} \\Rightarrow \\frac{4}{6} = \\frac{6}{B'C'} \\Rightarrow B'C' = 9\\).",
      ],
      [
        "Ví dụ 5. Chứng minh đường thẳng song song mặt phẳng nhờ hai mặt song song",
        "Trong Ví dụ 3, suy ra \\(A'B \\parallel (B'D'C)\\).",
        "Vì \\(A'B \\subset (BDA')\\) và \\((BDA') \\parallel (B'D'C)\\) nên \\(A'B \\parallel (B'D'C)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho tứ diện \\(ABCD\\), \\(M, N, P\\) là trung điểm \\(AB, AC, AD\\). Chứng minh \\((MNP) \\parallel (BCD)\\).",
        "\\(MN \\parallel BC\\) và \\(MP \\parallel BD\\) nên \\((MNP) \\parallel (BCD)\\).",
      ],
      [
        "Bài tập 3",
        "Hình lăng trụ ngũ giác có bao nhiêu đỉnh, cạnh và mặt?",
        "Có \\(10\\) đỉnh, \\(15\\) cạnh và \\(7\\) mặt (2 đáy ngũ giác + 5 mặt bên hình bình hành).",
      ],
      [
        "Bài tập 4",
        "Ba mặt phẳng song song chắn trên cát tuyến \\(d_1\\) các đoạn \\(AB = 3, AC = 8\\) và trên \\(d_2\\) đoạn \\(A'C' = 16\\) (\\(B\\) nằm giữa \\(A, C\\)). Tính \\(A'B'\\).",
        "\\(\\frac{A'B'}{16} = \\frac{3}{8} \\Rightarrow A'B' = 6\\).",
      ],
      [
        "Bài tập 5",
        "Mặt phẳng \\((P)\\) cắt hai mặt đáy song song của lăng trụ theo hai giao tuyến có quan hệ gì?",
        "Hai giao tuyến đó song song với nhau.",
      ],
    ],
  },

  "g11-c4-l14": {
    methods: [
      [
        "Áp dụng các tính chất bất biến của phép chiếu song song",
        "Phép chiếu song song bảo toàn: tính thẳng hàng, thứ tự 3 điểm, quan hệ song song (nếu không cùng phương chiếu), và đặc biệt là <strong>tỉ số độ dài của hai đoạn thẳng cùng phương</strong> (như trung điểm biến thành trung điểm).",
      ],
      [
        "Vẽ hình biểu diễn các hình không gian theo quy tắc",
        "Tam giác (kể cả đều, vuông) vẽ thành tam giác thường; hình bình hành/vuông/chữ nhật/thoi vẽ thành hình bình hành; đường tròn vẽ thành elip; nét khuất vẽ bằng nét đứt.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Bảo toàn tỉ số đoạn thẳng trên cùng đường thẳng",
        "Qua phép chiếu song song, đoạn \\(AB\\) có ảnh \\(A'B' = 12\\text{ cm}\\). Điểm \\(M\\) thuộc đoạn \\(AB\\) sao cho \\(AM = 2MB\\) có ảnh \\(M'\\). Tính \\(A'M'\\).",
        "Vì tỉ số bảo toàn nên \\(\\frac{A'M'}{M'B'} = 2 \\Rightarrow A'M' = \\frac{2}{3} \\cdot 12 = 8\\text{ cm}\\).",
      ],
      [
        "Ví dụ 3. Ảnh của hình bình hành qua phép chiếu song song",
        "Cho hình thang \\(ABCD\\) (\\(AB \\parallel CD, AB = 2CD\\)). Qua phép chiếu song song không song song mặt phẳng \\((ABCD)\\), ảnh \\(A'B'C'D'\\) là hình gì?",
        "Vẫn là hình thang với \\(A'B' \\parallel C'D'\\) và \\(A'B' = 2C'D'\\).",
      ],
      [
        "Ví dụ 4. Tìm ảnh trọng tâm tam giác",
        "Chứng minh hình chiếu song song của trọng tâm \\(G\\) của \\(\\triangle ABC\\) là trọng tâm \\(G'\\) của \\(\\triangle A'B'C'\\).",
        "Trung điểm \\(M\\) của \\(BC\\) chiếu thành trung điểm \\(M'\\) của \\(B'C'\\); tỉ số \\(\\frac{AG}{AM} = \\frac{2}{3}\\) được bảo toàn nên \\(\\frac{A'G'}{A'M'} = \\frac{2}{3}\\), vậy \\(G'\\) là trọng tâm \\(\\triangle A'B'C'\\).",
      ],
      [
        "Ví dụ 5. Hình biểu diễn của hình vuông",
        "Trong các hình sau, hình nào KHÔNG thể là hình biểu diễn của hình vuông qua phép chiếu song song: hình bình hành, hình chữ nhật, hình thang có hai đáy không bằng nhau?",
        "Hình thang có hai đáy không bằng nhau không thể là ảnh, vì phép chiếu song song bảo toàn song song và tỉ số bằng nhau của cặp cạnh đối hình vuông.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Phép chiếu song song có bảo toàn góc vuông và độ dài đoạn thẳng không?",
        "Không nhất thiết bảo toàn góc hay độ dài (góc vuông có thể chiếu thành góc nhọn hoặc góc tù).",
      ],
      [
        "Bài tập 3",
        "Cho lục giác đều \\(ABCDEF\\) tâm \\(O\\). Qua phép chiếu song song, biết ảnh của \\(A, B, O\\) là \\(A', B', O'\\). Hãy nêu cách dựng ảnh \\(D', E'\\).",
        "Vì \\(O\\) là trung điểm \\(AD\\) và \\(BE\\), nên \\(D'\\) đối xứng \\(A'\\) qua \\(O'\\), \\(E'\\) đối xứng \\(B'\\) qua \\(O'\\).",
      ],
      [
        "Bài tập 4",
        "Hai đường thẳng chéo nhau có thể có hình chiếu song song là hai đường thẳng song song không?",
        "Có thể (khi mặt phẳng chứa đường thứ nhất và song song đường thứ hai song song với phương chiếu, hoặc chiếu lên mặt phẳng song song với cả hai đường theo hướng thích hợp).",
      ],
      [
        "Bài tập 5",
        "Trên đoạn \\(CD\\), lấy \\(I\\) sao cho \\(CI = \\frac{1}{4}CD\\). Biết ảnh \\(C'I' = 3\\text{ cm}\\). Tính ảnh \\(C'D'\\).",
        "\\(C'D' = 4 C'I' = 12\\text{ cm}\\).",
      ],
    ],
  },

  "g11-c4-review": {
    methods: [
      [
        "Hệ thống hóa 3 quan hệ song song trong không gian",
        "\\(d_1 \\parallel d_2\\) (trung bình, Ta-lét, hình bình hành) \\(\\Rightarrow d \\parallel (P)\\) (chứa một đường song song) \\(\\Rightarrow (P) \\parallel (Q)\\) (chứa hai đường cắt nhau cùng song song).",
      ],
      [
        "Dựng thiết diện song song",
        "Dùng nguyên tắc kẻ các đoạn giao tuyến lần lượt qua các mặt của hình chóp/lăng trụ song song với đường thẳng hoặc mặt phẳng đã cho cho đến khi khép kín thành đa giác.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Chứng minh đường thẳng song song mặt phẳng trong lăng trụ",
        "Cho lăng trụ \\(ABC.A'B'C'\\), \\(M\\) là trung điểm \\(AB\\). Chứng minh \\(B'C \\parallel (A'CM)\\)? Kiểm tra bằng trung điểm \\(I\\) của \\(A'B\\) — chứng minh \\(BC' \\parallel (A'B'C)\\)? Xét lại chuẩn: cho \\(I\\) là trung điểm \\(AC\\), chứng minh \\(AB' \\parallel (C'IB)\\).",
        "Gọi \\(O = AC' \\cap A'C\\) là trung điểm \\(AC'\\). Trong \\(\\triangle AB'C'\\), xét \\(N\\) là trung điểm \\(A'C'\\), còn với \\(I\\) là trung điểm \\(AC\\) thì trong \\(\\triangle AB'C\\), gọi \\(K = BC' \\cap B'C\\) là trung điểm \\(B'C\\), nên \\(IK\\) là đường trung bình \\(\\triangle AB'C \\Rightarrow IK \\parallel AB'\\). Vì \\(IK \\subset (C'IB)\\) nên \\(AB' \\parallel (C'IB)\\).",
      ],
      [
        "Ví dụ 3. Tỉ số giao điểm đường thẳng với mặt phẳng",
        "Cho hình chóp \\(S.ABCD\\) đáy hình bình hành tâm \\(O\\), \\(M\\) là trung điểm \\(SC\\), \\(G\\) là trọng tâm \\(\\triangle SBD\\). Chứng minh \\(A, G, M\\) thẳng hàng.",
        "Trong \\(\\triangle SAC\\), \\(O\\) là trung điểm \\(AC\\), \\(M\\) là trung điểm \\(SC\\), giao điểm \\(AM \\cap SO\\) là trọng tâm \\(\\triangle SAC\\), nằm trên \\(SO\\) với \\(SG = \\frac{2}{3}SO\\), cũng chính là trọng tâm \\(\\triangle SBD\\). Vậy \\(A, G, M\\) thẳng hàng.",
      ],
      [
        "Ví dụ 4. Thiết diện song song mặt đáy hình chóp",
        "Cho hình chóp \\(S.ABCD\\) đáy hình vuông cạnh \\(a\\). Mặt phẳng \\((P)\\) song song đáy cắt \\(SA\\) tại \\(M\\) với \\(SM = \\frac{1}{3}SA\\). Tính diện tích thiết diện.",
        "Thiết diện là hình vuông đồng dạng đáy theo tỉ số \\(k = \\frac{1}{3}\\), cạnh \\(\\frac{a}{3}\\), diện tích \\(S = \\frac{a^2}{9}\\).",
      ],
      [
        "Ví dụ 5. Chứng minh hai mặt phẳng song song trong lăng trụ",
        "Cho lăng trụ \\(ABC.A'B'C'\\), \\(M, N, P\\) là trung điểm \\(AA', BB', CC'\\). Chứng minh \\((MNP) \\parallel (ABC)\\).",
        "\\(MN \\parallel AB\\) và \\(MP \\parallel AC\\) nên \\((MNP) \\parallel (ABC)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABCD\\) đáy hình bình hành, \\(M, N\\) là trung điểm \\(SB, SD\\). Chứng minh \\(MN \\parallel (ABCD)\\).",
        "\\(MN \\parallel BD \\subset (ABCD) \\Rightarrow MN \\parallel (ABCD)\\).",
      ],
      [
        "Bài tập 3",
        "Trong hình hộp \\(ABCD.A'B'C'D'\\), tìm giao tuyến của \\((ACC'A')\\) và \\((BDD'B')\\).",
        "Giao tuyến là đoạn nối hai tâm đáy \\(OO'\\).",
      ],
      [
        "Bài tập 4",
        "Cho tứ diện \\(ABCD\\), mặt phẳng song song với \\((BCD)\\) cắt \\(AB\\) tại trung điểm \\(M\\). Tỉ số diện tích thiết diện và \\(\\triangle BCD\\) là bao nhiêu?",
        "Đồng dạng tỉ số \\(\\frac{1}{2}\\) nên tỉ số diện tích là \\(\\frac{1}{4}\\).",
      ],
      [
        "Bài tập 5",
        "Cho hình chóp \\(S.ABC\\), \\(G_1, G_2\\) là trọng tâm \\(\\triangle SAB, \\triangle SAC\\). Chứng minh \\(G_1 G_2 \\parallel (ABC)\\).",
        "\\(G_1 G_2 \\parallel BC \\subset (ABC) \\Rightarrow G_1 G_2 \\parallel (ABC)\\).",
      ],
    ],
  },

  "g11-c5-l15": {
    methods: [
      [
        "Giới hạn dãy số phân thức hữu tỉ (chia cho bậc cao nhất của \\(n\\))",
        "Chia cả tử và mẫu cho \\(n^k\\) với \\(k\\) là số mũ lớn nhất ở mẫu (hoặc tử và mẫu), sau đó dùng \\(\\lim \\frac{c}{n^p} = 0\\).",
      ],
      [
        "Giới hạn chứa lũy thừa \\(q^n\\) và giới hạn chứa căn (nhân liên hợp)",
        "Với lũy thừa: chia tử mẫu cho \\(a^n\\) có cơ số \\(|a|\\) lớn nhất rồi dùng \\(\\lim q^n = 0\\) khi \\(|q| < 1\\). Với dạng \\(\\sqrt{A} - \\sqrt{B}\\) (vô định \\(\\infty - \\infty\\)): nhân lượng liên hợp. Tổng cấp số nhân lùi vô hạn: \\(S = \\frac{u_1}{1 - q}\\) (\\(|q| < 1\\)).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Chia bậc cao nhất của phân thức",
        "Tính \\(\\lim \\frac{4n^2 - 3n + 1}{2n^2 + 5n - 7}\\).",
        "Chia tử mẫu cho \\(n^2\\): \\(\\lim \\frac{4 - \\frac{3}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n} - \\frac{7}{n^2}} = \\frac{4}{2} = 2\\).",
      ],
      [
        "Ví dụ 3. Dãy chứa hàm mũ",
        "Tính \\(\\lim \\frac{3^n + 2 \\cdot 5^n}{5^n - 4^n}\\).",
        "Chia tử mẫu cho \\(5^n\\): \\(\\lim \\frac{(3/5)^n + 2}{1 - (4/5)^n} = \\frac{0 + 2}{1 - 0} = 2\\).",
      ],
      [
        "Ví dụ 4. Nhân liên hợp khử \\(\\infty - \\infty\\)",
        "Tính \\(\\lim (\\sqrt{n^2 + 4n} - n)\\).",
        "Nhân liên hợp: \\(\\lim \\frac{4n}{\\sqrt{n^2 + 4n} + n} = \\lim \\frac{4}{\\sqrt{1 + 4/n} + 1} = \\frac{4}{2} = 2\\).",
      ],
      [
        "Ví dụ 5. Tổng cấp số nhân lùi vô hạn",
        "Tính tổng \\(S = 1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots\\)",
        "Đây là CSN lùi vô hạn với \\(u_1 = 1, q = \\frac{1}{2}\\): \\(S = \\frac{1}{1 - 1/2} = 2\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính \\(\\lim \\frac{5n - 2}{n^2 + 1}\\).",
        "Chia cho \\(n^2\\) được \\(\\frac{0}{1} = 0\\).",
      ],
      [
        "Bài tập 3",
        "Tính \\(\\lim \\frac{4^{n+1} - 3^n}{2 \\cdot 4^n + 1}\\).",
        "Chia cho \\(4^n\\): \\(\\frac{4 - 0}{2 + 0} = 2\\).",
      ],
      [
        "Bài tập 4",
        "Tính \\(\\lim (\\sqrt{n^2 + 6n + 1} - n)\\).",
        "\\(\\lim \\frac{6n + 1}{\\sqrt{n^2+6n+1} + n} = \\frac{6}{2} = 3\\).",
      ],
      [
        "Bài tập 5",
        "Biểu diễn số thập phân vô hạn tuần hoàn \\(0{,}333\\dots\\) dưới dạng phân số tối giản bằng tổng CSN lùi vô hạn.",
        "\\(\\frac{3}{10} + \\frac{3}{100} + \\dots = \\frac{3/10}{1 - 1/10} = \\frac{1}{3}\\).",
      ],
    ],
  },

  "g11-c5-l16": {
    methods: [
      [
        "Khử dạng vô định \\(\\frac{0}{0}\\) (phân tích nhân tử &amp; nhân lượng liên hợp)",
        `<p>Khi thay \\(x = x_0\\) vào phân thức \\(\\frac{P(x)}{Q(x)}\\) thấy \\(P(x_0) = 0\\) và \\(Q(x_0) = 0\\), ta phải tách nhân tử chung \\((x - x_0)\\) ở cả tử và mẫu để rút gọn rồi mới thay số. Dưới đây là 4 kĩ thuật chi tiết:</p>
<div class="sub-method-box">
  <h5>1. Tách nhân tử đa thức bậc nhất \\(ax + b\\) (\\(a \\neq 0\\))</h5>
  <p>Khi \\(x_0 = -\\frac{b}{a}\\) là nghiệm, đặt hệ số \\(a\\) làm nhân tử chung (<strong>lưu ý không quên hệ số \\(a\\)</strong>):</p>
  <div class="formula-box">\\[ ax + b = a\\left(x + \\frac{b}{a}\\right) = a(x - x_0) \\]</div>
  <ul>
    <li><strong>Ví dụ a:</strong> \\(2x - 6 = 2(x - 3)\\) (nghiệm \\(x_0 = 3\\)).</li>
    <li><strong>Ví dụ b:</strong> \\(3x + 2 = 3\\left(x + \\frac{2}{3}\\right)\\) (nghiệm \\(x_0 = -\\frac{2}{3}\\)).</li>
    <li><strong>Ví dụ c:</strong> \\(4 - 2x = -2(x - 2)\\) (nghiệm \\(x_0 = 2\\)).</li>
  </ul>
</div>
<div class="sub-method-box">
  <h5>2. Tách nhân tử tam thức bậc hai \\(ax^2 + bx + c\\) bằng Định lí Vi-ét</h5>
  <p>Nếu tam thức \\(ax^2 + bx + c\\) có hai nghiệm \\(x_1, x_2\\) thì \\(ax^2 + bx + c = a(x - x_1)(x - x_2)\\). Khi đã biết sẵn một nghiệm \\(x_0\\) từ giới hạn \\(x \\to x_0\\), ta nhẩm nhanh nghiệm còn lại bằng <strong>Vi-ét</strong> (\\(x_0 \\cdot x_2 = \\frac{c}{a} \\Rightarrow x_2 = \\frac{c}{a x_0}\\), hoặc \\(x_2 = -\\frac{b}{a} - x_0\\)):</p>
  <div class="formula-box">\\[ ax^2 + bx + c = a(x - x_0)\\left(x - \\frac{c}{a x_0}\\right) = (x - x_0)\\left(ax - \\frac{c}{x_0}\\right) \\]</div>
  <ul>
    <li><strong>Ví dụ a (\\(a = 1\\)):</strong> Tách \\(x^2 - 5x + 6\\) khi \\(x \\to 2\\). Biết \\(x_0 = 2\\), theo Vi-ét \\(x_2 = \\frac{6}{1 \\cdot 2} = 3\\) \\(\\Rightarrow x^2 - 5x + 6 = (x - 2)(x - 3)\\).</li>
    <li><strong>Ví dụ b (\\(a \\neq 1\\)):</strong> Tách \\(2x^2 - 7x + 6\\) khi \\(x \\to 2\\). Biết \\(x_0 = 2\\), theo Vi-ét \\(x_2 = \\frac{6}{2 \\cdot 2} = \\frac{3}{2}\\) \\(\\Rightarrow 2x^2 - 7x + 6 = 2(x - 2)\\left(x - \\frac{3}{2}\\right) = (x - 2)(2x - 3)\\).</li>
    <li><strong>Ví dụ c (dùng công thức nhanh):</strong> Tách \\(3x^2 + x - 4\\) khi \\(x \\to 1\\). Áp dụng \\((x - 1)\\left(3x - \\frac{-4}{1}\\right) = (x - 1)(3x + 4)\\).</li>
  </ul>
</div>
<div class="sub-method-box">
  <h5>3. Tách nhân tử đa thức bậc cao (\\(n \\ge 3\\)) bằng Sơ đồ Hoocne (Horner)</h5>
  <p>Để chia nhanh đa thức \\(P(x) = a_n x^n + a_{n-1}x^{n-1} + \\dots + a_1 x + a_0\\) cho \\((x - x_0)\\), áp dụng quy tắc vàng: <strong>\"Đầu rơi – Nhân ngang – Cộng chéo\"</strong>. <em>Chú ý đặc biệt:</em> nếu đa thức khuyết bậc nào thì <strong>bắt buộc ghi hệ số \\(0\\)</strong> ở cột tương ứng.</p>
  <p><strong>Minh họa cụ thể 1:</strong> Tách \\(P(x) = 2x^3 - 5x^2 + x + 2\\) tại nghiệm \\(x_0 = 2\\).</p>
  <figure class="horner-figure">
    <svg viewBox="0 0 680 250" role="img" aria-label="Sơ đồ Hoocne tách đa thức 2x^3 - 5x^2 + x + 2 tại nghiệm x0 = 2">
      <rect x="8" y="8" width="664" height="234" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
      <text x="26" y="33" font-size="13" font-weight="700" fill="#0f172a">Sơ đồ Hoocne cho P(x) = 2x³ - 5x² + x + 2 tại x₀ = 2 (Đầu rơi – Nhân ngang – Cộng chéo)</text>

      <!-- Header row labels -->
      <rect x="24" y="48" width="110" height="32" rx="6" fill="#ede9fe" stroke="#c4b5fd" stroke-width="1" />
      <text x="79" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">Nghiệm x₀</text>

      <rect x="148" y="48" width="118" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1" />
      <text x="207" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Hệ số x³</text>

      <rect x="276" y="48" width="118" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1" />
      <text x="335" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Hệ số x²</text>

      <rect x="404" y="48" width="118" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1" />
      <text x="463" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Hệ số x¹</text>

      <rect x="532" y="48" width="122" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1" />
      <text x="593" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Hệ số tự do</text>

      <!-- Row 1: Polynomial coefficients -->
      <rect x="148" y="88" width="118" height="38" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />
      <text x="207" y="113" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">2</text>

      <rect x="276" y="88" width="118" height="38" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />
      <text x="335" y="113" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">-5</text>

      <rect x="404" y="88" width="118" height="38" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />
      <text x="463" y="113" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">1</text>

      <rect x="532" y="88" width="122" height="38" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />
      <text x="593" y="113" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">2</text>

      <!-- Vertical & horizontal Horner grid divider -->
      <line x1="140" y1="86" x2="140" y2="212" stroke="#475569" stroke-width="2" />
      <line x1="24" y1="158" x2="656" y2="158" stroke="#475569" stroke-width="2" />

      <!-- Root cell x0 = 2 -->
      <rect x="24" y="166" width="110" height="44" rx="8" fill="#7c3aed" />
      <text x="79" y="194" text-anchor="middle" font-size="17" font-weight="700" fill="#ffffff">x₀ = 2</text>

      <!-- Step 1: Đầu rơi -->
      <line x1="207" y1="128" x2="207" y2="157" stroke="#059669" stroke-width="2.2" />
      <polygon points="207,165 202,156 212,156" fill="#059669" />
      <text x="155" y="148" font-size="11" font-weight="700" fill="#059669">Đầu rơi</text>

      <!-- Step 2, 3, 4: Nhân ngang - Cộng chéo arrows -->
      <path d="M 235 170 C 266 146, 286 142, 308 131" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3" />
      <polygon points="315,128 305,127 309,136" fill="#7c3aed" />
      <line x1="335" y1="128" x2="335" y2="157" stroke="#2563eb" stroke-width="2" />
      <polygon points="335,165 330,156 340,156" fill="#2563eb" />
      <text x="292" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">2·2+(-5)</text>

      <path d="M 365 170 C 394 146, 414 142, 436 131" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3" />
      <polygon points="443,128 433,127 437,136" fill="#7c3aed" />
      <line x1="463" y1="128" x2="463" y2="157" stroke="#2563eb" stroke-width="2" />
      <polygon points="463,165 458,156 468,156" fill="#2563eb" />
      <text x="420" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">2·(-1)+1</text>

      <path d="M 493 170 C 522 146, 542 142, 564 131" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3" />
      <polygon points="571,128 561,127 565,136" fill="#7c3aed" />
      <line x1="593" y1="128" x2="593" y2="157" stroke="#2563eb" stroke-width="2" />
      <polygon points="593,165 588,156 598,156" fill="#2563eb" />
      <text x="548" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">2·(-1)+2</text>

      <!-- Row 2: Quotient coefficients & remainder -->
      <rect x="148" y="166" width="118" height="44" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
      <text x="207" y="191" text-anchor="middle" font-size="17" font-weight="700" fill="#065f46">2</text>
      <text x="207" y="205" text-anchor="middle" font-size="10.5" fill="#047857">hệ số x²</text>

      <rect x="276" y="166" width="118" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5" />
      <text x="335" y="191" text-anchor="middle" font-size="17" font-weight="700" fill="#1d4ed8">-1</text>
      <text x="335" y="205" text-anchor="middle" font-size="10.5" fill="#1d4ed8">hệ số x¹</text>

      <rect x="404" y="166" width="118" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5" />
      <text x="463" y="191" text-anchor="middle" font-size="17" font-weight="700" fill="#1d4ed8">-1</text>
      <text x="463" y="205" text-anchor="middle" font-size="10.5" fill="#1d4ed8">hệ số tự do</text>

      <rect x="532" y="166" width="122" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6" />
      <text x="593" y="191" text-anchor="middle" font-size="17" font-weight="700" fill="#b45309">0</text>
      <text x="593" y="205" text-anchor="middle" font-size="10.5" font-weight="600" fill="#b45309">Số dư r = 0 ✓</text>

      <text x="340" y="231" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">⇒ Kết quả: 2x³ - 5x² + x + 2 = (x - 2)(2x² - x - 1) = (x - 2)(x - 1)(2x + 1)</text>
    </svg>
    <figcaption>Hình minh họa Sơ đồ Hoocne tách nhân tử đa thức bậc ba tại nghiệm \\(x_0 = 2\\) (dư cuối bằng \\(0\\) chứng tỏ tách chính xác).</figcaption>
  </figure>
  <p><strong>Kết quả tách cụ thể 1:</strong> \\(2x^3 - 5x^2 + x + 2 = (x - 2)(2x^2 - x - 1) = (x - 2)(x - 1)(2x + 1)\\).</p>
  <p><strong>Minh họa cụ thể 2 (đa thức khuyết bậc \\(x^2\\)):</strong> Tách \\(Q(x) = x^3 - 7x + 6 = 1\\cdot x^3 + 0\\cdot x^2 - 7x + 6\\) tại \\(x_0 = 2\\):</p>
  <table>
    <thead>
      <tr>
        <th>Nghiệm \\(x_0\\)</th>
        <th>\\(x^3\\)</th>
        <th>\\(x^2\\) (khuyết \\(\\to 0\\))</th>
        <th>\\(x^1\\)</th>
        <th>Tự do</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Hệ số \\(Q(x)\\)</td>
        <td>\\(1\\)</td>
        <td>\\(0\\)</td>
        <td>\\(-7\\)</td>
        <td>\\(6\\)</td>
      </tr>
      <tr>
        <td><strong>\\(x_0 = 2\\)</strong></td>
        <td><strong>\\(1\\)</strong> (hạ)</td>
        <td>\\(2\\cdot 1 + 0 = \\mathbf{2}\\)</td>
        <td>\\(2\\cdot 2 + (-7) = \\mathbf{-3}\\)</td>
        <td>\\(2\\cdot(-3) + 6 = \\mathbf{0}\\)</td>
      </tr>
    </tbody>
  </table>
  <p><strong>Kết quả tách cụ thể 2:</strong> \\(x^3 - 7x + 6 = (x - 2)(x^2 + 2x - 3) = (x - 2)(x - 1)(x + 3)\\).</p>
  <p><strong>Áp dụng ngay tính giới hạn:</strong></p>
  <div class="formula-box">\\[ \\lim_{x \\to 2} \\frac{2x^3 - 5x^2 + x + 2}{x^3 - 7x + 6} = \\lim_{x \\to 2} \\frac{(x - 2)(2x^2 - x - 1)}{(x - 2)(x^2 + 2x - 3)} = \\lim_{x \\to 2} \\frac{2x^2 - x - 1}{x^2 + 2x - 3} = \\frac{8 - 2 - 1}{4 + 4 - 3} = \\frac{5}{5} = 1 \\]</div>
</div>
<div class="sub-method-box">
  <h5>4. Khử dạng \\(\\frac{0}{0}\\) chứa căn thức bằng nhân lượng liên hợp</h5>
  <ul>
    <li><strong>Căn bậc hai:</strong> Nhân tử và mẫu với \\(\\sqrt{A} + B\\) (hoặc \\(\\sqrt{A} - B\\)) để dùng \\((\\sqrt{A} - B)(\\sqrt{A} + B) = A - B^2\\).</li>
    <li><strong>Căn bậc ba:</strong> Nhân tử và mẫu với \\(\\sqrt[3]{A^2} + B\\sqrt[3]{A} + B^2\\) để dùng \\((\\sqrt[3]{A} - B)(\\sqrt[3]{A^2} + B\\sqrt[3]{A} + B^2) = A - B^3\\).</li>
    <li><strong>Mẹo tách hằng số (khi có nhiều căn khác bậc):</strong> Thêm bớt giá trị tại \\(x_0\\), ví dụ \\(\\sqrt{A} + \\sqrt[3]{B} - (a + b) = (\\sqrt{A} - a) + (\\sqrt[3]{B} - b)\\) rồi liên hợp từng nhóm.</li>
  </ul>
</div>`,
      ],
      [
        "Khử dạng vô định \\(\\frac{\\infty}{\\infty}\\)",
        "Đưa lũy thừa bậc cao nhất của \\(x\\) ra ngoài ở cả tử và mẫu rồi rút gọn. Chú ý dấu khi đưa ra ngoài căn bậc chẵn: \\(\\sqrt{x^2} = |x| = x\\) khi \\(x \\to +\\infty\\) và \\(\\sqrt{x^2} = -x\\) khi \\(x \\to -\\infty\\).",
      ],
      [
        "Khử dạng vô định \\(\\infty - \\infty\\) và \\(0 \\cdot \\infty\\)",
        "Quy đồng mẫu số (với phân thức) hoặc nhân liên hợp (với hiệu căn thức) để chuyển về \\(\\frac{\\infty}{\\infty}\\) hoặc \\(\\frac{0}{0}\\), sau đó xử lí như hai dạng trên.",
      ],
    ],
    // Bài 16 đã có sẵn 6 ví dụ minh họa và 6 bài tập rèn luyện chi tiết trong grade11_t1.ts
    extraExamples: [],
    extraExercises: [],
  },

  "g11-c5-l17": {
    methods: [
      [
        "Xét tính liên tục của hàm số tại điểm \\(x_0\\)",
        "Tính \\(f(x_0)\\) và \\(\\lim_{x \\to x_0} f(x)\\) (nếu hàm chia nhánh theo \\(x < x_0\\) và \\(x \\ge x_0\\) thì tính hai giới hạn một bên \\(\\lim_{x \\to x_0^-} f(x)\\) và \\(\\lim_{x \\to x_0^+} f(x)\\)). Hàm liên tục tại \\(x_0 \\Leftrightarrow \\lim_{x \\to x_0} f(x) = f(x_0)\\).",
      ],
      [
        "Chứng minh phương trình \\(f(x) = 0\\) có nghiệm trên khoảng \\((a; b)\\)",
        "Chỉ ra \\(f(x)\\) liên tục trên \\([a; b]\\) và \\(f(a) \\cdot f(b) < 0\\), từ đó kết luận phương trình có ít nhất một nghiệm thuộc \\((a; b)\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm tham số \\(m\\) để hàm liên tục tại \\(x_0\\)",
        "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} & \\text{khi } x \\neq 2 \\\\ 2m - 1 & \\text{khi } x = 2 \\end{cases}\\) liên tục tại \\(x_0 = 2\\).",
        "\\(\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} (x + 2) = 4\\). Để liên tục: \\(f(2) = 4 \\Leftrightarrow 2m - 1 = 4 \\Leftrightarrow m = \\frac{5}{2}\\).",
      ],
      [
        "Ví dụ 3. Xét liên tục bằng giới hạn một bên",
        "Tìm \\(a\\) để \\(f(x) = \\begin{cases} x^2 + 1 & \\text{khi } x \\le 1 \\\\ ax + 3 & \\text{khi } x > 1 \\end{cases}\\) liên tục trên \\(\\mathbb{R}\\).",
        "Hàm liên tục trên \\((-\\infty; 1)\\) và \\((1; +\\infty)\\). Tại \\(x = 1\\): \\(f(1) = \\lim_{x \\to 1^-} f(x) = 2\\), \\(\\lim_{x \\to 1^+} f(x) = a + 3\\). Cần \\(a + 3 = 2 \\Leftrightarrow a = -1\\).",
      ],
      [
        "Ví dụ 4. Chứng minh phương trình bậc 3 có nghiệm",
        "Chứng minh phương trình \\(x^3 - 3x + 1 = 0\\) có ít nhất 3 nghiệm thực phân biệt.",
        "Xét \\(f(x) = x^3 - 3x + 1\\) liên tục trên \\(\\mathbb{R}\\). Ta có \\(f(-2) = -1 < 0\\), \\(f(0) = 1 > 0\\), \\(f(1) = -1 < 0\\), \\(f(2) = 3 > 0\\). Do đổi dấu liên tiếp trên \\((-2;0), (0;1), (1;2)\\) nên có ít nhất 3 nghiệm phân biệt.",
      ],
      [
        "Ví dụ 5. Điểm gián đoạn của hàm phân thức",
        "Tìm các khoảng liên tục của hàm số \\(y = \\frac{2x + 1}{x^2 - 9}\\).",
        "Tập xác định \\(\\mathbb{R} \\setminus \\{-3; 3\\}\\), nên hàm liên tục trên các khoảng \\((-\\infty; -3)\\), \\((-3; 3)\\) và \\((3; +\\infty)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm \\(m\\) để \\(f(x) = \\begin{cases} \\frac{\\sqrt{x + 3} - 2}{x - 1} & \\text{khi } x \\neq 1 \\\\ m & \\text{khi } x = 1 \\end{cases}\\) liên tục tại \\(x = 1\\).",
        "Nhân liên hợp: \\(\\lim_{x \\to 1} \\frac{1}{\\sqrt{x+3} + 2} = \\frac{1}{4} \\Rightarrow m = \\frac{1}{4}\\).",
      ],
      [
        "Bài tập 3",
        "Hàm số \\(f(x) = \\begin{cases} 3x - 1 & \\text{khi } x < 2 \\\\ x^2 + 1 & \\text{khi } x \\ge 2 \\end{cases}\\) có liên tục tại \\(x = 2\\) không?",
        "\\(\\lim_{x \\to 2^-} f(x) = 5\\), \\(\\lim_{x \\to 2^+} f(x) = f(2) = 5\\). Vậy hàm liên tục tại \\(x = 2\\).",
      ],
      [
        "Bài tập 4",
        "Chứng minh phương trình \\(x^5 + x - 1 = 0\\) có nghiệm trong khoảng \\((0; 1)\\).",
        "\\(f(0) = -1 < 0, f(1) = 1 > 0\\) và \\(f\\) liên tục trên \\([0; 1]\\), suy ra có nghiệm trong \\((0; 1)\\).",
      ],
      [
        "Bài tập 5",
        "Tìm \\(k\\) để \\(f(x) = \\begin{cases} \\frac{x^2 - x - 6}{x - 3} & \\text{khi } x \\neq 3 \\\\ k + 2 & \\text{khi } x = 3 \\end{cases}\\) liên tục trên \\(\\mathbb{R}\\).",
        "\\(\\lim_{x \\to 3} (x + 2) = 5 \\Rightarrow k + 2 = 5 \\Leftrightarrow k = 3\\).",
      ],
    ],
  },

  "g11-c5-review": {
    methods: [
      [
        "Phân loại nhanh dạng giới hạn dãy và giới hạn hàm",
        "Thay trực tiếp giá trị để nhận dạng: nếu hữu hạn thì xong; nếu \\(\\frac{0}{0}\\) thì phân tích/liên hợp; nếu \\(\\frac{\\infty}{\\infty}\\) thì chia bậc cao nhất; nếu \\(\\frac{L}{0}\\) (\\(L \\neq 0\\)) thì xét dấu mẫu cho ra \\(\\pm\\infty\\).",
      ],
      [
        "Xử lí tham số trong bài toán liên tục và giới hạn hữu hạn",
        "Để \\(\\lim_{x \\to x_0} \\frac{P(x)}{x - x_0}\\) hữu hạn thì bắt buộc tử số phải triệt tiêu tại \\(x_0\\) (tức \\(P(x_0) = 0\\)), từ đó tìm được quan hệ tham số.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Giới hạn một bên ra vô cực",
        "Tính \\(\\lim_{x \\to 1^+} \\frac{2x + 1}{x - 1}\\).",
        "Tử tiến tới \\(3 > 0\\), mẫu tiến tới \\(0\\) và \\(x - 1 > 0\\) khi \\(x \\to 1^+\\). Vậy giới hạn bằng \\(+\\infty\\).",
      ],
      [
        "Ví dụ 3. Giới hạn tại \\(-\\infty\\) chứa căn bậc hai",
        "Tính \\(\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + x}}{x - 1}\\).",
        "Vì \\(x < 0\\) nên \\(\\sqrt{4x^2 + x} = -x\\sqrt{4 + \\frac{1}{x}}\\). Rút gọn \\(x\\): \\(\\lim_{x \\to -\\infty} \\frac{-\\sqrt{4 + 1/x}}{1 - 1/x} = -2\\).",
      ],
      [
        "Ví dụ 4. Tìm tham số từ giới hạn hữu hạn dạng \\(0/0\\)",
        "Tìm \\(a, b\\) để \\(\\lim_{x \\to 1} \\frac{x^2 + ax + b}{x - 1} = 5\\).",
        "Tử phải bằng 0 tại \\(x=1 \\Rightarrow 1 + a + b = 0 \\Rightarrow b = -1 - a\\). Khi đó tử \\(= (x-1)(x + a + 1)\\). Giới hạn là \\(2 + a = 5 \\Rightarrow a = 3, b = -4\\).",
      ],
      [
        "Ví dụ 5. Tổng diện tích vô hạn hình vuông",
        "Hình vuông cạnh \\(2\\) nối các trung điểm tạo hình vuông tiếp theo, cứ thế vô hạn. Tính tổng diện tích tất cả các hình vuông.",
        "\\(S_1 = 4\\), mỗi bước diện tích giảm một nửa (\\(q = \\frac{1}{2}\\)). Tổng \\(S = \\frac{4}{1 - 1/2} = 8\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính \\(\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 4}\\).",
        "\\(\\lim_{x \\to 2} \\frac{(x-2)(x^2+2x+4)}{(x-2)(x+2)} = \\frac{12}{4} = 3\\).",
      ],
      [
        "Bài tập 3",
        "Tính \\(\\lim_{x \\to -\\infty} (\\sqrt{x^2 + 2x} + x)\\).",
        "Nhân liên hợp: \\(\\lim_{x \\to -\\infty} \\frac{2x}{\\sqrt{x^2+2x} - x} = \\lim_{x \\to -\\infty} \\frac{2}{-\\sqrt{1+2/x} - 1} = -1\\).",
      ],
      [
        "Bài tập 4",
        "Tính \\(\\lim \\frac{\\sqrt{9n^2 + 2n}}{2n + 1}\\).",
        "Chia \\(n\\): \\(\\frac{\\sqrt{9}}{2} = \\frac{3}{2}\\).",
      ],
      [
        "Bài tập 5",
        "Tìm \\(m\\) để \\(f(x) = \\begin{cases} \\frac{x^2 - 9}{x + 3} & \\text{khi } x \\neq -3 \\\\ m^2 - 10 & \\text{khi } x = -3 \\end{cases}\\) liên tục tại \\(x = -3\\).",
        "\\(\\lim_{x \\to -3} (x - 3) = -6 \\Rightarrow m^2 - 10 = -6 \\Leftrightarrow m = \\pm 2\\).",
      ],
    ],
  },

  "g11-hdtn-1-l1": {
    methods: [
      [
        "Bài toán gửi tiết kiệm định kì (chuỗi cấp số nhân)",
        "Nếu mỗi đầu kì gửi đều đặn số tiền \\(A\\) với lãi suất \\(r\\)/kì trong \\(n\\) kì, tổng số tiền nhận được là tổng CSN: \\(T_n = A(1+r)\\frac{(1+r)^n - 1}{r}\\).",
      ],
      [
        "Bài toán vay trả góp đều theo tháng",
        "Vay gốc \\(P\\), lãi suất \\(r\\)/tháng, trả đều \\(X\\) mỗi tháng trong \\(n\\) tháng: \\(X = \\frac{P r(1+r)^n}{(1+r)^n - 1}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính tiền tích lũy gửi định kì hàng tháng",
        "Đầu mỗi tháng gửi \\(2\\) triệu đồng, lãi suất \\(0{,}5\\%\\)/tháng trong \\(12\\) tháng. Tính tổng tiền nhận được cuối tháng 12.",
        "\\(T_{12} = 2(1{,}005) \\cdot \\frac{1{,}005^{12} - 1}{0{,}005} \\approx 24{,}80\\) triệu đồng.",
      ],
      [
        "Ví dụ 3. Lãi suất kép liên tục với \\(e = \\lim(1 + 1/n)^n\\)",
        "Gửi \\(100\\) triệu lãi suất danh nghĩa \\(6\\%\\)/năm ghép lãi liên tục trong \\(2\\) năm. Tính số tiền nhận được.",
        "\\(A = P e^{rt} = 100 \\cdot e^{0{,}12} \\approx 112{,}75\\) triệu đồng.",
      ],
      [
        "Ví dụ 4. Tính tiền trả góp hàng tháng",
        "Vay \\(100\\) triệu lãi suất \\(1\\%\\)/tháng, trả góp đều trong \\(12\\) tháng. Tính số tiền trả mỗi tháng.",
        "\\(X = \\frac{100 \\cdot 0{,}01 \\cdot (1{,}01)^{12}}{(1{,}01)^{12} - 1} \\approx 8{,}885\\) triệu đồng.",
      ],
      [
        "Ví dụ 5. Quy tắc 72 ước tính thời gian gấp đôi vốn",
        "Với lãi suất \\(8\\%\\)/năm ghép lãi hàng năm, ước tính sau bao lâu số vốn tăng gấp đôi.",
        "Theo quy tắc 72: \\(n \\approx \\frac{72}{8} = 9\\) năm (kiểm tra: \\(1{,}08^9 \\approx 1{,}999\\)).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Gửi một lần \\(50\\) triệu lãi suất \\(6\\%\\)/năm, ghép lãi theo quý. Tính số tiền sau \\(2\\) năm.",
        "\\(r = 1{,}5\\%\\)/quý, \\(8\\) quý: \\(50(1{,}015)^8 \\approx 56{,}32\\) triệu đồng.",
      ],
      [
        "Bài tập 3",
        "Đầu mỗi năm gửi \\(10\\) triệu với lãi suất \\(7\\%\\)/năm trong \\(5\\) năm. Tính tổng tiền nhận được.",
        "\\(10(1{,}07)\\frac{1{,}07^5 - 1}{0{,}07} \\approx 61{,}53\\) triệu đồng.",
      ],
      [
        "Bài tập 4",
        "Vay \\(60\\) triệu, lãi suất \\(0{,}8\\%\\)/tháng, trả góp đều trong \\(6\\) tháng. Tính khoản trả mỗi tháng.",
        "\\(X = \\frac{60 \\cdot 0{,}008 \\cdot 1{,}008^6}{1{,}008^6 - 1} \\approx 10{,}28\\) triệu đồng.",
      ],
      [
        "Bài tập 5",
        "So sánh lãi suất thực năm của gói \\(8\\%\\)/năm ghép lãi nửa năm một lần so với \\(8{,}1\\%\\)/năm ghép lãi cuối năm.",
        "\\((1 + 0{,}04)^2 - 1 = 8{,}16\\% > 8{,}1\\%\\), nên gói ghép lãi nửa năm lợi hơn.",
      ],
    ],
  },

  "g11-hdtn-1-l2": {
    methods: [
      [
        "Tính hệ số căng bề mặt \\(\\sigma\\) từ thí nghiệm",
        "Dùng công thức \\(\\sigma = \\frac{F}{L}\\), trong đó \\(F\\) là lực căng bề mặt đo bằng lực kế và \\(L\\) là tổng chiều dài đường tiếp xúc (với vòng xuyến bán kính trong/ngoài: \\(L = \\pi(D + d)\\)).",
      ],
      [
        "Xử lí số liệu đo lặp bằng thống kê",
        "Thực hiện nhiều lần đo, ghép nhóm hoặc tính số trung bình \\(\\bar{\\sigma}\\), độ lệch chuẩn và sai số tương đối so với giá trị chuẩn của nước (\\(\\approx 0{,}0728\\text{ N/m}\\) ở \\(20^\\circ\\text{C}\\)).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính hệ số căng bề mặt bằng khung dây",
        "Khung dây đồng dài \\(5\\text{ cm}\\) nhúng trong nước tạo màng hai mặt, lực căng đo được là \\(7{,}2\\times 10^{-3}\\text{ N}\\). Tính \\(\\sigma\\).",
        "Tổng chiều dài tiếp xúc hai mặt màng: \\(L = 2 \\times 0{,}05 = 0{,}1\\text{ m}\\). Suy ra \\(\\sigma = \\frac{7{,}2 \\times 10^{-3}}{0{,}1} = 0{,}072\\text{ N/m}\\).",
      ],
      [
        "Ví dụ 3. Độ dâng chất lỏng trong ống mao dẫn",
        "Tính độ cao cột nước dâng trong ống thủy tinh đường kính trong \\(d = 1\\text{ mm}\\) (\\(\\sigma = 0{,}073\\text{ N/m}, \\rho = 1000\\text{ kg/m}^3, g = 9{,}8\\text{ m/s}^2\\)).",
        "\\(h = \\frac{4\\sigma}{\\rho g d} = \\frac{4 \\cdot 0{,}073}{1000 \\cdot 9{,}8 \\cdot 10^{-3}} \\approx 0{,}0298\\text{ m} = 29{,}8\\text{ mm}\\).",
      ],
      [
        "Ví dụ 4. Tính giá trị trung bình các lần đo",
        "Bốn lần đo \\(\\sigma\\) (đơn vị \\(10^{-3}\\text{ N/m}\\)) cho kết quả \\(72{,}1;\\ 73{,}0;\\ 72{,}5;\\ 72{,}8\\). Tính \\(\\bar{\\sigma}\\).",
        "\\(\\bar{\\sigma} = \\frac{72{,}1 + 73{,}0 + 72{,}5 + 72{,}8}{4} = 72{,}6 \\times 10^{-3}\\text{ N/m}\\).",
      ],
      [
        "Ví dụ 5. Sai số tương đối của thí nghiệm",
        "Với giá trị đo trung bình \\(0{,}0726\\text{ N/m}\\) và giá trị lí thuyết \\(0{,}0728\\text{ N/m}\\), tính sai số tương đối.",
        "\\(\\delta = \\frac{|0{,}0728 - 0{,}0726|}{0{,}0728} \\approx 0{,}27\\%\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Một vòng nhôm mỏng có chu vi trung bình \\(10\\text{ cm}\\) chạm mặt nước (2 đường tiếp xúc trong và ngoài). Tính lực căng bề mặt với \\(\\sigma = 0{,}073\\text{ N/m}\\).",
        "\\(L = 2 \\times 0{,}1 = 0{,}2\\text{ m} \\Rightarrow F = 0{,}073 \\times 0{,}2 = 0{,}0146\\text{ N}\\).",
      ],
      [
        "Bài tập 3",
        "Nếu đường kính ống mao dẫn giảm đi một nửa thì độ cao cột nước dâng lên thay đổi thế nào?",
        "Vì \\(h = \\frac{4\\sigma}{\\rho g d}\\) tỉ lệ nghịch với \\(d\\), nên độ cao cột nước tăng gấp đôi.",
      ],
      [
        "Bài tập 4",
        "Một kim khâu dài \\(4\\text{ cm}\\) nổi trên mặt nước (2 bên tiếp xúc dài \\(2 \\times 4 = 8\\text{ cm}\\)). Tính lực căng bề mặt tối đa nâng kim (\\(\\sigma = 0{,}072\\text{ N/m}\\)).",
        "\\(F_{\\max} = 0{,}072 \\times 0{,}08 = 5{,}76 \\times 10^{-3}\\text{ N}\\).",
      ],
      [
        "Bài tập 5",
        "Pha thêm xà phòng vào nước làm hệ số \\(\\sigma\\) giảm từ \\(0{,}073\\) xuống \\(0{,}030\\text{ N/m}\\). Hỏi độ dâng mao dẫn giảm bao nhiêu phần trăm?",
        "Giảm \\(\\frac{0{,}073 - 0{,}030}{0{,}073} \\approx 58{,}9\\%\\).",
      ],
    ],
  },
};
