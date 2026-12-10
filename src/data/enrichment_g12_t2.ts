import { EnrichmentMap } from "./lessonBuilder";

export const ENRICHMENT_G12_T2: EnrichmentMap = {
  "g12-c4-l11": {
    methods: [
      [
        "Tìm họ nguyên hàm bằng bảng công thức cơ bản và biến đổi đại số",
        "Khai triển tích, tách phân thức (chia đa thức hoặc tách tử theo mẫu), hạ bậc lượng giác (\\(\\cos^2 x = \\frac{1+\\cos 2x}{2}\\), \\(\\sin^2 x = \\frac{1-\\cos 2x}{2}\\)) rồi áp dụng bảng nguyên hàm và tính chất tuyến tính.",
      ],
      [
        "Tìm nguyên hàm riêng \\(F(x)\\) thỏa mãn điều kiện ban đầu \\(F(x_0) = y_0\\)",
        "Tìm họ nguyên hàm \\(F(x) = G(x) + C\\), thay \\(x = x_0\\) giải tìm hằng số \\(C\\) duy nhất.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Nguyên hàm hàm lũy thừa và phân thức tách tử",
        "Tìm \\(\\int \\frac{x^2 + 3x - 1}{x}\\,dx\\) trên \\((0; +\\infty)\\).",
        "Tách tử: \\(\\int \\left(x + 3 - \\frac{1}{x}\\right)\\,dx = \\frac{x^2}{2} + 3x - \\ln x + C\\).",
      ],
      [
        "Ví dụ 3. Nguyên hàm lượng giác dùng công thức hạ bậc",
        "Tìm \\(\\int \\cos^2 x\\,dx\\).",
        "\\(\\int \\frac{1 + \\cos 2x}{2}\\,dx = \\frac{x}{2} + \\frac{1}{4}\\sin 2x + C\\).",
      ],
      [
        "Ví dụ 4. Nguyên hàm hàm mũ cơ số \\(a\\) và \\(e\\)",
        "Tìm \\(\\int (3e^{2x} - 2^x)\\,dx\\).",
        "\\(\\frac{3}{2}e^{2x} - \\frac{2^x}{\\ln 2} + C\\).",
      ],
      [
        "Ví dụ 5. Tìm nguyên hàm riêng từ vận tốc ra quãng đường",
        "Một ô tô chuyển động với vận tốc \\(v(t) = 2t + 5\\) (m/s). Tìm quãng đường \\(s(t)\\) biết \\(s(0) = 0\\).",
        "\\(s(t) = \\int (2t + 5)\\,dt = t^2 + 5t + C\\). Vì \\(s(0) = 0 \\Rightarrow C = 0\\), nên \\(s(t) = t^2 + 5t\\) (m).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm họ nguyên hàm của \\(f(x) = 4x^3 - 3x^2 + \\frac{1}{\\sqrt{x}}\\) trên \\((0; +\\infty)\\).",
        "\\(F(x) = x^4 - x^3 + 2\\sqrt{x} + C\\).",
      ],
      [
        "Bài tập 3",
        "Tìm nguyên hàm \\(F(x)\\) của \\(f(x) = \\sin 2x + 1\\) thỏa mãn \\(F(0) = 2\\).",
        "\\(F(x) = -\\frac{1}{2}\\cos 2x + x + C\\). \\(F(0) = -\\frac{1}{2} + C = 2 \\Rightarrow C = \\frac{5}{2}\\).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(\\int \\frac{1}{\\cos^2 3x}\\,dx\\).",
        "\\(\\frac{1}{3}\\tan 3x + C\\).",
      ],
      [
        "Bài tập 5",
        "Tìm \\(\\int \\frac{2x + 3}{x + 1}\\,dx\\) trên \\((-1; +\\infty)\\).",
        "\\(\\int \\left(2 + \\frac{1}{x+1}\\right)dx = 2x + \\ln(x+1) + C\\).",
      ],
    ],
  },

  "g12-c4-l12": {
    methods: [
      [
        "Tính tích phân bằng công thức Newton–Leibniz",
        "Tìm một nguyên hàm \\(F(x)\\) của \\(f(x)\\) rồi tính \\(\\int_a^b f(x)\\,dx = F(b) - F(a)\\). Chú ý các tính chất đổi cận, tách cận và tuyến tính.",
      ],
      [
        "Tích phân hàm chứa dấu giá trị tuyệt đối hoặc hàm cho bởi nhiều công thức",
        "Tìm nghiệm của biểu thức trong dấu \\(|\\cdot|\\) thuộc \\((a; b)\\) để tách cận thành các tích phân con mà trên mỗi đoạn biểu thức giữ nguyên một dấu.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tích phân đa thức và phân thức",
        "Tính \\(I = \\int_1^2 \\left(3x^2 - \\frac{2}{x}\\right)\\,dx\\).",
        "\\(I = \\left.(x^3 - 2\\ln x)\\right|_1^2 = (8 - 2\\ln 2) - (1 - 0) = 7 - 2\\ln 2\\).",
      ],
      [
        "Ví dụ 3. Tích phân lượng giác",
        "Tính \\(J = \\int_0^{\\pi/2} (2\\sin x + \\cos 2x)\\,dx\\).",
        "\\(J = \\left.\\left(-2\\cos x + \\frac{1}{2}\\sin 2x\\right)\\right|_0^{\\pi/2} = (0 + 0) - (-2 + 0) = 2\\).",
      ],
      [
        "Ví dụ 4. Tích phân chứa giá trị tuyệt đối",
        "Tính \\(K = \\int_0^3 |x - 1|\\,dx\\).",
        "Tách tại \\(x = 1\\): \\(K = \\int_0^1 (1 - x)\\,dx + \\int_1^3 (x - 1)\\,dx = \\frac{1}{2} + 2 = \\frac{5}{2}\\).",
      ],
      [
        "Ví dụ 5. Ứng dụng tích phân tính quãng đường vật chuyển động",
        "Một xe đang chạy với vận tốc \\(v(t) = 12 - 3t\\) (m/s) hãm phanh cho đến khi dừng hẳn. Tính quãng đường xe đi được từ lúc hãm phanh đến khi dừng.",
        "Xe dừng khi \\(v(t) = 0 \\Leftrightarrow t = 4\\text{ s}\\). Quãng đường \\(S = \\int_0^4 (12 - 3t)\\,dt = \\left.(12t - \\frac{3}{2}t^2)\\right|_0^4 = 48 - 24 = 24\\text{ m}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính \\(\\int_0^1 (e^x + 2x)\\,dx\\).",
        "\\((e + 1) - (1 + 0) = e\\).",
      ],
      [
        "Bài tập 3",
        "Biết \\(\\int_1^3 f(x)\\,dx = 5\\) và \\(\\int_3^5 f(x)\\,dx = -2\\). Tính \\(\\int_1^5 [2f(x) + 1]\\,dx\\).",
        "\\(\\int_1^5 f(x)\\,dx = 3 \\Rightarrow 2(3) + (5 - 1) = 10\\).",
      ],
      [
        "Bài tập 4",
        "Tính \\(\\int_{-1}^2 |x|\\,dx\\).",
        "\\(\\int_{-1}^0 (-x)\\,dx + \\int_0^2 x\\,dx = \\frac{1}{2} + 2 = \\frac{5}{2}\\).",
      ],
      [
        "Bài tập 5",
        "Tính \\(\\int_0^{\\pi/4} \\frac{1}{\\cos^2 x}\\,dx\\).",
        "\\(\\left.\\tan x\\right|_0^{\\pi/4} = 1 - 0 = 1\\).",
      ],
    ],
  },

  "g12-c4-l13": {
    methods: [
      [
        "Tính diện tích hình phẳng giới hạn bởi hai đồ thị \\(y = f(x), y = g(x)\\)",
        "Giải phương trình hoành độ giao điểm \\(f(x) = g(x)\\) tìm hai cận \\(a, b\\) (nếu chưa cho đủ cận), sau đó tính \\(S = \\int_a^b |f(x) - g(x)|\\,dx\\) (phá trị tuyệt đối theo từng đoạn không đổi dấu).",
      ],
      [
        "Tính thể tích vật thể theo diện tích thiết diện \\(S(x)\\) và khối tròn xoay quanh \\(Ox\\)",
        "Vật thể tổng quát: \\(V = \\int_a^b S(x)\\,dx\\). Khối tròn xoay quay quanh \\(Ox\\): \\(V = \\pi \\int_a^b [f(x)]^2\\,dx\\) (đừng quên hệ số \\(\\pi\\)!).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Diện tích hình phẳng giữa parabol và đường thẳng",
        "Tính diện tích hình phẳng giới hạn bởi \\(y = x^2\\) và \\(y = 2x\\).",
        "Giao điểm \\(x^2 = 2x \\Rightarrow x = 0, x = 2\\). \\(S = \\int_0^2 (2x - x^2)\\,dx = \\left.(x^2 - \\frac{x^3}{3})\\right|_0^2 = \\frac{4}{3}\\).",
      ],
      [
        "Ví dụ 3. Diện tích hình phẳng có đổi dấu trong đoạn",
        "Tính diện tích hình phẳng giới hạn bởi \\(y = x^3 - x\\) và trục hoành trên \\([-1; 1]\\).",
        "Do tính đối xứng: \\(S = 2\\int_0^1 (x - x^3)\\,dx = 2\\left(\\frac{1}{2} - \\frac{1}{4}\\right) = \\frac{1}{2}\\).",
      ],
      [
        "Ví dụ 4. Thể tích khối tròn xoay quanh \\(Ox\\)",
        "Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi \\(y = \\sqrt{x}, y = 0, x = 0, x = 4\\) quanh trục \\(Ox\\).",
        "\\(V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\left.\\frac{x^2}{2}\\right|_0^4 = 8\\pi\\).",
      ],
      [
        "Ví dụ 5. Thể tích vật thể biết diện tích thiết diện",
        "Vật thể nằm giữa \\(x = 0\\) và \\(x = 2\\), thiết diện vuông góc \\(Ox\\) là hình vuông cạnh \\(x + 1\\). Tính thể tích vật thể.",
        "\\(S(x) = (x + 1)^2 \\Rightarrow V = \\int_0^2 (x + 1)^2\\,dx = \\left.\\frac{(x+1)^3}{3}\\right|_0^2 = \\frac{27 - 1}{3} = \\frac{26}{3}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính diện tích hình phẳng giới hạn bởi \\(y = e^x, y = 0, x = 0, x = 2\\).",
        "\\(S = \\int_0^2 e^x\\,dx = e^2 - 1\\).",
      ],
      [
        "Bài tập 3",
        "Tính diện tích hình phẳng giới hạn bởi \\(y = x^2 - 4x + 3\\) và trục hoành.",
        "Nghiệm \\(x = 1, x = 3\\): \\(S = \\int_1^3 (-x^2 + 4x - 3)\\,dx = \\frac{4}{3}\\).",
      ],
      [
        "Bài tập 4",
        "Quay hình phẳng giới hạn bởi \\(y = 2x, y = 0, x = 0, x = 3\\) quanh \\(Ox\\). Tính thể tích khối nón tạo thành.",
        "\\(V = \\pi \\int_0^3 4x^2\\,dx = 36\\pi\\).",
      ],
      [
        "Bài tập 5",
        "Quay hình phẳng giới hạn bởi \\(y = \\sin x, y = 0, x = 0, x = \\pi\\) quanh \\(Ox\\). Tính thể tích.",
        "\\(V = \\pi \\int_0^{\\pi} \\sin^2 x\\,dx = \\pi \\int_0^{\\pi} \\frac{1 - \\cos 2x}{2}\\,dx = \\frac{\\pi^2}{2}\\).",
      ],
    ],
  },

  "g12-c4-review": {
    methods: [
      [
        "Chiến lược kiểm tra nhanh nguyên hàm và tích phân",
        "Sau khi tìm nguyên hàm \\(F(x)\\), lấy đạo hàm ngược lại kiểm tra \\(F'(x) = f(x)\\). Với diện tích và thể tích luôn bảo đảm kết quả dương.",
      ],
      [
        "Mô hình hóa thể tích vật thể thực tế (chỏm cầu, thùng rượu, cổng vòm)",
        "Chọn hệ trục \\(Oxy\\) sao cho trục quay là \\(Ox\\), viết phương trình đường sinh \\(y = f(x)\\) rồi tích phân \\(\\pi \\int_a^b f^2(x)\\,dx\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Diện tích cổng vòm parabol",
        "Một cổng parabol rộng \\(4\\text{ m}\\), cao \\(4\\text{ m}\\). Tính diện tích mặt cổng.",
        "Đặt \\(y = 4 - x^2\\) trên \\([-2; 2]\\): \\(S = \\int_{-2}^2 (4 - x^2)\\,dx = \\frac{32}{3}\\text{ m}^2\\).",
      ],
      [
        "Ví dụ 3. Chứng minh công thức thể tích khối cầu bán kính \\(R\\)",
        "Quay nửa hình tròn \\(y = \\sqrt{R^2 - x^2}\\) trên \\([-R; R]\\) quanh \\(Ox\\). Tính thể tích khối cầu.",
        "\\(V = \\pi \\int_{-R}^R (R^2 - x^2)\\,dx = \\pi \\left.\\left(R^2 x - \\frac{x^3}{3}\\right)\\right|_{-R}^R = \\frac{4}{3}\\pi R^3\\).",
      ],
      [
        "Ví dụ 4. Tích phân hàm cho bởi 2 công thức",
        "Cho \\(f(x) = \\begin{cases} 2x & (x \\le 1) \\\\ 3x^2 - 1 & (x > 1) \\end{cases}\\). Tính \\(\\int_0^2 f(x)\\,dx\\).",
        "\\(\\int_0^1 2x\\,dx + \\int_1^2 (3x^2 - 1)\\,dx = 1 + (7 - 1) = 7\\).",
      ],
      [
        "Ví dụ 5. Thể tích khối tròn xoay giữa hai đường",
        "Quay miền giới hạn bởi \\(y = x\\) và \\(y = x^2\\) trên \\([0; 1]\\) quanh \\(Ox\\). Tính thể tích.",
        "\\(V = \\pi \\int_0^1 (x^2 - x^4)\\,dx = \\pi\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\frac{2\\pi}{15}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính \\(\\int_1^e \\frac{x^2 + 1}{x}\\,dx\\).",
        "\\(\\left.\\left(\\frac{x^2}{2} + \\ln x\\right)\\right|_1^e = \\frac{e^2 + 1}{2}\\).",
      ],
      [
        "Bài tập 3",
        "Tính diện tích hình phẳng giới hạn bởi \\(y = \\cos x, y = 0, x = 0, x = \\pi\\).",
        "\\(\\int_0^{\\pi/2} \\cos x\\,dx + \\int_{\\pi/2}^\\pi (-\\cos x)\\,dx = 1 + 1 = 2\\).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(a > 0\\) sao cho \\(\\int_0^a (2x + 1)\\,dx = 6\\).",
        "\\(a^2 + a = 6 \\Rightarrow a = 2\\) (vì \\(a > 0\\)).",
      ],
      [
        "Bài tập 5",
        "Tính thể tích khối tròn xoay khi quay \\(y = e^x, y = 0, x = 0, x = 1\\) quanh \\(Ox\\).",
        "\\(V = \\pi \\int_0^1 e^{2x}\\,dx = \\frac{\\pi(e^2 - 1)}{2}\\).",
      ],
    ],
  },

  "g12-c5-l14": {
    methods: [
      [
        "Viết phương trình mặt phẳng \\((P)\\)",
        "Cần 1 điểm đi qua \\(M_0(x_0; y_0; z_0)\\) và 1 VTPT \\(\\vec{n}(A; B; C)\\): \\(A(x-x_0) + B(y-y_0) + C(z-z_0) = 0\\). Nếu biết 2 VTCP không cùng phương \\(\\vec{u}, \\vec{v}\\) thì lấy \\(\\vec{n} = [\\vec{u}, \\vec{v}]\\). Nếu cắt 3 trục tại \\((a;0;0), (0;b;0), (0;0;c)\\) dùng phương trình đoạn chắn \\(\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1\\).",
      ],
      [
        "Xét vị trí tương đối hai mặt phẳng và tính khoảng cách từ điểm đến mặt phẳng",
        "Song song: \\(\\vec{n_1} = k\\vec{n_2}, D_1 \\neq kD_2\\). Vuông góc: \\(\\vec{n_1}\\cdot\\vec{n_2} = 0\\). Khoảng cách: \\(d(M, (P)) = \\frac{|Ax_M + By_M + Cz_M + D|}{\\sqrt{A^2+B^2+C^2}}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Mặt phẳng đi qua 3 điểm (dùng tích có hướng)",
        "Viết phương trình mặt phẳng đi qua \\(A(1; 0; 2), B(2; 1; 0), C(0; 2; 1)\\).",
        "\\(\\overrightarrow{AB} = (1; 1; -2), \\overrightarrow{AC} = (-1; 2; -1) \\Rightarrow \\vec{n} = [\\overrightarrow{AB}, \\overrightarrow{AC}] = (3; 3; 3) \\parallel (1; 1; 1)\\). Phương trình: \\((x-1) + y + (z-2) = 0 \\Leftrightarrow x + y + z - 3 = 0\\).",
      ],
      [
        "Ví dụ 3. Mặt phẳng trung trực đoạn thẳng",
        "Viết phương trình mặt phẳng trung trực đoạn \\(AB\\) với \\(A(1; -2; 3), B(3; 2; -1)\\).",
        "Trung điểm \\(I(2; 0; 1)\\); VTPT \\(\\overrightarrow{AB} = (2; 4; -4) \\parallel (1; 2; -2)\\). Phương trình: \\(x + 2y - 2z = 0\\).",
      ],
      [
        "Ví dụ 4. Phương trình mặt phẳng đoạn chắn",
        "Viết phương trình mặt phẳng đi qua \\(A(2;0;0), B(0;-3;0), C(0;0;6)\\).",
        "\\(\\frac{x}{2} + \\frac{y}{-3} + \\frac{z}{6} = 1 \\Leftrightarrow 3x - 2y + z - 6 = 0\\).",
      ],
      [
        "Ví dụ 5. Khoảng cách giữa hai mặt phẳng song song",
        "Tính khoảng cách giữa \\((P): 2x - y + 2z - 3 = 0\\) và \\((Q): 2x - y + 2z + 6 = 0\\).",
        "Chọn \\(M(0; -3; 0) \\in (P)\\). \\(d((P), (Q)) = \\frac{|0 + 3 + 0 + 6|}{\\sqrt{4 + 1 + 4}} = \\frac{9}{3} = 3\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính khoảng cách từ \\(M(1; -2; 2)\\) đến \\((P): 2x - 2y + z + 1 = 0\\).",
        "\\(d = \\frac{|2 + 4 + 2 + 1|}{3} = 3\\).",
      ],
      [
        "Bài tập 3",
        "Tìm \\(m\\) để \\((P): mx + 2y - z + 1 = 0\\) vuông góc với \\((Q): 2x - y + 4z - 3 = 0\\).",
        "\\(2m - 2 - 4 = 0 \\Leftrightarrow m = 3\\).",
      ],
      [
        "Bài tập 4",
        "Viết phương trình mặt phẳng qua \\(M(2; -1; 3)\\) và song song với \\((Oxy)\\).",
        "\\(z - 3 = 0\\).",
      ],
      [
        "Bài tập 5",
        "Viết phương trình mặt phẳng qua \\(A(1; 1; 1), B(2; 3; 0)\\) và vuông góc với \\((P): x + y - z + 2 = 0\\).",
        "\\(\\vec{n} = [\\overrightarrow{AB}, \\vec{n_P}] = [(1;2;-1), (1;1;-1)] = (-1; 0; -1) \\parallel (1;0;1)\\). Phương trình: \\(x + z - 2 = 0\\).",
      ],
    ],
  },

  "g12-c5-l15": {
    methods: [
      [
        "Viết phương trình tham số và phương trình chính tắc đường thẳng trong \\(Oxyz\\)",
        "Qua \\(M_0(x_0; y_0; z_0)\\), VTCP \\(\\vec{u}(a; b; c)\\): tham số \\(\\begin{cases} x = x_0 + at \\\\ y = y_0 + bt \\\\ z = z_0 + ct \\end{cases}\\); chính tắc \\(\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}\\) (khi \\(abc \\neq 0\\)).",
      ],
      [
        "Xét vị trí tương đối hai đường thẳng \\(d_1, d_2\\)",
        "Nếu \\(\\vec{u_1}, \\vec{u_2}\\) cùng phương: xét điểm \\(M_1 \\in d_1\\) có thuộc \\(d_2\\) không (trùng hay song song). Nếu không cùng phương: giải hệ tìm giao điểm (có nghiệm là cắt nhau, vô nghiệm là chéo nhau).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Đường thẳng vuông góc với mặt phẳng",
        "Viết phương trình chính tắc đường thẳng qua \\(A(1; -2; 3)\\) và vuông góc với \\((P): 2x - y + 4z - 5 = 0\\).",
        "VTCP \\(\\vec{u} = \\vec{n_P} = (2; -1; 4)\\). Phương trình: \\(\\frac{x - 1}{2} = \\frac{y + 2}{-1} = \\frac{z - 3}{4}\\).",
      ],
      [
        "Ví dụ 3. Đường thẳng là giao tuyến của hai mặt phẳng",
        "Viết phương trình tham số giao tuyến \\(d\\) của \\((P): x + y - z = 0\\) và \\((Q): x - y + z - 2 = 0\\).",
        "Cho \\(z = 0\\) giải hệ: \\(x = 1, y = -1 \\Rightarrow M(1; -1; 0) \\in d\\). \\(\\vec{u} = [\\vec{n_P}, \\vec{n_Q}] = (0; -2; -2) \\parallel (0; 1; 1)\\). Vậy \\(x = 1, y = -1 + t, z = t\\).",
      ],
      [
        "Ví dụ 4. Tìm giao điểm đường thẳng và mặt phẳng",
        "Tìm giao điểm của \\(d: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 3 + 2t \\end{cases}\\) và \\((P): x + 2y + z - 6 = 0\\).",
        "Thay vào \\((P)\\): \\((1+t) + 2(2-t) + (3+2t) - 6 = 0 \\Leftrightarrow t + 2 = 0 \\Rightarrow t = -2\\). Giao điểm \\(I(-1; 4; -1)\\).",
      ],
      [
        "Ví dụ 5. Tìm hình chiếu vuông góc của điểm lên mặt phẳng",
        "Tìm hình chiếu \\(H\\) của \\(A(1; 2; 3)\\) lên \\((P): x + y + z - 3 = 0\\).",
        "Đường thẳng qua \\(A\\) vuông góc \\((P)\\): \\(x = 1+t, y = 2+t, z = 3+t\\). Thay vào \\((P)\\): \\(6 + 3t - 3 = 0 \\Rightarrow t = -1\\). Vậy \\(H(0; 1; 2)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Viết phương trình tham số đường thẳng đi qua \\(A(2; 0; -1)\\) và \\(B(4; 3; 1)\\).",
        "VTCP \\((2; 3; 2)\\): \\(x = 2 + 2t, y = 3t, z = -1 + 2t\\).",
      ],
      [
        "Bài tập 3",
        "Xét vị trí tương đối của \\(d_1: \\begin{cases} x=1+t \\\\ y=2-t \\\\ z=t \\end{cases}\\) và \\(d_2: \\begin{cases} x=2+s \\\\ y=1+s \\\\ z=1+2s \\end{cases}\\).",
        "Giải hệ được \\(t = 1, s = 0\\): hai đường thẳng cắt nhau tại \\((2; 1; 1)\\).",
      ],
      [
        "Bài tập 4",
        "Tìm giao điểm của \\(d: \\frac{x-1}{2} = \\frac{y+1}{1} = \\frac{z}{3}\\) với mặt phẳng \\((Oxy)\\).",
        "Cho \\(z = 0 \\Rightarrow t = 0 \\Rightarrow I(1; -1; 0)\\).",
      ],
      [
        "Bài tập 5",
        "Tìm hình chiếu của \\(M(2; 1; 0)\\) lên đường thẳng \\(\\Delta: x = t, y = 1 + t, z = 2t\\).",
        "\\(H(t; 1+t; 2t)\\), \\(\\overrightarrow{MH} = (t-2; t; 2t) \\perp (1;1;2) \\Leftrightarrow (t-2) + t + 4t = 0 \\Rightarrow t = \\frac{1}{3} \\Rightarrow H\\left(\\frac{1}{3}; \\frac{4}{3}; \\frac{2}{3}\\right)\\).",
      ],
    ],
  },

  "g12-c5-l16": {
    methods: [
      [
        "Ghi nhớ 3 công thức tính góc trong không gian \\(Oxyz\\)",
        "(1) Giữa hai đường thẳng: \\(\\cos(d_1, d_2) = \\frac{|\\vec{u_1}\\cdot\\vec{u_2}|}{|\\vec{u_1}||\\vec{u_2}|}\\). (2) Giữa hai mặt phẳng: \\(\\cos((P), (Q)) = \\frac{|\\vec{n_P}\\cdot\\vec{n_Q}|}{|\\vec{n_P}||\\vec{n_Q}|}\\). (3) Giữa đường thẳng và mặt phẳng: \\(\\sin(d, (P)) = \\frac{|\\vec{u_d}\\cdot\\vec{n_P}|}{|\\vec{u_d}||\\vec{n_P}|}\\) (chú ý <strong>sin</strong>, không phải cos!).",
      ],
      [
        "Tọa độ hóa hình chóp/lăng trụ để tính góc nhanh",
        "Chọn hệ trục \\(Oxyz\\) sao cho 3 cạnh vuông góc nằm trên 3 trục, tìm tọa độ đỉnh, rồi thay vào 3 công thức trên.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Góc giữa hai đường thẳng",
        "Tính góc giữa \\(d_1\\) có VTCP \\(\\vec{u_1} = (1; 1; 0)\\) và \\(d_2\\) có VTCP \\(\\vec{u_2} = (0; 1; 1)\\).",
        "\\(\\cos(d_1, d_2) = \\frac{|0 + 1 + 0|}{\\sqrt{2}\\sqrt{2}} = \\frac{1}{2} \\Rightarrow (d_1, d_2) = 60^\\circ\\).",
      ],
      [
        "Ví dụ 3. Góc giữa đường thẳng và mặt phẳng",
        "Tính góc giữa đường thẳng \\(d: \\frac{x}{1} = \\frac{y}{1} = \\frac{z}{0}\\) và mặt phẳng \\((P): x + 0y + z - 1 = 0\\).",
        "\\(\\vec{u} = (1; 1; 0), \\vec{n} = (1; 0; 1)\\). \\(\\sin(d, (P)) = \\frac{|1|}{\\sqrt{2}\\sqrt{2}} = \\frac{1}{2} \\Rightarrow (d, (P)) = 30^\\circ\\).",
      ],
      [
        "Ví dụ 4. Góc giữa hai mặt phẳng",
        "Tính góc giữa \\((P): x + y - 2 = 0\\) và \\((Q): x - z + 3 = 0\\).",
        "\\(\\vec{n_P} = (1; 1; 0), \\vec{n_Q} = (1; 0; -1)\\). \\(\\cos((P), (Q)) = \\frac{|1|}{\\sqrt{2}\\sqrt{2}} = \\frac{1}{2} \\Rightarrow ((P), (Q)) = 60^\\circ\\).",
      ],
      [
        "Ví dụ 5. Tìm tham số từ góc giữa hai mặt phẳng",
        "Tìm \\(m\\) để góc giữa \\((P): x + y + m z = 0\\) và \\((Oxy): z = 0\\) bằng \\(45^\\circ\\).",
        "\\(\\cos 45^\\circ = \\frac{|m|}{\\sqrt{2 + m^2}} = \\frac{\\sqrt{2}}{2} \\Leftrightarrow 2m^2 = 2 + m^2 \\Leftrightarrow m = \\pm\\sqrt{2}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính góc giữa đường thẳng \\(d\\) có \\(\\vec{u} = (1; -2; 1)\\) và mặt phẳng \\((P): 2x + y + 0z - 3 = 0\\).",
        "\\(\\vec{u}\\cdot\\vec{n} = 2 - 2 + 0 = 0 \\Rightarrow \\sin = 0 \\Rightarrow (d, (P)) = 0^\\circ\\).",
      ],
      [
        "Bài tập 3",
        "Tính \\(\\cos\\) góc giữa hai mặt phẳng \\(2x - y + 2z - 1 = 0\\) và \\(x + 2y - 2z + 5 = 0\\).",
        "\\(\\cos = \\frac{|2 - 2 - 4|}{3 \\cdot 3} = \\frac{4}{9}\\).",
      ],
      [
        "Bài tập 4",
        "Tính góc giữa trục \\(Oz\\) và đường thẳng \\(d: x = t, y = t, z = t\\sqrt{2}\\).",
        "\\(\\cos = \\frac{\\sqrt{2}}{1 \\cdot 2} = \\frac{\\sqrt{2}}{2} \\Rightarrow 45^\\circ\\).",
      ],
      [
        "Bài tập 5",
        "Tính góc giữa đường thẳng \\(d\\) có \\(\\vec{u} = (1; 2; -2)\\) và mặt phẳng \\((P): x + 2y - 2z + 4 = 0\\).",
        "\\(\\vec{u} = \\vec{n_P} \\Rightarrow \\sin = 1 \\Rightarrow (d, (P)) = 90^\\circ\\).",
      ],
    ],
  },

  "g12-c5-l17": {
    methods: [
      [
        "Xác định tâm, bán kính và viết phương trình mặt cầu",
        "Dạng chuẩn: \\((x-a)^2+(y-b)^2+(z-c)^2 = R^2\\). Dạng khai triển \\(x^2+y^2+z^2-2ax-2by-2cz+d=0\\) có tâm \\(I(a;b;c)\\), bán kính \\(R = \\sqrt{a^2+b^2+c^2-d}\\) (điều kiện \\(a^2+b^2+c^2-d > 0\\)).",
      ],
      [
        "Tương giao giữa mặt cầu và mặt phẳng / đường thẳng",
        "Tính \\(h = d(I, (P))\\). Nếu \\(h = R\\): mặt phẳng tiếp xúc mặt cầu. Nếu \\(h < R\\): cắt theo đường tròn bán kính \\(r = \\sqrt{R^2 - h^2}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm tâm và bán kính từ dạng khai triển",
        "Tìm tâm và bán kính mặt cầu \\(x^2 + y^2 + z^2 - 4x + 2y - 6z + 5 = 0\\).",
        "\\(a = 2, b = -1, c = 3, d = 5\\). Tâm \\(I(2; -1; 3)\\), bán kính \\(R = \\sqrt{4 + 1 + 9 - 5} = 3\\).",
      ],
      [
        "Ví dụ 3. Mặt cầu đường kính \\(AB\\)",
        "Viết phương trình mặt cầu đường kính \\(AB\\) với \\(A(1; 0; 3), B(3; 4; 1)\\).",
        "Tâm \\(I(2; 2; 2)\\); \\(R = IA = \\sqrt{1 + 4 + 1} = \\sqrt{6}\\). Phương trình: \\((x-2)^2 + (y-2)^2 + (z-2)^2 = 6\\).",
      ],
      [
        "Ví dụ 4. Mặt cầu tiếp xúc mặt phẳng",
        "Viết phương trình mặt cầu tâm \\(I(1; -2; 2)\\) tiếp xúc với mặt phẳng \\((P): 2x - y + 2z - 5 = 0\\).",
        "\\(R = d(I, (P)) = \\frac{|2 + 2 + 4 - 5|}{3} = 1\\). Phương trình: \\((x-1)^2 + (y+2)^2 + (z-2)^2 = 1\\).",
      ],
      [
        "Ví dụ 5. Bán kính đường tròn giao tuyến",
        "Mặt cầu \\((x-1)^2 + y^2 + (z+1)^2 = 25\\) bị mặt phẳng \\((P): 2x + 2y - z + 6 = 0\\) cắt theo đường tròn bán kính \\(r\\). Tính \\(r\\).",
        "\\(I(1; 0; -1), R = 5\\). \\(h = d(I, (P)) = \\frac{|2 + 0 + 1 + 6|}{3} = 3\\). Suy ra \\(r = \\sqrt{5^2 - 3^2} = 4\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm \\(m\\) để \\(x^2 + y^2 + z^2 - 2mx + 4y - 2z + 6 = 0\\) là phương trình mặt cầu.",
        "\\(m^2 + 4 + 1 - 6 > 0 \\Leftrightarrow m^2 > 1 \\Leftrightarrow |m| > 1\\).",
      ],
      [
        "Bài tập 3",
        "Viết phương trình mặt cầu tâm \\(I(1; 2; 3)\\) đi qua gốc tọa độ \\(O\\).",
        "\\(R^2 = 1 + 4 + 9 = 14 \\Rightarrow (x-1)^2 + (y-2)^2 + (z-3)^2 = 14\\).",
      ],
      [
        "Bài tập 4",
        "Viết phương trình mặt phẳng tiếp diện của mặt cầu \\(x^2 + y^2 + z^2 = 9\\) tại điểm \\(M(1; 2; 2)\\).",
        "VTPT \\(\\overrightarrow{OM} = (1; 2; 2) \\Rightarrow x + 2y + 2z - 9 = 0\\).",
      ],
      [
        "Bài tập 5",
        "Một trạm ra-đa đặt tại \\(I(2; -1; 3)\\) có bán kính quét \\(10\\text{ km}\\). Mục tiêu tại \\(M(8; 7; 3)\\) có nằm trong vùng quét không?",
        "\\(IM = \\sqrt{6^2 + 8^2 + 0^2} = 10 \\le 10\\) nên nằm đúng biên vùng quét.",
      ],
    ],
  },

  "g12-c5-review": {
    methods: [
      [
        "Hệ thống bài toán kết hợp Mặt phẳng – Đường thẳng – Mặt cầu",
        "Sử dụng linh hoạt 3 công cụ: tích có hướng tìm VTPT/VTCP, tham số hóa điểm thuộc đường thẳng \\(M(x_0+at; y_0+bt; z_0+ct)\\), và công thức khoảng cách \\(d(I, (P))\\).",
      ],
      [
        "Tính khoảng cách từ điểm đến đường thẳng và giữa hai đường chéo nhau bằng tích có hướng",
        "\\(d(M, \\Delta) = \\frac{|[\\overrightarrow{AM}, \\vec{u}]|}{|\\vec{u}|}\\) (với \\(A \\in \\Delta\\)); \\(d(d_1, d_2) = \\frac{|[\\vec{u_1}, \\vec{u_2}] \\cdot \\overrightarrow{M_1 M_2}|}{|[\\vec{u_1}, \\vec{u_2}]|}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Viết phương trình mặt phẳng chứa đường thẳng và qua 1 điểm",
        "Viết phương trình mặt phẳng chứa \\(d: \\frac{x-1}{1} = \\frac{y}{2} = \\frac{z+1}{-1}\\) và đi qua \\(A(2; 1; 0)\\).",
        "\\(M(1; 0; -1) \\in d\\), \\(\\overrightarrow{MA} = (1; 1; 1)\\), \\(\\vec{u} = (1; 2; -1)\\). \\(\\vec{n} = [\\overrightarrow{MA}, \\vec{u}] = (-3; 2; 1)\\). Phương trình: \\(-3(x-2) + 2(y-1) + z = 0 \\Leftrightarrow 3x - 2y - z - 4 = 0\\).",
      ],
      [
        "Ví dụ 3. Mặt cầu ngoại tiếp tứ diện vuông \\(OABC\\)",
        "Viết phương trình mặt cầu đi qua \\(O(0;0;0), A(2;0;0), B(0;4;0), C(0;0;6)\\).",
        "Tâm \\(I(1; 2; 3)\\), \\(R^2 = 14\\). Phương trình: \\(x^2 + y^2 + z^2 - 2x - 4y - 6z = 0\\).",
      ],
      [
        "Ví dụ 4. Viết phương trình hình chiếu vuông góc đường thẳng lên mặt phẳng",
        "Tìm đường thẳng \\(d'\\) là hình chiếu của \\(d: \\begin{cases} x = 1 + t \\\\ y = 2 + 2t \\\\ z = 3 + t \\end{cases}\\) lên mặt phẳng \\((Oxy)\\).",
        "Chiếu xuống \\((Oxy)\\) chỉ cần đặt \\(z = 0\\), giữ nguyên \\(x, y\\): \\(d': x = 1 + t, y = 2 + 2t, z = 0\\).",
      ],
      [
        "Ví dụ 5. Khoảng cách từ điểm đến đường thẳng",
        "Tính khoảng cách từ \\(M(1; 2; 3)\\) đến đường thẳng \\(d: x = t, y = 0, z = 0\\) (trục \\(Ox\\)).",
        "Hình chiếu của \\(M\\) lên \\(Ox\\) là \\((1; 0; 0)\\), khoảng cách \\(d = \\sqrt{2^2 + 3^2} = \\sqrt{13}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm điểm \\(M\\) thuộc đường thẳng \\(d: x = 1 + t, y = 2 - t, z = 3t\\) sao cho \\(M\\) thuộc mặt phẳng \\(2x + y - z = 0\\).",
        "\\(2(1+t) + (2-t) - 3t = 0 \\Leftrightarrow 4 - 2t = 0 \\Rightarrow t = 2 \\Rightarrow M(3; 0; 6)\\).",
      ],
      [
        "Bài tập 3",
        "Mặt phẳng \\((P): x + 2y + 2z + m = 0\\) tiếp xúc với mặt cầu \\(x^2 + y^2 + z^2 = 4\\) khi nào?",
        "\\(\\frac{|m|}{3} = 2 \\Leftrightarrow m = \\pm 6\\).",
      ],
      [
        "Bài tập 4",
        "Tìm tâm đường tròn giao tuyến của mặt cầu \\(x^2 + y^2 + z^2 = 16\\) và mặt phẳng \\(z = 2\\).",
        "Hình chiếu của \\(O(0;0;0)\\) lên \\(z = 2\\) là \\(H(0; 0; 2)\\), bán kính \\(r = \\sqrt{16 - 4} = 2\\sqrt{3}\\).",
      ],
      [
        "Bài tập 5",
        "Tính góc giữa hai đường thẳng \\(d_1: \\frac{x}{1} = \\frac{y}{-1} = \\frac{z}{2}\\) và \\(d_2: \\frac{x-1}{2} = \\frac{y}{2} = \\frac{z+1}{0}\\).",
        "\\(\\vec{u_1}\\cdot\\vec{u_2} = 2 - 2 + 0 = 0 \\Rightarrow (d_1, d_2) = 90^\\circ\\).",
      ],
    ],
  },

  "g12-c6-l18": {
    methods: [
      [
        "Tính xác suất có điều kiện bằng định nghĩa hoặc thu gọn không gian mẫu",
        "\\(P(A|B) = \\frac{P(AB)}{P(B)} = \\frac{n(AB)}{n(B)}\\) (với \\(P(B) > 0\\)). Có thể coi \\(B\\) là không gian mẫu mới rồi đếm trực tiếp.",
      ],
      [
        "Áp dụng công thức nhân xác suất tổng quát và sơ đồ hình cây",
        "\\(P(AB) = P(B) \\cdot P(A|B) = P(A) \\cdot P(B|A)\\). Với bài toán rút không hoàn lại theo từng bước, vẽ sơ đồ hình cây ghi rõ xác suất có điều kiện trên nhánh thứ 2.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính xác suất có điều kiện từ công thức định nghĩa",
        "Cho \\(P(A) = 0{,}5, P(B) = 0{,}4, P(AB) = 0{,}25\\). Tính \\(P(A|B)\\) và \\(P(B|A)\\).",
        "\\(P(A|B) = \\frac{0{,}25}{0{,}4} = 0{,}625\\); \\(P(B|A) = \\frac{0{,}25}{0{,}5} = 0{,}5\\).",
      ],
      [
        "Ví dụ 3. Gieo xúc xắc với điều kiện biết trước",
        "Gieo một con xúc xắc cân đối. Biết kết quả là số chẵn, tính xác suất để mặt xuất hiện lớn hơn 3.",
        "Không gian mẫu thu gọn \\(B = \\{2; 4; 6\\}\\) (3 phần tử); thuận lợi \\(AB = \\{4; 6\\}\\) (2 phần tử). Vậy \\(P(A|B) = \\frac{2}{3}\\).",
      ],
      [
        "Ví dụ 4. Rút không hoàn lại dùng công thức nhân",
        "Hộp có 6 bi đỏ, 4 bi xanh. Rút lần lượt không hoàn lại 2 bi. Tính xác suất cả 2 bi đều đỏ.",
        "\\(P(A_1 A_2) = P(A_1) \\cdot P(A_2 | A_1) = \\frac{6}{10} \\cdot \\frac{5}{9} = \\frac{1}{3}\\).",
      ],
      [
        "Ví dụ 5. Đọc xác suất có điều kiện từ bảng hai chiều",
        "Trong 100 học sinh có 60 nam (trong đó 45 thích thể thao) và 40 nữ (20 thích thể thao). Chọn ngẫu nhiên 1 học sinh, biết bạn đó thích thể thao, tính xác suất bạn đó là nam.",
        "Tổng số bạn thích thể thao là \\(45 + 20 = 65\\), trong đó có \\(45\\) nam. Vậy \\(P(\\text{Nam}|\\text{Thể thao}) = \\frac{45}{65} = \\frac{9}{13}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(P(B) = 0{,}6\\) và \\(P(A|B) = 0{,}7\\). Tính \\(P(AB)\\) và \\(P(\\overline{A}|B)\\).",
        "\\(P(AB) = 0{,}42\\); \\(P(\\overline{A}|B) = 1 - 0{,}7 = 0{,}3\\).",
      ],
      [
        "Bài tập 3",
        "Gieo 2 con xúc xắc. Biết tổng số chấm bằng 8, tính xác suất có ít nhất một con ra mặt 5.",
        "\\(B = \\{(2;6),(3;5),(4;4),(5;3),(6;2)\\}\\) (5 cặp); thuận lợi 2 cặp \\((3;5),(5;3)\\). \\(P = \\frac{2}{5}\\).",
      ],
      [
        "Bài tập 4",
        "Rút lần lượt không hoàn lại 2 lá bài từ bộ 52 lá. Tính xác suất lá thứ nhất là Cơ và lá thứ hai là Rô.",
        "\\(\\frac{13}{52} \\cdot \\frac{13}{51} = \\frac{13}{204}\\).",
      ],
      [
        "Bài tập 5",
        "Một gia đình có 2 con (sinh trai/gái đồng khả năng). Biết có ít nhất 1 con gái, tính xác suất cả 2 đều là con gái.",
        "Không gian thu gọn \\(\\{GG, GT, TG\\}\\), vậy \\(P = \\frac{1}{3}\\).",
      ],
    ],
  },

  "g12-c6-l19": {
    methods: [
      [
        "Tính xác suất toàn phần bằng sơ đồ hình cây",
        "Khi biến cố \\(A\\) có thể xảy ra theo hai nhánh xung khắc \\(B\\) và \\(\\overline{B}\\): \\(P(A) = P(B)P(A|B) + P(\\overline{B})P(A|\\overline{B})\\).",
      ],
      [
        "Tính xác suất nguyên nhân bằng công thức Bayes",
        "Khi biết kết quả \\(A\\) đã xảy ra, tính xác suất nguyên nhân \\(B\\): \\(P(B|A) = \\frac{P(B)P(A|B)}{P(A)} = \\frac{P(B)P(A|B)}{P(B)P(A|B) + P(\\overline{B})P(A|\\overline{B})}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Kiểm soát chất lượng hai phân xưởng",
        "Nhà máy có 2 phân xưởng: Xưởng I sản xuất \\(60\\%\\) sản phẩm (tỉ lệ lỗi \\(2\\%\\)), Xưởng II sản xuất \\(40\\%\\) (tỉ lệ lỗi \\(5\\%\\)). Lấy ngẫu nhiên 1 sản phẩm, tính xác suất gặp phế phẩm.",
        "\\(P(L) = 0{,}6(0{,}02) + 0{,}4(0{,}05) = 0{,}012 + 0{,}020 = 0{,}032 = 3{,}2\\%\\).",
      ],
      [
        "Ví dụ 3. Công thức Bayes truy tìm nguồn gốc phế phẩm",
        "Trong Ví dụ 2, biết sản phẩm lấy ra là phế phẩm, tính xác suất sản phẩm đó do Xưởng II sản xuất.",
        "\\(P(II | L) = \\frac{0{,}4 \\times 0{,}05}{0{,}032} = \\frac{0{,}020}{0{,}032} = \\frac{5}{8} = 62{,}5\\%\\).",
      ],
      [
        "Ví dụ 4. Xét nghiệm y khoa (dương tính thật / giả)",
        "Tỉ lệ mắc bệnh X là \\(1\\%\\). Xét nghiệm cho dương tính với \\(95\\%\\) người bệnh và dương tính giả với \\(5\\%\\) người khỏe. Nếu kết quả dương tính, xác suất thực sự mắc bệnh là bao nhiêu?",
        "\\(P(+) = 0{,}01(0{,}95) + 0{,}99(0{,}05) = 0{,}059\\). Theo Bayes: \\(P(\\text{Bệnh}|+) = \\frac{0{,}0095}{0{,}059} \\approx 16{,}1\\%\\).",
      ],
      [
        "Ví dụ 5. Chuyển bi giữa hai hộp",
        "Hộp 1 có 3 đỏ 2 xanh, hộp 2 có 4 đỏ 1 xanh. Chọn ngẫu nhiên 1 hộp rồi lấy 1 bi. Tính xác suất lấy được bi đỏ.",
        "\\(P(Đ) = \\frac{1}{2}\\cdot\\frac{3}{5} + \\frac{1}{2}\\cdot\\frac{4}{5} = \\frac{7}{10} = 0{,}7\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Trong Ví dụ 5, biết bi lấy ra là bi đỏ, tính xác suất bi đó từ hộp 2.",
        "\\(P(H_2 | Đ) = \\frac{0{,}5 \\times 0{,}8}{0{,}7} = \\frac{4}{7}\\).",
      ],
      [
        "Bài tập 3",
        "Hộp I (2 đỏ, 3 trắng), hộp II (3 đỏ, 2 trắng). Lấy ngẫu nhiên 1 bi từ hộp I bỏ sang hộp II, rồi lấy 1 bi từ hộp II. Tính xác suất bi cuối là bi đỏ.",
        "\\(P = \\frac{2}{5}\\cdot\\frac{4}{6} + \\frac{3}{5}\\cdot\\frac{3}{6} = \\frac{17}{30}\\).",
      ],
      [
        "Bài tập 4",
        "Xác suất trời mưa là \\(0{,}3\\). Nếu mưa, xác suất tắc đường là \\(0{,}8\\); nếu không mưa là \\(0{,}2\\). Tính xác suất bị tắc đường.",
        "\\(P(T) = 0{,}3(0{,}8) + 0{,}7(0{,}2) = 0{,}38\\).",
      ],
      [
        "Bài tập 5",
        "Trong Bài tập 4, biết hôm nay bị tắc đường, tính xác suất trời có mưa.",
        "\\(P(M|T) = \\frac{0{,}24}{0{,}38} = \\frac{12}{19} \\approx 63{,}2\\%\\).",
      ],
    ],
  },

  "g12-c6-review": {
    methods: [
      [
        "Quy trình 3 bước giải bài toán Xác suất có điều kiện & Bayes",
        "Bước 1: Đặt biến cố phân hoạch \\(B, \\overline{B}\\) (nguyên nhân) và biến cố kết quả \\(A\\). Bước 2: Vẽ sơ đồ hình cây điền đủ \\(P(B), P(\\overline{B}), P(A|B), P(A|\\overline{B})\\). Bước 3: Dùng toàn phần tính \\(P(A)\\), rồi dùng Bayes tính \\(P(B|A)\\).",
      ],
      [
        "Phân biệt \\(P(A|B)\\) và \\(P(B|A)\\)",
        "Chú ý mệnh đề đứng sau chữ \"biết rằng\" chính là biến cố điều kiện nằm ở vế phải dấu gạch đứng (và nằm ở mẫu số của phân thức).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Lọc email rác (Spam filter)",
        "\\(30\\%\\) email đến là rác. Từ \"khuyến mãi\" xuất hiện trong \\(80\\%\\) email rác và \\(10\\%\\) email thường. Một email chứa từ \"khuyến mãi\" có xác suất là rác bao nhiêu?",
        "\\(P(K) = 0{,}3(0{,}8) + 0{,}7(0{,}1) = 0{,}31\\). \\(P(\\text{Rác}|K) = \\frac{0{,}24}{0{,}31} \\approx 77{,}4\\%\\).",
      ],
      [
        "Ví dụ 3. Ba nhà cung cấp linh kiện",
        "Công ty nhập \\(50\\%\\) linh kiện từ A (lỗi \\(1\\%\\)), \\(30\\%\\) từ B (lỗi \\(2\\%\\)), \\(20\\%\\) từ C (lỗi \\(4\\%\\)). Tính tỉ lệ lỗi chung.",
        "\\(P(L) = 0{,}5(0{,}01) + 0{,}3(0{,}02) + 0{,}2(0{,}04) = 0{,}019 = 1{,}9\\%\\).",
      ],
      [
        "Ví dụ 4. Đề thi trắc nghiệm: biết làm hay đoán mò?",
        "Học sinh biết chắc \\(70\\%\\) kiến thức; câu không biết thì đoán ngẫu nhiên 4 đáp án (đúng \\(25\\%\\)). Biết học sinh làm đúng 1 câu, tính xác suất thực sự biết làm.",
        "\\(P(Đ) = 0{,}7(1) + 0{,}3(0{,}25) = 0{,}775\\). \\(P(\\text{Biết}|Đ) = \\frac{0{,}7}{0{,}775} = \\frac{28}{31} \\approx 90{,}3\\%\\).",
      ],
      [
        "Ví dụ 5. Dùng công thức Bayes đảo chiều từ bảng dữ liệu",
        "Một kho có 2 lô hàng: lô I (8 tốt, 2 hỏng), lô II (6 tốt, 4 hỏng). Chọn ngẫu nhiên 1 lô rồi lấy 1 sản phẩm thấy tốt. Tính xác suất lấy từ lô I.",
        "\\(P(T) = 0{,}5(0{,}8) + 0{,}5(0{,}6) = 0{,}7\\). \\(P(I|T) = \\frac{0{,}4}{0{,}7} = \\frac{4}{7}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(P(A) = 0{,}4, P(B|A) = 0{,}5, P(B|\\overline{A}) = 0{,}2\\). Tính \\(P(B)\\) và \\(P(A|B)\\).",
        "\\(P(B) = 0{,}4(0{,}5) + 0{,}6(0{,}2) = 0{,}32\\); \\(P(A|B) = \\frac{0{,}2}{0{,}32} = 0{,}625\\).",
      ],
      [
        "Bài tập 3",
        "Một vận động viên thắng \\(80\\%\\) trận trên sân nhà và \\(50\\%\\) trên sân khách. Biết mùa giải có \\(50\\%\\) trận sân nhà. Tính xác suất thắng một trận ngẫu nhiên.",
        "\\(0{,}5(0{,}8) + 0{,}5(0{,}5) = 0{,}65\\).",
      ],
      [
        "Bài tập 4",
        "Trong Bài tập 3, biết vận động viên đã thắng một trận, tính xác suất trận đó diễn ra trên sân nhà.",
        "\\(\\frac{0{,}4}{0{,}65} = \\frac{8}{13} \\approx 61{,}5\\%\\).",
      ],
      [
        "Bài tập 5",
        "Chọn ngẫu nhiên 1 trong 2 đồng xu (1 cân đối, 1 có 2 mặt ngửa) rồi tung thấy mặt ngửa. Tính xác suất đã chọn đồng xu 2 mặt ngửa.",
        "\\(P(N) = 0{,}5(0{,}5) + 0{,}5(1) = 0{,}75\\); \\(P(\\text{2 ngửa}|N) = \\frac{0{,}5}{0{,}75} = \\frac{2}{3}\\).",
      ],
    ],
  },

  "g12-hdtn-2-l1": {
    methods: [
      [
        "Tính nguyên hàm và tích phân trong GeoGebra",
        "Nhập hàm `f(x) = ...`, dùng `Integral(f)` tìm nguyên hàm, `Integral(f, a, b)` tính tích phân xác định và tô màu diện tích, `IntegralBetween(f, g, a, b)` tính diện tích giữa hai đồ thị.",
      ],
      [
        "Tính gần đúng tích phân bằng phương pháp hình thang",
        "Chia \\([a; b]\\) thành \\(n\\) đoạn đều nhau độ dài \\(h = \\frac{b - a}{n}\\), mốc \\(x_k = a + kh\\): \\(\\int_a^b f(x)\\,dx \\approx \\frac{h}{2}\\left[f(x_0) + 2\\sum_{k=1}^{n-1} f(x_k) + f(x_n)\\right]\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Phương pháp hình thang với \\(n = 4\\)",
        "Tính gần đúng \\(\\int_0^2 x^2\\,dx\\) bằng phương pháp hình thang với \\(n = 4\\) và so sánh với giá trị đúng.",
        "\\(h = 0{,}5\\), các mốc \\(0; 0{,}5; 1; 1{,}5; 2\\): \\(T_4 = \\frac{0{,}5}{2}[0 + 2(0{,}25 + 1 + 2{,}25) + 4] = 0{,}25(11) = 2{,}75\\) (giá trị đúng \\(\\frac{8}{3} \\approx 2{,}667\\)).",
      ],
      [
        "Ví dụ 3. Ước lượng \\(\\ln 2 = \\int_1^2 \\frac{1}{x}\\,dx\\) bằng quy tắc hình thang (\\(n = 2\\))",
        "Tính gần đúng \\(\\int_1^2 \\frac{1}{x}\\,dx\\) với \\(n = 2\\).",
        "\\(h = 0{,}5\\): \\(T_2 = \\frac{0{,}5}{2}\\left(1 + 2\\cdot\\frac{2}{3} + \\frac{1}{2}\\right) = \\frac{1}{4}\\cdot\\frac{17}{6} = \\frac{17}{24} \\approx 0{,}708\\) (giá trị đúng \\(\\ln 2 \\approx 0{,}693\\)).",
      ],
      [
        "Ví dụ 4. Dùng lệnh GeoGebra tính diện tích giữa hai đường",
        "Nêu lệnh GeoGebra tính diện tích giới hạn bởi \\(f(x) = x^2\\) và \\(g(x) = 4 - x^2\\).",
        "Tìm giao điểm `Intersect(f, g)` (hoành độ \\(\\pm\\sqrt{2}\\)), rồi nhập `IntegralBetween(g, f, -sqrt(2), sqrt(2))`.",
      ],
      [
        "Ví dụ 5. Ước lượng diện tích thửa ruộng cong bằng hình thang",
        "Đo bề rộng thửa ruộng cách đều \\(h = 10\\text{ m}\\) được các chiều dài \\(0; 12; 18; 14; 0\\) (m). Tính gần đúng diện tích thửa ruộng.",
        "\\(S \\approx \\frac{10}{2}[0 + 2(12 + 18 + 14) + 0] = 440\\text{ m}^2\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Dùng phương pháp hình thang với \\(n = 2\\) tính gần đúng \\(\\int_0^2 e^x\\,dx\\) (lấy \\(e \\approx 2{,}718\\)).",
        "\\(h = 1\\): \\(T_2 = \\frac{1}{2}(1 + 2e + e^2) \\approx \\frac{1 + 5{,}436 + 7{,}389}{2} \\approx 6{,}91\\).",
      ],
      [
        "Bài tập 3",
        "Lệnh `Integral(sin(x), 0, pi)` trong GeoGebra cho kết quả bằng bao nhiêu?",
        "Bằng \\(2\\).",
      ],
      [
        "Bài tập 4",
        "Dùng phương pháp hình thang \\(n = 4\\) tính gần đúng \\(\\int_0^4 \\sqrt{x}\\,dx\\).",
        "\\(h = 1\\): \\(T_4 = \\frac{1}{2}(0 + 2(1 + \\sqrt{2} + \\sqrt{3}) + 2) = 1 + 1 + \\sqrt{2} + \\sqrt{3} \\approx 5{,}15\\).",
      ],
      [
        "Bài tập 5",
        "Khi tăng số đoạn chia \\(n\\) trong phương pháp hình thang, sai số xấp xỉ thay đổi như thế nào?",
        "Sai số giảm đi nhanh chóng (tỉ lệ với \\(\\frac{1}{n^2}\\)) và kết quả hội tụ về giá trị tích phân đúng.",
      ],
    ],
  },

  "g12-hdtn-2-l2": {
    methods: [
      [
        "Các lệnh dựng đối tượng 3D cơ bản trong GeoGebra",
        "Mặt phẳng: `Plane(A, B, C)` hoặc nhập thẳng `2x - y + z = 3`. Đường thẳng: `Line(A, B)`. Mặt cầu: `Sphere(I, R)` hoặc nhập phương trình. Giao tuyến: `IntersectPath(P, S)`.",
      ],
      [
        "Dựng khối tròn xoay trong GeoGebra 3D",
        "Dùng lệnh `Surface(f, 2*pi, xAxis)` để quay đồ thị hàm \\(f(x)\\) quanh trục \\(Ox\\) và quan sát hình dạng 3D trực quan.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Dựng mặt cầu và mặt phẳng cắt nhau trong GeoGebra 3D",
        "Nhập phương trình `x^2 + y^2 + z^2 = 25` và `z = 3`. Mô tả giao tuyến hiển thị trên màn hình.",
        "Giao tuyến là đường tròn tâm \\((0; 0; 3)\\) nằm trên mặt phẳng \\(z = 3\\) có bán kính \\(r = \\sqrt{25 - 9} = 4\\).",
      ],
      [
        "Ví dụ 3. Dựng hình chóp và tính thể tích trực tiếp",
        "Nêu lệnh dựng hình chóp tứ giác đáy `ABCD` đỉnh `S` và đo thể tích trong GeoGebra 3D.",
        "Dùng `Pyramid(A, B, C, D, S)` rồi dùng lệnh `Volume(a)` (với `a` là tên khối chóp vừa tạo).",
      ],
      [
        "Ví dụ 4. Kiểm tra khoảng cách và góc 3D bằng lệnh",
        "Nêu các lệnh GeoGebra 3D để kiểm tra kết quả bài toán khoảng cách từ điểm `M` đến mặt phẳng `p` và góc giữa hai mặt phẳng `p, q`.",
        "Dùng `Distance(M, p)` và `Angle(p, q)`.",
      ],
      [
        "Ví dụ 5. Mô phỏng mặt tròn xoay hình chiếc bình",
        "Quay đường cong \\(y = 2 + \\sin x\\) trên \\([0; 2\\pi]\\) quanh trục \\(Ox\\) bằng lệnh nào?",
        "Nhập `f = Function(2 + sin(x), 0, 2*pi)` rồi nhập `Surface(f, 2*pi, xAxis)`.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Nhập `Sphere((1, -2, 3), 4)` trong GeoGebra 3D sẽ tạo mặt cầu có phương trình là gì?",
        "\\((x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16\\).",
      ],
      [
        "Bài tập 3",
        "Nhập `Line((0, 0, 0), (1, 2, 2))` và `Plane(x + 2y + 2z = 9)`. Lệnh `Intersect` trả về điểm nào?",
        "Thay \\((t; 2t; 2t)\\) vào mặt phẳng: \\(9t = 9 \\Rightarrow t = 1 \\Rightarrow (1; 2; 2)\\).",
      ],
      [
        "Bài tập 4",
        "Lệnh `Distance((1, 1, 1), x + 2y + 2z - 11 = 0)` trả về giá trị bao nhiêu?",
        "\\(\\frac{|1 + 2 + 2 - 11|}{3} = 2\\).",
      ],
      [
        "Bài tập 5",
        "Lệnh `Surface` quay đường thẳng \\(y = x\\) trên \\([0; 3]\\) quanh trục \\(Ox\\) tạo thành mặt gì?",
        "Tạo thành mặt xung quanh của hình nón có bán kính đáy \\(3\\) và chiều cao \\(3\\).",
      ],
    ],
  },

  "g12-final-review": {
    methods: [
      [
        "Ôn tập trọng tâm Giải tích 12 (Khảo sát hàm số & Nguyên hàm – Tích phân)",
        "Thành thạo đạo hàm, bảng biến thiên, tiệm cận (đặc biệt tiệm cận xiên), tối ưu thực tiễn; nguyên hàm, tích phân, diện tích hình phẳng và thể tích khối tròn xoay.",
      ],
      [
        "Ôn tập trọng tâm Hình học Oxyz, Thống kê & Xác suất có điều kiện 12",
        "Thuần thục phương trình mặt phẳng – đường thẳng – mặt cầu, 3 công thức góc, khoảng cách; khoảng tứ phân vị & độ lệch chuẩn ghép nhóm; sơ đồ cây & công thức Bayes.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tổng hợp Khảo sát hàm số",
        "Tìm GTLN, GTNN của \\(y = \\frac{x^2 + 2x + 2}{x + 1}\\) trên đoạn \\([0; 2]\\).",
        "\\(y = x + 1 + \\frac{1}{x + 1}\\); \\(y' = 1 - \\frac{1}{(x+1)^2} \\ge 0\\) trên \\([0; 2]\\) nên đồng biến. \\(\\min y = y(0) = 2\\), \\(\\max y = y(2) = \\frac{10}{3}\\).",
      ],
      [
        "Ví dụ 3. Tổng hợp Ứng dụng Tích phân",
        "Tính thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi \\(y = \\sqrt{x + 1}, y = 0, x = 0, x = 3\\) quanh \\(Ox\\).",
        "\\(V = \\pi \\int_0^3 (x + 1)\\,dx = \\pi\\left.\\left(\\frac{x^2}{2} + x\\right)\\right|_0^3 = \\frac{15\\pi}{2}\\).",
      ],
      [
        "Ví dụ 4. Tổng hợp Hình học Oxyz",
        "Viết phương trình mặt cầu tâm \\(I(1; 2; -1)\\) tiếp xúc với mặt phẳng \\((P): 2x - y + 2z + 4 = 0\\).",
        "\\(R = d(I, (P)) = \\frac{|2 - 2 - 2 + 4|}{3} = \\frac{2}{3}\\). Phương trình: \\((x-1)^2 + (y-2)^2 + (z+1)^2 = \\frac{4}{9}\\).",
      ],
      [
        "Ví dụ 5. Tổng hợp Xác suất toàn phần & Bayes",
        "Tỉ lệ sản phẩm loại A của máy 1 (làm \\(40\\%\\)) là \\(90\\%\\), của máy 2 (làm \\(60\\%\\)) là \\(80\\%\\). Lấy 1 sản phẩm thấy loại A, tính xác suất do máy 1 làm.",
        "\\(P(A) = 0{,}4(0{,}9) + 0{,}6(0{,}8) = 0{,}84\\). \\(P(M_1|A) = \\frac{0{,}36}{0{,}84} = \\frac{3}{7}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm các đường tiệm cận của đồ thị \\(y = \\frac{x^2 - 3x + 5}{x - 2}\\).",
        "\\(y = x - 1 + \\frac{3}{x-2}\\): TCĐ \\(x = 2\\), TCX \\(y = x - 1\\).",
      ],
      [
        "Bài tập 3",
        "Tính diện tích hình phẳng giới hạn bởi \\(y = x^2 - 2x\\) và \\(y = x\\).",
        "Giao điểm \\(x = 0, x = 3\\): \\(S = \\int_0^3 (3x - x^2)\\,dx = \\frac{9}{2}\\).",
      ],
      [
        "Bài tập 4",
        "Viết phương trình mặt phẳng đi qua \\(A(1; -1; 2)\\) và vuông góc với đường thẳng \\(d: \\frac{x}{2} = \\frac{y-1}{-1} = \\frac{z+2}{3}\\).",
        "\\(2(x-1) - (y+1) + 3(z-2) = 0 \\Leftrightarrow 2x - y + 3z - 9 = 0\\).",
      ],
      [
        "Bài tập 5",
        "Cho bảng ghép nhóm: \\([0;10): 4\\), \\([10;20): 6\\), \\([20;30): 6\\), \\([30;40): 4\\). Tính phương sai và độ lệch chuẩn.",
        "\\(\\bar{x} = 20\\); \\(s^2 = \\frac{4(225)+6(25)+6(25)+4(225)}{20} = 105\\), \\(s = \\sqrt{105} \\approx 10{,}25\\).",
      ],
    ],
  },
};
