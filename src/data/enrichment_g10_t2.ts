import { EnrichmentMap } from "./lessonBuilder";

export const ENRICHMENT_G10_T2: EnrichmentMap = {
  "g10-c6-l15": {
    methods: [
      [
        "Tìm tập xác định của hàm số",
        "Biểu thức \\(\\frac{A(x)}{B(x)}\\) cần \\(B(x) \\neq 0\\); \\(\\sqrt{A(x)}\\) cần \\(A(x) \\ge 0\\); \\(\\frac{1}{\\sqrt{A(x)}}\\) cần \\(A(x) > 0\\). Giao tất cả các điều kiện để thu được tập xác định \\(D\\).",
      ],
      [
        "Xét tính đồng biến, nghịch biến trên khoảng \\((a; b)\\)",
        "Lấy \\(x_1 < x_2\\) thuộc \\((a;b)\\), xét dấu hiệu \\(f(x_2) - f(x_1)\\) hoặc tỉ số \\(T = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}\\). Nếu \\(T > 0\\) thì đồng biến; \\(T < 0\\) thì nghịch biến.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm tập xác định hàm chứa căn và mẫu",
        "Tìm tập xác định của hàm số \\(y = \\frac{\\sqrt{x + 2}}{x - 1}\\).",
        "Điều kiện: \\(\\begin{cases} x + 2 \\ge 0 \\\\ x - 1 \\neq 0 \\end{cases} \\Leftrightarrow \\begin{cases} x \\ge -2 \\\\ x \\neq 1 \\end{cases}\\). Vậy \\(D = [-2; +\\infty) \\setminus \\{1\\}\\).",
      ],
      [
        "Ví dụ 3. Tính giá trị hàm số cho bởi nhiều công thức",
        "Cho \\(f(x) = \\begin{cases} 2x + 1 & \\text{khi } x \\ge 0 \\\\ x^2 - 3 & \\text{khi } x < 0 \\end{cases}\\). Tính \\(f(2) + f(-2)\\).",
        "\\(f(2) = 2(2) + 1 = 5\\); \\(f(-2) = (-2)^2 - 3 = 1\\). Suy ra \\(f(2) + f(-2) = 6\\).",
      ],
      [
        "Ví dụ 4. Xét tính đơn điệu bằng định nghĩa",
        "Chứng minh hàm số \\(y = \\frac{2}{x - 1}\\) nghịch biến trên \\((1; +\\infty)\\).",
        "Với \\(1 < x_1 < x_2\\): \\(f(x_2) - f(x_1) = \\frac{2(x_1 - x_2)}{(x_1 - 1)(x_2 - 1)} < 0\\). Vậy hàm số nghịch biến trên \\((1; +\\infty)\\).",
      ],
      [
        "Ví dụ 5. Điểm thuộc đồ thị hàm số",
        "Tìm \\(m\\) để điểm \\(M(2; 5)\\) thuộc đồ thị hàm số \\(y = mx^2 - 3x + 3\\).",
        "Thay \\(x = 2, y = 5\\): \\(4m - 6 + 3 = 5 \\Leftrightarrow 4m = 8 \\Leftrightarrow m = 2\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm tập xác định của hàm số \\(y = \\sqrt{5 - x} + \\frac{1}{\\sqrt{x + 1}}\\).",
        "\\(5 - x \\ge 0\\) và \\(x + 1 > 0 \\Leftrightarrow -1 < x \\le 5\\), nên \\(D = (-1; 5]\\).",
      ],
      [
        "Bài tập 3",
        "Xét chiều biến thiên của hàm số \\(y = -3x + 7\\) trên \\(\\mathbb{R}\\).",
        "Với \\(x_1 < x_2\\), \\(f(x_2) - f(x_1) = -3(x_2 - x_1) < 0\\) nên hàm số nghịch biến trên \\(\\mathbb{R}\\).",
      ],
      [
        "Bài tập 4",
        "Tìm tập giá trị của hàm số \\(y = \\sqrt{x - 3} + 2\\) trên tập xác định của nó.",
        "Vì \\(\\sqrt{x-3} \\ge 0\\) nên \\(y \\ge 2\\). Tập giá trị là \\([2; +\\infty)\\).",
      ],
      [
        "Bài tập 5",
        "Tìm \\(m\\) để hàm số \\(y = \\sqrt{x - m + 1}\\) xác định trên \\([2; +\\infty)\\).",
        "Tập xác định \\([m - 1; +\\infty)\\) chứa \\([2; +\\infty) \\Leftrightarrow m - 1 \\le 2 \\Leftrightarrow m \\le 3\\).",
      ],
    ],
  },

  "g10-c6-l16": {
    methods: [
      [
        "Khảo sát và vẽ parabol \\(y = ax^2 + bx + c\\) (\\(a \\neq 0\\))",
        "Tìm đỉnh \\(I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)\\), trục đối xứng \\(x = -\\frac{b}{2a}\\), bảng biến thiên theo dấu \\(a\\), các giao điểm với \\(Ox, Oy\\) và điểm đối xứng.",
      ],
      [
        "Xác định phương trình parabol và ứng dụng cực trị",
        "Lập hệ phương trình tìm \\(a, b, c\\) từ tọa độ đỉnh, trục đối xứng hoặc các điểm đi qua. Giá trị lớn nhất/nhỏ nhất đạt tại đỉnh \\(x = -\\frac{b}{2a}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Lập bảng biến thiên parabol",
        "Tìm đỉnh, khoảng đồng biến, nghịch biến của \\(y = -x^2 + 4x - 3\\).",
        "\\(a = -1 < 0\\), hoành độ đỉnh \\(x_I = 2\\), \\(y_I = 1 \\Rightarrow I(2; 1)\\). Hàm số đồng biến trên \\((-\\infty; 2)\\) và nghịch biến trên \\((2; +\\infty)\\).",
      ],
      [
        "Ví dụ 3. Xác định parabol đi qua điểm và biết đỉnh",
        "Tìm parabol \\(y = ax^2 + bx + c\\) có đỉnh \\(I(1; -2)\\) và đi qua \\(A(3; 6)\\).",
        "Viết dạng đỉnh: \\(y = a(x - 1)^2 - 2\\). Đi qua \\(A(3; 6)\\): \\(a(2)^2 - 2 = 6 \\Rightarrow a = 2\\). Vậy \\(y = 2x^2 - 4x\\).",
      ],
      [
        "Ví dụ 4. Tìm GTLN, GTNN trên đoạn",
        "Tìm GTLN và GTNN của \\(y = x^2 - 2x - 3\\) trên đoạn \\([0; 4]\\).",
        "Đỉnh \\(x_I = 1 \\in [0; 4]\\) có \\(y(1) = -4\\). Tại hai đầu mút: \\(y(0) = -3\\), \\(y(4) = 5\\). Vậy \\(\\min = -4\\), \\(\\max = 5\\).",
      ],
      [
        "Ví dụ 5. Bài toán cầu vòm parabol",
        "Một cổng vòm dạng parabol cao \\(4\\) m, rộng chân cổng \\(8\\) m. Tính chiều cao của cổng tại vị trí cách trục đối xứng \\(2\\) m.",
        "Chọn gốc tại đỉnh hoặc mặt đất: đặt đỉnh \\(I(0; 4)\\), chân \\((\\pm 4; 0)\\) nên \\(y = a x^2 + 4\\). Thay \\((4;0) \\Rightarrow a = -\\frac{1}{4}\\). Tại \\(x = 2\\): \\(y = -\\frac{1}{4}(4) + 4 = 3\\) m.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm tọa độ giao điểm của parabol \\(y = x^2 - 3x + 2\\) với đường thẳng \\(y = x - 1\\).",
        "Giải \\(x^2 - 3x + 2 = x - 1 \\Leftrightarrow x^2 - 4x + 3 = 0 \\Rightarrow x = 1\\) hoặc \\(x = 3\\). Giao điểm: \\((1;0)\\) và \\((3;2)\\).",
      ],
      [
        "Bài tập 3",
        "Tìm \\(m\\) để hàm số \\(y = x^2 - 2mx + 3\\) đạt giá trị nhỏ nhất bằng \\(-1\\).",
        "\\(\\min y = y(m) = -m^2 + 3 = -1 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2\\).",
      ],
      [
        "Bài tập 4",
        "Một quả bóng được ném lên theo phương trình \\(h(t) = -5t^2 + 20t + 1\\) (m). Hỏi bóng đạt độ cao lớn nhất là bao nhiêu?",
        "Đỉnh tại \\(t = 2\\text{ s}\\), \\(h_{\\max} = -5(4) + 40 + 1 = 21\\) m.",
      ],
      [
        "Bài tập 5",
        "Xác định parabol \\(y = ax^2 + bx + 2\\) đi qua \\(A(1; 0)\\) và \\(B(2; 2)\\).",
        "Hệ \\(\\begin{cases} a + b + 2 = 0 \\\\ 4a + 2b + 2 = 2 \\end{cases} \\Leftrightarrow a = 2, b = -4\\). Vậy \\(y = 2x^2 - 4x + 2\\).",
      ],
    ],
  },

  "g10-c6-l17": {
    methods: [
      [
        "Xét dấu tam thức bậc hai và giải bất phương trình bậc hai",
        "Tính \\(\\Delta = b^2 - 4ac\\). Nếu \\(\\Delta < 0\\): luôn cùng dấu \\(a\\). Nếu \\(\\Delta = 0\\): cùng dấu \\(a\\) với \\(x \\neq -\\frac{b}{2a}\\). Nếu \\(\\Delta > 0\\): <strong>trong trái, ngoài cùng</strong> với dấu \\(a\\).",
      ],
      [
        "Tìm điều kiện tham số để tam thức không đổi dấu trên \\(\\mathbb{R}\\)",
        "\\(ax^2+bx+c > 0\\ \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a > 0 \\\\ \\Delta < 0 \\end{cases}\\) (thêm trường hợp \\(a = 0\\) nếu hệ số bậc hai chứa tham số).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Giải bất phương trình bậc hai có \\(\\Delta > 0\\)",
        "Giải bất phương trình \\(-x^2 + 5x - 6 \\ge 0\\).",
        "Nghiệm \\(x = 2, x = 3\\); \\(a = -1 < 0\\) nên trong khoảng hai nghiệm mang dấu dương. Tập nghiệm \\(S = [2; 3]\\).",
      ],
      [
        "Ví dụ 3. Giải bất phương trình bậc hai có \\(\\Delta \\le 0\\)",
        "Giải bất phương trình \\(x^2 - 6x + 9 > 0\\).",
        "\\((x - 3)^2 > 0 \\Leftrightarrow x \\neq 3\\). Tập nghiệm \\(S = \\mathbb{R} \\setminus \\{3\\}\\).",
      ],
      [
        "Ví dụ 4. Tìm tham số để tam thức luôn dương",
        "Tìm \\(m\\) để \\(f(x) = x^2 - 2(m-1)x + m + 5 > 0\\) với mọi \\(x \\in \\mathbb{R}\\).",
        "Vì \\(a = 1 > 0\\), cần \\(\\Delta' = (m-1)^2 - (m+5) < 0 \\Leftrightarrow m^2 - 3m - 4 < 0 \\Leftrightarrow -1 < m < 4\\).",
      ],
      [
        "Ví dụ 5. Trường hợp hệ số bậc hai chứa tham số",
        "Tìm \\(m\\) để \\(mx^2 - 2mx + 4 > 0\\) với mọi \\(x \\in \\mathbb{R}\\).",
        "Với \\(m = 0\\): \\(4 > 0\\) (luôn đúng, nhận). Với \\(m \\neq 0\\): \\(\\begin{cases} m > 0 \\\\ m^2 - 4m < 0 \\end{cases} \\Leftrightarrow 0 < m < 4\\). Kết hợp: \\(0 \\le m < 4\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Giải bất phương trình \\(2x^2 - 7x + 3 < 0\\).",
        "Nghiệm \\(x = \\frac{1}{2}, x = 3 \\Rightarrow S = \\left(\\frac{1}{2}; 3\\right)\\).",
      ],
      [
        "Bài tập 3",
        "Tìm tập xác định của hàm số \\(y = \\sqrt{-x^2 + 4x + 5}\\).",
        "Giải \\(-x^2 + 4x + 5 \\ge 0 \\Leftrightarrow -1 \\le x \\le 5 \\Rightarrow D = [-1; 5]\\).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(m\\) để phương trình \\(x^2 - 2mx + 2m + 3 = 0\\) vô nghiệm.",
        "\\(\\Delta' = m^2 - 2m - 3 < 0 \\Leftrightarrow -1 < m < 3\\).",
      ],
      [
        "Bài tập 5",
        "Tìm \\(m\\) để \\(-x^2 + 2(m+1)x - m^2 - 3 \\le 0\\) với mọi \\(x \\in \\mathbb{R}\\).",
        "\\(a = -1 < 0\\), cần \\(\\Delta' = (m+1)^2 - m^2 - 3 = 2m - 2 \\le 0 \\Leftrightarrow m \\le 1\\).",
      ],
    ],
  },

  "g10-c6-l18": {
    methods: [
      [
        "Giải phương trình dạng \\(\\sqrt{ax^2+bx+c} = \\sqrt{dx^2+ex+f}\\)",
        "Bình phương hai vế thu được phương trình bậc nhất hoặc bậc hai, giải tìm nghiệm rồi <strong>thử lại</strong> trực tiếp vào phương trình ban đầu để loại nghiệm ngoại lai.",
      ],
      [
        "Giải phương trình dạng \\(\\sqrt{ax^2+bx+c} = dx + e\\)",
        "Cách 1: Bình phương hai vế (hoặc đặt điều kiện \\(dx + e \\ge 0\\)), giải phương trình bậc hai rồi thử lại vào phương trình gốc. Cách 2: Đặt ẩn phụ nếu có biểu thức lặp.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Dạng hai căn bằng nhau",
        "Giải phương trình \\(\\sqrt{2x^2 - 3x + 1} = \\sqrt{x^2 + 2x - 5}\\).",
        "Bình phương hai vế: \\(x^2 - 5x + 6 = 0 \\Rightarrow x = 2\\) hoặc \\(x = 3\\). Thử lại: với \\(x = 2\\), \\(2(4)-6+1=3 \\ge 0\\) (nhận); với \\(x = 3\\), \\(18-9+1=10 \\ge 0\\) (nhận). Tập nghiệm \\(S = \\{2; 3\\}\\).",
      ],
      [
        "Ví dụ 3. Dạng căn bằng biểu thức bậc nhất (có loại nghiệm)",
        "Giải phương trình \\(\\sqrt{x^2 + 2x + 4} = 2x - 1\\).",
        "Bình phương: \\(x^2 + 2x + 4 = 4x^2 - 4x + 1 \\Leftrightarrow 3x^2 - 6x - 3 = 0 \\Rightarrow x = 1 \\pm \\sqrt{2}\\). Điều kiện \\(2x - 1 \\ge 0 \\Leftrightarrow x \\ge \\frac{1}{2}\\), loại \\(1 - \\sqrt{2}\\). Nghiệm duy nhất \\(x = 1 + \\sqrt{2}\\).",
      ],
      [
        "Ví dụ 4. Đặt ẩn phụ giải phương trình chứa căn",
        "Giải phương trình \\(x^2 + 3x - \\sqrt{x^2 + 3x + 2} = 4\\).",
        "Đặt \\(t = \\sqrt{x^2+3x+2} \\ge 0\\). Phương trình thành \\(t^2 - t - 6 = 0 \\Rightarrow t = 3\\) (loại \\(t = -2\\)). Giải \\(x^2+3x+2 = 9 \\Leftrightarrow x^2+3x-7 = 0 \\Rightarrow x = \\frac{-3 \\pm \\sqrt{37}}{2}\\).",
      ],
      [
        "Ví dụ 5. Ứng dụng hình học",
        "Tam giác vuông có cạnh góc vuông thứ nhất là \\(x\\) (\\(x > 0\\)), cạnh góc vuông thứ hai hơn cạnh thứ nhất \\(2\\) cm, cạnh huyền là \\(10\\) cm. Tìm \\(x\\).",
        "\\(\\sqrt{x^2 + (x+2)^2} = 10 \\Leftrightarrow 2x^2 + 4x - 96 = 0 \\Leftrightarrow x^2 + 2x - 48 = 0 \\Rightarrow x = 6\\) cm (nhận).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Giải phương trình \\(\\sqrt{3x^2 - 6x + 1} = \\sqrt{-2x^2 - 9x + 1}\\).",
        "\\(5x^2 + 3x = 0 \\Rightarrow x = 0\\) hoặc \\(x = -\\frac{3}{5}\\). Thử lại cả hai đều làm biểu thức trong căn dương, vậy \\(S = \\left\\{-\\frac{3}{5}; 0\\right\\}\\).",
      ],
      [
        "Bài tập 3",
        "Giải phương trình \\(\\sqrt{2x^2 - 5x + 3} = x - 1\\).",
        "Điều kiện \\(x \\ge 1\\). Bình phương: \\(x^2 - 3x + 2 = 0 \\Rightarrow x = 1\\) hoặc \\(x = 2\\) (cả hai thỏa mãn).",
      ],
      [
        "Bài tập 4",
        "Giải phương trình \\(\\sqrt{x^2 - 4x + 3} = 1 - x\\).",
        "Điều kiện \\(x \\le 1\\). Bình phương: \\(-2x + 2 = 0 \\Rightarrow x = 1\\) (thỏa mãn).",
      ],
      [
        "Bài tập 5",
        "Tìm tổng các nghiệm của phương trình \\(\\sqrt{x^2 + 2x + 5} = x + 3\\).",
        "Điều kiện \\(x \\ge -3\\). Bình phương: \\(x^2 + 2x + 5 = x^2 + 6x + 9 \\Leftrightarrow 4x = -4 \\Leftrightarrow x = -1\\) (nhận). Tổng nghiệm bằng \\(-1\\).",
      ],
    ],
  },

  "g10-c6-review": {
    methods: [
      [
        "Tương giao giữa parabol và đường thẳng",
        "Lập phương trình hoành độ giao điểm \\(ax^2 + bx + c = kx + m\\), biện luận số giao điểm theo dấu biệt thức \\(\\Delta\\) và định lí Vi-ét.",
      ],
      [
        "Tối ưu lợi nhuận, doanh thu bằng hàm số bậc hai",
        "Biểu diễn đại lượng cần tối ưu thành hàm bậc hai \\(f(x) = ax^2 + bx + c\\) (\\(a < 0\\)) rồi tìm hoành độ đỉnh \\(x = -\\frac{b}{2a}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Điều kiện đường thẳng cắt parabol tại 2 điểm phân biệt",
        "Tìm \\(m\\) để đường thẳng \\(d: y = 2x + m\\) cắt parabol \\(y = x^2 - 4x + 3\\) tại hai điểm phân biệt.",
        "Phương trình hoành độ: \\(x^2 - 6x + 3 - m = 0\\). Có 2 nghiệm phân biệt \\(\\Leftrightarrow \\Delta' = 9 - (3 - m) > 0 \\Leftrightarrow m > -6\\).",
      ],
      [
        "Ví dụ 3. Bài toán tối đa hóa doanh thu",
        "Giá vé \\(50\\) nghìn đồng có \\(200\\) khách. Cứ tăng giá vé \\(5\\) nghìn thì giảm \\(10\\) khách. Hỏi giá vé bao nhiêu để doanh thu lớn nhất?",
        "Gọi số lần tăng \\(5\\) nghìn là \\(x\\): \\(R(x) = (50 + 5x)(200 - 10x) = -50x^2 + 500x + 10000\\). Đỉnh tại \\(x = 5\\), giá vé \\(75\\) nghìn đồng, doanh thu tối đa \\(11\\,250\\) nghìn đồng.",
      ],
      [
        "Ví dụ 4. Tập xác định chứa bất phương trình bậc hai",
        "Tìm tập xác định của \\(y = \\frac{1}{\\sqrt{x^2 - 5x + 6}}\\).",
        "\\(x^2 - 5x + 6 > 0 \\Leftrightarrow x < 2\\) hoặc \\(x > 3\\). Vậy \\(D = (-\\infty; 2) \\cup (3; +\\infty)\\).",
      ],
      [
        "Ví dụ 5. Phương trình chứa căn kết hợp Vi-ét",
        "Giải phương trình \\(\\sqrt{3x^2 - 4x + 1} = 2x - 1\\).",
        "Điều kiện \\(x \\ge \\frac{1}{2}\\). Bình phương: \\(3x^2 - 4x + 1 = 4x^2 - 4x + 1 \\Leftrightarrow x^2 = 0 \\Rightarrow x = 0\\) (loại). Vậy phương trình vô nghiệm.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm \\(m\\) để phương trình \\(x^2 - 2(m+1)x + m^2 + 3 = 0\\) có hai nghiệm phân biệt.",
        "\\(\\Delta' = (m+1)^2 - m^2 - 3 = 2m - 2 > 0 \\Leftrightarrow m > 1\\).",
      ],
      [
        "Bài tập 3",
        "Giải bất phương trình \\(3x^2 - 10x + 3 \\le 0\\).",
        "\\(S = \\left[\\frac{1}{3}; 3\\right]\\).",
      ],
      [
        "Bài tập 4",
        "Một mảnh vườn hình chữ nhật có chu vi \\(40\\) m. Tìm diện tích lớn nhất có thể của mảnh vườn.",
        "Gọi một cạnh là \\(x\\), cạnh kia \\(20 - x\\). \\(S = x(20 - x) = -x^2 + 20x \\le 100\\text{ m}^2\\) khi \\(x = 10\\) m.",
      ],
      [
        "Bài tập 5",
        "Giải phương trình \\(\\sqrt{x^2 + 5} = x + 1\\).",
        "Điều kiện \\(x \\ge -1\\). Bình phương: \\(x^2 + 5 = x^2 + 2x + 1 \\Leftrightarrow x = 2\\) (nhận).",
      ],
    ],
  },

  "g10-c7-l19": {
    methods: [
      [
        "Viết phương trình tham số và phương trình tổng quát đường thẳng",
        "Qua \\(M_0(x_0; y_0)\\) có VTCP \\(\\vec{u}(u_1; u_2)\\): \\(\\begin{cases} x = x_0 + u_1 t \\\\ y = y_0 + u_2 t \\end{cases}\\). Có VTPT \\(\\vec{n}(a; b)\\): \\(a(x-x_0) + b(y-y_0) = 0\\).",
      ],
      [
        "Chuyển đổi qua lại giữa VTCP và VTPT",
        "Nếu \\(\\vec{u} = (u_1; u_2)\\) là VTCP thì \\(\\vec{n} = (-u_2; u_1)\\) là VTPT và ngược lại. Đường thẳng qua hai điểm \\(A, B\\) nhận \\(\\overrightarrow{AB}\\) làm VTCP.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Viết phương trình tham số từ hai điểm",
        "Viết phương trình tham số của đường thẳng đi qua \\(A(1; -2)\\) và \\(B(4; 3)\\).",
        "VTCP \\(\\overrightarrow{AB} = (3; 5)\\). Phương trình tham số: \\(\\begin{cases} x = 1 + 3t \\\\ y = -2 + 5t \\end{cases}\\).",
      ],
      [
        "Ví dụ 3. Phương trình tổng quát từ VTPT",
        "Viết phương trình tổng quát đường thẳng qua \\(M(2; -1)\\) và vuông góc với \\(\\Delta: 3x - 4y + 5 = 0\\).",
        "Đường thẳng cần tìm có VTCP \\((3; -4)\\), suy ra VTPT \\(\\vec{n} = (4; 3)\\). Phương trình: \\(4(x-2) + 3(y+1) = 0 \\Leftrightarrow 4x + 3y - 5 = 0\\).",
      ],
      [
        "Ví dụ 4. Phương trình đường trung trực đoạn thẳng",
        "Viết phương trình đường trung trực đoạn \\(AB\\) với \\(A(1; 3), B(5; -1)\\).",
        "Trung điểm \\(I(3; 1)\\); VTPT \\(\\overrightarrow{AB} = (4; -4) \\parallel (1; -1)\\). Phương trình: \\(1(x - 3) - 1(y - 1) = 0 \\Leftrightarrow x - y - 2 = 0\\).",
      ],
      [
        "Ví dụ 5. Phương trình đoạn chắn",
        "Viết phương trình đường thẳng đi qua \\(A(3; 0)\\) và \\(B(0; -2)\\).",
        "Dùng phương trình đoạn chắn: \\(\\frac{x}{3} + \\frac{y}{-2} = 1 \\Leftrightarrow 2x - 3y - 6 = 0\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Chuyển phương trình tham số \\(\\begin{cases} x = 2 - t \\\\ y = 1 + 3t \\end{cases}\\) về phương trình tổng quát.",
        "VTCP \\((-1; 3) \\Rightarrow\\) VTPT \\((3; 1)\\). Phương trình: \\(3(x-2) + (y-1) = 0 \\Leftrightarrow 3x + y - 7 = 0\\).",
      ],
      [
        "Bài tập 3",
        "Viết phương trình tổng quát đường cao \\(AH\\) của tam giác \\(ABC\\) với \\(A(2; 1), B(0; 3), C(4; 5)\\).",
        "VTPT \\(\\overrightarrow{BC} = (4; 2) \\parallel (2; 1)\\). Phương trình \\(AH: 2(x-2) + (y-1) = 0 \\Leftrightarrow 2x + y - 5 = 0\\).",
      ],
      [
        "Bài tập 4",
        "Viết phương trình đường thẳng qua \\(M(-1; 4)\\) và song song với \\(d: 2x - 5y + 1 = 0\\).",
        "\\(2(x + 1) - 5(y - 4) = 0 \\Leftrightarrow 2x - 5y + 22 = 0\\).",
      ],
      [
        "Bài tập 5",
        "Tìm hệ số góc của đường thẳng \\(3x - 2y + 4 = 0\\).",
        "Đưa về \\(y = \\frac{3}{2}x + 2\\), hệ số góc \\(k = \\frac{3}{2}\\).",
      ],
    ],
  },

  "g10-c7-l20": {
    methods: [
      [
        "Xét vị trí tương đối giữa hai đường thẳng",
        "So sánh tỉ số các hệ số của \\(a_1 x + b_1 y + c_1 = 0\\) và \\(a_2 x + b_2 y + c_2 = 0\\): cắt nhau nếu \\(\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}\\); song song nếu \\(\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}\\); trùng nhau nếu bằng nhau cả 3 tỉ số.",
      ],
      [
        "Tính góc giữa hai đường thẳng và khoảng cách từ điểm đến đường thẳng",
        "\\(\\cos(\\Delta_1, \\Delta_2) = \\frac{|a_1 a_2 + b_1 b_2|}{\\sqrt{a_1^2+b_1^2}\\sqrt{a_2^2+b_2^2}}\\) và \\(d(M, \\Delta) = \\frac{|ax_M + by_M + c|}{\\sqrt{a^2+b^2}}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Xét vị trí tương đối và tìm giao điểm",
        "Xét vị trí tương đối của \\(\\Delta_1: 2x - y + 1 = 0\\) và \\(\\Delta_2: x + y - 4 = 0\\).",
        "Vì \\(\\frac{2}{1} \\neq \\frac{-1}{1}\\) nên hai đường thẳng cắt nhau. Giải hệ được giao điểm \\(I(1; 3)\\).",
      ],
      [
        "Ví dụ 3. Tính góc giữa hai đường thẳng",
        "Tính góc giữa \\(d_1: x - 2y + 1 = 0\\) và \\(d_2: 3x - y - 2 = 0\\).",
        "\\(\\cos(d_1, d_2) = \\frac{|1(3) + (-2)(-1)|}{\\sqrt{5}\\sqrt{10}} = \\frac{5}{5\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\Rightarrow (d_1, d_2) = 45^\\circ\\).",
      ],
      [
        "Ví dụ 4. Khoảng cách giữa hai đường thẳng song song",
        "Tính khoảng cách giữa \\(\\Delta_1: 3x - 4y + 2 = 0\\) và \\(\\Delta_2: 3x - 4y - 8 = 0\\).",
        "Chọn \\(M(2; 2) \\in \\Delta_1\\). Khi đó \\(d(\\Delta_1, \\Delta_2) = d(M, \\Delta_2) = \\frac{|3(2) - 4(2) - 8|}{\\sqrt{3^2+(-4)^2}} = \\frac{10}{5} = 2\\).",
      ],
      [
        "Ví dụ 5. Tính diện tích tam giác qua khoảng cách",
        "Cho \\(A(1; 2), B(0; 0), C(3; 4)\\). Tính chiều cao \\(h_A\\) và diện tích tam giác \\(ABC\\).",
        "Phương trình \\(BC: 4x - 3y = 0\\), độ dài \\(BC = 5\\). \\(h_A = d(A, BC) = \\frac{|4(1) - 3(2)|}{5} = \\frac{2}{5}\\). Suy ra \\(S = \\frac{1}{2} \\cdot 5 \\cdot \\frac{2}{5} = 1\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính khoảng cách từ \\(M(-1; 3)\\) đến đường thẳng \\(\\Delta: 5x + 12y - 5 = 0\\).",
        "\\(d(M, \\Delta) = \\frac{|-5 + 36 - 5|}{13} = \\frac{26}{13} = 2\\).",
      ],
      [
        "Bài tập 3",
        "Tìm \\(m\\) để \\(d_1: mx + 2y - 1 = 0\\) và \\(d_2: 3x - 6y + 4 = 0\\) vuông góc với nhau.",
        "\\(\\vec{n_1}\\cdot\\vec{n_2} = 0 \\Leftrightarrow 3m - 12 = 0 \\Leftrightarrow m = 4\\).",
      ],
      [
        "Bài tập 4",
        "Tính góc giữa \\(d_1: x + \\sqrt{3}y - 2 = 0\\) và \\(d_2: y + 5 = 0\\).",
        "\\(\\cos\\varphi = \\frac{|\\sqrt{3}|}{2 \\cdot 1} = \\frac{\\sqrt{3}}{2} \\Rightarrow \\varphi = 30^\\circ\\).",
      ],
      [
        "Bài tập 5",
        "Tìm điểm \\(M \\in Ox\\) cách đường thẳng \\(\\Delta: 3x + 4y - 6 = 0\\) một khoảng bằng \\(3\\).",
        "\\(M(x; 0)\\): \\(\\frac{|3x - 6|}{5} = 3 \\Leftrightarrow |3x - 6| = 15 \\Rightarrow x = 7\\) hoặc \\(x = -3\\). Vậy \\(M(7; 0)\\) hoặc \\(M(-3; 0)\\).",
      ],
    ],
  },

  "g10-c7-l21": {
    methods: [
      [
        "Nhận dạng phương trình đường tròn, tìm tâm và bán kính",
        "Dạng chuẩn \\((x-a)^2 + (y-b)^2 = R^2\\) có tâm \\(I(a;b)\\), bán kính \\(R\\). Dạng khai triển \\(x^2+y^2-2ax-2by+c=0\\) là đường tròn khi \\(a^2+b^2-c > 0\\), bán kính \\(R = \\sqrt{a^2+b^2-c}\\).",
      ],
      [
        "Viết phương trình tiếp tuyến của đường tròn",
        "Tiếp tuyến tại \\(M_0(x_0; y_0) \\in (C)\\) nhận \\(\\overrightarrow{IM_0}\\) làm VTPT: \\((x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0\\). Tiếp tuyến có phương cho trước dùng điều kiện \\(d(I, \\Delta) = R\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm tâm và bán kính từ dạng khai triển",
        "Tìm tâm và bán kính đường tròn \\(x^2 + y^2 - 6x + 4y - 3 = 0\\).",
        "\\(a = 3, b = -2, c = -3\\). Tâm \\(I(3; -2)\\), bán kính \\(R = \\sqrt{9 + 4 - (-3)} = 4\\).",
      ],
      [
        "Ví dụ 3. Đường tròn có đường kính \\(AB\\)",
        "Viết phương trình đường tròn đường kính \\(AB\\) với \\(A(1; 5), B(5; -1)\\).",
        "Tâm là trung điểm \\(I(3; 2)\\); \\(R = IA = \\sqrt{4 + 9} = \\sqrt{13}\\). Phương trình: \\((x - 3)^2 + (y - 2)^2 = 13\\).",
      ],
      [
        "Ví dụ 4. Đường tròn tiếp xúc với một đường thẳng",
        "Viết phương trình đường tròn tâm \\(I(2; -1)\\) và tiếp xúc với \\(\\Delta: 3x - 4y + 5 = 0\\).",
        "\\(R = d(I, \\Delta) = \\frac{|6 + 4 + 5|}{5} = 3\\). Phương trình: \\((x - 2)^2 + (y + 1)^2 = 9\\).",
      ],
      [
        "Ví dụ 5. Tiếp tuyến tại một điểm thuộc đường tròn",
        "Viết phương trình tiếp tuyến của \\((x - 1)^2 + (y + 2)^2 = 25\\) tại điểm \\(M(4; 2)\\).",
        "Tâm \\(I(1; -2)\\), VTPT \\(\\overrightarrow{IM} = (3; 4)\\). Tiếp tuyến: \\(3(x - 4) + 4(y - 2) = 0 \\Leftrightarrow 3x + 4y - 20 = 0\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm \\(m\\) để \\(x^2 + y^2 - 2mx + 4y + 5 = 0\\) là phương trình đường tròn.",
        "\\(m^2 + 4 - 5 > 0 \\Leftrightarrow m^2 > 1 \\Leftrightarrow m < -1\\) hoặc \\(m > 1\\).",
      ],
      [
        "Bài tập 3",
        "Viết phương trình đường tròn đi qua ba điểm \\(O(0;0), A(4;0), B(0;6)\\).",
        "Tam giác \\(OAB\\) vuông tại \\(O\\) nên tâm là trung điểm \\(AB\\) là \\(I(2; 3)\\), \\(R = \\sqrt{13}\\). Phương trình: \\((x-2)^2 + (y-3)^2 = 13\\).",
      ],
      [
        "Bài tập 4",
        "Viết phương trình tiếp tuyến của đường tròn \\(x^2 + y^2 = 10\\) tại điểm \\(M(1; -3)\\).",
        "\\(1(x - 1) - 3(y + 3) = 0 \\Leftrightarrow x - 3y - 10 = 0\\).",
      ],
      [
        "Bài tập 5",
        "Viết phương trình tiếp tuyến của \\((x-1)^2 + (y-2)^2 = 5\\) biết tiếp tuyến song song với \\(d: x + 2y = 0\\).",
        "Tiếp tuyến có dạng \\(x + 2y + c = 0\\). \\(d(I, \\Delta) = \\frac{|1 + 4 + c|}{\\sqrt{5}} = \\sqrt{5} \\Leftrightarrow |c + 5| = 5 \\Rightarrow c = 0\\) hoặc \\(c = -10\\). Vậy \\(x + 2y = 0\\) hoặc \\(x + 2y - 10 = 0\\).",
      ],
    ],
  },

  "g10-c7-l22": {
    methods: [
      [
        "Xác định yếu tố của Elip \\(\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1\\) (\\(a > b > 0\\))",
        "\\(c = \\sqrt{a^2 - b^2}\\); trục lớn \\(2a\\), trục nhỏ \\(2b\\), tiêu cự \\(2c\\), tiêu điểm \\(F_{1,2}(\\pm c; 0)\\), tổng khoảng cách \\(MF_1 + MF_2 = 2a\\).",
      ],
      [
        "Xác định yếu tố của Hypebol và Parabol",
        "Hypebol \\(\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1\\): \\(c = \\sqrt{a^2 + b^2}\\), \\(|MF_1 - MF_2| = 2a\\). Parabol \\(y^2 = 2px\\) (\\(p > 0\\)): tiêu điểm \\(F\\left(\\frac{p}{2}; 0\\right)\\), đường chuẩn \\(x = -\\frac{p}{2}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Các yếu tố của Elip",
        "Cho elip \\(\\frac{x^2}{25} + \\frac{y^2}{9} = 1\\). Tìm độ dài hai trục, tiêu cự và tọa độ tiêu điểm.",
        "\\(a = 5, b = 3 \\Rightarrow c = \\sqrt{25 - 9} = 4\\). Trục lớn \\(10\\), trục nhỏ \\(6\\), tiêu cự \\(8\\), tiêu điểm \\(F_1(-4; 0), F_2(4; 0)\\).",
      ],
      [
        "Ví dụ 3. Viết phương trình chính tắc Hypebol",
        "Viết phương trình chính tắc hypebol có một tiêu điểm \\(F_2(5; 0)\\) và đi qua đỉnh \\(A_2(3; 0)\\).",
        "\\(c = 5, a = 3 \\Rightarrow b^2 = c^2 - a^2 = 16\\). Phương trình: \\(\\frac{x^2}{9} - \\frac{y^2}{16} = 1\\).",
      ],
      [
        "Ví dụ 4. Tìm tiêu điểm và đường chuẩn Parabol",
        "Tìm tiêu điểm và phương trình đường chuẩn của parabol \\(y^2 = 12x\\).",
        "\\(2p = 12 \\Rightarrow p = 6\\). Tiêu điểm \\(F(3; 0)\\), đường chuẩn \\(\\Delta: x = -3\\).",
      ],
      [
        "Ví dụ 5. Viết phương trình Parabol đi qua một điểm",
        "Viết phương trình chính tắc của parabol đi qua điểm \\(M(2; 4)\\).",
        "Thay \\(x = 2, y = 4\\) vào \\(y^2 = 2px\\): \\(16 = 4p \\Rightarrow p = 4\\). Vậy \\(y^2 = 8x\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Viết phương trình chính tắc elip có trục lớn bằng \\(12\\) và tiêu cự bằng \\(8\\).",
        "\\(a = 6, c = 4 \\Rightarrow b^2 = 36 - 16 = 20\\). Vậy \\(\\frac{x^2}{36} + \\frac{y^2}{20} = 1\\).",
      ],
      [
        "Bài tập 3",
        "Cho hypebol \\(\\frac{x^2}{16} - \\frac{y^2}{9} = 1\\). Tìm tiêu điểm và hiệu khoảng cách \\(|MF_1 - MF_2|\\).",
        "\\(a = 4, b = 3 \\Rightarrow c = 5\\). Tiêu điểm \\((\\pm 5; 0)\\), \\(|MF_1 - MF_2| = 2a = 8\\).",
      ],
      [
        "Bài tập 4",
        "Cho parabol \\(y^2 = 6x\\) và điểm \\(M(x_0; y_0)\\) thuộc parabol có \\(x_0 = 2\\). Tính khoảng cách \\(MF\\) từ \\(M\\) đến tiêu điểm.",
        "\\(p = 3\\), theo tính chất parabol \\(MF = d(M, \\Delta) = x_0 + \\frac{p}{2} = 2 + 1{,}5 = 3{,}5\\).",
      ],
      [
        "Bài tập 5",
        "Một điểm \\(M\\) nằm trên elip \\(\\frac{x^2}{100} + \\frac{y^2}{64} = 1\\) có \\(MF_1 = 7\\). Tính \\(MF_2\\).",
        "\\(a = 10 \\Rightarrow MF_1 + MF_2 = 20 \\Rightarrow MF_2 = 13\\).",
      ],
    ],
  },

  "g10-c7-review": {
    methods: [
      [
        "Xử lí giao điểm đường thẳng và đường tròn",
        "Tính \\(d = d(I, \\Delta)\\) và so sánh với \\(R\\). Khi cắt nhau theo dây cung \\(AB\\), độ dài dây cung là \\(AB = 2\\sqrt{R^2 - d^2}\\).",
      ],
      [
        "Phân biệt nhanh ba đường conic",
        "Elip: dấu cộng \\(\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\); Hypebol: dấu trừ \\(\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\); Parabol: bậc nhất một ẩn \\(y^2 = 2px\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính độ dài dây cung",
        "Cho đường tròn \\((x-1)^2 + (y+1)^2 = 25\\) và đường thẳng \\(\\Delta: 3x + 4y - 14 = 0\\). Tính độ dài dây cung cắt ra.",
        "Tâm \\(I(1; -1), R = 5\\). \\(d(I, \\Delta) = \\frac{|3 - 4 - 14|}{5} = 3\\). Độ dài dây cung \\(AB = 2\\sqrt{5^2 - 3^2} = 8\\).",
      ],
      [
        "Ví dụ 3. Tìm điểm đối xứng qua đường thẳng",
        "Tìm ảnh \\(A'\\) của \\(A(1; 2)\\) qua phép đối xứng trục \\(\\Delta: x - y + 3 = 0\\).",
        "Đường thẳng qua \\(A\\) vuông góc \\(\\Delta\\): \\(x + y - 3 = 0\\). Giao điểm \\(H(0; 3)\\) là trung điểm \\(AA'\\), suy ra \\(A'(-1; 4)\\).",
      ],
      [
        "Ví dụ 4. Viết phương trình elip đi qua 2 điểm",
        "Viết phương trình chính tắc elip đi qua \\(M(2; 0)\\) và \\(N\\left(1; \\frac{\\sqrt{3}}{2}\\right)\\).",
        "Từ \\(M(2;0) \\Rightarrow a = 2\\). Thay \\(N\\): \\(\\frac{1}{4} + \\frac{3}{4b^2} = 1 \\Rightarrow b^2 = 1\\). Vậy \\(\\frac{x^2}{4} + y^2 = 1\\).",
      ],
      [
        "Ví dụ 5. Bài toán phản xạ parabol",
        "Một chảo thu sóng mặt cắt dạng parabol \\(y^2 = 2px\\) rộng \\(4\\) m, sâu \\(1\\) m. Bộ thu đặt tại tiêu điểm cách đỉnh bao nhiêu mét?",
        "Điểm vành chảo \\((1; 2)\\) thuộc parabol: \\(2^2 = 2p(1) \\Rightarrow p = 2\\). Tiêu điểm cách đỉnh \\(\\frac{p}{2} = 1\\) m.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm tọa độ hình chiếu của \\(M(3; 1)\\) lên đường thẳng \\(\\Delta: x + 2y - 10 = 0\\).",
        "Đường qua \\(M\\) vuông góc \\(\\Delta\\): \\(2x - y - 5 = 0\\). Giải hệ được \\(H(4; 3)\\).",
      ],
      [
        "Bài tập 3",
        "Đường thẳng \\(d: 4x - 3y + m = 0\\) tiếp xúc với đường tròn \\(x^2 + y^2 = 4\\) khi \\(m\\) bằng bao nhiêu?",
        "\\(d(O, d) = \\frac{|m|}{5} = 2 \\Leftrightarrow m = \\pm 10\\).",
      ],
      [
        "Bài tập 4",
        "Tìm phương trình đường chuẩn của parabol \\(y^2 = 20x\\).",
        "\\(p = 10 \\Rightarrow x = -5\\).",
      ],
      [
        "Bài tập 5",
        "Tính tiêu cự của hypebol \\(9x^2 - 16y^2 = 144\\).",
        "Chia 144: \\(\\frac{x^2}{16} - \\frac{y^2}{9} = 1 \\Rightarrow c = 5\\), tiêu cự \\(2c = 10\\).",
      ],
    ],
  },

  "g10-c8-l23": {
    methods: [
      [
        "Phân biệt quy tắc cộng và quy tắc nhân",
        "<strong>Quy tắc cộng</strong>: công việc chia thành nhiều <em>trường hợp rời nhau</em> (chọn 1 trong các phương án). <strong>Quy tắc nhân</strong>: công việc thực hiện qua nhiều <em>bước liên tiếp</em>.",
      ],
      [
        "Đếm số tự nhiên có điều kiện chia hết, chẵn/lẻ",
        "Luôn ưu tiên chọn chữ số có điều kiện ràng buộc chặt nhất trước (chữ số hàng đơn vị với điều kiện chẵn/lẻ/chia hết cho 5; chữ số đầu tiên khác \\(0\\)). Khi có số \\(0\\) nên tách trường hợp.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Chọn trang phục (quy tắc nhân)",
        "Bạn Nam có \\(4\\) chiếc áo sơ mi và \\(3\\) chiếc quần âu. Có bao nhiêu cách chọn một bộ gồm 1 áo và 1 quần?",
        "Bước 1 chọn áo: \\(4\\) cách; Bước 2 chọn quần: \\(3\\) cách. Theo quy tắc nhân có \\(4 \\times 3 = 12\\) cách.",
      ],
      [
        "Ví dụ 3. Đếm số tự nhiên có chữ số khác nhau",
        "Từ các chữ số \\(\\{1; 2; 3; 4; 5\\}\\), lập được bao nhiêu số tự nhiên gồm 3 chữ số đôi một khác nhau?",
        "Chọn hàng trăm: \\(5\\) cách; hàng chục: \\(4\\) cách; hàng đơn vị: \\(3\\) cách. Tổng cộng \\(5 \\times 4 \\times 3 = 60\\) số.",
      ],
      [
        "Ví dụ 4. Đếm số chẵn có chứa chữ số 0",
        "Từ \\(\\{0; 1; 2; 3; 4\\}\\), lập được bao nhiêu số chẵn có 3 chữ số đôi một khác nhau?",
        "TH1 (tận cùng là 0): chọn 2 chữ số đầu có \\(4 \\times 3 = 12\\) số. TH2 (tận cùng 2 hoặc 4): tận cùng 2 cách, hàng trăm 3 cách (khác 0), hàng chục 3 cách \\(\\Rightarrow 2 \\times 3 \\times 3 = 18\\) số. Tổng: \\(12 + 18 = 30\\) số.",
      ],
      [
        "Ví dụ 5. Đếm số ước nguyên dương",
        "Số \\(72 = 2^3 \\cdot 3^2\\) có bao nhiêu ước nguyên dương?",
        "Mỗi ước có dạng \\(2^a \\cdot 3^b\\) với \\(a \\in \\{0;1;2;3\\}\\) (4 cách), \\(b \\in \\{0;1;2\\}\\) (3 cách). Vậy có \\(4 \\times 3 = 12\\) ước.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Từ thành phố A đến B có \\(3\\) tuyến đường, từ B đến C có \\(4\\) tuyến đường. Có bao nhiêu cách đi từ A đến C qua B rồi quay lại A mà không đi lại tuyến cũ?",
        "Đi: \\(3 \\times 4 = 12\\); Về: \\(3 \\times 2 = 6\\). Tổng cộng \\(12 \\times 6 = 72\\) cách.",
      ],
      [
        "Bài tập 3",
        "Từ \\(\\{1; 2; 3; 4; 5; 6\\}\\), lập được bao nhiêu số lẻ có 3 chữ số (không nhất thiết khác nhau)?",
        "Hàng trăm 6 cách, hàng chục 6 cách, hàng đơn vị (1, 3, 5) có 3 cách \\(\\Rightarrow 6 \\times 6 \\times 3 = 108\\) số.",
      ],
      [
        "Bài tập 4",
        "Một hộp có \\(5\\) bút xanh và \\(7\\) bút đỏ. Có bao nhiêu cách chọn 1 cây bút bất kì?",
        "Theo quy tắc cộng: \\(5 + 7 = 12\\) cách.",
      ],
      [
        "Bài tập 5",
        "Một mật khẩu gồm 2 chữ cái in hoa (26 chữ) theo sau là 2 chữ số (0–9). Có bao nhiêu mật khẩu?",
        "\\(26^2 \\times 10^2 = 67\\,600\\) mật khẩu.",
      ],
    ],
  },

  "g10-c8-l24": {
    methods: [
      [
        "Phân biệt Hoán vị (\\(P_n\\)), Chỉnh hợp (\\(A_n^k\\)) và Tổ hợp (\\(C_n^k\\))",
        "Sắp xếp <strong>tất cả</strong> \\(n\\) phần tử \\(\\Rightarrow P_n = n!\\). Chọn \\(k\\) phần tử <strong>có thứ tự</strong> \\(\\Rightarrow A_n^k = \\frac{n!}{(n-k)!}\\). Chọn \\(k\\) phần tử <strong>không phân biệt thứ tự</strong> \\(\\Rightarrow C_n^k = \\frac{n!}{k!(n-k)!}\\).",
      ],
      [
        "Kĩ thuật gộp khối và phương pháp phần bù",
        "Khi yêu cầu các phần tử \"đứng cạnh nhau\": gộp thành 1 khối rồi nhân thêm hoán vị nội bộ. Khi yêu cầu \"có ít nhất 1...\": lấy tổng số cách trừ số cách không có phần tử nào.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Hoán vị có điều kiện đứng cạnh nhau",
        "Xếp \\(3\\) bạn nam và \\(2\\) bạn nữ thành hàng ngang sao cho \\(2\\) bạn nữ luôn đứng cạnh nhau. Có bao nhiêu cách?",
        "Gộp 2 bạn nữ thành 1 khối (\\(2!\\) cách xếp nội bộ), cùng 3 nam tạo 4 đối tượng (\\(4!\\) cách). Tổng: \\(2! \\times 4! = 48\\) cách.",
      ],
      [
        "Ví dụ 3. Chỉnh hợp trong bầu ban cán sự",
        "Lớp có \\(35\\) học sinh. Có bao nhiêu cách chọn 1 lớp trưởng, 1 lớp phó và 1 bí thư (mỗi người giữ 1 chức vụ)?",
        "Có phân biệt thứ tự chức vụ nên số cách là \\(A_{35}^3 = 35 \\times 34 \\times 33 = 39\\,270\\) cách.",
      ],
      [
        "Ví dụ 4. Tổ hợp chọn đội thi (phương pháp phần bù)",
        "Từ \\(6\\) nam và \\(4\\) nữ, chọn một đội \\(4\\) người sao cho có ít nhất \\(1\\) nữ.",
        "Tổng số cách chọn: \\(C_{10}^4 = 210\\). Số cách chỉ toàn nam: \\(C_6^4 = 15\\). Đáp số: \\(210 - 15 = 195\\) cách.",
      ],
      [
        "Ví dụ 5. Đếm tam giác từ các điểm",
        "Cho \\(10\\) điểm phân biệt trong đó không có 3 điểm nào thẳng hàng. Lập được bao nhiêu tam giác?",
        "Cứ 3 điểm không thẳng hàng tạo 1 tam giác: \\(C_{10}^3 = 120\\) tam giác.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính số đường chéo của một đa giác lồi \\(10\\) cạnh.",
        "\\(C_{10}^2 - 10 = 45 - 10 = 35\\) đường chéo.",
      ],
      [
        "Bài tập 3",
        "Giải phương trình \\(C_n^2 = 28\\) (\\(n \\in \\mathbb{N}, n \\ge 2\\)).",
        "\\(\\frac{n(n-1)}{2} = 28 \\Leftrightarrow n^2 - n - 56 = 0 \\Rightarrow n = 8\\).",
      ],
      [
        "Bài tập 4",
        "Từ \\(5\\) bông hồng và \\(4\\) bông cúc, chọn bó hoa gồm \\(3\\) hồng và \\(2\\) cúc. Có bao nhiêu cách?",
        "\\(C_5^3 \\cdot C_4^2 = 10 \\times 6 = 60\\) cách.",
      ],
      [
        "Bài tập 5",
        "Có bao nhiêu cách xếp \\(5\\) học sinh thành một hàng ngang sao cho An và Bình không đứng cạnh nhau?",
        "Tổng \\(5! = 120\\), đứng cạnh nhau \\(2! \\cdot 4! = 48 \\Rightarrow 120 - 48 = 72\\) cách.",
      ],
    ],
  },

  "g10-c8-l25": {
    methods: [
      [
        "Khai triển nhanh nhị thức Newton với \\(n = 4, 5\\)",
        "Sử dụng hàng thứ 4 (\\(1, 4, 6, 4, 1\\)) và hàng thứ 5 (\\(1, 5, 10, 10, 5, 1\\)) của tam giác Pascal: \\((a+b)^n = \\sum_{k=0}^n C_n^k a^{n-k} b^k\\).",
      ],
      [
        "Tìm hệ số của số hạng chứa \\(x^m\\) và tính tổng hệ số",
        "Viết số hạng tổng quát \\(T_{k+1} = C_n^k a^{n-k} b^k\\), tách phần hệ số và lũy thừa của \\(x\\), cho số mũ bằng \\(m\\) để tìm \\(k\\). Tổng tất cả các hệ số thu được bằng cách thay \\(x = 1\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Khai triển \\((2x - 1)^4\\)",
        "Khai triển biểu thức \\((2x - 1)^4\\).",
        "\\((2x)^4 - 4(2x)^3 + 6(2x)^2 - 4(2x) + 1 = 16x^4 - 32x^3 + 24x^2 - 8x + 1\\).",
      ],
      [
        "Ví dụ 3. Tìm hệ số của \\(x^3\\) trong khai triển bậc 5",
        "Tìm hệ số của \\(x^3\\) trong khai triển \\((x + 2)^5\\).",
        "Số hạng tổng quát \\(C_5^k x^{5-k} 2^k\\). Cho \\(5 - k = 3 \\Rightarrow k = 2\\). Hệ số là \\(C_5^2 \\cdot 2^2 = 10 \\times 4 = 40\\).",
      ],
      [
        "Ví dụ 4. Tìm số hạng không chứa \\(x\\)",
        "Tìm số hạng không chứa \\(x\\) trong khai triển \\(\\left(x + \\frac{2}{x}\\right)^4\\).",
        "\\(T_{k+1} = C_4^k x^{4-k} \\cdot 2^k x^{-k} = C_4^k 2^k x^{4 - 2k}\\). Cho \\(4 - 2k = 0 \\Rightarrow k = 2\\). Số hạng cần tìm là \\(C_4^2 \\cdot 2^2 = 24\\).",
      ],
      [
        "Ví dụ 5. Tính tổng tổ hợp bằng cách chọn giá trị \\(x\\)",
        "Tính tổng \\(S = C_5^0 + 2C_5^1 + 2^2 C_5^2 + 2^3 C_5^3 + 2^4 C_5^4 + 2^5 C_5^5\\).",
        "Nhận thấy \\(S = (1 + 2)^5 = 3^5 = 243\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm hệ số của \\(x^2\\) trong khai triển \\((3x - 2)^4\\).",
        "\\(k = 2\\): \\(C_4^2 \\cdot 3^2 \\cdot (-2)^2 = 6 \\times 9 \\times 4 = 216\\).",
      ],
      [
        "Bài tập 3",
        "Tính tổng tất cả các hệ số trong khai triển \\((3x - 2)^5\\).",
        "Thay \\(x = 1\\): \\((3 - 2)^5 = 1\\).",
      ],
      [
        "Bài tập 4",
        "Khai triển \\((x + 1)^5\\) rồi dùng kết quả tính gần đúng \\(1{,}01^5\\) đến 4 chữ số thập phân.",
        "\\((1+0{,}01)^5 = 1 + 5(0{,}01) + 10(0{,}0001) + \\dots \\approx 1{,}0510\\).",
      ],
      [
        "Bài tập 5",
        "Tìm hệ số của \\(x^4\\) trong khai triển \\(x(2x + 1)^4\\).",
        "Cần số hạng chứa \\(x^3\\) trong \\((2x+1)^4\\): \\(C_4^1 (2x)^3 \\cdot 1 = 32x^3\\), vậy hệ số của \\(x^4\\) là \\(32\\).",
      ],
    ],
  },

  "g10-c8-review": {
    methods: [
      [
        "Kết hợp quy tắc đếm với tổ hợp, chỉnh hợp",
        "Phân tích bài toán thành các trường hợp (cộng) hoặc các giai đoạn (nhân), mỗi giai đoạn dùng \\(P_n, A_n^k\\) hoặc \\(C_n^k\\) phù hợp.",
      ],
      [
        "Chiến lược giải bài toán đếm hình học",
        "Đếm hình (đoạn thẳng, tam giác, tứ giác, hình chữ nhật) bằng cách chọn tổ hợp đỉnh hoặc cặp đường thẳng song song, sau đó trừ các bộ thẳng hàng.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Đếm số chia hết cho 5",
        "Từ \\(\\{0; 1; 2; 3; 4; 5\\}\\), lập được bao nhiêu số tự nhiên có 3 chữ số khác nhau chia hết cho \\(5\\)?",
        "Tận cùng 0: \\(5 \\times 4 = 20\\) số. Tận cùng 5: hàng trăm 4 cách (khác 0, 5), hàng chục 4 cách \\(\\Rightarrow 16\\) số. Tổng: \\(36\\) số.",
      ],
      [
        "Ví dụ 3. Đếm số tam giác trên hai đường thẳng song song",
        "Cho 5 điểm trên đường thẳng \\(d_1\\) và 4 điểm trên đường thẳng \\(d_2 \\parallel d_1\\). Lập được bao nhiêu tam giác có đỉnh là các điểm đã cho?",
        "TH1 (2 điểm trên \\(d_1\\), 1 trên \\(d_2\\)): \\(C_5^2 C_4^1 = 40\\). TH2 (1 trên \\(d_1\\), 2 trên \\(d_2\\)): \\(C_5^1 C_4^2 = 30\\). Tổng: \\(70\\) tam giác.",
      ],
      [
        "Ví dụ 4. Tìm hệ số trong tích hai khai triển",
        "Tìm hệ số của \\(x^2\\) trong khai triển \\((1 + x)^4 + (1 - 2x)^5\\).",
        "Hệ số là \\(C_4^2 + C_5^2 (-2)^2 = 6 + 10 \\times 4 = 46\\).",
      ],
      [
        "Ví dụ 5. Xếp xen kẽ nam và nữ",
        "Có bao nhiêu cách xếp 3 nam và 3 nữ thành hàng ngang sao cho nam nữ ngồi xen kẽ nhau?",
        "Xếp nam trước: \\(3!\\) cách, xếp nữ vào 3 vị trí còn lại: \\(3!\\) cách; có 2 kiểu bắt đầu (nam đầu hoặc nữ đầu). Tổng: \\(2 \\times 3! \\times 3! = 72\\) cách.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Từ 8 câu hỏi dễ và 5 câu hỏi khó, chọn đề thi gồm 4 câu có đúng 1 câu khó. Có bao nhiêu cách?",
        "\\(C_8^3 \\cdot C_5^1 = 56 \\times 5 = 280\\) cách.",
      ],
      [
        "Bài tập 3",
        "Tính tổng \\(C_4^0 - C_4^1 + C_4^2 - C_4^3 + C_4^4\\).",
        "Bằng \\((1 - 1)^4 = 0\\).",
      ],
      [
        "Bài tập 4",
        "Giải phương trình \\(A_n^2 - C_n^2 = 15\\).",
        "\\(n(n-1) - \\frac{n(n-1)}{2} = 15 \\Leftrightarrow n(n-1) = 30 \\Rightarrow n = 6\\).",
      ],
      [
        "Bài tập 5",
        "Một bàn tròn không đánh số? (Với hàng ngang): có bao nhiêu cách xếp 6 quyển sách Toán, Lí, Hóa, Sinh, Văn, Anh lên kệ dài sao cho Toán và Lí ở hai đầu kệ?",
        "Xếp Toán, Lí vào 2 đầu: \\(2!\\) cách; 4 quyển còn lại: \\(4!\\) cách. Tổng \\(2 \\times 24 = 48\\) cách.",
      ],
    ],
  },

  "g10-c9-l26": {
    methods: [
      [
        "Mô tả không gian mẫu và biến cố",
        "Liệt kê đầy đủ các kết quả đồng khả năng của phép thử để tính \\(n(\\Omega)\\), xác định tập kết quả thuận lợi \\(A\\) và tính \\(n(A)\\).",
      ],
      [
        "Tính xác suất theo định nghĩa cổ điển và biến cố đối",
        "\\(P(A) = \\frac{n(A)}{n(\\Omega)}\\). Khi \\(A\\) có nhiều trường hợp (như \"ít nhất một...\"), hãy dùng biến cố đối: \\(P(A) = 1 - P(\\overline{A})\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Gieo đồng xu 3 lần",
        "Gieo một đồng xu cân đối 3 lần. Tính xác suất để xuất hiện đúng 2 mặt ngửa.",
        "\\(n(\\Omega) = 2^3 = 8\\). Các kết quả thuận lợi: \\(\\{NNS, NSN, SNN\\}\\) nên \\(n(A) = 3\\). Suy ra \\(P(A) = \\frac{3}{8}\\).",
      ],
      [
        "Ví dụ 3. Gieo hai con xúc xắc",
        "Gieo hai con xúc xắc cân đối. Tính xác suất để tổng số chấm trên hai mặt bằng \\(7\\).",
        "\\(n(\\Omega) = 36\\). Các cặp thuận lợi: \\((1;6),(2;5),(3;4),(4;3),(5;2),(6;1)\\) gồm \\(6\\) cặp. Vậy \\(P(A) = \\frac{6}{36} = \\frac{1}{6}\\).",
      ],
      [
        "Ví dụ 4. Rút thẻ đánh số",
        "Một hộp có 20 thẻ đánh số từ 1 đến 20. Rút ngẫu nhiên 1 thẻ. Tính xác suất rút được thẻ chia hết cho 3.",
        "Các số chia hết cho 3 là \\(\\{3;6;9;12;15;18\\}\\) (6 số). \\(P(A) = \\frac{6}{20} = \\frac{3}{10}\\).",
      ],
      [
        "Ví dụ 5. Dùng biến cố đối khi gieo xúc xắc",
        "Gieo hai con xúc xắc. Tính xác suất để có ít nhất một con xuất hiện mặt 6 chấm.",
        "Biến cố đối \\(\\overline{A}\\): không con nào ra mặt 6, có \\(5 \\times 5 = 25\\) kết quả. Vậy \\(P(A) = 1 - \\frac{25}{36} = \\frac{11}{36}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Gieo một con xúc xắc cân đối. Tính xác suất ra mặt có số chấm là số nguyên tố.",
        "Các mặt nguyên tố: \\(\\{2; 3; 5\\}\\), nên \\(P = \\frac{3}{6} = \\frac{1}{2}\\).",
      ],
      [
        "Bài tập 3",
        "Gieo hai đồng xu cân đối. Tính xác suất để cả hai đồng xu ra cùng một mặt.",
        "Thuận lợi: \\(\\{SS, NN\\}\\), nên \\(P = \\frac{2}{4} = \\frac{1}{2}\\).",
      ],
      [
        "Bài tập 4",
        "Gieo hai con xúc xắc. Tính xác suất để tổng số chấm lớn hơn hoặc bằng \\(10\\).",
        "Các cặp: \\((4;6),(5;5),(6;4),(5;6),(6;5),(6;6)\\) gồm 6 cặp. \\(P = \\frac{6}{36} = \\frac{1}{6}\\).",
      ],
      [
        "Bài tập 5",
        "Chọn ngẫu nhiên một số tự nhiên từ \\(1\\) đến \\(50\\). Tính xác suất chọn được số chính phương.",
        "Các số chính phương: \\(1, 4, 9, 16, 25, 36, 49\\) (7 số). \\(P = \\frac{7}{50}\\).",
      ],
    ],
  },

  "g10-c9-l27": {
    methods: [
      [
        "Tính xác suất bằng tổ hợp chọn đồng thời",
        "Khi lấy đồng thời \\(k\\) vật từ \\(n\\) vật: \\(n(\\Omega) = C_n^k\\), sau đó dùng quy tắc cộng/nhân với tổ hợp để tính \\(n(A)\\).",
      ],
      [
        "Tính xác suất bằng sơ đồ hình cây",
        "Với các phép thử gồm 2–3 bước liên tiếp (rút có hoàn lại hoặc không hoàn lại), vẽ sơ đồ cây ghi xác suất từng nhánh, nhân dọc theo nhánh và cộng các nhánh thuận lợi.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Lấy bi cùng màu",
        "Hộp có 4 bi đỏ và 6 bi xanh. Lấy ngẫu nhiên đồng thời 2 bi. Tính xác suất 2 bi cùng màu.",
        "\\(n(\\Omega) = C_{10}^2 = 45\\). Cùng màu: \\(C_4^2 + C_6^2 = 6 + 15 = 21\\). Vậy \\(P = \\frac{21}{45} = \\frac{7}{15}\\).",
      ],
      [
        "Ví dụ 3. Lấy sản phẩm dùng biến cố đối",
        "Lô hàng 12 sản phẩm có 3 phế phẩm. Lấy ngẫu nhiên 3 sản phẩm. Tính xác suất có ít nhất 1 phế phẩm.",
        "\\(n(\\Omega) = C_{12}^3 = 220\\); không có phế phẩm: \\(C_9^3 = 84\\). Vậy \\(P = 1 - \\frac{84}{220} = \\frac{34}{55}\\).",
      ],
      [
        "Ví dụ 4. Sơ đồ cây chọn có thứ tự",
        "Rút lần lượt không hoàn lại 2 lá bài từ bộ 52 lá. Tính xác suất rút được 2 lá Át.",
        "Nhánh thuận lợi: \\(P = \\frac{4}{52} \\cdot \\frac{3}{51} = \\frac{1}{221}\\).",
      ],
      [
        "Ví dụ 5. Xác suất xếp hàng",
        "Xếp ngẫu nhiên 5 bạn gồm An, Bình và 3 bạn khác thành hàng ngang. Tính xác suất An và Bình đứng cạnh nhau.",
        "\\(n(\\Omega) = 5! = 120\\), thuận lợi \\(2! \\cdot 4! = 48\\). Vậy \\(P = \\frac{48}{120} = \\frac{2}{5}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Hộp có 5 bi trắng và 3 bi đen. Lấy ngẫu nhiên 3 bi. Tính xác suất lấy được 2 bi trắng và 1 bi đen.",
        "\\(P = \\frac{C_5^2 C_3^1}{C_8^3} = \\frac{30}{56} = \\frac{15}{28}\\).",
      ],
      [
        "Bài tập 3",
        "Chọn ngẫu nhiên 3 học sinh từ 6 nam và 4 nữ. Tính xác suất có ít nhất 1 nữ.",
        "\\(P = 1 - \\frac{C_6^3}{C_{10}^3} = 1 - \\frac{20}{120} = \\frac{5}{6}\\).",
      ],
      [
        "Bài tập 4",
        "Một bộ bài 52 lá, rút ngẫu nhiên 2 lá. Tính xác suất rút được 2 lá cùng chất cơ.",
        "\\(P = \\frac{C_{13}^2}{C_{52}^2} = \\frac{78}{1326} = \\frac{1}{17}\\).",
      ],
      [
        "Bài tập 5",
        "Viết ngẫu nhiên một số có 2 chữ số khác nhau từ \\(\\{1;2;3;4\\}\\). Tính xác suất số đó chia hết cho 2.",
        "\\(n(\\Omega) = A_4^2 = 12\\), số chẵn: \\(3 \\times 2 = 6\\). \\(P = \\frac{6}{12} = \\frac{1}{2}\\).",
      ],
    ],
  },

  "g10-c9-review": {
    methods: [
      [
        "Kiểm tra tính đồng khả năng trước khi áp dụng công thức cổ điển",
        "Mọi phần tử trong không gian mẫu phải có xác suất xuất hiện như nhau; đồng nhất quy cách đếm ở tử số và mẫu số (cùng có thứ tự hoặc cùng không thứ tự).",
      ],
      [
        "Kết hợp tổ hợp và biến cố đối trong bài toán chọn nhóm",
        "Phân chia biến cố thành các trường hợp xung khắc hoặc chuyển sang biến cố đối để tính gọn và tránh đếm trùng.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Chọn đề thi trắc nghiệm",
        "Ngân hàng đề có 10 câu đại số và 6 câu hình học. Chọn ngẫu nhiên 4 câu. Tính xác suất có đúng 2 câu đại số và 2 câu hình học.",
        "\\(P = \\frac{C_{10}^2 C_6^2}{C_{16}^4} = \\frac{45 \\times 15}{1820} = \\frac{135}{364}\\).",
      ],
      [
        "Ví dụ 3. Chọn 3 thẻ có tổng chẵn",
        "Từ 9 thẻ đánh số 1 đến 9 (5 lẻ, 4 chẵn), rút ngẫu nhiên 3 thẻ. Tính xác suất tổng 3 số là số chẵn.",
        "Tổng chẵn gồm (3 chẵn) hoặc (1 chẵn, 2 lẻ): \\(n(A) = C_4^3 + C_4^1 C_5^2 = 4 + 40 = 44\\). \\(n(\\Omega) = C_9^3 = 84\\). Vậy \\(P = \\frac{44}{84} = \\frac{11}{21}\\).",
      ],
      [
        "Ví dụ 4. Bốc thăm trúng thưởng",
        "Hộp có 15 phiếu trong đó có 3 phiếu trúng thưởng. Rút ngẫu nhiên 2 phiếu. Tính xác suất trúng ít nhất 1 giải.",
        "\\(P = 1 - \\frac{C_{12}^2}{C_{15}^2} = 1 - \\frac{66}{105} = \\frac{13}{35}\\).",
      ],
      [
        "Ví dụ 5. Xác suất hình học rời rạc trên đa giác",
        "Chọn ngẫu nhiên 3 đỉnh của lục giác đều. Tính xác suất 3 đỉnh tạo thành tam giác đều.",
        "\\(n(\\Omega) = C_6^3 = 20\\). Có đúng 2 tam giác đều. \\(P = \\frac{2}{20} = \\frac{1}{10}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Chọn ngẫu nhiên 2 đỉnh của bát giác đều. Tính xác suất đoạn nối 2 đỉnh là đường chéo.",
        "\\(n(\\Omega) = C_8^2 = 28\\), số đường chéo \\(28 - 8 = 20\\). \\(P = \\frac{20}{28} = \\frac{5}{7}\\).",
      ],
      [
        "Bài tập 3",
        "Rút ngẫu nhiên 2 thẻ từ 10 thẻ đánh số 1 đến 10. Tính xác suất tích hai số là số chẵn.",
        "Biến cố đối: cả hai số đều lẻ (\\(C_5^2 = 10\\)). \\(P = 1 - \\frac{10}{45} = \\frac{7}{9}\\).",
      ],
      [
        "Bài tập 4",
        "Gieo một con xúc xắc 2 lần. Tính xác suất kết quả hai lần khác nhau.",
        "\\(P = 1 - \\frac{6}{36} = \\frac{5}{6}\\).",
      ],
      [
        "Bài tập 5",
        "Một tổ có 5 nam và 5 nữ. Chọn ngẫu nhiên 4 bạn đi trực nhật. Tính xác suất có số nam bằng số nữ.",
        "\\(P = \\frac{C_5^2 C_5^2}{C_{10}^4} = \\frac{100}{210} = \\frac{10}{21}\\).",
      ],
    ],
  },

  "g10-hdtn-2-l1": {
    methods: [
      [
        "Mô hình hóa bài toán hình học bằng hệ trục tọa độ",
        "Chọn hệ trục \\(Oxy\\) thuận lợi (gốc trùng đỉnh/tâm đối xứng), viết phương trình đường thẳng, đường tròn, parabol hoặc elip mô tả đối tượng thực tế.",
      ],
      [
        "Vận dụng định lí sin, côsin đo chiều cao và khoảng cách",
        "Đo góc nâng và khoảng cách trên mặt phẳng ngang, dùng tỉ số lượng giác và định lí sin để tính chiều cao công trình mà không cần tiếp cận chân công trình.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính chiều cao cột cờ bằng giác kế",
        "Đứng cách chân cột cờ \\(15\\) m, mắt cao \\(1{,}6\\) m nhìn đỉnh cột cờ với góc nâng \\(40^\\circ\\). Tính chiều cao cột cờ.",
        "\\(H = 1{,}6 + 15\\tan 40^\\circ \\approx 1{,}6 + 12{,}59 = 14{,}19\\) m.",
      ],
      [
        "Ví dụ 3. Thiết kế vườn hoa hình elip",
        "Một bồn hoa hình elip dài \\(10\\) m, rộng \\(6\\) m. Cần đóng hai cọc tiêu điểm cách tâm bao nhiêu mét và dùng sợi dây dài bao nhiêu để vẽ elip?",
        "\\(2a = 10 \\Rightarrow a = 5\\), \\(2b = 6 \\Rightarrow b = 3\\). Suy ra \\(c = 4\\) m (mỗi cọc cách tâm \\(4\\) m) và sợi dây dài \\(2a = 10\\) m.",
      ],
      [
        "Ví dụ 4. Quỹ đạo tia nước phun parabol",
        "Vòi phun đặt tại gốc \\(O(0;0)\\) phun nước đạt đỉnh cao \\(4\\) m ở khoảng cách ngang \\(2\\) m. Tính tầm xa tia nước khi chạm đất.",
        "Parabol \\(y = a(x-2)^2 + 4\\) đi qua \\((0;0) \\Rightarrow a = -1\\). Chạm đất \\(y = 0 \\Rightarrow (x-2)^2 = 4 \\Rightarrow x = 4\\) m.",
      ],
      [
        "Ví dụ 5. Vùng phủ sóng trạm phát Wi-Fi",
        "Trạm phát đặt tại \\(I(2; 3)\\) bán kính phủ sóng \\(5\\) m. Thiết bị ở \\(M(5; 7)\\) có bắt được sóng không?",
        "Khoảng cách \\(IM = \\sqrt{(5-2)^2 + (7-3)^2} = 5 \\le 5\\). Vậy thiết bị nằm đúng biên và bắt được sóng.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Một cái cây đổ tạo với mặt đất góc \\(60^\\circ\\), bóng nắng chiếu vuông góc xuống mặt đất dài \\(4\\) m. Tính chiều dài thân cây.",
        "\\(L = \\frac{4}{\\cos 60^\\circ} = 8\\) m.",
      ],
      [
        "Bài tập 3",
        "Sợi dây dài \\(12\\) m căng cố định vào hai cọc cách nhau \\(8\\) m để vẽ đường elip. Tính độ dài trục nhỏ của elip đó.",
        "\\(a = 6, c = 4 \\Rightarrow b = \\sqrt{36 - 16} = 2\\sqrt{5}\\), trục nhỏ \\(2b = 4\\sqrt{5} \\approx 8{,}94\\) m.",
      ],
      [
        "Bài tập 4",
        "Viết phương trình đường tròn mô tả vòng xoay giao thông tâm \\(I(10; -5)\\) đường kính \\(20\\) m.",
        "\\((x - 10)^2 + (y + 5)^2 = 100\\).",
      ],
      [
        "Bài tập 5",
        "Tính diện tích mảnh đất tam giác đo được 3 cạnh \\(20\\text{ m}, 21\\text{ m}, 29\\text{ m}\\).",
        "Vì \\(20^2 + 21^2 = 29^2\\) nên tam giác vuông, diện tích \\(S = \\frac{1}{2} \\cdot 20 \\cdot 21 = 210\\text{ m}^2\\).",
      ],
    ],
  },

  "g10-hdtn-2-l2": {
    methods: [
      [
        "Phương pháp bắt – đánh dấu – thả – bắt lại (Lincoln–Petersen)",
        "Bắt và đánh dấu \\(M\\) cá thể rồi thả lại. Lần 2 bắt \\(n\\) cá thể thấy có \\(m\\) cá thể đã đánh dấu. Khi đó tỉ lệ đánh dấu xấp xỉ nhau: \\(\\frac{m}{n} \\approx \\frac{M}{N} \\Rightarrow N \\approx \\frac{M \\cdot n}{m}\\).",
      ],
      [
        "Đánh giá độ tin cậy qua nhiều lần lặp thí nghiệm",
        "Thực hiện lấy mẫu nhiều lần, tính trung bình và độ lệch chuẩn của các ước lượng \\(N_i\\) để giảm sai số ngẫu nhiên.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Ước lượng số cá trong ao",
        "Đánh dấu \\(60\\) con cá rồi thả lại ao. Hôm sau bắt \\(80\\) con thấy \\(12\\) con có dấu. Ước tính số cá trong ao.",
        "\\(N \\approx \\frac{60 \\times 80}{12} = 400\\) con cá.",
      ],
      [
        "Ví dụ 3. Tìm số cá thể đánh dấu cần thiết",
        "Trong hồ có khoảng \\(1000\\) con cá. Nếu lần 2 bắt \\(50\\) con và muốn trung bình gặp \\(5\\) con có dấu thì lần 1 cần đánh dấu bao nhiêu con?",
        "\\(M \\approx \\frac{N \\cdot m}{n} = \\frac{1000 \\times 5}{50} = 100\\) con.",
      ],
      [
        "Ví dụ 4. Trung bình nhiều lần lấy mẫu",
        "Ba lần thí nghiệm hạt đậu cho các ước lượng \\(N_1 = 240, N_2 = 260, N_3 = 250\\). Tính ước lượng trung bình và độ lệch chuẩn.",
        "\\(\\bar{N} = 250\\); \\(s = \\sqrt{\\frac{100 + 100 + 0}{3}} \\approx 8{,}16\\).",
      ],
      [
        "Ví dụ 5. Sai số tương đối của ước lượng",
        "Biết số hạt thực tế trong hộp là \\(300\\), ước lượng thu được là \\(288\\). Tính sai số tương đối.",
        "\\(\\delta = \\frac{|300 - 288|}{300} = 4\\%\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Đánh dấu \\(45\\) con chim, lần sau bắt \\(40\\) con thấy \\(9\\) con có dấu. Ước lượng số chim trong khu bảo tồn.",
        "\\(N \\approx \\frac{45 \\times 40}{9} = 200\\) con.",
      ],
      [
        "Bài tập 3",
        "Một hộp có \\(500\\) viên bi, trong đó có \\(50\\) bi đỏ. Bốc ngẫu nhiên \\(20\\) viên, kì vọng có bao nhiêu viên bi đỏ?",
        "\\(m \\approx \\frac{50 \\times 20}{500} = 2\\) viên.",
      ],
      [
        "Bài tập 4",
        "Bốn lần ước tính số cá cho kết quả \\(310, 290, 320, 280\\). Tính trung bình và khoảng biến thiên.",
        "Trung bình \\(300\\), khoảng biến thiên \\(R = 40\\).",
      ],
      [
        "Bài tập 5",
        "Nêu 2 điều kiện thực tế để công thức \\(N \\approx \\frac{Mn}{m}\\) cho kết quả chính xác.",
        "Quần thể khép kín (không di cư/chết đáng kể giữa hai lần bắt) và các cá thể có dấu hòa trộn ngẫu nhiên đồng đều.",
      ],
    ],
  },

  "g10-final-review": {
    methods: [
      [
        "Ôn tập trọng tâm Đại số 10 (Tập hợp, BPT bậc hai, Tổ hợp – Xác suất)",
        "Nắm vững 3 trụ cột: (1) Xét dấu tam thức bậc hai & giải phương trình chứa căn; (2) Quy tắc đếm, \\(P_n, A_n^k, C_n^k\\), nhị thức Newton; (3) Xác suất cổ điển và biến cố đối.",
      ],
      [
        "Ôn tập trọng tâm Hình học 10 (Hệ thức lượng, Vectơ, Tọa độ Oxy)",
        "Thành thạo định lí sin/côsin, tích vô hướng, phương trình đường thẳng, góc – khoảng cách, đường tròn và ba đường conic.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tổng hợp Tam thức bậc hai",
        "Tìm \\(m\\) để bất phương trình \\(x^2 - 2mx + 4m - 3 \\ge 0\\) nghiệm đúng với mọi \\(x \\in \\mathbb{R}\\).",
        "\\(a = 1 > 0\\), cần \\(\\Delta' = m^2 - 4m + 3 \\le 0 \\Leftrightarrow 1 \\le m \\le 3\\).",
      ],
      [
        "Ví dụ 3. Tổng hợp Tọa độ trong mặt phẳng",
        "Viết phương trình đường tròn tâm \\(I(1; -2)\\) tiếp xúc với đường thẳng \\(d: 3x - 4y - 1 = 0\\).",
        "\\(R = d(I, d) = \\frac{|3 + 8 - 1|}{5} = 2\\). Phương trình: \\((x-1)^2 + (y+2)^2 = 4\\).",
      ],
      [
        "Ví dụ 4. Tổng hợp Tổ hợp & Nhị thức Newton",
        "Tìm hệ số của \\(x^3\\) trong khai triển \\((2x - 3)^5\\).",
        "\\(k = 2\\): \\(C_5^2 \\cdot 2^3 \\cdot (-3)^2 = 10 \\times 8 \\times 9 = 720\\).",
      ],
      [
        "Ví dụ 5. Tổng hợp Xác suất cổ điển",
        "Một tổ gồm 7 nam và 5 nữ. Chọn ngẫu nhiên 3 bạn. Tính xác suất chọn được ít nhất 2 nữ.",
        "\\(n(\\Omega) = C_{12}^3 = 220\\). Thuận lợi: \\(C_5^2 C_7^1 + C_5^3 = 70 + 10 = 80\\). \\(P = \\frac{80}{220} = \\frac{4}{11}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 3",
        "Giải phương trình \\(\\sqrt{2x^2 - 3x + 5} = x + 1\\).",
        "Điều kiện \\(x \\ge -1\\). Bình phương: \\(x^2 - 5x + 4 = 0 \\Rightarrow x = 1\\) hoặc \\(x = 4\\) (cả hai thỏa mãn).",
      ],
      [
        "Bài tập 4",
        "Cho tam giác \\(ABC\\) có \\(A(1; 2), B(4; 6), C(-2; 6)\\). Tính diện tích tam giác \\(ABC\\).",
        "Đường thẳng \\(BC: y = 6\\), độ dài \\(BC = 6\\), chiều cao \\(h_A = |2 - 6| = 4 \\Rightarrow S = \\frac{1}{2} \\cdot 6 \\cdot 4 = 12\\).",
      ],
      [
        "Bài tập 5",
        "Hộp có 6 bi đỏ và 4 bi vàng. Lấy ngẫu nhiên 3 bi. Tính xác suất lấy được đủ cả hai màu.",
        "\\(P = 1 - \\frac{C_6^3 + C_4^3}{C_{10}^3} = 1 - \\frac{20 + 4}{120} = \\frac{4}{5}\\).",
      ],
    ],
  },
};
