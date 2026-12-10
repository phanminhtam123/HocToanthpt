import { EnrichmentMap } from "./lessonBuilder";

export const ENRICHMENT_G12_T1: EnrichmentMap = {
  "g12-c1-l1": {
    methods: [
      [
        "Tìm khoảng đồng biến, nghịch biến và điểm cực trị bằng bảng biến thiên",
        "Bước 1: Tìm tập xác định \\(D\\). Bước 2: Tính \\(y'\\), giải \\(y' = 0\\) và tìm điểm không xác định của \\(y'\\). Bước 3: Lập bảng xét dấu \\(y'\\): \\(y' > 0\\) đồng biến, \\(y' < 0\\) nghịch biến; \\(y'\\) đổi dấu từ \\(+\\) sang \\(-\\) là cực đại, từ \\(-\\) sang \\(+\\) là cực tiểu.",
      ],
      [
        "Tìm tham số \\(m\\) để hàm bậc ba đơn điệu trên \\(\\mathbb{R}\\) hoặc có 2 cực trị",
        "Hàm \\(y = ax^3+bx^2+cx+d\\) (\\(a \\neq 0\\)): đồng biến trên \\(\\mathbb{R} \\Leftrightarrow a > 0, \\Delta_{y'} \\le 0\\); nghịch biến trên \\(\\mathbb{R} \\Leftrightarrow a < 0, \\Delta_{y'} \\le 0\\); có 2 điểm cực trị \\(\\Leftrightarrow \\Delta_{y'} > 0\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Đơn điệu và cực trị hàm bậc ba",
        "Tìm các khoảng đơn điệu và cực trị của hàm số \\(y = x^3 - 3x^2 - 9x + 2\\).",
        "\\(y' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1\\) hoặc \\(x = 3\\). Hàm đồng biến trên \\((-\\infty; -1)\\) và \\((3; +\\infty)\\), nghịch biến trên \\((-1; 3)\\). Cực đại \\(y(-1) = 7\\), cực tiểu \\(y(3) = -25\\).",
      ],
      [
        "Ví dụ 3. Đơn điệu hàm phân thức bậc nhất trên bậc nhất",
        "Xét tính đơn điệu của hàm số \\(y = \\frac{2x - 1}{x + 1}\\).",
        "\\(D = \\mathbb{R} \\setminus \\{-1\\}\\); \\(y' = \\frac{3}{(x + 1)^2} > 0\\). Hàm đồng biến trên từng khoảng \\((-\\infty; -1)\\) và \\((-1; +\\infty)\\) (không viết hợp \\(\\cup\\)) và không có cực trị.",
      ],
      [
        "Ví dụ 4. Cực trị hàm phân thức bậc hai trên bậc nhất",
        "Tìm các điểm cực trị của hàm số \\(y = \\frac{x^2 + 3}{x - 1}\\).",
        "\\(y' = \\frac{x^2 - 2x - 3}{(x - 1)^2} = 0 \\Leftrightarrow x = -1\\) hoặc \\(x = 3\\). \\(y'\\) đổi dấu \\(+\\to -\\) qua \\(-1\\) (CĐ: \\(y(-1) = -2\\)) và \\(-\\to +\\) qua \\(3\\) (CT: \\(y(3) = 6\\)).",
      ],
      [
        "Ví dụ 5. Tham số để hàm bậc ba đồng biến trên \\(\\mathbb{R}\\)",
        "Tìm \\(m\\) để hàm số \\(y = \\frac{1}{3}x^3 - mx^2 + (2m + 3)x - 1\\) đồng biến trên \\(\\mathbb{R}\\).",
        "\\(y' = x^2 - 2mx + 2m + 3 \\ge 0\\ \\forall x \\Leftrightarrow \\Delta' = m^2 - 2m - 3 \\le 0 \\Leftrightarrow -1 \\le m \\le 3\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm khoảng nghịch biến của hàm số \\(y = -x^3 + 3x + 1\\).",
        "\\(y' = -3x^2 + 3 < 0\\) trên \\((-\\infty; -1)\\) và \\((1; +\\infty)\\).",
      ],
      [
        "Bài tập 3",
        "Tìm giá trị cực đại của hàm số \\(y = x^3 - 3x^2 + 4\\).",
        "\\(y' = 3x^2 - 6x = 0 \\Rightarrow x = 0\\) (CĐ), \\(x = 2\\) (CT). Vậy \\(y_{\\text{CĐ}} = 4\\).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(m\\) để hàm số \\(y = \\frac{mx - 4}{x - m}\\) đồng biến trên từng khoảng xác định.",
        "\\(y' = \\frac{-m^2 + 4}{(x - m)^2} > 0 \\Leftrightarrow -2 < m < 2\\).",
      ],
      [
        "Bài tập 5",
        "Hàm số \\(y = x^2 e^{-x}\\) có bao nhiêu điểm cực trị?",
        "\\(y' = (2x - x^2)e^{-x} = 0 \\Leftrightarrow x = 0\\) hoặc \\(x = 2\\) (đều là nghiệm đơn), nên có 2 điểm cực trị.",
      ],
    ],
  },

  "g12-c1-l2": {
    methods: [
      [
        "Tìm GTLN, GTNN của hàm liên tục trên đoạn \\([a; b]\\)",
        "Bước 1: Tính \\(y'\\), tìm các nghiệm \\(x_i \\in (a; b)\\) của \\(y' = 0\\) hoặc điểm \\(y'\\) không xác định. Bước 2: Tính \\(f(a), f(b)\\) và các \\(f(x_i)\\). Bước 3: Số lớn nhất là \\(\\max_{[a;b]} f(x)\\), số nhỏ nhất là \\(\\min_{[a;b]} f(x)\\).",
      ],
      [
        "Tìm GTLN, GTNN trên khoảng mở hoặc nửa khoảng",
        "Lập bảng biến thiên đầy đủ trên khoảng đang xét (tính cả các giới hạn biên) để kết luận hàm có đạt GTLN/GTNN hay không.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. GTLN, GTNN hàm đa thức trên đoạn",
        "Tìm GTLN, GTNN của \\(f(x) = x^3 - 3x + 1\\) trên đoạn \\([0; 2]\\).",
        "\\(f'(x) = 3x^2 - 3 = 0 \\Rightarrow x = 1 \\in (0; 2)\\). Tính \\(f(0) = 1, f(1) = -1, f(2) = 3\\). Vậy \\(\\max = 3, \\min = -1\\).",
      ],
      [
        "Ví dụ 3. GTLN, GTNN hàm phân thức trên đoạn",
        "Tìm GTLN, GTNN của \\(y = \\frac{x + 2}{x - 1}\\) trên đoạn \\([2; 4]\\).",
        "\\(y' = \\frac{-3}{(x-1)^2} < 0\\) nên hàm nghịch biến trên \\([2; 4]\\). Vậy \\(\\max y = y(2) = 4\\), \\(\\min y = y(4) = 2\\).",
      ],
      [
        "Ví dụ 4. GTLN, GTNN hàm chứa căn thức",
        "Tìm GTLN, GTNN của \\(f(x) = x + \\sqrt{4 - x^2}\\) trên \\([-2; 2]\\).",
        "\\(f'(x) = 1 - \\frac{x}{\\sqrt{4 - x^2}} = 0 \\Leftrightarrow x = \\sqrt{2}\\). Tính \\(f(-2) = -2, f(\\sqrt{2}) = 2\\sqrt{2}, f(2) = 2\\). Vậy \\(\\max = 2\\sqrt{2}, \\min = -2\\).",
      ],
      [
        "Ví dụ 5. GTNN trên khoảng \\((0; +\\infty)\\)",
        "Tìm GTNN của \\(y = x + \\frac{9}{x}\\) trên khoảng \\((0; +\\infty)\\).",
        "\\(y' = 1 - \\frac{9}{x^2} = 0 \\Rightarrow x = 3\\). Lập BBT: hàm giảm trên \\((0;3)\\) và tăng trên \\((3; +\\infty)\\). Vậy \\(\\min_{(0;+\\infty)} y = y(3) = 6\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm GTLN, GTNN của \\(y = x^4 - 2x^2 + 3\\) trên đoạn \\([-1; 2]\\).",
        "\\(y' = 4x(x^2-1) = 0 \\Rightarrow x \\in \\{-1;0;1\\}\\). Tính \\(y(-1)=2, y(0)=3, y(1)=2, y(2)=11\\). Vậy \\(\\min=2, \\max=11\\).",
      ],
      [
        "Bài tập 3",
        "Tìm GTLN, GTNN của \\(y = x - \\ln x\\) trên đoạn \\(\\left[\\frac{1}{2}; e\\right]\\).",
        "\\(y' = 1 - \\frac{1}{x} = 0 \\Rightarrow x = 1\\). \\(\\min = y(1) = 1\\); \\(\\max = y(e) = e - 1 \\approx 1{,}718\\) (lớn hơn \\(y(1/2) = 0{,}5 + \\ln 2 \\approx 1{,}193\\)).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(m\\) để \\(\\max_{[0; 2]} (x^3 - 3x^2 + m) = 5\\).",
        "Đặt \\(g(x) = x^3 - 3x^2\\) trên \\([0;2]\\): \\(g(0)=0, g(2)=-4 \\Rightarrow \\max g = 0\\). Vậy \\(0 + m = 5 \\Rightarrow m = 5\\).",
      ],
      [
        "Bài tập 5",
        "Tìm GTLN của \\(y = \\sin x + \\cos x\\) trên \\([0; \\pi]\\).",
        "\\(y' = \\cos x - \\sin x = 0 \\Rightarrow x = \\frac{\\pi}{4}\\). \\(\\max y = y\\left(\\frac{\\pi}{4}\\right) = \\sqrt{2}\\).",
      ],
    ],
  },

  "g12-c1-l3": {
    methods: [
      [
        "Tìm tiệm cận đứng (TCĐ) và tiệm cận ngang (TCN)",
        "TCN \\(y = y_0\\) nếu \\(\\lim_{x \\to +\\infty} f(x) = y_0\\) hoặc \\(\\lim_{x \\to -\\infty} f(x) = y_0\\). TCĐ \\(x = x_0\\) nếu ít nhất một giới hạn một bên \\(\\lim_{x \\to x_0^\\pm} f(x) = \\pm\\infty\\) (lưu ý rút gọn nhân tử chung tử – mẫu trước).",
      ],
      [
        "Tìm tiệm cận xiên (TCX) \\(y = ax + b\\) (\\(a \\neq 0\\))",
        "Cách 1 (hàm phân thức bậc tử hơn bậc mẫu 1 bậc): Chia đa thức viết \\(y = ax + b + \\frac{r}{cx+d}\\), TCX là \\(y = ax + b\\). Cách 2 (tổng quát): \\(a = \\lim_{x \\to \\pm\\infty} \\frac{f(x)}{x}\\), \\(b = \\lim_{x \\to \\pm\\infty} [f(x) - ax]\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. TCĐ và TCN hàm phân thức bậc nhất",
        "Tìm các đường tiệm cận của đồ thị hàm số \\(y = \\frac{3x - 2}{x + 4}\\).",
        "\\(\\lim_{x \\to \\pm\\infty} y = 3 \\Rightarrow\\) TCN \\(y = 3\\). \\(\\lim_{x \\to -4^\\pm} y = \\mp\\infty \\Rightarrow\\) TCĐ \\(x = -4\\).",
      ],
      [
        "Ví dụ 3. Tiệm cận xiên bằng phép chia đa thức",
        "Tìm các đường tiệm cận của đồ thị hàm số \\(y = \\frac{2x^2 - 3x + 5}{x - 1}\\).",
        "Chia đa thức: \\(y = 2x - 1 + \\frac{4}{x - 1}\\). Đồ thị có TCĐ \\(x = 1\\) và TCX \\(y = 2x - 1\\).",
      ],
      [
        "Ví dụ 4. Khử nghiệm chung mẫu số khi tìm TCĐ",
        "Tìm số đường tiệm cận đứng của đồ thị \\(y = \\frac{x - 2}{x^2 - 4}\\).",
        "Rút gọn với \\(x \\neq 2\\): \\(y = \\frac{1}{x + 2}\\). Tại \\(x = 2\\), giới hạn hữu hạn \\(\\frac{1}{4}\\) (không là TCĐ). Chỉ có 1 TCĐ là \\(x = -2\\).",
      ],
      [
        "Ví dụ 5. Đồ thị có 2 tiệm cận ngang",
        "Tìm các đường tiệm cận ngang của đồ thị \\(y = \\frac{\\sqrt{x^2 + 1}}{x - 2}\\).",
        "Khi \\(x \\to +\\infty\\): \\(y \\to 1\\); khi \\(x \\to -\\infty\\): \\(\\sqrt{x^2+1} = -x\\sqrt{1+1/x^2} \\Rightarrow y \\to -1\\). Đồ thị có 2 TCN là \\(y = 1\\) và \\(y = -1\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm tiệm cận đứng và tiệm cận xiên của \\(y = \\frac{x^2 + 2x - 1}{x + 1}\\).",
        "\\(y = x + 1 - \\frac{2}{x+1}\\): TCĐ \\(x = -1\\), TCX \\(y = x + 1\\).",
      ],
      [
        "Bài tập 3",
        "Tìm tổng số đường tiệm cận đứng và ngang của \\(y = \\frac{2x + 1}{x^2 - 1}\\).",
        "TCN \\(y = 0\\) và 2 TCĐ \\(x = 1, x = -1\\). Tổng cộng 3 đường tiệm cận.",
      ],
      [
        "Bài tập 4",
        "Tìm tiệm cận xiên của đồ thị \\(y = x + \\sqrt{x^2 + 4}\\) khi \\(x \\to +\\infty\\) và TCN khi \\(x \\to -\\infty\\).",
        "Khi \\(x \\to +\\infty\\): TCX \\(y = 2x\\). Khi \\(x \\to -\\infty\\): TCN \\(y = 0\\).",
      ],
      [
        "Bài tập 5",
        "Tìm tâm đối xứng của đồ thị hàm số \\(y = \\frac{x^2 - x + 2}{x - 2}\\) (giao điểm của TCĐ và TCX).",
        "\\(y = x + 1 + \\frac{4}{x-2}\\). Giao điểm của \\(x = 2\\) và \\(y = x + 1\\) là \\(I(2; 3)\\).",
      ],
    ],
  },

  "g12-c1-l4": {
    methods: [
      [
        "Quy trình 4 bước khảo sát và vẽ đồ thị hàm số",
        "Bước 1: Tập xác định. Bước 2: Sự biến thiên (\\(y'\\), cực trị, giới hạn & tiệm cận, bảng biến thiên). Bước 3: Giao trục tọa độ, tâm đối xứng (điểm uốn \\(y''=0\\) với bậc 3; giao hai tiệm cận với phân thức). Bước 4: Vẽ đồ thị chính xác.",
      ],
      [
        "Nhận diện hàm số từ đồ thị cho trước",
        "Đọc nhanh theo thứ tự: (1) Tập xác định & tiệm cận (nếu là phân thức); (2) Nhánh tận cùng bên phải \\(\\rightarrow\\) dấu hệ số \\(a\\); (3) Giao trục \\(Oy\\) \\(\\rightarrow\\) hệ số tự do; (4) Tọa độ các điểm cực trị.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Khảo sát hàm bậc ba có 2 cực trị",
        "Tìm tâm đối xứng và các điểm cực trị của đồ thị \\(y = x^3 - 3x^2 + 2\\).",
        "\\(y' = 3x^2 - 6x = 0 \\Rightarrow\\) CĐ \\((0; 2)\\), CT \\((2; -2)\\). \\(y'' = 6x - 6 = 0 \\Rightarrow\\) tâm đối xứng (điểm uốn) \\(I(1; 0)\\).",
      ],
      [
        "Ví dụ 3. Khảo sát hàm phân thức bậc nhất trên bậc nhất",
        "Xác định tiệm cận, tâm đối xứng và giao trục tọa độ của \\(y = \\frac{2x - 4}{x - 1}\\).",
        "TCĐ \\(x = 1\\), TCN \\(y = 2\\), tâm đối xứng \\(I(1; 2)\\). \\(y' = \\frac{2}{(x-1)^2} > 0\\). Giao \\(Ox\\) tại \\((2;0)\\), giao \\(Oy\\) tại \\((0;4)\\).",
      ],
      [
        "Ví dụ 4. Khảo sát hàm phân thức bậc hai trên bậc nhất",
        "Khảo sát chiều biến thiên, cực trị và tiệm cận của \\(y = x + 1 + \\frac{1}{x - 1}\\).",
        "TCĐ \\(x = 1\\), TCX \\(y = x + 1\\), tâm đối xứng \\(I(1; 2)\\). \\(y' = 1 - \\frac{1}{(x-1)^2} = 0 \\Leftrightarrow x = 0\\) (CĐ: \\(y = 0\\)) hoặc \\(x = 2\\) (CT: \\(y = 4\\)).",
      ],
      [
        "Ví dụ 5. Dùng đồ thị biện luận số nghiệm phương trình",
        "Dựa vào đồ thị \\(y = x^3 - 3x^2 + 2\\), tìm \\(m\\) để phương trình \\(x^3 - 3x^2 + 2 = m\\) có 3 nghiệm phân biệt.",
        "Đường thẳng \\(y = m\\) cắt đồ thị tại 3 điểm phân biệt khi và chỉ khi \\(y_{\\text{CT}} < m < y_{\\text{CĐ}} \\Leftrightarrow -2 < m < 2\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm tọa độ tâm đối xứng của đồ thị \\(y = -x^3 + 6x^2 - 9x + 1\\).",
        "\\(y'' = -6x + 12 = 0 \\Rightarrow x = 2, y(2) = -1\\). Tâm đối xứng \\(I(2; -1)\\).",
      ],
      [
        "Bài tập 3",
        "Đồ thị hàm \\(y = \\frac{ax + b}{x + c}\\) có TCĐ \\(x = 2\\), TCN \\(y = -1\\) và đi qua \\((0; 1)\\). Tìm \\(a, b, c\\).",
        "\\(c = -2, a = -1\\); qua \\((0;1) \\Rightarrow \\frac{b}{-2} = 1 \\Rightarrow b = -2\\).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(m\\) để phương trình \\(x^3 - 3x = m\\) có đúng 2 nghiệm phân biệt.",
        "\\(y_{\\text{CĐ}} = 2, y_{\\text{CT}} = -2 \\Rightarrow m = 2\\) hoặc \\(m = -2\\).",
      ],
      [
        "Bài tập 5",
        "Tìm tọa độ giao điểm hai đường tiệm cận của đồ thị \\(y = \\frac{2x^2 - x + 3}{x + 1}\\).",
        "\\(y = 2x - 3 + \\frac{6}{x+1}\\). Giao điểm của \\(x = -1\\) và \\(y = 2x - 3\\) là \\(I(-1; -5)\\).",
      ],
    ],
  },

  "g12-c1-l5": {
    methods: [
      [
        "Quy trình giải bài toán tối ưu thực tiễn bằng đạo hàm",
        "Bước 1: Đặt biến \\(x\\) và tìm miền điều kiện thực tế của \\(x\\). Bước 2: Biểu diễn đại lượng mục tiêu (chi phí, lợi nhuận, thể tích, diện tích, thời gian) thành hàm một biến \\(f(x)\\). Bước 3: Tính \\(f'(x)\\), lập bảng biến thiên tìm GTLN/GTNN và kết luận.",
      ],
      [
        "Bài toán tốc độ thay đổi tức thời (kinh tế, vật lí, sinh học)",
        "Tốc độ thay đổi tức thời của đại lượng \\(Q(t)\\) là \\(Q'(t)\\); tốc độ tăng/giảm lớn nhất ứng với cực trị của \\(Q'(t)\\) (giải \\(Q''(t) = 0\\)).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Gấp hộp không nắp có thể tích lớn nhất",
        "Từ tấm bìa vuông cạnh \\(12\\text{ cm}\\), cắt 4 góc 4 hình vuông cạnh \\(x\\) rồi gấp thành hộp không nắp. Tìm \\(x\\) để thể tích hộp lớn nhất.",
        "\\(V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x\\) với \\(0 < x < 6\\). \\(V'(x) = 12x^2 - 96x + 144 = 0 \\Rightarrow x = 2\\text{ cm}\\) (loại \\(6\\)). \\(V_{\\max} = 128\\text{ cm}^3\\).",
      ],
      [
        "Ví dụ 3. Tối ưu chi phí xây bể chứa",
        "Xây bể chứa nước không nắp đáy vuông thể tích \\(32\\text{ m}^3\\). Tìm kích thước đáy \\(x\\) để diện tích toàn phần (tốn ít vật liệu nhất) là nhỏ nhất.",
        "Chiều cao \\(h = \\frac{32}{x^2}\\). Diện tích \\(S(x) = x^2 + 4xh = x^2 + \\frac{128}{x}\\) (\\(x > 0\\)). \\(S'(x) = 2x - \\frac{128}{x^2} = 0 \\Leftrightarrow x^3 = 64 \\Leftrightarrow x = 4\\text{ m}\\) (và \\(h = 2\\text{ m}\\)).",
      ],
      [
        "Ví dụ 4. Tối đa hóa lợi nhuận sản xuất",
        "Chi phí sản xuất \\(x\\) sản phẩm là \\(C(x) = 0{,}01x^2 + 20x + 400\\) (nghìn đồng), giá bán mỗi sản phẩm là \\(p(x) = 100 - 0{,}03x\\). Tìm \\(x\\) để lợi nhuận lớn nhất.",
        "Lợi nhuận \\(P(x) = x p(x) - C(x) = -0{,}04x^2 + 80x - 400\\). \\(P'(x) = -0{,}08x + 80 = 0 \\Leftrightarrow x = 1000\\) sản phẩm.",
      ],
      [
        "Ví dụ 5. Nồng độ thuốc trong máu đạt cực đại",
        "Nồng độ thuốc sau \\(t\\) giờ tiêm là \\(C(t) = \\frac{2t}{t^2 + 4}\\) (mg/L). Sau bao lâu nồng độ đạt lớn nhất?",
        "\\(C'(t) = \\frac{2(4 - t^2)}{(t^2 + 4)^2} = 0 \\Rightarrow t = 2\\) giờ, nồng độ cực đại \\(C(2) = 0{,}5\\text{ mg/L}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Rào một khu vườn chữ nhật sát bờ tường có sẵn (chỉ rào 3 cạnh) bằng \\(60\\text{ m}\\) lưới. Tìm diện tích lớn nhất.",
        "\\(S(x) = x(60 - 2x) = 60x - 2x^2\\) đạt lớn nhất tại \\(x = 15\\text{ m}\\), \\(S_{\\max} = 450\\text{ m}^2\\).",
      ],
      [
        "Bài tập 3",
        "Vận tốc của chất điểm là \\(v(t) = -t^2 + 6t + 5\\) (m/s). Tìm vận tốc lớn nhất của chất điểm.",
        "\\(v'(t) = -2t + 6 = 0 \\Rightarrow t = 3\\text{ s}\\), \\(v_{\\max} = 14\\text{ m/s}\\).",
      ],
      [
        "Bài tập 4",
        "Chi phí trung bình \\(\\bar{C}(x) = x + 10 + \\frac{100}{x}\\) (\\(x > 0\\)). Tìm \\(x\\) để chi phí trung bình nhỏ nhất.",
        "\\(\\bar{C}'(x) = 1 - \\frac{100}{x^2} = 0 \\Rightarrow x = 10\\), \\(\\bar{C}_{\\min} = 30\\).",
      ],
      [
        "Bài tập 5",
        "Trong tất cả các hình chữ nhật có diện tích \\(100\\text{ cm}^2\\), tìm chu vi nhỏ nhất.",
        "\\(P(x) = 2\\left(x + \\frac{100}{x}\\right)\\) nhỏ nhất tại \\(x = 10\\text{ cm}\\) (hình vuông), \\(P_{\\min} = 40\\text{ cm}\\).",
      ],
    ],
  },

  "g12-c1-review": {
    methods: [
      [
        "Tổng hợp kĩ năng giải nhanh bài toán khảo sát & tương giao",
        "Với phương trình chứa tham số \\(m\\): cô lập \\(m = g(x)\\), lập bảng biến thiên của \\(g(x)\\) trên miền xác định để đọc ngay số nghiệm theo đường thẳng ngang \\(y = m\\).",
      ],
      [
        "Đọc dấu hệ số và số cực trị từ bảng biến thiên / đồ thị \\(f'(x)\\)",
        "Điểm cực trị của \\(f(x)\\) là các nghiệm <strong>bội lẻ</strong> (nơi đồ thị \\(f'(x)\\) cắt ngang trục \\(Ox\\), không tính điểm tiếp xúc).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Cô lập tham số biện luận nghiệm",
        "Tìm \\(m\\) để phương trình \\(x^3 - 3x^2 + 1 = m\\) có 3 nghiệm phân biệt.",
        "Cực đại \\(y(0) = 1\\), cực tiểu \\(y(2) = -3\\). Vậy \\(-3 < m < 1\\).",
      ],
      [
        "Ví dụ 3. Đếm số cực trị khi biết công thức \\(f'(x)\\)",
        "Cho \\(f'(x) = x(x - 1)^2(x + 2)^3\\). Hàm số \\(f(x)\\) có bao nhiêu điểm cực trị?",
        "Các nghiệm đơn/bội lẻ là \\(x = 0\\) (bội 1) và \\(x = -2\\) (bội 3); \\(x = 1\\) là bội chẵn (không đổi dấu). Vậy có 2 điểm cực trị.",
      ],
      [
        "Ví dụ 4. Tìm \\(m\\) để hàm phân thức nghịch biến trên khoảng cho trước",
        "Tìm \\(m\\) để \\(y = \\frac{x + m}{x - 1}\\) nghịch biến trên \\((1; +\\infty)\\).",
        "\\(y' = \\frac{-1 - m}{(x - 1)^2} < 0 \\Leftrightarrow -1 - m < 0 \\Leftrightarrow m > -1\\).",
      ],
      [
        "Ví dụ 5. Tối ưu thời gian chèo thuyền và chạy bộ",
        "Từ đảo cách bờ \\(3\\text{ km}\\), chèo thuyền vận tốc \\(3\\text{ km/h}\\) vào điểm cách hình chiếu \\(x\\text{ km}\\) rồi chạy bộ \\(5\\text{ km/h}\\) tới đích cách hình chiếu \\(8\\text{ km}\\). Tìm \\(x\\) để thời gian ngắn nhất.",
        "\\(T(x) = \\frac{\\sqrt{x^2 + 9}}{3} + \\frac{8 - x}{5}\\). \\(T'(x) = \\frac{x}{3\\sqrt{x^2+9}} - \\frac{1}{5} = 0 \\Leftrightarrow 5x = 3\\sqrt{x^2+9} \\Leftrightarrow 16x^2 = 81 \\Rightarrow x = 2{,}25\\text{ km}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm GTLN của \\(y = \\frac{x^2 + 3}{x + 1}\\) trên đoạn \\([0; 2]\\).",
        "\\(y(0) = 3, y(1) = 2, y(2) = \\frac{7}{3} \\Rightarrow \\max = 3\\).",
      ],
      [
        "Bài tập 3",
        "Tìm tiệm cận xiên của đồ thị \\(y = \\frac{-x^2 + 3x + 1}{x - 2}\\).",
        "Chia đa thức: \\(y = -x + 1 + \\frac{3}{x-2} \\Rightarrow\\) TCX \\(y = -x + 1\\).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(m\\) để hàm số \\(y = x^3 - 3mx^2 + 3m x + 1\\) có 2 điểm cực trị.",
        "\\(y' = 3x^2 - 6mx + 3m = 0\\) có \\(\\Delta' = 9m^2 - 9m > 0 \\Leftrightarrow m < 0\\) hoặc \\(m > 1\\).",
      ],
      [
        "Bài tập 5",
        "Cho \\(f'(x) = (x - 2)(x^2 - 9)\\). Tìm điểm cực đại của hàm số \\(f(x)\\).",
        "Nghiệm \\(-3, 2, 3\\); dấu \\(f'\\) trên \\((-3; 2)\\) dương, trên \\((2; 3)\\) âm \\(\\Rightarrow\\) cực đại tại \\(x = 2\\).",
      ],
    ],
  },

  "g12-c2-l6": {
    methods: [
      [
        "Quy tắc hình hộp và phân tích vectơ trong không gian",
        "Trong hình hộp \\(ABCD.A'B'C'D'\\): \\(\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}\\). Luôn dùng quy tắc ba điểm, trung điểm và trọng tâm tứ diện \\(\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}+\\overrightarrow{GD}=\\vec{0}\\).",
      ],
      [
        "Tính tích vô hướng và góc giữa hai vectơ không gian",
        "\\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos(\\vec{a}, \\vec{b})\\). Khi tính tích vô hướng hai cạnh chéo nhau, phân tích chúng theo 3 vectơ xuất phát từ cùng một đỉnh (như \\(\\overrightarrow{SA}, \\overrightarrow{SB}, \\overrightarrow{SC}\\)).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Quy tắc hình hộp",
        "Cho hình hộp \\(ABCD.A'B'C'D'\\). Rút gọn \\(\\vec{u} = \\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'}\\).",
        "Theo quy tắc hình hộp xuất phát từ đỉnh \\(B\\): \\(\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}\\).",
      ],
      [
        "Ví dụ 3. Hệ thức trung điểm trong tứ diện",
        "Cho tứ diện \\(ABCD\\), \\(M, N\\) lần lượt là trung điểm \\(AB, CD\\) và \\(G\\) là trung điểm \\(MN\\). Chứng minh \\(\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}\\).",
        "\\((\\overrightarrow{GA}+\\overrightarrow{GB}) + (\\overrightarrow{GC}+\\overrightarrow{GD}) = 2\\overrightarrow{GM} + 2\\overrightarrow{GN} = \\vec{0}\\).",
      ],
      [
        "Ví dụ 4. Tính góc giữa hai vectơ trong hình lập phương",
        "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Tính \\(\\overrightarrow{AC'} \\cdot \\overrightarrow{BD}\\).",
        "\\(\\overrightarrow{AC'} = \\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}\\), \\(\\overrightarrow{BD} = \\overrightarrow{AD}-\\overrightarrow{AB}\\). Tích vô hướng \\(= AD^2 - AB^2 = 0 \\Rightarrow AC' \\perp BD\\).",
      ],
      [
        "Ví dụ 5. Hợp lực trong không gian 3D",
        "Ba lực đôi một vuông góc có độ lớn \\(3\\text{ N}, 4\\text{ N}, 12\\text{ N}\\) cùng tác dụng vào một vật. Tính độ lớn hợp lực.",
        "\\(|\\vec{F}| = \\sqrt{3^2 + 4^2 + 12^2} = \\sqrt{169} = 13\\text{ N}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho hình hộp \\(ABCD.A'B'C'D'\\). Biểu diễn \\(\\overrightarrow{A'C}\\) theo \\(\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AA'}\\).",
        "\\(\\overrightarrow{A'C} = \\overrightarrow{AB} + \\overrightarrow{AD} - \\overrightarrow{AA'}\\).",
      ],
      [
        "Bài tập 3",
        "Cho tứ diện đều \\(ABCD\\) cạnh \\(a\\). Tính \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\).",
        "\\(a \\cdot a \\cdot \\cos 60^\\circ = \\frac{a^2}{2}\\).",
      ],
      [
        "Bài tập 4",
        "Cho hình lập phương cạnh \\(a\\). Tính \\(|\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}|\\).",
        "Bằng độ dài đường chéo \\(AC' = a\\sqrt{3}\\).",
      ],
      [
        "Bài tập 5",
        "Gọi \\(G\\) là trọng tâm tứ diện \\(ABCD\\). Với điểm \\(O\\) bất kì, viết hệ thức liên hệ \\(\\overrightarrow{OG}\\) theo \\(\\overrightarrow{OA}, \\overrightarrow{OB}, \\overrightarrow{OC}, \\overrightarrow{OD}\\).",
        "\\(\\overrightarrow{OG} = \\frac{1}{4}(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD})\\).",
      ],
    ],
  },

  "g12-c2-l7": {
    methods: [
      [
        "Xác định tọa độ điểm và vectơ trong hệ trục \\(Oxyz\\)",
        "\\(\\overrightarrow{OM} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Leftrightarrow M(x; y; z)\\). \\(\\overrightarrow{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)\\).",
      ],
      [
        "Tìm hình chiếu vuông góc và điểm đối xứng qua các trục, mặt phẳng tọa độ",
        "Chiếu lên trục/mặt phẳng nào thì <strong>giữ nguyên</strong> tọa độ thành phần đó, các thành phần còn lại cho bằng \\(0\\). Đối xứng qua trục/mặt phẳng nào thì giữ nguyên thành phần đó và <strong>đổi dấu</strong> phần còn lại.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Hình chiếu lên các mặt phẳng và trục tọa độ",
        "Cho \\(M(2; -3; 5)\\). Tìm hình chiếu của \\(M\\) lên mặt phẳng \\((Oxy)\\) và lên trục \\(Oz\\).",
        "Hình chiếu lên \\((Oxy)\\) là \\(M_1(2; -3; 0)\\); lên trục \\(Oz\\) là \\(M_2(0; 0; 5)\\).",
      ],
      [
        "Ví dụ 3. Tọa độ vectơ từ biểu diễn cơ sở \\(\\vec{i}, \\vec{j}, \\vec{k}\\)",
        "Tìm tọa độ của \\(\\vec{u} = 3\\vec{i} - 2\\vec{k} + 4\\vec{j}\\).",
        "Chú ý đúng thứ tự \\((\\vec{i}; \\vec{j}; \\vec{k})\\): \\(\\vec{u} = (3; 4; -2)\\).",
      ],
      [
        "Ví dụ 4. Gắn hệ trục tọa độ cho hình hộp chữ nhật",
        "Cho hình hộp chữ nhật \\(OABC.O'A'B'C'\\) có \\(A(3;0;0), C(0;4;0), O'(0;0;5)\\). Tìm tọa độ đỉnh \\(B'\\).",
        "\\(\\overrightarrow{OB'} = \\overrightarrow{OA} + \\overrightarrow{OC} + \\overrightarrow{OO'} = (3; 4; 5) \\Rightarrow B'(3; 4; 5)\\).",
      ],
      [
        "Ví dụ 5. Điểm đối xứng qua mặt phẳng tọa độ",
        "Tìm tọa độ điểm đối xứng của \\(A(1; -2; 4)\\) qua mặt phẳng \\((Oxz)\\) và qua gốc \\(O\\).",
        "Đối xứng qua \\((Oxz)\\): \\(A_1(1; 2; 4)\\). Đối xứng qua \\(O\\): \\(A_2(-1; 2; -4)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(A(1; -2; 3)\\) và \\(B(4; 0; -1)\\). Tìm tọa độ vectơ \\(\\overrightarrow{AB}\\).",
        "\\(\\overrightarrow{AB} = (3; 2; -4)\\).",
      ],
      [
        "Bài tập 3",
        "Tìm hình chiếu của \\(P(-1; 4; 7)\\) lên mặt phẳng \\((Oyz)\\) và trục \\(Ox\\).",
        "Lên \\((Oyz)\\): \\((0; 4; 7)\\); lên \\(Ox\\): \\((-1; 0; 0)\\).",
      ],
      [
        "Bài tập 4",
        "Tính khoảng cách từ điểm \\(M(3; -4; 12)\\) đến gốc tọa độ \\(O\\) và đến trục \\(Oz\\).",
        "\\(OM = \\sqrt{9 + 16 + 144} = 13\\); đến trục \\(Oz\\) bằng \\(\\sqrt{3^2 + (-4)^2} = 5\\).",
      ],
      [
        "Bài tập 5",
        "Một flycam bay từ điểm \\(A(10; 20; 15)\\) đến \\(B(40; 60; 15)\\) (đơn vị mét). Tính quãng đường bay thẳng \\(AB\\).",
        "\\(AB = \\sqrt{30^2 + 40^2 + 0^2} = 50\\text{ m}\\).",
      ],
    ],
  },

  "g12-c2-l8": {
    methods: [
      [
        "Thực hiện các phép toán tọa độ, độ dài, trung điểm, trọng tâm",
        "\\(\\vec{a} \\pm \\vec{b} = (a_1 \\pm b_1; a_2 \\pm b_2; a_3 \\pm b_3)\\); \\(\\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3\\); \\(\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}\\).",
      ],
      [
        "Tính tích có hướng \\([\\vec{a}, \\vec{b}]\\) và ứng dụng",
        "\\([\\vec{a}, \\vec{b}] = (a_2 b_3 - a_3 b_2;\\ a_3 b_1 - a_1 b_3;\\ a_1 b_2 - a_2 b_1)\\) vuông góc với cả \\(\\vec{a}\\) và \\(\\vec{b}\\); diện tích tam giác \\(S_{ABC} = \\frac{1}{2}|[\\overrightarrow{AB}, \\overrightarrow{AC}]|\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tích vô hướng và góc giữa hai vectơ",
        "Cho \\(\\vec{a} = (1; -2; 2)\\) và \\(\\vec{b} = (2; 1; -2)\\). Tính \\(\\vec{a}\\cdot\\vec{b}\\) và \\(\\cos(\\vec{a}, \\vec{b})\\).",
        "\\(\\vec{a}\\cdot\\vec{b} = 2 - 2 - 4 = -4\\); \\(|\\vec{a}| = 3, |\\vec{b}| = 3 \\Rightarrow \\cos(\\vec{a}, \\vec{b}) = -\\frac{4}{9}\\).",
      ],
      [
        "Ví dụ 3. Tìm đỉnh thứ tư hình bình hành trong \\(Oxyz\\)",
        "Cho \\(A(1; 0; 2), B(3; 1; 0), C(2; 4; -1)\\). Tìm \\(D\\) để \\(ABCD\\) là hình bình hành.",
        "\\(\\overrightarrow{AB} = (2; 1; -2) = \\overrightarrow{DC} \\Rightarrow D = C - \\overrightarrow{AB} = (0; 3; 1)\\).",
      ],
      [
        "Ví dụ 4. Tính tích có hướng và diện tích tam giác",
        "Cho \\(A(1; 0; 0), B(0; 2; 0), C(0; 0; 2)\\). Tính diện tích tam giác \\(ABC\\).",
        "\\(\\overrightarrow{AB} = (-1; 2; 0), \\overrightarrow{AC} = (-1; 0; 2) \\Rightarrow [\\overrightarrow{AB}, \\overrightarrow{AC}] = (4; 2; 2)\\). Vậy \\(S = \\frac{1}{2}\\sqrt{16 + 4 + 4} = \\sqrt{6}\\).",
      ],
      [
        "Ví dụ 5. Điều kiện cùng phương và vuông góc",
        "Tìm \\(m\\) để \\(\\vec{u} = (1; m; -2)\\) vuông góc với \\(\\vec{v} = (2; -1; 3)\\).",
        "\\(\\vec{u}\\cdot\\vec{v} = 2 - m - 6 = 0 \\Leftrightarrow m = -4\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(A(1; 2; -1), B(3; 0; 5), C(-1; 4; 2)\\). Tìm tọa độ trọng tâm \\(G\\) của \\(\\triangle ABC\\).",
        "\\(G(1; 2; 2)\\).",
      ],
      [
        "Bài tập 3",
        "Tính góc giữa hai vectơ \\(\\vec{a} = (1; 0; 1)\\) và \\(\\vec{b} = (0; 1; 1)\\).",
        "\\(\\cos\\varphi = \\frac{1}{\\sqrt{2}\\sqrt{2}} = \\frac{1}{2} \\Rightarrow \\varphi = 60^\\circ\\).",
      ],
      [
        "Bài tập 4",
        "Tính tích có hướng \\([\\vec{u}, \\vec{v}]\\) với \\(\\vec{u} = (1; 2; 3), \\vec{v} = (2; 0; -1)\\).",
        "\\((-2; 7; -4)\\).",
      ],
      [
        "Bài tập 5",
        "Tìm điểm \\(M \\in Ox\\) cách đều hai điểm \\(A(1; 2; 3)\\) và \\(B(3; 0; 1)\\).",
        "\\(M(x; 0; 0)\\): \\((x-1)^2 + 13 = (x-3)^2 + 1 \\Leftrightarrow 4x = -4 \\Leftrightarrow x = -1 \\Rightarrow M(-1; 0; 0)\\).",
      ],
    ],
  },

  "g12-c2-review": {
    methods: [
      [
        "Phương pháp tọa độ hóa giải toán hình học không gian và thực tiễn",
        "Chọn gốc tọa độ tại chân đường cao hoặc góc phòng/sân bay, xác định tọa độ các điểm mốc, rồi dùng công thức khoảng cách, góc giữa hai vectơ và tích có hướng.",
      ],
      [
        "Cực trị khoảng cách và độ dài tổng vectơ trong \\(Oxyz\\)",
        "Dùng điểm tâm tỉ cự \\(I\\) sao cho \\(\\sum k_i \\overrightarrow{IA_i} = \\vec{0}\\) rồi chiếu \\(I\\) xuống đường thẳng/mặt phẳng tọa độ.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Bài toán kiểm soát không lưu 3D",
        "Hai máy bay ở vị trí \\(A(10; 20; 8)\\) và \\(B(13; 24; 8)\\) (km). Tính khoảng cách giữa hai máy bay.",
        "\\(AB = \\sqrt{3^2 + 4^2 + 0^2} = 5\\text{ km}\\).",
      ],
      [
        "Ví dụ 3. Tìm điểm thuộc \\((Oxy)\\) để tổng độ dài vectơ nhỏ nhất",
        "Cho \\(A(1; 2; 3), B(3; 4; 5)\\). Tìm \\(M \\in (Oxy)\\) để \\(|\\overrightarrow{MA} + \\overrightarrow{MB}|\\) nhỏ nhất.",
        "Trung điểm \\(I(2; 3; 4)\\). \\(|\\overrightarrow{MA}+\\overrightarrow{MB}| = 2MI\\) nhỏ nhất khi \\(M\\) là hình chiếu của \\(I\\) lên \\((Oxy)\\), tức \\(M(2; 3; 0)\\).",
      ],
      [
        "Ví dụ 4. Kiểm tra tính đồng phẳng của ba vectơ",
        "Xét xem ba vectơ \\(\\vec{a}=(1;0;1), \\vec{b}=(0;1;1), \\vec{c}=(1;1;2)\\) có đồng phẳng không.",
        "Nhận thấy \\(\\vec{c} = \\vec{a} + \\vec{b}\\) (hoặc \\([\\vec{a}, \\vec{b}]\\cdot\\vec{c} = 0\\)), nên ba vectơ đồng phẳng.",
      ],
      [
        "Ví dụ 5. Tính góc trong tam giác bằng tọa độ",
        "Cho \\(A(1;1;1), B(2;1;1), C(1;2;2)\\). Tính góc \\(\\widehat{BAC}\\).",
        "\\(\\overrightarrow{AB}=(1;0;0), \\overrightarrow{AC}=(0;1;1) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0 \\Rightarrow \\widehat{BAC} = 90^\\circ\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(\\vec{a} = (2; -1; 3), \\vec{b} = (-1; 2; 1)\\). Tính \\(|2\\vec{a} + \\vec{b}|\\).",
        "\\(2\\vec{a} + \\vec{b} = (3; 0; 7) \\Rightarrow |2\\vec{a}+\\vec{b}| = \\sqrt{58}\\).",
      ],
      [
        "Bài tập 3",
        "Tìm \\(m, n\\) để \\(\\vec{u} = (2; m; -4)\\) cùng phương với \\(\\vec{v} = (-1; 3; n)\\).",
        "\\(\\frac{2}{-1} = \\frac{m}{3} = \\frac{-4}{n} \\Rightarrow m = -6, n = 2\\).",
      ],
      [
        "Bài tập 4",
        "Tìm tọa độ chân đường phân giác? (Đơn giản hơn): Tìm điểm \\(C \\in Oz\\) để \\(\\triangle ABC\\) vuông tại \\(C\\) với \\(A(1;0;1), B(0;1;1)\\).",
        "\\(C(0;0;z)\\): \\(\\overrightarrow{CA}\\cdot\\overrightarrow{CB} = 0 + 0 + (1-z)^2 = 0 \\Rightarrow z = 1 \\Rightarrow C(0;0;1)\\).",
      ],
      [
        "Bài tập 5",
        "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(2\\), gắn \\(A(0;0;0), B(2;0;0), D(0;2;0), A'(0;0;2)\\). Tính \\(\\cos(\\overrightarrow{AC'}, \\overrightarrow{B'D})\\).",
        "\\(\\overrightarrow{AC'} = (2;2;2), \\overrightarrow{B'D} = (-2;2;-2) \\Rightarrow \\cos = \\frac{-4}{2\\sqrt{3}\\cdot 2\\sqrt{3}} = -\\frac{1}{3}\\).",
      ],
    ],
  },

  "g12-c3-l9": {
    methods: [
      [
        "Tính khoảng biến thiên \\(R\\) của mẫu số liệu ghép nhóm",
        "\\(R = a_{k+1} - a_1\\), là hiệu giữa đầu mút phải của nhóm cuối cùng (có tần số khác 0) và đầu mút trái của nhóm đầu tiên (có tần số khác 0).",
      ],
      [
        "Tính khoảng tứ phân vị \\(\\Delta_Q = Q_3 - Q_1\\) ghép nhóm",
        "Tìm \\(Q_1\\) và \\(Q_3\\) bằng công thức nội suy tuyến tính \\(Q_k = u_p + \\frac{\\frac{kn}{4} - C}{n_p}(u_{p+1} - u_p)\\), sau đó lấy hiệu \\(\\Delta_Q = Q_3 - Q_1\\). Lưu ý \\(\\Delta_Q\\) không bị ảnh hưởng bởi giá trị bất thường.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính khoảng biến thiên",
        "Bảng ghép nhóm điểm kiểm tra: \\([4;5): 0\\), \\([5;6): 4\\), \\([6;7): 10\\), \\([7;8): 12\\), \\([8;9): 4\\). Tính khoảng biến thiên \\(R\\).",
        "Bỏ nhóm tần số 0 đầu tiên, nhóm đầu là \\([5;6)\\) và nhóm cuối là \\([8;9)\\). Vậy \\(R = 9 - 5 = 4\\).",
      ],
      [
        "Ví dụ 3. Tính khoảng tứ phân vị \\(\\Delta_Q\\)",
        "Cho bảng cỡ \\(n = 40\\): \\([10;20): 6\\), \\([20;30): 14\\), \\([30;40): 12\\), \\([40;50): 8\\). Tính \\(\\Delta_Q\\).",
        "\\(Q_1 = 20 + \\frac{10 - 6}{14}\\cdot 10 \\approx 22{,}86\\); \\(Q_3 = 30 + \\frac{30 - 20}{12}\\cdot 10 \\approx 38{,}33\\). Vậy \\(\\Delta_Q \\approx 15{,}47\\).",
      ],
      [
        "Ví dụ 4. So sánh độ phân tán bằng \\(\\Delta_Q\\)",
        "Hai lớp A và B có cùng khoảng biến thiên \\(R = 6\\), nhưng \\(\\Delta_Q(A) = 1{,}4\\) và \\(\\Delta_Q(B) = 2{,}8\\). Nhận xét độ đồng đều của 50% điểm trung tâm.",
        "Lớp A có 50% học sinh nhóm giữa tập trung chặt hơn nhiều so với lớp B vì \\(\\Delta_Q(A) < \\Delta_Q(B)\\).",
      ],
      [
        "Ví dụ 5. Trường hợp \\(\\frac{n}{4}\\) trùng mốc tích lũy",
        "Bảng cỡ \\(n = 20\\): \\([0;5): 5\\), \\([5;10): 10\\), \\([10;15): 5\\). Tính \\(Q_1, Q_3\\) và \\(\\Delta_Q\\).",
        "\\(\\frac{n}{4} = 5 \\Rightarrow Q_1 = 5\\); \\(\\frac{3n}{4} = 15 \\Rightarrow Q_3 = 10\\). Suy ra \\(\\Delta_Q = 10 - 5 = 5\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính khoảng biến thiên của bảng: \\([150; 155): 3\\), \\([155; 160): 8\\), \\([160; 165): 12\\), \\([165; 170): 7\\).",
        "\\(R = 170 - 150 = 20\\).",
      ],
      [
        "Bài tập 3",
        "Tính khoảng tứ phân vị của bảng ở Bài tập 2 (\\(n = 30\\)).",
        "\\(Q_1 = 155 + \\frac{7{,}5 - 3}{8}\\cdot 5 = 157{,}8125\\); \\(Q_3 = 160 + \\frac{22{,}5 - 11}{12}\\cdot 5 = 164{,}79\\). \\(\\Delta_Q \\approx 6{,}98\\).",
      ],
      [
        "Bài tập 4",
        "Vì sao khoảng tứ phân vị thường ưu tiên hơn khoảng biến thiên khi đánh giá độ phân tán?",
        "Vì khoảng tứ phân vị đo độ trải của 50% dữ liệu trung tâm nên không bị chi phối bởi các giá trị ngoại lệ quá lớn hoặc quá nhỏ ở hai đầu.",
      ],
      [
        "Bài tập 5",
        "Nếu khoảng tứ phân vị của một mẫu ghép nhóm bằng \\(8\\) và \\(Q_1 = 14\\), tìm \\(Q_3\\).",
        "\\(Q_3 = Q_1 + \\Delta_Q = 22\\).",
      ],
    ],
  },

  "g12-c3-l10": {
    methods: [
      [
        "Tính phương sai \\(s^2\\) và độ lệch chuẩn \\(s\\) của mẫu số liệu ghép nhóm",
        "Bước 1: Tính giá trị đại diện \\(c_i = \\frac{a_i + a_{i+1}}{2}\\) và số trung bình \\(\\bar{x} = \\frac{1}{n}\\sum m_i c_i\\). Bước 2: Dùng công thức nhanh \\(s^2 = \\frac{1}{n}\\sum m_i c_i^2 - \\bar{x}^2\\) và \\(s = \\sqrt{s^2}\\).",
      ],
      [
        "Ứng dụng độ lệch chuẩn đánh giá rủi ro và độ ổn định",
        "Trong đầu tư tài chính hay kiểm soát chất lượng: độ lệch chuẩn \\(s\\) càng nhỏ thì độ ổn định càng cao (rủi ro càng thấp).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính phương sai bằng công thức rút gọn",
        "Cho bảng: \\([0;2): 2\\), \\([2;4): 4\\), \\([4;6): 4\\). Tính \\(s^2\\) và \\(s\\).",
        "\\(c_i = 1; 3; 5\\), \\(n = 10\\), \\(\\bar{x} = \\frac{2+12+20}{10} = 3{,}4\\). \\(\\frac{1}{10}(2\\cdot 1 + 4\\cdot 9 + 4\\cdot 25) = 13{,}8\\). \\(s^2 = 13{,}8 - 3{,}4^2 = 2{,}24\\), \\(s \\approx 1{,}50\\).",
      ],
      [
        "Ví dụ 3. So sánh rủi ro hai cổ phiếu",
        "Lợi suất năm (%) của cổ phiếu A có \\(\\bar{x}_A = 10\\%, s_A = 2\\%\\); cổ phiếu B có \\(\\bar{x}_B = 10\\%, s_B = 5{,}5\\%\\). Cổ phiếu nào ít rủi ro hơn?",
        "Cả hai có lợi suất trung bình như nhau nhưng \\(s_A < s_B\\), nên cổ phiếu A ít biến động (ít rủi ro) hơn.",
      ],
      [
        "Ví dụ 4. Tính phương sai mẫu cân đối",
        "Cho bảng: \\([10;20): 5\\), \\([20;30): 10\\), \\([30;40): 5\\). Tính phương sai và độ lệch chuẩn.",
        "\\(c_i = 15; 25; 35\\), \\(\\bar{x} = 25\\). \\(s^2 = \\frac{5(-10)^2 + 10(0)^2 + 5(10)^2}{20} = 50\\), \\(s = 5\\sqrt{2} \\approx 7{,}07\\).",
      ],
      [
        "Ví dụ 5. Ảnh hưởng của thay đổi đơn vị đo lên độ lệch chuẩn",
        "Độ lệch chuẩn chiều cao tính theo mét là \\(s = 0{,}06\\text{ m}\\). Nếu đổi sang cm thì độ lệch chuẩn và phương sai là bao nhiêu?",
        "\\(s = 6\\text{ cm}\\), phương sai \\(s^2 = 36\\text{ cm}^2\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính phương sai và độ lệch chuẩn của mẫu: \\([2;6): 3\\), \\([6;10): 4\\), \\([10;14): 3\\).",
        "\\(c_i = 4; 8; 12\\), \\(\\bar{x} = 8\\). \\(s^2 = \\frac{3(16) + 0 + 3(16)}{10} = 9{,}6\\), \\(s \\approx 3{,}10\\).",
      ],
      [
        "Bài tập 3",
        "Mẫu số liệu có \\(n = 20\\), \\(\\sum m_i c_i = 100\\), \\(\\sum m_i c_i^2 = 680\\). Tính độ lệch chuẩn.",
        "\\(\\bar{x} = 5\\), \\(s^2 = \\frac{680}{20} - 25 = 9 \\Rightarrow s = 3\\).",
      ],
      [
        "Bài tập 4",
        "Nhiệt độ tại thành phố X có \\(s_X = 2{,}1^\\circ\\text{C}\\), thành phố Y có \\(s_Y = 6{,}4^\\circ\\text{C}\\). Thành phố nào có khí hậu ôn hòa hơn?",
        "Thành phố X ôn hòa, ổn định nhiệt độ hơn.",
      ],
      [
        "Bài tập 5",
        "Nếu độ lệch chuẩn của mẫu bằng \\(0\\) thì các giá trị đại diện trong bảng tần số ghép nhóm có đặc điểm gì?",
        "Tất cả các số liệu chỉ rơi vào duy nhất một nhóm.",
      ],
    ],
  },

  "g12-c3-review": {
    methods: [
      [
        "Chọn bộ chỉ số đầy đủ phân tích mẫu ghép nhóm",
        "Kết hợp xu thế trung tâm (\\(\\bar{x}, M_e\\)) và mức độ phân tán (\\(R, \\Delta_Q, s^2, s\\)) để so sánh khách quan hai tập dữ liệu.",
      ],
      [
        "Kiểm tra nhanh kết quả tính phương sai",
        "Phương sai luôn không âm (\\(s^2 \\ge 0\\)) và độ lệch chuẩn \\(s\\) luôn cùng đơn vị đo với dữ liệu gốc, thường nhỏ hơn nửa khoảng biến thiên \\(\\frac{R}{2}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính đủ \\(R, \\Delta_Q, s\\) cho một bảng số liệu",
        "Thời gian chờ (phút): \\([0;4): 5\\), \\([4;8): 10\\), \\([8;12): 5\\). Tính \\(R, \\Delta_Q, s\\).",
        "\\(R = 12\\); \\(Q_1 = 4, Q_3 = 8 \\Rightarrow \\Delta_Q = 4\\); \\(\\bar{x} = 6, s^2 = \\frac{5(16)+0+5(16)}{20} = 8 \\Rightarrow s = 2\\sqrt{2} \\approx 2{,}83\\).",
      ],
      [
        "Ví dụ 3. So sánh hai dây chuyền sản xuất",
        "Dây chuyền 1 có \\(\\bar{x}_1 = 500\\text{g}, s_1 = 3\\text{g}\\); dây chuyền 2 có \\(\\bar{x}_2 = 500\\text{g}, s_2 = 7\\text{g}\\). Chọn dây chuyền nào đạt chuẩn đồng đều hơn?",
        "Chọn dây chuyền 1 vì độ lệch chuẩn nhỏ hơn nhiều.",
      ],
      [
        "Ví dụ 4. Tính phương sai khi chỉ biết \\(\\bar{x}\\) và tổng bình phương",
        "Một mẫu ghép nhóm cỡ \\(n = 25\\) có \\(\\bar{x} = 12\\) và \\(\\sum m_i c_i^2 = 4000\\). Tính \\(s\\).",
        "\\(s^2 = \\frac{4000}{25} - 144 = 160 - 144 = 16 \\Rightarrow s = 4\\).",
      ],
      [
        "Ví dụ 5. Ý nghĩa của \\(\\Delta_Q\\) khi có nhóm đuôi dài",
        "Mẫu thu nhập có một vài hộ thu nhập cực cao rơi vào nhóm \\([200; 250)\\) triệu. Nên dùng \\(R\\) hay \\(\\Delta_Q\\) để đo độ phân tán?",
        "Nên dùng \\(\\Delta_Q\\) vì \\(R\\) bị kéo giãn quá mức bởi nhóm thu nhập cực cao đó.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho bảng: \\([1;3): 4\\), \\([3;5): 6\\), \\([5;7): 6\\), \\([7;9): 4\\). Tính \\(R\\) và \\(\\bar{x}\\).",
        "\\(R = 8\\); \\(\\bar{x} = 5\\).",
      ],
      [
        "Bài tập 3",
        "Tính phương sai và độ lệch chuẩn của bảng ở Bài tập 2.",
        "\\(s^2 = \\frac{4(9) + 6(1) + 6(1) + 4(9)}{20} = 4{,}2\\), \\(s \\approx 2{,}05\\).",
      ],
      [
        "Bài tập 4",
        "Tính khoảng tứ phân vị \\(\\Delta_Q\\) của bảng ở Bài tập 2.",
        "\\(Q_1 = 3 + \\frac{5 - 4}{6}\\cdot 2 = 3{,}33\\); \\(Q_3 = 5 + \\frac{15 - 10}{6}\\cdot 2 = 6{,}67 \\Rightarrow \\Delta_Q = 3{,}33\\).",
      ],
      [
        "Bài tập 5",
        "Biết phương sai là \\(12{,}25\\). Tính độ lệch chuẩn.",
        "\\(s = \\sqrt{12{,}25} = 3{,}5\\).",
      ],
    ],
  },

  "g12-hdtn-1-l1": {
    methods: [
      [
        "Sử dụng lệnh GeoGebra khảo sát hàm số",
        "Nhập công thức hàm `f(x) = ...`, dùng lệnh `Derivative(f)` (đạo hàm), `Extremum(f)` (cực trị), `Asymptote(f)` (đường tiệm cận) và thanh trượt `Slider` để quan sát sự thay đổi theo tham số \\(m\\).",
      ],
      [
        "Đối chiếu trực quan đồ thị GeoGebra với kết quả giải tích",
        "Kiểm tra lại tọa độ cực trị, tiệm cận và số giao điểm trên màn hình GeoGebra khớp với tính toán tay bằng đạo hàm.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Lệnh tìm cực trị và tiệm cận",
        "Với hàm \\(f(x) = \\frac{x^2 - 2x + 2}{x - 1}\\), nêu các lệnh GeoGebra để vẽ đồ thị, tìm cực trị và đường tiệm cận.",
        "Nhập `f(x) = (x^2 - 2x + 2)/(x - 1)`, sau đó nhập `Asymptote(f)` (ra \\(x = 1\\) và \\(y = x - 1\\)) và `Extremum(f)` (ra \\((0; -2)\\) và \\((2; 2)\\)).",
      ],
      [
        "Ví dụ 3. Biện luận số nghiệm bằng thanh trượt",
        "Dùng thanh trượt `m` vẽ đường thẳng `y = m` cắt `f(x) = x^3 - 3x`. Quan sát số giao điểm khi kéo `m` từ \\(-5\\) đến \\(5\\).",
        "Khi \\(-2 < m < 2\\): 3 giao điểm; \\(m = \\pm 2\\): 2 giao điểm; \\(|m| > 2\\): 1 giao điểm.",
      ],
      [
        "Ví dụ 4. Tìm GTLN, GTNN trên đoạn trong GeoGebra",
        "Nêu lệnh tìm GTLN, GTNN của \\(f(x) = x^3 - 3x^2 + 1\\) trên đoạn \\([-1; 3]\\) bằng GeoGebra.",
        "Dùng lệnh `Max(f, -1, 3)` cho điểm \\((0; 1)\\) và \\((3; 1)\\), và `Min(f, -1, 3)` cho điểm \\((-1; -3)\\) và \\((2; -3)\\).",
      ],
      [
        "Ví dụ 5. Vẽ tiếp tuyến di động theo điểm trên đồ thị",
        "Nêu cách tạo tiếp tuyến di động trên đồ thị `f(x)` trong GeoGebra.",
        "Đặt điểm `A = Point(f)`, sau đó nhập lệnh `Tangent(A, f)` và kéo điểm `A` dọc theo đồ thị để quan sát hệ số góc thay đổi.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Lệnh `Asymptote((2x + 3)/(x - 1))` trong GeoGebra trả về hai đường thẳng nào?",
        "\\(x = 1\\) và \\(y = 2\\).",
      ],
      [
        "Bài tập 3",
        "Lệnh `Extremum(x^3 - 6x^2 + 9x)` trả về tọa độ hai điểm nào?",
        "Điểm cực đại \\((1; 4)\\) và điểm cực tiểu \\((3; 0)\\).",
      ],
      [
        "Bài tập 4",
        "Làm thế nào để vẽ đồ thị hàm số \\(f(x)\\) chỉ trên đoạn \\([0; 4]\\) trong GeoGebra?",
        "Dùng lệnh `Function(f, 0, 4)`.",
      ],
      [
        "Bài tập 5",
        "Nhập `f(x) = x^2 - 4x + 5` và `g(x) = Derivative(f)`. Đồ thị `g(x)` cắt trục hoành tại điểm nào?",
        "Tại \\((2; 0)\\), đúng là hoành độ điểm cực tiểu của `f(x)`.",
      ],
    ],
  },

  "g12-hdtn-1-l2": {
    methods: [
      [
        "Dựng tổng 3 vectơ trong GeoGebra 3D bằng quy tắc hình hộp",
        "Mở chế độ `3D Graphics`, nhập 3 vectơ `u = Vector((a1,a2,a3))`, `v = Vector((b1,b2,b3))`, `w = Vector((c1,c2,c3))`, sau đó nhập `s = u + v + w` và vẽ các mặt hình hộp song song để kiểm chứng đường chéo.",
      ],
      [
        "Kiểm tra độ dài và góc của vectơ tổng trên GeoGebra 3D",
        "Dùng `Length(s)` hoặc `abs(s)` tính độ dài và `Angle(u, v)` tính góc giữa hai vectơ.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tổng ba vectơ vuông góc đôi một",
        "Cho \\(\\vec{u} = (2;0;0), \\vec{v} = (0;3;0), \\vec{w} = (0;0;6)\\). Tính vectơ tổng \\(\\vec{s} = \\vec{u} + \\vec{v} + \\vec{w}\\) và độ dài \\(|\\vec{s}|\\).",
        "\\(\\vec{s} = (2; 3; 6)\\), độ dài \\(|\\vec{s}| = \\sqrt{4 + 9 + 36} = 7\\).",
      ],
      [
        "Ví dụ 3. Dựng đỉnh thứ 8 của hình hộp",
        "Trong GeoGebra 3D, biết \\(O(0;0;0), A(1;2;0), B(-1;1;0), C(0;0;3)\\). Tìm tọa độ đỉnh đối diện \\(D\\) của hình hộp tạo bởi \\(\\overrightarrow{OA}, \\overrightarrow{OB}, \\overrightarrow{OC}\\).",
        "\\(\\overrightarrow{OD} = (1-1+0; 2+1+0; 0+0+3) = (0; 3; 3) \\Rightarrow D(0; 3; 3)\\).",
      ],
      [
        "Ví dụ 4. Kiểm tra ba vectơ đồng phẳng bằng hình hộp suy biến",
        "Nếu nhập \\(\\vec{u}=(1;1;0), \\vec{v}=(0;1;1), \\vec{w}=(1;2;1)\\), hình hộp tạo thành có thể tích bằng bao nhiêu?",
        "Vì \\(\\vec{w} = \\vec{u} + \\vec{v}\\) nên ba vectơ đồng phẳng, hình hộp suy biến có thể tích bằng \\(0\\).",
      ],
      [
        "Ví dụ 5. Lực cân bằng tại một nút trong không gian",
        "Ba lực \\(\\vec{F_1}=(2;1;3), \\vec{F_2}=(-1;2;1), \\vec{F_3}\\) giữ vật đứng yên. Tìm \\(\\vec{F_3}\\).",
        "\\(\\vec{F_3} = -(\\vec{F_1} + \\vec{F_2}) = (-1; -3; -4)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính tọa độ và độ dài tổng 3 vectơ \\((1;2;-1), (2;-1;3), (-1;0;2)\\).",
        "Tổng \\((2; 1; 4)\\), độ dài \\(\\sqrt{21}\\).",
      ],
      [
        "Bài tập 3",
        "Nêu cú pháp lệnh trong GeoGebra 3D để tính tích vô hướng và tích có hướng của `u` và `v`.",
        "Tích vô hướng: `Dot(u, v)` (hoặc `u * v`); tích có hướng: `Cross(u, v)`.",
      ],
      [
        "Bài tập 4",
        "Tính thể tích hình hộp tạo bởi \\(\\vec{u}=(2;0;0), \\vec{v}=(1;3;0), \\vec{w}=(0;0;4)\\).",
        "\\(V = |[\\vec{u}, \\vec{v}] \\cdot \\vec{w}| = |(0;0;6)\\cdot(0;0;4)| = 24\\).",
      ],
      [
        "Bài tập 5",
        "Nếu tổng ba lực tác dụng vào đèn chùm bằng \\(\\vec{0}\\), hợp lực của hai dây treo có quan hệ gì với trọng lực?",
        "Hợp lực của hai dây treo cùng phương, ngược chiều và có độ lớn bằng trọng lực.",
      ],
    ],
  },

  "g12-hdtn-1-l3": {
    methods: [
      [
        "Thu thập, ghép nhóm và phân tích số liệu nhân trắc (độ dài gang tay)",
        "Đo chính xác độ dài gang tay (từ đầu ngón cái đến đầu ngón út khi căng hết cỡ, đơn vị cm), lập bảng ghép nhóm cho nam và nữ, rồi tính \\(\\bar{x}, R, \\Delta_Q, s\\) bằng bảng tính hoặc máy tính cầm tay.",
      ],
      [
        "So sánh phân bố hai nhóm mẫu bằng các số đặc trưng đo mức độ phân tán",
        "So sánh số trung bình để thấy chênh lệch kích thước trung bình, so sánh độ lệch chuẩn và khoảng tứ phân vị để đánh giá sự đồng đều giữa các nhóm.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính trung bình và độ lệch chuẩn độ dài gang tay",
        "Độ dài gang tay (cm) của 20 học sinh: \\([17;19): 4\\), \\([19;21): 10\\), \\([21;23): 6\\). Tính \\(\\bar{x}\\) và \\(s\\).",
        "\\(c_i = 18; 20; 22\\). \\(\\bar{x} = \\frac{4(18)+10(20)+6(22)}{20} = 20{,}2\\text{ cm}\\). \\(s^2 = \\frac{4(4{,}84)+10(0{,}04)+6(3{,}24)}{20} = 1{,}96 \\Rightarrow s = 1{,}4\\text{ cm}\\).",
      ],
      [
        "Ví dụ 3. Tính khoảng tứ phân vị độ dài gang tay",
        "Với bảng ở Ví dụ 2, tính \\(Q_1, Q_3\\) và \\(\\Delta_Q\\).",
        "\\(Q_1 = 19 + \\frac{5 - 4}{10}\\cdot 2 = 19{,}2\\); \\(Q_3 = 21 + \\frac{15 - 14}{6}\\cdot 2 = 21{,}33 \\Rightarrow \\Delta_Q = 2{,}13\\text{ cm}\\).",
      ],
      [
        "Ví dụ 4. Ước lượng độ dài bàn học bằng gang tay",
        "Một học sinh có gang tay chuẩn \\(20{,}2\\text{ cm}\\) đo chiều dài mặt bàn được \\(6\\) gang tay. Ước lượng chiều dài bàn.",
        "\\(6 \\times 20{,}2 = 121{,}2\\text{ cm} \\approx 1{,}21\\text{ m}\\).",
      ],
      [
        "Ví dụ 5. So sánh nhóm nam và nhóm nữ",
        "Nhóm nam có \\(\\bar{x}_1 = 21{,}5\\text{ cm}, s_1 = 1{,}1\\text{ cm}\\); nhóm nữ có \\(\\bar{x}_2 = 19{,}0\\text{ cm}, s_2 = 0{,}8\\text{ cm}\\). Nhận xét.",
        "Gang tay trung bình của nam dài hơn nữ \\(2{,}5\\text{ cm}\\), còn kích thước gang tay của nhóm nữ đồng đều hơn nhóm nam.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Bảng độ dài gang tay (cm): \\([16;18): 3\\), \\([18;20): 9\\), \\([20;22): 6\\), \\([22;24): 2\\). Tính khoảng biến thiên \\(R\\) và trung bình \\(\\bar{x}\\).",
        "\\(R = 8\\text{ cm}\\); \\(\\bar{x} = \\frac{3(17)+9(19)+6(21)+2(23)}{20} = 19{,}7\\text{ cm}\\).",
      ],
      [
        "Bài tập 3",
        "Tính độ lệch chuẩn \\(s\\) của bảng ở Bài tập 2.",
        "\\(s^2 = \\frac{3(289)+9(361)+6(441)+2(529)}{20} - 19{,}7^2 = 391 - 388{,}09 = 2{,}91 \\Rightarrow s \\approx 1{,}71\\text{ cm}\\).",
      ],
      [
        "Bài tập 4",
        "Tính trung vị \\(M_e\\) của bảng ở Bài tập 2.",
        "\\(M_e = 18 + \\frac{10 - 3}{9}\\cdot 2 \\approx 19{,}56\\text{ cm}\\).",
      ],
      [
        "Bài tập 5",
        "Học sinh có gang tay \\(19{,}5\\text{ cm}\\) đo bảng lớp được \\(15\\) gang tay. Ước lượng chiều dài bảng (m).",
        "\\(15 \\times 19{,}5 = 292{,}5\\text{ cm} = 2{,}925\\text{ m}\\).",
      ],
    ],
  },
};
