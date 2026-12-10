import { EnrichmentMap } from "./lessonBuilder";

export const ENRICHMENT_G11_T2: EnrichmentMap = {
  "g11-c6-l18": {
    methods: [
      [
        "Rút gọn biểu thức chứa lũy thừa và căn thức",
        "Đưa mọi căn thức về dạng lũy thừa với số mũ hữu tỉ \\(\\sqrt[n]{a^m} = a^{m/n}\\) (\\(a > 0\\)), sau đó áp dụng các quy tắc nhân/chia cùng cơ số và lũy thừa của lũy thừa.",
      ],
      [
        "So sánh hai lũy thừa",
        "Đưa về cùng cơ số \\(a\\): nếu \\(a > 1\\) thì giữ chiều bất đẳng thức số mũ; nếu \\(0 < a < 1\\) thì đảo chiều bất đẳng thức số mũ.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Rút gọn biểu thức căn lồng nhau",
        "Viết biểu thức \\(P = \\sqrt{a\\sqrt[3]{a\\sqrt{a}}}\\) (\\(a > 0\\)) dưới dạng lũy thừa của \\(a\\).",
        "\\(P = \\left(a \\cdot \\left(a \\cdot a^{1/2}\\right)^{1/3}\\right)^{1/2} = \\left(a \\cdot a^{1/2}\\right)^{1/2} = a^{3/4}\\).",
      ],
      [
        "Ví dụ 3. Tính giá trị biểu thức số mũ thực",
        "Tính \\(A = 27^{2/3} + 16^{-3/4} - 25^{0{,}5}\\).",
        "\\(A = (3^3)^{2/3} + (2^4)^{-3/4} - 5 = 9 + \\frac{1}{8} - 5 = \\frac{33}{8}\\).",
      ],
      [
        "Ví dụ 4. Biến đổi biểu thức dùng hằng đẳng thức",
        "Biết \\(4^x + 4^{-x} = 7\\). Tính \\(2^x + 2^{-x}\\).",
        "\\((2^x + 2^{-x})^2 = 4^x + 4^{-x} + 2 = 9\\). Vì \\(2^x + 2^{-x} > 0\\) nên \\(2^x + 2^{-x} = 3\\).",
      ],
      [
        "Ví dụ 5. So sánh cơ số qua bất đẳng thức lũy thừa",
        "Biết \\(a^{\\sqrt{2}} > a^{\\sqrt{3}}\\) (\\(a > 0\\)). Hỏi \\(a\\) nằm trong khoảng nào?",
        "Vì \\(\\sqrt{2} < \\sqrt{3}\\) mà lũy thừa đảo chiều nên \\(0 < a < 1\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Rút gọn \\(Q = \\frac{a^{1/3} \\cdot \\sqrt{a}}{a^{5/6}}\\) (\\(a > 0\\)).",
        "\\(Q = a^{1/3 + 1/2 - 5/6} = a^0 = 1\\).",
      ],
      [
        "Bài tập 3",
        "Tính \\(B = \\left(\\frac{1}{8}\\right)^{-2/3} + 81^{0{,}75}\\).",
        "\\(B = 2^2 + 3^3 = 4 + 27 = 31\\).",
      ],
      [
        "Bài tập 4",
        "So sánh \\(\\left(\\frac{2}{3}\\right)^{\\pi}\\) và \\(\\left(\\frac{2}{3}\\right)^{3{,}14}\\).",
        "Cơ số \\(\\frac{2}{3} \\in (0; 1)\\) và \\(\\pi > 3{,}14\\) nên \\(\\left(\\frac{2}{3}\\right)^{\\pi} < \\left(\\frac{2}{3}\\right)^{3{,}14}\\).",
      ],
      [
        "Bài tập 5",
        "Biết \\(3^x + 3^{-x} = 4\\). Tính \\(9^x + 9^{-x}\\).",
        "\\(9^x + 9^{-x} = (3^x + 3^{-x})^2 - 2 = 16 - 2 = 14\\).",
      ],
    ],
  },

  "g11-c6-l19": {
    methods: [
      [
        "Tính giá trị lôgarit bằng các quy tắc cơ bản",
        "Sử dụng \\(\\log_a(xy) = \\log_a x + \\log_a y\\), \\(\\log_a \\frac{x}{y} = \\log_a x - \\log_a y\\), \\(\\log_{a^\\alpha} b^\\beta = \\frac{\\beta}{\\alpha}\\log_a b\\) và \\(a^{\\log_a b} = b\\).",
      ],
      [
        "Biểu diễn lôgarit theo các tham số cho trước (công thức đổi cơ số)",
        "Đưa tất cả lôgarit về cùng một cơ số chung bằng \\(\\log_a b = \\frac{\\log_c b}{\\log_c a}\\), phân tích các số ra thừa số nguyên tố rồi thay ẩn.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính tổng, hiệu lôgarit cùng cơ số",
        "Tính \\(A = \\log_6 9 + \\log_6 4 - \\log_2 8\\).",
        "\\(A = \\log_6(9 \\cdot 4) - 3 = \\log_6 36 - 3 = 2 - 3 = -1\\).",
      ],
      [
        "Ví dụ 3. Đưa số mũ ra ngoài lôgarit",
        "Tính \\(B = \\log_{\\sqrt{2}} 8 + 3^{\\log_3 5}\\).",
        "\\(\\log_{2^{1/2}} 2^3 = 6\\), \\(3^{\\log_3 5} = 5 \\Rightarrow B = 11\\).",
      ],
      [
        "Ví dụ 4. Biểu diễn lôgarit theo tham số",
        "Đặt \\(a = \\log_2 3\\). Biểu diễn \\(\\log_6 12\\) theo \\(a\\).",
        "Đổi về cơ số 2: \\(\\log_6 12 = \\frac{\\log_2(4 \\cdot 3)}{\\log_2(2 \\cdot 3)} = \\frac{2 + a}{1 + a}\\).",
      ],
      [
        "Ví dụ 5. Ứng dụng độ pH trong hóa học",
        "Dung dịch có nồng độ ion \\([H^+] = 10^{-4}\\text{ mol/L}\\). Tính độ \\(\\text{pH} = -\\log[H^+]\\).",
        "\\(\\text{pH} = -\\log(10^{-4}) = 4\\) (môi trường axit).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính \\(P = \\log_3 5 \\cdot \\log_5 7 \\cdot \\log_7 9\\).",
        "Rút gọn chéo: \\(P = \\log_3 9 = 2\\).",
      ],
      [
        "Bài tập 3",
        "Cho \\(\\log_a b = 3\\). Tính \\(\\log_{a^2}(a^3 b^2)\\).",
        "\\(\\frac{1}{2}(3 + 2\\log_a b) = \\frac{1}{2}(3 + 6) = \\frac{9}{2}\\).",
      ],
      [
        "Bài tập 4",
        "Tính \\(\\ln(e^3) + \\log 1000 - \\log_5 \\frac{1}{25}\\).",
        "\\(3 + 3 - (-2) = 8\\).",
      ],
      [
        "Bài tập 5",
        "Biết \\(\\log_2 3 = a, \\log_2 5 = b\\). Biểu diễn \\(\\log_2 45\\) theo \\(a, b\\).",
        "\\(\\log_2(3^2 \\cdot 5) = 2a + b\\).",
      ],
    ],
  },

  "g11-c6-l20": {
    methods: [
      [
        "Tìm tập xác định của hàm số mũ và lôgarit",
        "Hàm \\(y = a^{u(x)}\\) xác định khi \\(u(x)\\) xác định. Hàm \\(y = \\log_a u(x)\\) xác định khi \\(u(x) > 0\\).",
      ],
      [
        "Xét tính đơn điệu và đọc đồ thị hàm \\(y = a^x, y = \\log_a x\\)",
        "Cả hai hàm đều <strong>đồng biến</strong> khi \\(a > 1\\) và <strong>nghịch biến</strong> khi \\(0 < a < 1\\). Đồ thị \\(y = a^x\\) luôn qua \\((0;1)\\) nằm trên \\(Ox\\); \\(y = \\log_a x\\) luôn qua \\((1;0)\\) nằm bên phải \\(Oy\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm tập xác định hàm lôgarit",
        "Tìm tập xác định của \\(y = \\log_3(x^2 - 4x + 3)\\).",
        "Điều kiện: \\(x^2 - 4x + 3 > 0 \\Leftrightarrow x < 1\\) hoặc \\(x > 3\\). Vậy \\(D = (-\\infty; 1) \\cup (3; +\\infty)\\).",
      ],
      [
        "Ví dụ 3. Tìm tập xác định hàm chứa căn của lôgarit",
        "Tìm tập xác định của \\(y = \\sqrt{\\log_{0{,}5}(x - 1)}\\).",
        "Điều kiện: \\(x - 1 > 0\\) và \\(\\log_{0{,}5}(x - 1) \\ge 0 \\Leftrightarrow 0 < x - 1 \\le 1 \\Leftrightarrow 1 < x \\le 2\\). Vậy \\(D = (1; 2]\\).",
      ],
      [
        "Ví dụ 4. Tìm GTLN, GTNN trên đoạn nhờ tính đơn điệu",
        "Tìm GTLN và GTNN của \\(y = \\log_2(x + 1)\\) trên đoạn \\([1; 7]\\).",
        "Vì cơ số \\(2 > 1\\) nên hàm đồng biến trên \\([1; 7]\\). Vậy \\(\\min y = y(1) = \\log_2 2 = 1\\), \\(\\max y = y(7) = \\log_2 8 = 3\\).",
      ],
      [
        "Ví dụ 5. So sánh cơ số từ đồ thị",
        "Hàm \\(y = (m^2 - 3)^x\\) nghịch biến trên \\(\\mathbb{R}\\) khi nào?",
        "Cần \\(0 < m^2 - 3 < 1 \\Leftrightarrow 3 < m^2 < 4 \\Leftrightarrow m \\in (-2; -\\sqrt{3}) \\cup (\\sqrt{3}; 2)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm tập xác định của \\(y = \\ln(5 - 2x)\\).",
        "\\(5 - 2x > 0 \\Leftrightarrow x < \\frac{5}{2}\\), nên \\(D = \\left(-\\infty; \\frac{5}{2}\\right)\\).",
      ],
      [
        "Bài tập 3",
        "Tìm GTLN và GTNN của \\(y = \\left(\\frac{1}{3}\\right)^x\\) trên đoạn \\([-2; 1]\\).",
        "Hàm nghịch biến: \\(\\max y = y(-2) = 9\\), \\(\\min y = y(1) = \\frac{1}{3}\\).",
      ],
      [
        "Bài tập 4",
        "Hàm số \\(y = \\log_{2a - 1} x\\) đồng biến trên \\((0; +\\infty)\\) khi nào?",
        "\\(2a - 1 > 1 \\Leftrightarrow a > 1\\).",
      ],
      [
        "Bài tập 5",
        "Tìm tập xác định của \\(y = 2^{\\frac{1}{x - 3}}\\).",
        "\\(x - 3 \\neq 0 \\Rightarrow D = \\mathbb{R} \\setminus \\{3\\}\\).",
      ],
    ],
  },

  "g11-c6-l21": {
    methods: [
      [
        "Giải phương trình mũ và lôgarit (đưa về cùng cơ số hoặc đặt ẩn phụ)",
        "Luôn đặt điều kiện xác định trước cho phương trình lôgarit. Đưa về \\(a^u = a^v \\Leftrightarrow u = v\\) hoặc \\(\\log_a u = \\log_a v \\Leftrightarrow u = v > 0\\). Nếu có \\(a^{2x}, a^x\\) thì đặt \\(t = a^x > 0\\).",
      ],
      [
        "Giải bất phương trình mũ và lôgarit (lưu ý chiều khi cơ số \\(0 < a < 1\\))",
        "Với \\(a > 1\\): giữ nguyên chiều; với \\(0 < a < 1\\): đảo chiều bất đẳng thức. Đừng quên giao với điều kiện xác định \\(u(x) > 0\\) ở bất phương trình lôgarit!",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Phương trình mũ đặt ẩn phụ",
        "Giải phương trình \\(4^x - 5 \\cdot 2^x + 4 = 0\\).",
        "Đặt \\(t = 2^x > 0\\): \\(t^2 - 5t + 4 = 0 \\Rightarrow t = 1\\) hoặc \\(t = 4\\). Suy ra \\(x = 0\\) hoặc \\(x = 2\\).",
      ],
      [
        "Ví dụ 3. Phương trình lôgarit cùng cơ số",
        "Giải phương trình \\(\\log_2(x - 1) + \\log_2(x + 1) = 3\\).",
        "Điều kiện \\(x > 1\\). \\(\\log_2(x^2 - 1) = 3 \\Leftrightarrow x^2 - 1 = 8 \\Leftrightarrow x^2 = 9 \\Rightarrow x = 3\\) (nhận, loại \\(-3\\)).",
      ],
      [
        "Ví dụ 4. Bất phương trình mũ cơ số nhỏ hơn 1",
        "Giải bất phương trình \\(\\left(\\frac{1}{2}\\right)^{x^2 - 3x} \\ge \\frac{1}{4}\\).",
        "Đổi cơ số \\(\\frac{1}{2} < 1\\) nên đảo chiều: \\(x^2 - 3x \\le 2 \\Leftrightarrow x^2 - 3x - 2 \\le 0 \\Leftrightarrow \\frac{3 - \\sqrt{17}}{2} \\le x \\le \\frac{3 + \\sqrt{17}}{2}\\).",
      ],
      [
        "Ví dụ 5. Bất phương trình lôgarit",
        "Giải bất phương trình \\(\\log_{1/3}(2x - 1) > -1\\).",
        "Điều kiện \\(x > \\frac{1}{2}\\). Cơ số \\(\\frac{1}{3} < 1\\) đảo chiều: \\(2x - 1 < 3 \\Leftrightarrow x < 2\\). Kết hợp: \\(\\frac{1}{2} < x < 2\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Giải phương trình \\(3^{2x - 1} = 27\\).",
        "\\(2x - 1 = 3 \\Leftrightarrow x = 2\\).",
      ],
      [
        "Bài tập 3",
        "Giải phương trình \\(\\log_3^2 x - 4\\log_3 x + 3 = 0\\).",
        "\\(\\log_3 x = 1\\) hoặc \\(\\log_3 x = 3 \\Rightarrow x = 3\\) hoặc \\(x = 27\\).",
      ],
      [
        "Bài tập 4",
        "Giải bất phương trình \\(2^{x + 1} < 16\\).",
        "\\(x + 1 < 4 \\Leftrightarrow x < 3\\).",
      ],
      [
        "Bài tập 5",
        "Giải bất phương trình \\(\\log_2(x - 3) \\le 2\\).",
        "\\(0 < x - 3 \\le 4 \\Leftrightarrow 3 < x \\le 7\\).",
      ],
    ],
  },

  "g11-c6-review": {
    methods: [
      [
        "Chọn kĩ thuật giải nhanh cho bài toán mũ – lôgarit tổng hợp",
        "Quan sát quan hệ cơ số: cùng cơ số \\(\\rightarrow\\) đồng nhất mũ; bậc hai \\(\\rightarrow\\) đặt ẩn phụ \\(t\\); khác cơ số dạng tích \\(\\rightarrow\\) lôgarit hóa hai vế.",
      ],
      [
        "Giải bài toán thực tế tăng trưởng, phóng xạ, lãi kép",
        "Thiết lập phương trình \\(N(t) = N_0 e^{kt}\\) hoặc \\(A = P(1+r)^n\\), cô lập lũy thừa rồi lấy lôgarit hai vế để tìm thời gian \\(t\\) hoặc \\(n\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Lôgarit hóa hai vế",
        "Giải phương trình \\(2^x \\cdot 3^{x - 1} = 18\\).",
        "\\(6^x = 54 \\Leftrightarrow x = \\log_6 54 = 1 + \\log_6 9\\).",
      ],
      [
        "Ví dụ 3. Bài toán tìm thời gian gửi tiết kiệm",
        "Gửi \\(100\\) triệu lãi suất \\(7\\%\\)/năm (lãi kép). Hỏi sau ít nhất bao nhiêu năm nguyên thì nhận được trên \\(150\\) triệu?",
        "\\(100(1{,}07)^n > 150 \\Leftrightarrow n > \\log_{1{,}07}(1{,}5) \\approx 5{,}99\\). Vậy ít nhất \\(6\\) năm.",
      ],
      [
        "Ví dụ 4. Chu kì bán rã phóng xạ",
        "Chất phóng xạ có chu kì bán rã \\(T = 10\\) ngày, công thức \\(m(t) = m_0 \\cdot 2^{-t/10}\\). Sau bao nhiêu ngày lượng chất còn lại \\(25\\%\\)?",
        "\\(2^{-t/10} = \\frac{1}{4} = 2^{-2} \\Leftrightarrow t = 20\\) ngày.",
      ],
      [
        "Ví dụ 5. Bất phương trình mũ bậc hai",
        "Giải bất phương trình \\(9^x - 4 \\cdot 3^x + 3 < 0\\).",
        "Đặt \\(t = 3^x > 0\\): \\(t^2 - 4t + 3 < 0 \\Leftrightarrow 1 < 3^x < 3 \\Leftrightarrow 0 < x < 1\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm tổng các nghiệm của phương trình \\(2^{x^2 - 3x} = 16\\).",
        "\\(x^2 - 3x - 4 = 0\\) có tổng nghiệm \\(x_1 + x_2 = 3\\).",
      ],
      [
        "Bài tập 3",
        "Giải bất phương trình \\(\\ln(x + 2) > 0\\).",
        "\\(x + 2 > 1 \\Leftrightarrow x > -1\\).",
      ],
      [
        "Bài tập 4",
        "Tìm tập xác định của \\(y = \\log_2(4 - x^2)\\).",
        "\\(D = (-2; 2)\\).",
      ],
      [
        "Bài tập 5",
        "Tính \\(M = \\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 8\\).",
        "\\(M = \\log_2 8 = 3\\).",
      ],
    ],
  },

  "g11-c7-l22": {
    methods: [
      [
        "Tính góc giữa hai đường thẳng chéo nhau \\(a, b\\)",
        "Chọn điểm \\(O\\) thuận lợi (thường là một đỉnh), dựng \\(a' \\parallel a\\) và \\(b' \\parallel b\\) cùng qua \\(O\\). Góc \\((a, b) = (a', b') \\in [0^\\circ; 90^\\circ]\\) tính bằng định lí côsin trong tam giác.",
      ],
      [
        "Chứng minh hai đường thẳng vuông góc bằng vectơ hoặc đường trung bình",
        "Chuyển về hai đường cắt nhau song song tương ứng, hoặc chứng minh tích vô hướng \\(\\vec{u}_a \\cdot \\vec{u}_b = 0\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Góc giữa hai đường chéo mặt trong hình lập phương",
        "Cho hình lập phương \\(ABCD.A'B'C'D'\\). Tính góc giữa \\(AC\\) và \\(B'C'\\).",
        "Vì \\(B'C' \\parallel BC\\) nên \\((AC, B'C') = (AC, BC) = \\widehat{ACB} = 45^\\circ\\).",
      ],
      [
        "Ví dụ 3. Góc giữa hai đường chéo hai mặt bên lập phương",
        "Trong hình lập phương \\(ABCD.A'B'C'D'\\), tính góc giữa \\(AB'\\) và \\(BC'\\).",
        "Ta có \\(BC' \\parallel AD'\\), nên \\((AB', BC') = (AB', AD') = \\widehat{B'AD'}\\). Vì \\(\\triangle AB'D'\\) đều (ba đường chéo mặt bằng \\(a\\sqrt{2}\\)) nên góc bằng \\(60^\\circ\\).",
      ],
      [
        "Ví dụ 4. Chứng minh cặp cạnh đối tứ diện đều vuông góc",
        "Cho tứ diện đều \\(ABCD\\). Chứng minh \\(AB \\perp CD\\).",
        "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{CD} = \\overrightarrow{AB}(\\overrightarrow{AD} - \\overrightarrow{AC}) = a^2\\cos 60^\\circ - a^2\\cos 60^\\circ = 0 \\Rightarrow AB \\perp CD\\).",
      ],
      [
        "Ví dụ 5. Dùng đường trung bình tính góc",
        "Cho tứ diện \\(ABCD\\) có \\(AB = CD = a\\), \\(M, N\\) là trung điểm \\(BC, AD\\) và \\(MN = \\frac{a\\sqrt{2}}{2}\\). Tính góc giữa \\(AB\\) và \\(CD\\).",
        "Gọi \\(P\\) là trung điểm \\(AC\\): \\(MP = \\frac{a}{2} \\parallel AB\\), \\(NP = \\frac{a}{2} \\parallel CD\\). Vì \\(MP^2 + NP^2 = \\frac{a^2}{2} = MN^2\\) nên \\(\\widehat{MPN} = 90^\\circ\\), suy ra \\((AB, CD) = 90^\\circ\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Trong hình lập phương \\(ABCD.A'B'C'D'\\), tính góc giữa \\(BD\\) và \\(A'C'\\).",
        "\\(A'C' \\parallel AC\\) và \\(AC \\perp BD\\) nên góc bằng \\(90^\\circ\\).",
      ],
      [
        "Bài tập 3",
        "Cho hình chóp \\(S.ABCD\\) có tất cả các cạnh bằng \\(a\\). Tính góc giữa \\(SA\\) và \\(BC\\).",
        "\\(BC \\parallel AD\\) nên \\((SA, BC) = (SA, AD) = \\widehat{SAD} = 60^\\circ\\) (vì \\(\\triangle SAD\\) đều).",
      ],
      [
        "Bài tập 4",
        "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc. Chứng minh \\(OA \\perp BC\\).",
        "\\(\\overrightarrow{OA}\\cdot\\overrightarrow{BC} = \\overrightarrow{OA}(\\overrightarrow{OC}-\\overrightarrow{OB}) = 0 \\Rightarrow OA \\perp BC\\).",
      ],
      [
        "Bài tập 5",
        "Cho hình lăng trụ đều \\(ABC.A'B'C'\\). Tính góc giữa \\(AA'\\) và \\(BC\\).",
        "\\(AA' \\perp (ABC) \\Rightarrow AA' \\perp BC\\), góc bằng \\(90^\\circ\\).",
      ],
    ],
  },

  "g11-c7-l23": {
    methods: [
      [
        "Chứng minh đường thẳng \\(d \\perp (P)\\)",
        "Chứng minh \\(d\\) vuông góc với <strong>hai đường thẳng cắt nhau</strong> nằm trong \\((P)\\). Từ đó suy ra \\(d\\) vuông góc với mọi đường thẳng nằm trong \\((P)\\).",
      ],
      [
        "Sử dụng định lí ba đường vuông góc",
        "Cho \\(a'\\) là hình chiếu vuông góc của \\(a\\) trên \\((P)\\) và \\(b \\subset (P)\\): \\(b \\perp a \\Leftrightarrow b \\perp a'\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Hình chóp có cạnh bên vuông góc đáy",
        "Cho hình chóp \\(S.ABCD\\) đáy hình vuông, \\(SA \\perp (ABCD)\\). Chứng minh \\(BC \\perp (SAB)\\) và \\(BD \\perp (SAC)\\).",
        "\\(BC \\perp AB\\) và \\(BC \\perp SA \\Rightarrow BC \\perp (SAB)\\). Tương tự \\(BD \\perp AC\\) và \\(BD \\perp SA \\Rightarrow BD \\perp (SAC)\\).",
      ],
      [
        "Ví dụ 3. Dựng chân đường cao lên cạnh bên",
        "Trong Ví dụ 2, kẻ \\(AH \\perp SB\\). Chứng minh \\(AH \\perp (SBC)\\) và \\(AH \\perp SC\\).",
        "Vì \\(BC \\perp (SAB)\\) nên \\(BC \\perp AH\\); kết hợp \\(AH \\perp SB \\Rightarrow AH \\perp (SBC) \\Rightarrow AH \\perp SC\\).",
      ],
      [
        "Ví dụ 4. Ứng dụng định lí ba đường vuông góc",
        "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), tam giác \\(ABC\\) vuông tại \\(B\\). Chứng minh \\(\\triangle SBC\\) vuông tại \\(B\\).",
        "\\(AB\\) là hình chiếu của \\(SB\\) trên \\((ABC)\\), mà \\(BC \\perp AB\\) nên theo định lí ba đường vuông góc \\(BC \\perp SB\\).",
      ],
      [
        "Ví dụ 5. Tứ diện có hai tam giác cân chung đáy",
        "Cho tứ diện \\(ABCD\\) có \\(AB = AC\\) và \\(DB = DC\\). Gọi \\(M\\) là trung điểm \\(BC\\). Chứng minh \\(BC \\perp (AMD)\\) và \\(BC \\perp AD\\).",
        "\\(BC \\perp AM\\) và \\(BC \\perp DM \\Rightarrow BC \\perp (AMD) \\Rightarrow BC \\perp AD\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABCD\\) đáy hình thoi, \\(SA \\perp (ABCD)\\). Chứng minh \\(BD \\perp SC\\).",
        "\\(BD \\perp AC\\) và \\(BD \\perp SA \\Rightarrow BD \\perp (SAC) \\Rightarrow BD \\perp SC\\).",
      ],
      [
        "Bài tập 3",
        "Cho hình chóp \\(S.ABCD\\) đáy hình vuông, \\(SA \\perp (ABCD)\\), kẻ \\(AK \\perp SD\\). Chứng minh \\(AK \\perp (SCD)\\).",
        "\\(CD \\perp (SAD) \\Rightarrow CD \\perp AK\\), cùng \\(AK \\perp SD \\Rightarrow AK \\perp (SCD)\\).",
      ],
      [
        "Bài tập 4",
        "Cho tứ diện \\(SABC\\) có \\(SA = SB = SC\\), \\(H\\) là hình chiếu của \\(S\\) lên \\((ABC)\\). Điểm \\(H\\) là tâm gì của \\(\\triangle ABC\\)?",
        "\\(HA = HB = HC\\) nên \\(H\\) là tâm đường tròn ngoại tiếp \\(\\triangle ABC\\).",
      ],
      [
        "Bài tập 5",
        "Cho lăng trụ đứng \\(ABC.A'B'C'\\) có đáy vuông tại \\(B\\). Chứng minh \\(AB \\perp (BCC'B')\\).",
        "\\(AB \\perp BC\\) và \\(AB \\perp BB' \\Rightarrow AB \\perp (BCC'B')\\).",
      ],
    ],
  },

  "g11-c7-l24": {
    methods: [
      [
        "Tính góc giữa đường thẳng \\(d\\) và mặt phẳng \\((P)\\)",
        "Bước 1: Tìm giao điểm \\(A = d \\cap (P)\\). Bước 2: Chọn điểm \\(S \\in d\\) và xác định hình chiếu vuông góc \\(H\\) của \\(S\\) xuống \\((P)\\). Bước 3: Góc cần tìm là \\(\\widehat{SAH}\\) trong tam giác vuông \\(SHA\\) (dùng \\(\\tan\\) hoặc \\(\\sin\\)).",
      ],
      [
        "Công thức diện tích hình chiếu (mở rộng hữu ích)",
        "Khi biết cạnh bên \\(SA\\) và chiều cao \\(SH\\): \\(\\sin(SA, (P)) = \\frac{SH}{SA}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Góc giữa cạnh bên và đáy hình chóp vuông",
        "Cho hình chóp \\(S.ABCD\\) đáy hình vuông cạnh \\(a\\), \\(SA \\perp (ABCD)\\) và \\(SA = a\\sqrt{3}\\). Tính góc giữa \\(SC\\) và \\((ABCD)\\).",
        "Hình chiếu của \\(SC\\) là \\(AC = a\\sqrt{2}\\). \\(\\tan\\widehat{SCA} = \\frac{SA}{AC} = \\frac{a\\sqrt{3}}{a\\sqrt{2}} = \\frac{\\sqrt{6}}{2}\\).",
      ],
      [
        "Ví dụ 3. Góc giữa cạnh bên và mặt bên",
        "Trong Ví dụ 2 với \\(SA = a\\), tính góc giữa \\(SC\\) và mặt phẳng \\((SAB)\\).",
        "Vì \\(CB \\perp (SAB)\\) nên hình chiếu của \\(SC\\) trên \\((SAB)\\) là \\(SB = a\\sqrt{2}\\). \\(\\tan\\widehat{CSB} = \\frac{CB}{SB} = \\frac{a}{a\\sqrt{2}} = \\frac{\\sqrt{2}}{2}\\).",
      ],
      [
        "Ví dụ 4. Góc giữa cạnh bên và đáy chóp đều",
        "Cho hình chóp tứ giác đều \\(S.ABCD\\) có cạnh đáy \\(a\\) và cạnh bên \\(a\\). Tính góc giữa \\(SA\\) và mặt đáy \\((ABCD)\\).",
        "Tâm đáy \\(O\\): \\(AO = \\frac{a\\sqrt{2}}{2}\\). \\(\\cos\\widehat{SAO} = \\frac{AO}{SA} = \\frac{\\sqrt{2}}{2} \\Rightarrow \\widehat{SAO} = 45^\\circ\\).",
      ],
      [
        "Ví dụ 5. Đường chéo hình lập phương với mặt đáy",
        "Tính góc giữa đường chéo \\(A'C\\) và mặt đáy \\((ABCD)\\) của hình lập phương cạnh \\(a\\).",
        "\\(A'A = a, AC = a\\sqrt{2} \\Rightarrow \\tan\\widehat{A'CA} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), \\(SA = a\\), \\(\\triangle ABC\\) đều cạnh \\(a\\). Tính góc giữa \\(SB\\) và \\((ABC)\\).",
        "\\(\\tan\\widehat{SBA} = \\frac{SA}{AB} = 1 \\Rightarrow 45^\\circ\\).",
      ],
      [
        "Bài tập 3",
        "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), \\(SA = a\\sqrt{3}\\), \\(\\triangle ABC\\) vuông cân tại \\(B\\) với \\(AB = a\\). Tính góc giữa \\(SC\\) và \\((ABC)\\).",
        "\\(AC = a\\sqrt{2} \\Rightarrow \\tan\\widehat{SCA} = \\frac{\\sqrt{3}}{\\sqrt{2}} = \\frac{\\sqrt{6}}{2}\\).",
      ],
      [
        "Bài tập 4",
        "Cho lăng trụ đứng \\(ABC.A'B'C'\\) có tất cả các cạnh bằng \\(a\\). Tính góc giữa \\(A'B\\) và \\((ABC)\\).",
        "\\(\\tan\\widehat{A'BA} = \\frac{a}{a} = 1 \\Rightarrow 45^\\circ\\).",
      ],
      [
        "Bài tập 5",
        "Hình chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA \\perp (ABCD)\\). Biết góc giữa \\(SD\\) và đáy là \\(60^\\circ\\). Tính \\(SA\\).",
        "\\(SA = AD\\tan 60^\\circ = a\\sqrt{3}\\).",
      ],
    ],
  },

  "g11-c7-l25": {
    methods: [
      [
        "Xác định góc nhị diện \\([P, d, Q]\\) và góc giữa hai mặt phẳng",
        "Từ một điểm \\(I\\) trên giao tuyến \\(d\\), dựng \\(Ia \\subset (P), Ib \\subset (Q)\\) cùng vuông góc với \\(d\\). Góc phẳng nhị diện là \\(\\widehat{aIb}\\). (Thường từ chân đường cao \\(H\\), kẻ \\(HI \\perp d\\) rồi nối đỉnh \\(S\\) với \\(I\\)).",
      ],
      [
        "Chứng minh hai mặt phẳng vuông góc và khai thác mặt bên vuông góc đáy",
        "\\((P) \\perp (Q)\\) khi \\((P)\\) chứa một đường thẳng vuông góc \\((Q)\\). Ngược lại, nếu \\((P) \\perp (Q)\\) theo giao tuyến \\(\\Delta\\) thì đường cao của \\((P)\\) hạ xuống \\(\\Delta\\) sẽ vuông góc với \\((Q)\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Góc nhị diện cạnh đáy của hình chóp",
        "Cho hình chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA \\perp (ABCD), SA = a\\). Tính góc phẳng nhị diện \\([S, CD, A]\\).",
        "Vì \\(AD \\perp CD\\) và \\(SD \\perp CD\\) nên góc phẳng nhị diện là \\(\\widehat{SDA}\\). \\(\\tan\\widehat{SDA} = \\frac{SA}{AD} = 1 \\Rightarrow 45^\\circ\\).",
      ],
      [
        "Ví dụ 3. Góc nhị diện chóp đều",
        "Cho hình chóp tứ giác đều \\(S.ABCD\\) có cạnh đáy \\(a\\) và đường cao \\(SO = \\frac{a\\sqrt{3}}{2}\\). Tính góc giữa mặt bên \\((SBC)\\) và mặt đáy.",
        "Gọi \\(M\\) là trung điểm \\(BC\\): \\(OM = \\frac{a}{2} \\perp BC\\), \\(SM \\perp BC\\). \\(\\tan\\widehat{SMO} = \\frac{SO}{OM} = \\sqrt{3} \\Rightarrow 60^\\circ\\).",
      ],
      [
        "Ví dụ 4. Chứng minh hai mặt phẳng vuông góc",
        "Cho hình chóp \\(S.ABCD\\) đáy vuông, \\(SA \\perp (ABCD)\\). Chứng minh \\((SAC) \\perp (SBD)\\).",
        "\\(BD \\perp (SAC)\\) và \\(BD \\subset (SBD) \\Rightarrow (SBD) \\perp (SAC)\\).",
      ],
      [
        "Ví dụ 5. Hình chóp có mặt bên vuông góc với đáy",
        "Cho hình chóp \\(S.ABC\\) có \\(\\triangle SAB\\) đều cạnh \\(a\\) và nằm trong mặt phẳng vuông góc với đáy \\((ABC)\\). Tìm chiều cao của hình chóp.",
        "Gọi \\(H\\) là trung điểm \\(AB\\): \\(SH \\perp AB\\) mà \\((SAB) \\perp (ABC)\\) theo giao tuyến \\(AB\\) nên \\(SH \\perp (ABC)\\), chiều cao \\(SH = \\frac{a\\sqrt{3}}{2}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), \\(\\triangle ABC\\) đều cạnh \\(a\\), \\(SA = \\frac{a}{2}\\). Tính góc phẳng nhị diện \\([S, BC, A]\\).",
        "Gọi \\(M\\) là trung điểm \\(BC\\): \\(AM = \\frac{a\\sqrt{3}}{2}\\). \\(\\tan\\widehat{SMA} = \\frac{SA}{AM} = \\frac{1}{\\sqrt{3}} \\Rightarrow 30^\\circ\\).",
      ],
      [
        "Bài tập 3",
        "Cho tứ diện đều \\(ABCD\\) cạnh \\(a\\). Tính \\(\\cos\\) của góc nhị diện \\([A, BC, D]\\).",
        "Gọi \\(M\\) là trung điểm \\(BC\\): \\(AM = DM = \\frac{a\\sqrt{3}}{2}, AD = a\\). Định lí côsin: \\(\\cos\\widehat{AMD} = \\frac{\\frac{3}{4} + \\frac{3}{4} - 1}{2 \\cdot \\frac{3}{4}} = \\frac{1}{3}\\).",
      ],
      [
        "Bài tập 4",
        "Cho hình chóp \\(S.ABCD\\) đáy vuông, \\(SA \\perp (ABCD)\\). Chứng minh \\((SBC) \\perp (SAB)\\).",
        "\\(BC \\perp (SAB)\\) và \\(BC \\subset (SBC) \\Rightarrow (SBC) \\perp (SAB)\\).",
      ],
      [
        "Bài tập 5",
        "Hai mặt phẳng \\((P)\\) và \\((Q)\\) cùng vuông góc với mặt phẳng \\((R)\\) và cắt nhau theo giao tuyến \\(\\Delta\\). Khẳng định quan hệ giữa \\(\\Delta\\) và \\((R)\\).",
        "\\(\\Delta \\perp (R)\\).",
      ],
    ],
  },

  "g11-c7-l26": {
    methods: [
      [
        "Tính khoảng cách từ chân đường cao \\(H\\) đến mặt bên \\((SCD)\\) (mô hình 3 nét kẻ)",
        "Nét 1: Kẻ \\(HM \\perp CD\\). Nét 2: Nối \\(SM\\). Nét 3: Kẻ \\(HK \\perp SM\\). Khi đó \\(d(H, (SCD)) = HK\\), tính bằng \\(\\frac{1}{HK^2} = \\frac{1}{SH^2} + \\frac{1}{HM^2}\\). Với điểm bất kì, dùng tỉ số quy về chân đường cao \\(H\\).",
      ],
      [
        "Tính khoảng cách giữa hai đường thẳng chéo nhau \\(a, b\\)",
        "Cách 1: Dựng đoạn vuông góc chung. Cách 2: Dựng mặt phẳng \\((P) \\supset b\\) và \\((P) \\parallel a\\), khi đó \\(d(a, b) = d(a, (P)) = d(M, (P))\\) với \\(M \\in a\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Khoảng cách từ chân đường cao đến mặt bên (3 nét kẻ)",
        "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), \\(SA = a\\), \\(\\triangle ABC\\) vuông cân tại \\(A\\) cạnh \\(AB = AC = a\\). Tính \\(d(A, (SBC))\\).",
        "Kẻ \\(AM \\perp BC \\Rightarrow AM = \\frac{a\\sqrt{2}}{2}\\); kẻ \\(AK \\perp SM\\). \\(\\frac{1}{AK^2} = \\frac{1}{a^2} + \\frac{2}{a^2} = \\frac{3}{a^2} \\Rightarrow d = \\frac{a\\sqrt{3}}{3}\\).",
      ],
      [
        "Ví dụ 3. Quy đổi khoảng cách từ điểm bất kì về chân đường cao",
        "Cho hình chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA \\perp (ABCD), SA = a\\). Tính \\(d(B, (SCD))\\).",
        "Vì \\(AB \\parallel CD \\subset (SCD)\\) nên \\(d(B, (SCD)) = d(A, (SCD))\\). Kẻ \\(AK \\perp SD \\Rightarrow AK = \\frac{a\\sqrt{2}}{2}\\).",
      ],
      [
        "Ví dụ 4. Khoảng cách giữa hai đường thẳng chéo nhau bằng mặt phẳng song song",
        "Trong Ví dụ 3, tính \\(d(AB, SC)\\).",
        "Vì \\(AB \\parallel (SCD)\\) và \\(SC \\subset (SCD)\\) nên \\(d(AB, SC) = d(AB, (SCD)) = d(A, (SCD)) = \\frac{a\\sqrt{2}}{2}\\).",
      ],
      [
        "Ví dụ 5. Khoảng cách giữa hai cạnh đối chéo nhau hình lập phương",
        "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Tính \\(d(AA', BD)\\).",
        "Vì \\(AA' \\perp (ABCD)\\), kẻ \\(AO \\perp BD\\) (\\(O\\) là tâm đáy) thì \\(AO\\) là đoạn vuông góc chung. Vậy \\(d(AA', BD) = AO = \\frac{a\\sqrt{2}}{2}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA \\perp (ABCD), SA = a\\sqrt{3}\\). Tính \\(d(A, (SBC))\\).",
        "Kẻ \\(AH \\perp SB\\): \\(d = \\frac{SA \\cdot AB}{\\sqrt{SA^2 + AB^2}} = \\frac{a\\sqrt{3} \\cdot a}{2a} = \\frac{a\\sqrt{3}}{2}\\).",
      ],
      [
        "Bài tập 3",
        "Trong Bài tập 2, gọi \\(M\\) là trung điểm \\(SA\\). Tính \\(d(M, (SBC))\\).",
        "Vì \\(SM = \\frac{1}{2}SA\\) nên \\(d(M, (SBC)) = \\frac{1}{2} d(A, (SBC)) = \\frac{a\\sqrt{3}}{4}\\).",
      ],
      [
        "Bài tập 4",
        "Cho hình hộp chữ nhật \\(ABCD.A'B'C'D'\\) có \\(AB = 3, AD = 4, AA' = 5\\). Tính \\(d(A, (B'D'D))\\)? (Hoặc \\(d(A, (BDD'B'))\\)).",
        "\\(d(A, (BDD'B')) = d(A, BD) = \\frac{3 \\cdot 4}{5} = 2{,}4\\).",
      ],
      [
        "Bài tập 5",
        "Cho tứ diện đều \\(ABCD\\) cạnh \\(a\\). Tính khoảng cách giữa \\(AB\\) và \\(CD\\).",
        "Đoạn nối trung điểm \\(MN\\) của \\(AB, CD\\) là đoạn vuông góc chung: \\(MN = \\sqrt{\\left(\\frac{a\\sqrt{3}}{2}\\right)^2 - \\left(\\frac{a}{2}\\right)^2} = \\frac{a\\sqrt{2}}{2}\\).",
      ],
    ],
  },

  "g11-c7-l27": {
    methods: [
      [
        "Tính thể tích khối chóp, khối lăng trụ và khối chóp cụt đều",
        "Khối chóp: \\(V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h\\). Khối lăng trụ: \\(V = S_{\\text{đáy}} \\cdot h\\). Khối chóp cụt đều: \\(V = \\frac{1}{3}h(S_1 + S_2 + \\sqrt{S_1 S_2})\\).",
      ],
      [
        "Tỉ số thể tích khối tứ diện và ứng dụng tính khoảng cách",
        "Nếu \\(A' \\in SA, B' \\in SB, C' \\in SC\\) thì \\(\\frac{V_{S.A'B'C'}}{V_{S.ABC}} = \\frac{SA'}{SA} \\cdot \\frac{SB'}{SB} \\cdot \\frac{SC'}{SC}\\). Ngoài ra \\(d(M, (P)) = \\frac{3V_{M.ABC}}{S_{\\triangle ABC}}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Thể tích khối chóp tam giác có cạnh bên vuông góc đáy",
        "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC), SA = 2a\\), \\(\\triangle ABC\\) đều cạnh \\(a\\). Tính thể tích \\(V\\).",
        "\\(S_{ABC} = \\frac{a^2\\sqrt{3}}{4} \\Rightarrow V = \\frac{1}{3} \\cdot \\frac{a^2\\sqrt{3}}{4} \\cdot 2a = \\frac{a^3\\sqrt{3}}{6}\\).",
      ],
      [
        "Ví dụ 3. Thể tích khối lăng trụ đứng",
        "Cho lăng trụ đứng \\(ABC.A'B'C'\\) có đáy vuông tại \\(A\\), \\(AB = 3, AC = 4\\), đường chéo mặt bên \\(BC' = 13\\). Tính thể tích lăng trụ.",
        "\\(BC = 5 \\Rightarrow CC' = \\sqrt{13^2 - 5^2} = 12\\). \\(S_{ABC} = 6 \\Rightarrow V = 6 \\cdot 12 = 72\\).",
      ],
      [
        "Ví dụ 4. Thể tích khối chóp cụt tứ giác đều",
        "Tính thể tích khối chóp cụt tứ giác đều có cạnh đáy lớn \\(6\\), cạnh đáy nhỏ \\(3\\) và chiều cao \\(4\\).",
        "\\(S_1 = 36, S_2 = 9, \\sqrt{S_1 S_2} = 18\\). \\(V = \\frac{1}{3} \\cdot 4 (36 + 9 + 18) = 84\\).",
      ],
      [
        "Ví dụ 5. Dùng thể tích để tính khoảng cách",
        "Cho tứ diện \\(OABC\\) có \\(OA = 1, OB = 2, OC = 2\\) đôi một vuông góc. Tính \\(d(O, (ABC))\\).",
        "\\(V = \\frac{1}{6} \\cdot 1 \\cdot 2 \\cdot 2 = \\frac{2}{3}\\). Tam giác \\(ABC\\) có cạnh \\(\\sqrt{5}, \\sqrt{5}, 2\\sqrt{2}\\), cao \\(\\sqrt{3}\\), diện tích \\(S = \\sqrt{6}\\). Vậy \\(d = \\frac{3V}{S} = \\frac{2}{\\sqrt{6}} = \\frac{\\sqrt{6}}{3}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính thể tích khối chóp tứ giác đều cạnh đáy \\(a\\) và chiều cao \\(h = a\\sqrt{2}\\).",
        "\\(V = \\frac{1}{3} a^2 \\cdot a\\sqrt{2} = \\frac{a^3\\sqrt{2}}{3}\\).",
      ],
      [
        "Bài tập 3",
        "Tính thể tích khối tứ diện đều cạnh \\(a\\).",
        "\\(S = \\frac{a^2\\sqrt{3}}{4}, h = a\\sqrt{\\frac{2}{3}} \\Rightarrow V = \\frac{a^3\\sqrt{2}}{12}\\).",
      ],
      [
        "Bài tập 4",
        "Cho khối hộp chữ nhật có ba kích thước \\(3; 4; 5\\). Tính thể tích khối chóp \\(A.BCD'\\).",
        "\\(V_{A.BCD'} = \\frac{1}{6} V_{\\text{hộp}} = \\frac{60}{6} = 10\\).",
      ],
      [
        "Bài tập 5",
        "Khối chóp \\(S.ABC\\) có thể tích \\(V = 24\\). Gọi \\(M, N\\) là trung điểm \\(SB, SC\\). Tính thể tích khối chóp \\(S.AMN\\).",
        "\\(\\frac{V_{S.AMN}}{V_{S.ABC}} = 1 \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4} \\Rightarrow V_{S.AMN} = 6\\).",
      ],
    ],
  },

  "g11-c7-review": {
    methods: [
      [
        "Xác định nhanh chân đường cao của 4 dạng hình chóp quen thuộc",
        "(1) \\(SA \\perp\\) đáy \\(\\rightarrow\\) chân là \\(A\\); (2) Chóp đều / các cạnh bên bằng nhau \\(\\rightarrow\\) tâm đường tròn ngoại tiếp đáy; (3) Mặt bên vuông góc đáy \\(\\rightarrow\\) chân đường cao mặt bên lên giao tuyến; (4) Các mặt bên nghiêng đều với đáy \\(\\rightarrow\\) tâm nội tiếp đáy.",
      ],
      [
        "Kết hợp góc – khoảng cách – thể tích",
        "Dùng góc để tìm chiều cao \\(h\\) hoặc cạnh đáy, sau đó tính thể tích \\(V\\) và khoảng cách qua phương pháp 3 nét kẻ hoặc công thức thể tích.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Chóp có mặt bên vuông góc đáy",
        "Cho hình chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(\\triangle SAB\\) đều và \\((SAB) \\perp (ABCD)\\). Tính thể tích khối chóp.",
        "Chiều cao \\(SH = \\frac{a\\sqrt{3}}{2}\\), \\(S_{ABCD} = a^2 \\Rightarrow V = \\frac{a^3\\sqrt{3}}{6}\\).",
      ],
      [
        "Ví dụ 3. Thể tích chóp biết góc mặt bên và đáy",
        "Cho hình chóp tứ giác đều \\(S.ABCD\\) cạnh đáy \\(2a\\), mặt bên tạo với đáy góc \\(60^\\circ\\). Tính thể tích.",
        "\\(OM = a \\Rightarrow SO = a\\sqrt{3}\\). \\(V = \\frac{1}{3}(4a^2)(a\\sqrt{3}) = \\frac{4a^3\\sqrt{3}}{3}\\).",
      ],
      [
        "Ví dụ 4. Khoảng cách từ tâm đáy đến mặt bên chóp đều",
        "Trong Ví dụ 3, tính \\(d(O, (SBC))\\).",
        "Trong tam giác vuông \\(SOM\\) có \\(OM = a, \\widehat{SMO} = 60^\\circ\\): \\(d = OM \\sin 60^\\circ = \\frac{a\\sqrt{3}}{2}\\).",
      ],
      [
        "Ví dụ 5. Thể tích khối lăng trụ xiên",
        "Cho lăng trụ \\(ABC.A'B'C'\\) có đáy đều cạnh \\(a\\), cạnh bên \\(AA' = 2a\\) hợp với đáy góc \\(60^\\circ\\). Tính thể tích.",
        "\\(h = AA' \\sin 60^\\circ = a\\sqrt{3}\\). \\(V = \\frac{a^2\\sqrt{3}}{4} \\cdot a\\sqrt{3} = \\frac{3a^3}{4}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), \\(\\triangle ABC\\) vuông tại \\(B\\), \\(AB = a, BC = 2a, SC = 3a\\). Tính thể tích khối chóp.",
        "\\(AC = a\\sqrt{5} \\Rightarrow SA = \\sqrt{9a^2 - 5a^2} = 2a\\). \\(V = \\frac{1}{3} \\cdot a^2 \\cdot 2a = \\frac{2a^3}{3}\\).",
      ],
      [
        "Bài tập 3",
        "Tính góc giữa hai đường chéo \\(A'B\\) và \\(B'C\\) của hình lập phương.",
        "\\(B'C \\parallel A'D\\), \\(\\triangle A'BD\\) đều nên góc bằng \\(60^\\circ\\).",
      ],
      [
        "Bài tập 4",
        "Cho hình hộp đứng đáy hình thoi cạnh \\(a\\), góc nhọn \\(60^\\circ\\), chiều cao \\(2a\\). Tính thể tích.",
        "\\(S_{\\text{đáy}} = \\frac{a^2\\sqrt{3}}{2} \\Rightarrow V = a^3\\sqrt{3}\\).",
      ],
      [
        "Bài tập 5",
        "Nếu tăng tất cả các cạnh của một khối chóp lên gấp \\(3\\) lần thì thể tích tăng lên bao nhiêu lần?",
        "Tăng \\(3^3 = 27\\) lần.",
      ],
    ],
  },

  "g11-c8-l28": {
    methods: [
      [
        "Nhận diện biến cố hợp \\(A \\cup B\\), biến cố giao \\(AB\\) và biến cố xung khắc",
        "\"Ít nhất một trong hai xảy ra\" \\(\\rightarrow A \\cup B\\); \"cả hai cùng xảy ra\" \\(\\rightarrow AB\\); không thể cùng xảy ra (\\(AB = \\emptyset\\)) \\(\\rightarrow\\) xung khắc.",
      ],
      [
        "Kiểm tra tính độc lập của hai biến cố",
        "Hai biến cố \\(A, B\\) độc lập nếu việc xảy ra hay không xảy ra của biến cố này không ảnh hưởng đến xác suất của biến cố kia (tương đương \\(P(AB) = P(A)P(B)\\)).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Biểu diễn biến cố hợp, giao bằng tập hợp",
        "Gieo một con xúc xắc. Gọi \\(A\\): \"ra số chẵn\", \\(B\\): \"ra số lớn hơn 3\". Xác định \\(A \\cup B\\) và \\(AB\\).",
        "\\(A = \\{2;4;6\\}, B = \\{4;5;6\\}\\). Suy ra \\(A \\cup B = \\{2;4;5;6\\}\\), \\(AB = \\{4;6\\}\\).",
      ],
      [
        "Ví dụ 3. Kiểm tra hai biến cố độc lập",
        "Trong Ví dụ 2, xét xem \\(A\\) và \\(B\\) có độc lập không.",
        "\\(P(A) = \\frac{1}{2}, P(B) = \\frac{1}{2}, P(AB) = \\frac{2}{6} = \\frac{1}{3} \\neq \\frac{1}{4}\\). Vậy \\(A, B\\) không độc lập.",
      ],
      [
        "Ví dụ 4. Biến cố độc lập khi gieo 2 con xúc xắc",
        "Gieo 2 con xúc xắc. \\(A\\): \"con 1 ra mặt 6\", \\(B\\): \"con 2 ra mặt lẻ\". Chứng minh \\(A, B\\) độc lập.",
        "\\(P(A) = \\frac{1}{6}, P(B) = \\frac{1}{2}, P(AB) = \\frac{3}{36} = \\frac{1}{12} = P(A)P(B)\\). Vậy \\(A, B\\) độc lập.",
      ],
      [
        "Ví dụ 5. Phân biệt xung khắc và độc lập",
        "Cho \\(P(A) = 0{,}3, P(B) = 0{,}4\\) và \\(A, B\\) xung khắc. Hỏi \\(A, B\\) có độc lập không?",
        "Vì xung khắc nên \\(P(AB) = 0 \\neq 0{,}3 \\times 0{,}4 = 0{,}12\\). Vậy hai biến cố có xác suất dương mà xung khắc thì KHÔNG độc lập.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Rút ngẫu nhiên 1 thẻ từ 1 đến 12. \\(A\\): \"chia hết cho 2\", \\(B\\): \"chia hết cho 3\". Kiểm tra \\(A, B\\) có độc lập không.",
        "\\(P(A) = \\frac{1}{2}, P(B) = \\frac{1}{3}, P(AB) = \\frac{2}{12} = \\frac{1}{6} = P(A)P(B) \\Rightarrow\\) độc lập.",
      ],
      [
        "Bài tập 3",
        "Gieo một con xúc xắc. Nêu một cặp biến cố xung khắc nhưng không đối nhau.",
        "Ví dụ: \\(A = \\{1\\}\\) và \\(B = \\{2\\}\\) có \\(AB = \\emptyset\\) nhưng \\(A \\cup B \\neq \\Omega\\).",
      ],
      [
        "Bài tập 4",
        "Bắn 2 viên đạn độc lập. Gọi \\(A_1, A_2\\) là biến cố viên 1, viên 2 trúng đích. Diễn đạt biến cố \"đúng 1 viên trúng đích\" theo \\(A_1, A_2\\).",
        "\\(A_1 \\overline{A_2} \\cup \\overline{A_1} A_2\\).",
      ],
      [
        "Bài tập 5",
        "Nếu \\(A\\) và \\(B\\) độc lập thì \\(\\overline{A}\\) và \\(B\\) có độc lập không?",
        "Có, \\(\\overline{A}\\) và \\(B\\) cũng độc lập với nhau.",
      ],
    ],
  },

  "g11-c8-l29": {
    methods: [
      [
        "Áp dụng quy tắc cộng xác suất cho hai biến cố xung khắc",
        "Nếu \\(A, B\\) xung khắc (\\(AB = \\emptyset\\)): \\(P(A \\cup B) = P(A) + P(B)\\).",
      ],
      [
        "Áp dụng công thức cộng mở rộng cho hai biến cố bất kì",
        "\\(P(A \\cup B) = P(A) + P(B) - P(AB)\\). Thường dùng kèm sơ đồ Ven hoặc tìm \\(P(AB)\\) khi biết \\(P(A \\cup B)\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Công thức cộng hai biến cố xung khắc",
        "Hộp có 5 bi đỏ, 4 bi xanh, 3 bi vàng. Lấy 2 bi. Tính xác suất 2 bi cùng màu.",
        "Ba biến cố 2 đỏ, 2 xanh, 2 vàng xung khắc: \\(P = \\frac{C_5^2 + C_4^2 + C_3^2}{C_{12}^2} = \\frac{10 + 6 + 3}{66} = \\frac{19}{66}\\).",
      ],
      [
        "Ví dụ 3. Công thức cộng mở rộng chọn số chia hết",
        "Chọn ngẫu nhiên một số từ 1 đến 30. Tính xác suất số đó chia hết cho 2 hoặc cho 5.",
        "\\(P(A) = \\frac{15}{30}, P(B) = \\frac{6}{30}, P(AB) = \\frac{3}{30}\\). Vậy \\(P(A \\cup B) = \\frac{15 + 6 - 3}{30} = \\frac{3}{5}\\).",
      ],
      [
        "Ví dụ 4. Tìm xác suất biến cố giao từ biến cố hợp",
        "Một lớp có \\(60\\%\\) thích Toán, \\(50\\%\\) thích Anh và \\(80\\%\\) thích ít nhất một trong hai môn. Tính xác suất chọn 1 bạn thích cả hai môn.",
        "\\(P(AB) = P(A) + P(B) - P(A \\cup B) = 0{,}6 + 0{,}5 - 0{,}8 = 0{,}3\\).",
      ],
      [
        "Ví dụ 5. Xác suất không thích môn nào",
        "Trong Ví dụ 4, tính xác suất chọn được học sinh chỉ thích đúng một môn.",
        "\\(P = P(A \\cup B) - P(AB) = 0{,}8 - 0{,}3 = 0{,}5\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Rút 1 lá bài từ bộ 52 lá. Tính xác suất rút được lá Át hoặc lá chất Cơ.",
        "\\(P = \\frac{4}{52} + \\frac{13}{52} - \\frac{1}{52} = \\frac{16}{52} = \\frac{4}{13}\\).",
      ],
      [
        "Bài tập 3",
        "Cho \\(P(A) = 0{,}4, P(B) = 0{,}5, P(AB) = 0{,}2\\). Tính \\(P(A \\cup B)\\).",
        "\\(0{,}4 + 0{,}5 - 0{,}2 = 0{,}7\\).",
      ],
      [
        "Bài tập 4",
        "Gieo một con xúc xắc. Tính xác suất ra mặt chia hết cho 2 hoặc cho 3.",
        "\\(P = \\frac{3}{6} + \\frac{2}{6} - \\frac{1}{6} = \\frac{2}{3}\\).",
      ],
      [
        "Bài tập 5",
        "Hộp có 6 thẻ đỏ, 4 thẻ trắng. Rút ngẫu nhiên 3 thẻ. Tính xác suất rút được ít nhất 2 thẻ đỏ.",
        "TH 2 đỏ 1 trắng + TH 3 đỏ: \\(\\frac{C_6^2 C_4^1 + C_6^3}{C_{10}^3} = \\frac{60 + 20}{120} = \\frac{2}{3}\\).",
      ],
    ],
  },

  "g11-c8-l30": {
    methods: [
      [
        "Quy tắc nhân xác suất cho hai (hoặc nhiều) biến cố độc lập",
        "Nếu \\(A, B\\) độc lập thì \\(P(AB) = P(A) \\cdot P(B)\\), đồng thời các cặp \\((A, \\overline{B}), (\\overline{A}, B), (\\overline{A}, \\overline{B})\\) cũng độc lập.",
      ],
      [
        "Tính xác suất \"có ít nhất một biến cố xảy ra\" nhờ biến cố đối",
        "\\(P(A \\cup B) = 1 - P(\\overline{A}\\,\\overline{B}) = 1 - (1 - P(A))(1 - P(B))\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Hai xạ thủ bắn độc lập",
        "Xạ thủ A bắn trúng với xác suất \\(0{,}8\\), xạ thủ B với xác suất \\(0{,}7\\). Tính xác suất để đúng một người bắn trúng.",
        "\\(P = P(A\\overline{B}) + P(\\overline{A}B) = 0{,}8(0{,}3) + 0{,}2(0{,}7) = 0{,}24 + 0{,}14 = 0{,}38\\).",
      ],
      [
        "Ví dụ 3. Hệ thống dự phòng hoạt động",
        "Hai máy bơm hoạt động độc lập, xác suất hỏng trong ngày lần lượt là \\(0{,}1\\) và \\(0{,}2\\). Tính xác suất hệ thống có ít nhất 1 máy hoạt động tốt.",
        "Xác suất cả hai cùng hỏng là \\(0{,}1 \\times 0{,}2 = 0{,}02\\). Suy ra xác suất ít nhất 1 máy tốt là \\(1 - 0{,}02 = 0{,}98\\).",
      ],
      [
        "Ví dụ 4. Hai bạn thi đỗ độc lập",
        "Xác suất An đỗ là \\(0{,}9\\), Bình đỗ là \\(0{,}85\\). Tính xác suất cả hai cùng đỗ và xác suất cả hai cùng trượt.",
        "Cùng đỗ: \\(0{,}9 \\times 0{,}85 = 0{,}765\\). Cùng trượt: \\(0{,}1 \\times 0{,}15 = 0{,}015\\).",
      ],
      [
        "Ví dụ 5. Ba đèn tín hiệu độc lập",
        "Xác suất gặp đèn xanh ở 3 ngã tư độc lập lần lượt là \\(0{,}5; 0{,}6; 0{,}8\\). Tính xác suất đi qua cả 3 ngã tư đều gặp đèn xanh.",
        "\\(P = 0{,}5 \\times 0{,}6 \\times 0{,}8 = 0{,}24\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(A, B\\) độc lập với \\(P(A) = 0{,}6, P(B) = 0{,}5\\). Tính \\(P(A \\cup B)\\).",
        "\\(0{,}6 + 0{,}5 - 0{,}6(0{,}5) = 0{,}8\\).",
      ],
      [
        "Bài tập 3",
        "Gieo một đồng xu 3 lần liên tiếp. Tính xác suất cả 3 lần đều ra mặt sấp.",
        "\\((0{,}5)^3 = \\frac{1}{8}\\).",
      ],
      [
        "Bài tập 4",
        "Một cầu thủ sút phạt đền 2 quả độc lập, xác suất vào mỗi quả là \\(0{,}7\\). Tính xác suất ghi ít nhất 1 bàn.",
        "\\(1 - (0{,}3)^2 = 0{,}91\\).",
      ],
      [
        "Bài tập 5",
        "Hai hộp bi: hộp I có 3 đỏ 2 xanh, hộp II có 4 đỏ 1 xanh. Lấy mỗi hộp 1 bi. Tính xác suất lấy được 2 bi khác màu.",
        "\\(\\frac{3}{5}\\cdot\\frac{1}{5} + \\frac{2}{5}\\cdot\\frac{4}{5} = \\frac{11}{25} = 0{,}44\\).",
      ],
    ],
  },

  "g11-c8-review": {
    methods: [
      [
        "Phân tách biến cố phức hợp thành hợp các biến cố xung khắc của các giao độc lập",
        "Đặt tên rõ ràng các biến cố sơ cấp \\(A, B, C\\), viết biến cố cần tính dưới dạng hợp rời nhau (dùng cộng) của các tích biến cố độc lập (dùng nhân).",
      ],
      [
        "Dùng biến cố đối để tránh tính nhiều trường hợp",
        "Với cụm từ \"ít nhất 1\", \"không quá \\(n-1\\)\", luôn ưu tiên tính \\(1 - P(\\overline{X})\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Ba người giải bài toán độc lập",
        "Ba học sinh giải bài độc lập với xác suất giải được lần lượt \\(0{,}5; 0{,}6; 0{,}8\\). Tính xác suất bài toán được giải.",
        "\\(P = 1 - (0{,}5)(0{,}4)(0{,}2) = 1 - 0{,}04 = 0{,}96\\).",
      ],
      [
        "Ví dụ 3. Tìm xác suất từ phương trình biến cố hợp",
        "Hai biến cố độc lập \\(A, B\\) có \\(P(A) = 0{,}4\\) và \\(P(A \\cup B) = 0{,}7\\). Tính \\(P(B)\\).",
        "\\(0{,}4 + P(B) - 0{,}4 P(B) = 0{,}7 \\Leftrightarrow 0{,}6 P(B) = 0{,}3 \\Leftrightarrow P(B) = 0{,}5\\).",
      ],
      [
        "Ví dụ 4. Hai máy sản xuất sản phẩm",
        "Máy I có tỉ lệ chính phẩm \\(0{,}95\\), máy II là \\(0{,}9\\). Lấy mỗi máy 1 sản phẩm. Tính xác suất có đúng 1 phế phẩm.",
        "\\(0{,}95(0{,}1) + 0{,}05(0{,}9) = 0{,}095 + 0{,}045 = 0{,}14\\).",
      ],
      [
        "Ví dụ 5. Đề thi trắc nghiệm đoán ngẫu nhiên",
        "Đoán ngẫu nhiên 3 câu trắc nghiệm 4 phương án (chỉ 1 đúng). Tính xác suất đúng ít nhất 1 câu.",
        "\\(P = 1 - \\left(\\frac{3}{4}\\right)^3 = 1 - \\frac{27}{64} = \\frac{37}{64}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Hai xạ thủ bắn độc lập, xác suất trúng là \\(0{,}7\\) và \\(0{,}8\\). Tính xác suất có ít nhất một viên trúng.",
        "\\(1 - (0{,}3)(0{,}2) = 0{,}94\\).",
      ],
      [
        "Bài tập 3",
        "Hộp I (2 đỏ, 3 trắng), hộp II (3 đỏ, 2 trắng). Lấy mỗi hộp 1 bi. Tính xác suất cả 2 cùng màu.",
        "\\(\\frac{2}{5}\\cdot\\frac{3}{5} + \\frac{3}{5}\\cdot\\frac{2}{5} = \\frac{12}{25}\\).",
      ],
      [
        "Bài tập 4",
        "Một hệ thống nối tiếp 3 linh kiện độc lập, mỗi linh kiện hoạt động tốt với xác suất \\(0{,}9\\). Tính xác suất hệ thống hoạt động tốt.",
        "\\(0{,}9^3 = 0{,}729\\).",
      ],
      [
        "Bài tập 5",
        "Cho \\(P(A) = 0{,}3, P(B) = 0{,}6\\), \\(A\\) và \\(B\\) độc lập. Tính \\(P(\\overline{A} B)\\).",
        "\\(0{,}7 \\times 0{,}6 = 0{,}42\\).",
      ],
    ],
  },

  "g11-c9-l31": {
    methods: [
      [
        "Tính đạo hàm tại điểm \\(x_0\\) bằng định nghĩa",
        "Lập tỉ số \\(\\frac{f(x) - f(x_0)}{x - x_0}\\) (hoặc \\(\\frac{\\Delta y}{\\Delta x}\\)), rút gọn nhân tử \\((x - x_0)\\) rồi lấy giới hạn khi \\(x \\to x_0\\).",
      ],
      [
        "Viết phương trình tiếp tuyến tại điểm \\(M_0(x_0; y_0)\\) và ý nghĩa vật lí",
        "Tiếp tuyến tại \\(M_0(x_0; y_0)\\): \\(y = f'(x_0)(x - x_0) + y_0\\). Vận tốc tức thời \\(v(t) = s'(t)\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính đạo hàm bằng định nghĩa",
        "Dùng định nghĩa tính đạo hàm của \\(f(x) = x^2 + 2x\\) tại \\(x_0 = 1\\).",
        "\\(f'(1) = \\lim_{x \\to 1} \\frac{(x^2+2x) - 3}{x - 1} = \\lim_{x \\to 1} \\frac{(x-1)(x+3)}{x - 1} = 4\\).",
      ],
      [
        "Ví dụ 3. Phương trình tiếp tuyến tại một điểm",
        "Viết phương trình tiếp tuyến của đồ thị \\(y = x^2 - 3x + 2\\) tại điểm có hoành độ \\(x_0 = 2\\).",
        "\\(y_0 = 0\\), \\(y' = 2x - 3 \\Rightarrow y'(2) = 1\\). Tiếp tuyến: \\(y = 1(x - 2) + 0 \\Leftrightarrow y = x - 2\\).",
      ],
      [
        "Ví dụ 4. Tiếp tuyến biết hệ số góc",
        "Viết phương trình tiếp tuyến của \\(y = x^2\\) biết tiếp tuyến song song với đường thẳng \\(y = 4x - 5\\).",
        "\\(f'(x_0) = 2x_0 = 4 \\Rightarrow x_0 = 2, y_0 = 4\\). Tiếp tuyến: \\(y = 4(x - 2) + 4 = 4x - 4\\).",
      ],
      [
        "Ví dụ 5. Vận tốc tức thời của vật rơi tự do",
        "Vật chuyển động theo phương trình \\(s(t) = 4{,}9t^2\\) (m). Tính vận tốc tức thời tại \\(t = 3\\text{ s}\\).",
        "\\(v(t) = s'(t) = 9{,}8t \\Rightarrow v(3) = 29{,}4\\text{ m/s}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Dùng định nghĩa tính đạo hàm của \\(f(x) = \\frac{1}{x}\\) tại \\(x_0 = 2\\).",
        "\\(\\lim_{x \\to 2} \\frac{\\frac{1}{x} - \\frac{1}{2}}{x - 2} = \\lim_{x \\to 2} \\frac{-1}{2x} = -\\frac{1}{4}\\).",
      ],
      [
        "Bài tập 3",
        "Viết phương trình tiếp tuyến của đồ thị \\(y = x^3\\) tại điểm \\(M(1; 1)\\).",
        "\\(y'(1) = 3 \\Rightarrow y = 3(x - 1) + 1 = 3x - 2\\).",
      ],
      [
        "Bài tập 4",
        "Tính hệ số góc tiếp tuyến của \\(y = \\sqrt{x}\\) tại \\(x_0 = 4\\).",
        "\\(y'(4) = \\frac{1}{2\\sqrt{4}} = \\frac{1}{4}\\).",
      ],
      [
        "Bài tập 5",
        "Phương trình chuyển động \\(s(t) = t^3 - 3t^2 + 5t\\) (m). Tính vận tốc tại \\(t = 2\\text{ s}\\).",
        "\\(v(t) = 3t^2 - 6t + 5 \\Rightarrow v(2) = 5\\text{ m/s}\\).",
      ],
    ],
  },

  "g11-c9-l32": {
    methods: [
      [
        "Thuộc bảng đạo hàm cơ bản và 4 quy tắc tổng, hiệu, tích, thương",
        "\\((uv)' = u'v + uv'\\); \\(\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}\\); đặc biệt \\(\\left(\\frac{ax+b}{cx+d}\\right)' = \\frac{ad - bc}{(cx+d)^2}\\).",
      ],
      [
        "Quy tắc đạo hàm hàm hợp",
        "\\([f(u(x))]' = f'(u) \\cdot u'(x)\\). Luôn nhân thêm \\(u'(x)\\) khi biểu thức bên trong không phải biến \\(x\\) đơn thuần (ví dụ \\((\\sin u)' = u'\\cos u\\), \\((e^u)' = u'e^u\\), \\((\\ln u)' = \\frac{u'}{u}\\)).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Đạo hàm thương bậc nhất trên bậc nhất",
        "Tính đạo hàm của \\(y = \\frac{2x - 1}{x + 3}\\).",
        "\\(y' = \\frac{2(3) - (-1)(1)}{(x + 3)^2} = \\frac{7}{(x + 3)^2}\\).",
      ],
      [
        "Ví dụ 3. Đạo hàm hàm hợp lượng giác và căn thức",
        "Tính đạo hàm của \\(y = \\sin(3x - 1) + \\sqrt{x^2 + 1}\\).",
        "\\(y' = 3\\cos(3x - 1) + \\frac{2x}{2\\sqrt{x^2 + 1}} = 3\\cos(3x - 1) + \\frac{x}{\\sqrt{x^2 + 1}}\\).",
      ],
      [
        "Ví dụ 4. Đạo hàm hàm mũ và lôgarit",
        "Tính đạo hàm của \\(y = e^{2x} + \\ln(x^2 + 4)\\).",
        "\\(y' = 2e^{2x} + \\frac{2x}{x^2 + 4}\\).",
      ],
      [
        "Ví dụ 5. Đạo hàm tích hai hàm",
        "Tính đạo hàm của \\(y = x^2 \\cdot 2^x\\).",
        "\\(y' = 2x \\cdot 2^x + x^2 \\cdot 2^x \\ln 2 = x \\cdot 2^x (2 + x\\ln 2)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính đạo hàm của \\(y = (2x + 1)^5\\).",
        "\\(y' = 5(2x + 1)^4 \\cdot 2 = 10(2x + 1)^4\\).",
      ],
      [
        "Bài tập 3",
        "Tính đạo hàm của \\(y = \\cos^2 x\\).",
        "\\(y' = 2\\cos x(-\\sin x) = -\\sin 2x\\).",
      ],
      [
        "Bài tập 4",
        "Giải bất phương trình \\(y' > 0\\) với \\(y = x^3 - 3x^2 - 9x + 1\\).",
        "\\(y' = 3x^2 - 6x - 9 > 0 \\Leftrightarrow x < -1\\) hoặc \\(x > 3\\).",
      ],
      [
        "Bài tập 5",
        "Tính đạo hàm của \\(y = \\log_3(2x + 1)\\).",
        "\\(y' = \\frac{2}{(2x + 1)\\ln 3}\\).",
      ],
    ],
  },

  "g11-c9-l33": {
    methods: [
      [
        "Tính đạo hàm cấp hai \\(y'' = (y')'\\)",
        "Tính và rút gọn tối đa \\(y'\\) trước khi đạo hàm lần thứ hai để tránh biểu thức cồng kềnh.",
      ],
      [
        "Ý nghĩa cơ học của đạo hàm cấp hai (gia tốc tức thời)",
        "Gia tốc tức thời tại thời điểm \\(t\\) là \\(a(t) = v'(t) = s''(t)\\). Ứng dụng trong dao động điều hòa \\(x''(t) = -\\omega^2 x(t)\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Đạo hàm cấp hai của hàm lượng giác",
        "Tính \\(y''\\) của hàm số \\(y = \\sin 2x\\).",
        "\\(y' = 2\\cos 2x \\Rightarrow y'' = -4\\sin 2x\\).",
      ],
      [
        "Ví dụ 3. Đạo hàm cấp hai của hàm phân thức",
        "Tính \\(y''\\) của \\(y = \\frac{1}{x - 1}\\).",
        "\\(y' = -\\frac{1}{(x - 1)^2} \\Rightarrow y'' = \\frac{2}{(x - 1)^3}\\).",
      ],
      [
        "Ví dụ 4. Tính gia tốc của chuyển động",
        "Phương trình chuyển động \\(s(t) = t^3 - 6t^2 + 9t\\) (m). Tìm thời điểm vật có gia tốc bằng \\(0\\).",
        "\\(v(t) = 3t^2 - 12t + 9\\); \\(a(t) = 6t - 12 = 0 \\Leftrightarrow t = 2\\text{ s}\\).",
      ],
      [
        "Ví dụ 5. Chứng minh hệ thức đạo hàm cấp hai",
        "Cho \\(y = e^{2x}\\). Chứng minh \\(y'' - 4y = 0\\).",
        "\\(y' = 2e^{2x}, y'' = 4e^{2x} \\Rightarrow y'' - 4y = 4e^{2x} - 4e^{2x} = 0\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính \\(y''(1)\\) với \\(y = x^4 - 2x^3 + 5x\\).",
        "\\(y'' = 12x^2 - 12x \\Rightarrow y''(1) = 0\\).",
      ],
      [
        "Bài tập 3",
        "Tính \\(y''\\) của hàm số \\(y = \\ln(2x + 1)\\).",
        "\\(y' = \\frac{2}{2x+1} \\Rightarrow y'' = -\\frac{4}{(2x+1)^2}\\).",
      ],
      [
        "Bài tập 4",
        "Vật dao động điều hòa \\(x(t) = 4\\cos(2t)\\) (cm). Tính gia tốc tại \\(t = \\frac{\\pi}{6}\\).",
        "\\(a(t) = x''(t) = -16\\cos(2t) \\Rightarrow a\\left(\\frac{\\pi}{6}\\right) = -16\\cos\\frac{\\pi}{3} = -8\\text{ cm/s}^2\\).",
      ],
      [
        "Bài tập 5",
        "Tính \\(y''\\) của \\(y = x e^x\\).",
        "\\(y' = (x + 1)e^x \\Rightarrow y'' = (x + 2)e^x\\).",
      ],
    ],
  },

  "g11-c9-review": {
    methods: [
      [
        "Giải phương trình tiếp tuyến tổng quát",
        "Dạng 1 (tại điểm): thay thẳng công thức. Dạng 2 (biết hệ số góc \\(k\\)): giải \\(f'(x_0) = k\\) tìm \\(x_0\\). Chú ý loại tiếp tuyến trùng với đường thẳng đã cho nếu yêu cầu song song.",
      ],
      [
        "Kết hợp đạo hàm hàm hợp với giải phương trình/bất phương trình",
        "Tính \\(y'\\), đặt nhân tử chung hoặc quy đồng tử mẫu rồi lập bảng xét dấu giải \\(y' = 0, y' > 0\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tiếp tuyến vuông góc với một đường thẳng",
        "Viết phương trình tiếp tuyến của \\(y = \\frac{x + 1}{x - 1}\\) biết tiếp tuyến vuông góc với \\(d: y = \\frac{1}{2}x + 3\\).",
        "Hệ số góc tiếp tuyến \\(k = -2\\). \\(y' = \\frac{-2}{(x-1)^2} = -2 \\Leftrightarrow (x-1)^2 = 1 \\Rightarrow x_0 = 2\\) (\\(y_0 = 3\\)) hoặc \\(x_0 = 0\\) (\\(y_0 = -1\\)). Tiếp tuyến: \\(y = -2x + 7\\) và \\(y = -2x - 1\\).",
      ],
      [
        "Ví dụ 3. Đạo hàm hàm mũ – lượng giác kết hợp",
        "Tính đạo hàm của \\(y = e^{\\sin x}\\).",
        "\\(y' = (\\sin x)' e^{\\sin x} = \\cos x \\cdot e^{\\sin x}\\).",
      ],
      [
        "Ví dụ 4. Tìm thời điểm vận tốc nhỏ nhất",
        "Chuyển động có \\(s(t) = \\frac{1}{3}t^3 - 2t^2 + 5t\\). Tìm vận tốc nhỏ nhất của vật.",
        "\\(v(t) = t^2 - 4t + 5 = (t - 2)^2 + 1 \\ge 1\\). Vậy \\(v_{\\min} = 1\\text{ m/s}\\) tại \\(t = 2\\text{ s}\\).",
      ],
      [
        "Ví dụ 5. Giải phương trình \\(y' = 0\\) với hàm lôgarit",
        "Giải phương trình \\(f'(x) = 0\\) với \\(f(x) = x^2 - 2\\ln x\\) (\\(x > 0\\)).",
        "\\(f'(x) = 2x - \\frac{2}{x} = 0 \\Leftrightarrow x^2 = 1 \\Rightarrow x = 1\\) (vì \\(x > 0\\)).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính đạo hàm của \\(y = \\tan 2x\\).",
        "\\(y' = \\frac{2}{\\cos^2 2x}\\).",
      ],
      [
        "Bài tập 3",
        "Viết phương trình tiếp tuyến của \\(y = x^3 - 3x\\) tại điểm có tung độ \\(y_0 = 0\\) và \\(x_0 > 0\\).",
        "\\(x_0 = \\sqrt{3}\\), \\(y'(\\sqrt{3}) = 6 \\Rightarrow y = 6x - 6\\sqrt{3}\\).",
      ],
      [
        "Bài tập 4",
        "Tính đạo hàm cấp hai của \\(y = \\cos 3x\\).",
        "\\(y'' = -9\\cos 3x\\).",
      ],
      [
        "Bài tập 5",
        "Tìm \\(m\\) để \\(y' \\ge 0\\) với mọi \\(x \\in \\mathbb{R}\\) biết \\(y = \\frac{1}{3}x^3 - mx^2 + 4x + 1\\).",
        "\\(y' = x^2 - 2mx + 4 \\ge 0\\ \\forall x \\Leftrightarrow \\Delta' = m^2 - 4 \\le 0 \\Leftrightarrow -2 \\le m \\le 2\\).",
      ],
    ],
  },

  "g11-hdtn-2-l1": {
    methods: [
      [
        "Xây dựng và giải bài toán mô hình mũ – lôgarit thực tiễn",
        "Dùng \\(P(t) = P_0 e^{rt}\\) cho tăng trưởng dân số/vi khuẩn, \\(T(t) = T_m + (T_0 - T_m)e^{-kt}\\) cho định luật nguội Newton, \\(M = \\log\\frac{A}{A_0}\\) cho độ lớn động đất Richter và \\(L = 10\\log\\frac{I}{I_0}\\) cho cường độ âm (dB).",
      ],
      [
        "Tìm hằng số mô hình từ số liệu thực nghiệm",
        "Thay mốc thời gian \\(t_1\\) vào mô hình để tính hằng số \\(k\\) bằng \\(\\ln\\), sau đó dự báo giá trị tại thời điểm \\(t_2\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Định luật nguội của Newton",
        "Cốc nước sôi \\(100^\\circ\\text{C}\\) đặt trong phòng \\(20^\\circ\\text{C}\\). Sau 5 phút còn \\(60^\\circ\\text{C}\\). Hỏi sau 10 phút nhiệt độ là bao nhiêu?",
        "\\(T(t) = 20 + 80e^{-kt}\\). \\(T(5) = 60 \\Rightarrow e^{-5k} = \\frac{1}{2}\\). Khi đó \\(T(10) = 20 + 80(e^{-5k})^2 = 20 + 80\\left(\\frac{1}{4}\\right) = 40^\\circ\\text{C}\\).",
      ],
      [
        "Ví dụ 3. So sánh cường độ âm thanh (dB)",
        "Âm thanh thứ nhất có mức \\(80\\text{ dB}\\), âm thanh thứ hai có mức \\(60\\text{ dB}\\). Cường độ âm thứ nhất gấp bao nhiêu lần âm thứ hai?",
        "\\(L_1 - L_2 = 10\\log\\frac{I_1}{I_2} = 20 \\Leftrightarrow \\log\\frac{I_1}{I_2} = 2 \\Leftrightarrow \\frac{I_1}{I_2} = 100\\) lần.",
      ],
      [
        "Ví dụ 4. Thang độ Richter động đất",
        "Trận động đất 7 độ Richter có biên độ địa chấn gấp bao nhiêu lần trận 5 độ Richter?",
        "\\(M_1 - M_2 = \\log\\frac{A_1}{A_2} = 2 \\Rightarrow A_1 = 100 A_2\\).",
      ],
      [
        "Ví dụ 5. Định tuổi mẫu khảo cổ bằng Carbon-14",
        "Chu kì bán rã của \\(^{14}\\text{C}\\) là \\(5730\\) năm. Mẫu gỗ còn lại \\(12{,}5\\%\\) lượng \\(^{14}\\text{C}\\) ban đầu. Tính tuổi mẫu gỗ.",
        "\\(2^{-t/5730} = \\frac{1}{8} = 2^{-3} \\Rightarrow t = 3 \\times 5730 = 17\\,190\\) năm.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Dân số một thành phố là 2 triệu, tăng trưởng \\(2\\%\\)/năm theo \\(P(t) = P_0 e^{0{,}02t}\\). Sau bao nhiêu năm dân số đạt 3 triệu?",
        "\\(t = \\frac{\\ln(1{,}5)}{0{,}02} \\approx 20{,}3\\) năm.",
      ],
      [
        "Bài tập 3",
        "Mức cường độ âm tăng thêm \\(10\\text{ dB}\\) thì cường độ âm \\(I\\) tăng gấp mấy lần?",
        "Tăng gấp \\(10\\) lần.",
      ],
      [
        "Bài tập 4",
        "Dung dịch A có \\(\\text{pH} = 3\\), dung dịch B có \\(\\text{pH} = 5\\). Nồng độ \\([H^+]\\) của A gấp bao nhiêu lần B?",
        "\\(\\frac{10^{-3}}{10^{-5}} = 100\\) lần.",
      ],
      [
        "Bài tập 5",
        "Lượng thuốc trong máu giảm một nửa sau mỗi 4 giờ. Sau 12 giờ còn lại bao nhiêu phần trăm?",
        "\\(\\left(\\frac{1}{2}\\right)^3 = 12{,}5\\%\\).",
      ],
    ],
  },

  "g11-hdtn-2-l2": {
    methods: [
      [
        "Tính thể tích, diện tích xung quanh mô hình hình khối thực tế",
        "Phân tích vật thể thực tế thành các khối lăng trụ, hình chóp, hình chóp cụt đều; đo kích thước trực tiếp rồi tính diện tích vật liệu (diện tích bề mặt) và dung tích (thể tích).",
      ],
      [
        "Tính góc nghiêng mái nhà và độ dốc bằng góc nhị diện",
        "Áp dụng \\(\\tan\\alpha = \\frac{h}{d}\\) với \\(h\\) là chiều cao mái và \\(d\\) là khoảng cách ngang từ đỉnh mái đến mép tường.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính diện tích bạt làm lều chóp tứ giác đều",
        "Lều hình chóp tứ giác đều cạnh đáy \\(4\\text{ m}\\), trung đoạn (chiều cao mặt bên) \\(3\\text{ m}\\). Tính diện tích vải bạt xung quanh.",
        "4 tam giác cân đáy 4, cao 3: \\(S_{xq} = 4 \\cdot \\frac{1}{2} \\cdot 4 \\cdot 3 = 24\\text{ m}^2\\).",
      ],
      [
        "Ví dụ 3. Thể tích chậu cây hình chóp cụt vuông",
        "Chậu cây dạng chóp cụt tứ giác đều đáy dưới cạnh \\(20\\text{ cm}\\), miệng trên cạnh \\(30\\text{ cm}\\), cao \\(24\\text{ cm}\\). Tính thể tích chậu (lít).",
        "\\(V = \\frac{1}{3} \\cdot 24 (400 + 900 + 600) = 15\\,200\\text{ cm}^3 = 15{,}2\\) lít.",
      ],
      [
        "Ví dụ 4. Tính độ nghiêng mái nhà",
        "Mái nhà đối xứng rộng \\(8\\text{ m}\\), đỉnh mái cao hơn trần \\(2\\text{ m}\\). Tính góc nghiêng của mái so với mặt trần.",
        "\\(\\tan\\alpha = \\frac{2}{4} = 0{,}5 \\Rightarrow \\alpha \\approx 26^\\circ 34'\\).",
      ],
      [
        "Ví dụ 5. Thể tích bể cá lăng trụ lục giác đều",
        "Bể cá lăng trụ lục giác đều cạnh đáy \\(2\\text{ dm}\\), chiều cao \\(5\\text{ dm}\\). Tính dung tích bể.",
        "\\(S_{\\text{đáy}} = 6 \\cdot \\frac{2^2\\sqrt{3}}{4} = 6\\sqrt{3}\\text{ dm}^2 \\Rightarrow V = 30\\sqrt{3} \\approx 51{,}96\\) lít.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Hộp đèn hình lăng trụ đứng tam giác đều cạnh đáy \\(10\\text{ cm}\\), cao \\(20\\text{ cm}\\). Tính diện tích xung quanh.",
        "\\(S_{xq} = 3 \\times 10 \\times 20 = 600\\text{ cm}^2\\).",
      ],
      [
        "Bài tập 3",
        "Kim tự tháp mô hình chóp tứ giác đều cạnh đáy \\(6\\text{ cm}\\), chiều cao \\(4\\text{ cm}\\). Tính chiều cao mặt bên (trung đoạn).",
        "\\(d = \\sqrt{4^2 + 3^2} = 5\\text{ cm}\\).",
      ],
      [
        "Bài tập 4",
        "Tính thể tích kim tự tháp mô hình ở Bài tập 3.",
        "\\(V = \\frac{1}{3} \\cdot 36 \\cdot 4 = 48\\text{ cm}^3\\).",
      ],
      [
        "Bài tập 5",
        "Đế tượng đài hình chóp cụt đều đáy lớn \\(4\\text{ m}^2\\), đáy nhỏ \\(1\\text{ m}^2\\), cao \\(1{,}5\\text{ m}\\). Tính thể tích bê tông.",
        "\\(V = \\frac{1}{3} \\cdot 1{,}5 (4 + 1 + 2) = 3{,}5\\text{ m}^3\\).",
      ],
    ],
  },

  "g11-final-review": {
    methods: [
      [
        "Tổng ôn Đại số & Giải tích 11",
        "Nắm chắc 5 mảng cốt lõi: Phương trình lượng giác; CSC – CSN; Giới hạn & Liên tục; Mũ – Lôgarit; Quy tắc đạo hàm và tiếp tuyến.",
      ],
      [
        "Tổng ôn Hình học không gian & Xác suất 11",
        "Chứng minh vuông góc, tính góc đường–mặt / nhị diện, khoảng cách (3 nét kẻ), thể tích chóp – lăng trụ; quy tắc cộng và nhân xác suất.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tổng hợp Giới hạn & Liên tục",
        "Tính \\(\\lim_{x \\to 3} \\frac{\\sqrt{x + 1} - 2}{x - 3}\\).",
        "Nhân liên hợp: \\(\\lim_{x \\to 3} \\frac{1}{\\sqrt{x+1} + 2} = \\frac{1}{4}\\).",
      ],
      [
        "Ví dụ 3. Tổng hợp Phương trình Mũ – Lôgarit",
        "Giải bất phương trình \\(\\log_2(2x - 1) < 3\\).",
        "\\(0 < 2x - 1 < 8 \\Leftrightarrow \\frac{1}{2} < x < \\frac{9}{2}\\).",
      ],
      [
        "Ví dụ 4. Tổng hợp Đạo hàm & Tiếp tuyến",
        "Viết phương trình tiếp tuyến của đồ thị \\(y = x^3 - 2x + 1\\) tại \\(x_0 = 1\\).",
        "\\(y_0 = 0\\), \\(y' = 3x^2 - 2 \\Rightarrow y'(1) = 1\\). Tiếp tuyến: \\(y = x - 1\\).",
      ],
      [
        "Ví dụ 5. Tổng hợp Hình học không gian 11",
        "Cho hình chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA \\perp (ABCD)\\), \\(SA = a\\sqrt{3}\\). Tính thể tích và góc giữa \\(SC\\) và đáy.",
        "\\(V = \\frac{a^3\\sqrt{3}}{3}\\). \\(AC = a\\sqrt{2} \\Rightarrow \\tan(SC, (ABCD)) = \\frac{\\sqrt{6}}{2}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Giải phương trình lượng giác \\(2\\sin\\left(x + \\frac{\\pi}{6}\\right) = \\sqrt{3}\\).",
        "\\(x = \\frac{\\pi}{6} + k2\\pi\\) hoặc \\(x = \\frac{\\pi}{2} + k2\\pi\\).",
      ],
      [
        "Bài tập 3",
        "Cho cấp số cộng có \\(u_1 = 2, u_5 = 14\\). Tính \\(S_{10}\\).",
        "\\(d = 3 \\Rightarrow S_{10} = \\frac{10(4 + 27)}{2} = 155\\).",
      ],
      [
        "Bài tập 4",
        "Tính đạo hàm của \\(y = (x^2 + 1)e^x\\).",
        "\\(y' = (x^2 + 2x + 1)e^x = (x + 1)^2 e^x\\).",
      ],
      [
        "Bài tập 5",
        "Hai xạ thủ bắn độc lập với xác suất trúng \\(0{,}6\\) và \\(0{,}9\\). Tính xác suất cả hai đều trúng và xác suất có ít nhất một người trúng.",
        "Cả hai trúng: \\(0{,}54\\). Ít nhất một người trúng: \\(1 - 0{,}4(0{,}1) = 0{,}96\\).",
      ],
    ],
  },
};
