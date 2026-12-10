import { Chapter } from "../types";

export const GRADE_12_TAP_2_CHAPTERS: Chapter[] = [
  {
    id: "g12-c4",
    title: "Chương IV. Nguyên hàm và tích phân",
    lessons: [
      {
        id: "g12-c4-l11",
        title: "Bài 11. Nguyên hàm",
        theory: `<section class="math-section">
  <h3>1. Định nghĩa</h3>
  <p>\\(F(x)\\) là nguyên hàm của \\(f(x)\\) trên \\(K\\) nếu \\(F'(x) = f(x),\\; \\forall x \\in K\\). Kí hiệu \\(\\int f(x)\\,dx = F(x) + C\\).</p>
  <h3>2. Bảng nguyên hàm cơ bản</h3>
  <table>
    <thead>
      <tr><th>Hàm số \\(f(x)\\)</th><th>Nguyên hàm \\(\\int f(x)\\,dx\\)</th></tr>
    </thead>
    <tbody>
      <tr><td>\\(x^\\alpha \\;(\\alpha \\neq -1)\\)</td><td>\\(\\dfrac{x^{\\alpha+1}}{\\alpha+1} + C\\)</td></tr>
      <tr><td>\\(\\dfrac{1}{x}\\)</td><td>\\(\\ln|x| + C\\)</td></tr>
      <tr><td>\\(e^x\\)</td><td>\\(e^x + C\\)</td></tr>
      <tr><td>\\(a^x \\;(0 < a \\neq 1)\\)</td><td>\\(\\dfrac{a^x}{\\ln a} + C\\)</td></tr>
      <tr><td>\\(\\cos x\\) ; \\(\\sin x\\)</td><td>\\(\\sin x + C\\) ; \\(-\\cos x + C\\)</td></tr>
    </tbody>
  </table>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1 (SGK Toán 12)</h4>
    <p>Tìm nguyên hàm \\(F(x)\\) của \\(f(x) = 3x^2 - 2\\sin x + \\dfrac{1}{x}\\) trên \\((0; +\\infty)\\) thỏa \\(F(1) = 3\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(F(x) = x^3 + 2\\cos x + \\ln x + C\\). Từ \\(F(1) = 3 \\Rightarrow C = 2 - 2\\cos 1\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm họ nguyên hàm của \\(f(x) = e^x + 4x^3 - \\cos x\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      \\[ \\int (e^x + 4x^3 - \\cos x)\\,dx = e^x + x^4 - \\sin x + C. \\]
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c4-l12",
        title: "Bài 12. Tích phân",
        theory: `<section class="math-section">
  <h3>Định nghĩa và tính chất tích phân (Newton – Leibniz)</h3>
  <div class="formula-box">
    \\[ \\int_{a}^{b} f(x)\\,dx = F(x)\\Big|_{a}^{b} = F(b) - F(a) \\]
    \\[ \\int_{a}^{b} f(x)\\,dx = \\int_{a}^{c} f(x)\\,dx + \\int_{c}^{b} f(x)\\,dx \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính tích phân \\(I = \\int_{0}^{2} (3x^2 - 2x + 1)\\,dx\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ I = (x^3 - x^2 + x)\\Big|_{0}^{2} = (8 - 4 + 2) - 0 = 6. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính tích phân \\(J = \\int_{0}^{\\frac{\\pi}{2}} \\sin x\\,dx\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(J = (-\\cos x)\\Big|_{0}^{\\frac{\\pi}{2}} = 0 - (-1) = 1\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c4-l13",
        title: "Bài 13. Ứng dụng hình học của tích phân",
        theory: `<section class="math-section">
  <h3>Diện tích hình phẳng và Thể tích vật thể</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Diện tích hình phẳng:</strong> \\(S = \\int_{a}^{b} |f(x) - g(x)|\\,dx\\)</li>
      <li><strong>Thể tích vật thể theo thiết diện \\(S(x)\\):</strong> \\(V = \\int_{a}^{b} S(x)\\,dx\\)</li>
      <li><strong>Thể tích khối tròn xoay quanh \\(Ox\\):</strong> \\(V = \\pi \\int_{a}^{b} [f(x)]^2\\,dx\\)</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính diện tích hình phẳng giới hạn bởi \\(y = x^2 - 2x\\) và trục hoành \\(Ox\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ S = \\int_{0}^{2} |x^2 - 2x|\\,dx = \\int_{0}^{2} (2x - x^2)\\,dx = \\left(x^2 - \\frac{x^3}{3}\\right)\\Big|_{0}^{2} = \\frac{4}{3}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi \\(y = \\sqrt{x},\\; y = 0,\\; x = 1,\\; x = 4\\) quanh \\(Ox\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      \\[ V = \\pi \\int_{1}^{4} x\\,dx = \\pi\\left.\\frac{x^2}{2}\\right|_{1}^{4} = \\frac{15\\pi}{2}. \\]
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c4-review",
        title: "Bài tập cuối chương IV",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương IV</h3>
  <p>Liên hệ ứng dụng vật lí: quãng đường đi được từ \\(t_1\\) đến \\(t_2\\) là \\(s = \\int_{t_1}^{t_2} v(t)\\,dt\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ chuyển động</h4>
    <p>Một ô tô đang chạy với vận tốc \\(20\\text{ m/s}\\) thì hãm phanh chuyển động chậm dần đều với \\(v(t) = 20 - 4t\\). Tính quãng đường ô tô đi được cho đến khi dừng hẳn.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Ô tô dừng khi \\(v(t) = 0 \\Rightarrow t = 5\\text{ s}\\). Quãng đường: \\(s = \\int_{0}^{5}(20 - 4t)\\,dt = (20t - 2t^2)\\Big|_{0}^{5} = 50\\text{ m}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương IV</h4>
    <p>Biết \\(\\int_{1}^{3} f(x)\\,dx = 5\\) và \\(\\int_{1}^{3} g(x)\\,dx = -2\\). Tính \\(\\int_{1}^{3} \\big[2f(x) - g(x)\\big]\\,dx\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(2(5) - (-2) = 12\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g12-c5",
    title: "Chương V. Phương pháp toạ độ trong không gian",
    lessons: [
      {
        id: "g12-c5-l14",
        title: "Bài 14. Phương trình mặt phẳng",
        theory: `<section class="math-section">
  <h3>1. Phương trình tổng quát mặt phẳng \\((\\alpha)\\)</h3>
  <p>Đi qua \\(M_0(x_0; y_0; z_0)\\), vectơ pháp tuyến \\(\\vec{n} = (A; B; C) \\neq \\vec{0}\\):</p>
  <div class="formula-box">
    \\[ A(x - x_0) + B(y - y_0) + C(z - z_0) = 0 \\iff Ax + By + Cz + D = 0 \\]
    \\[ \\text{Phương trình đoạn chắn: } \\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1 \\;(abc \\neq 0) \\]
  </div>
  <h3>2. Khoảng cách từ điểm \\(M_1(x_1; y_1; z_1)\\) đến \\((\\alpha)\\)</h3>
  <div class="formula-box">
    \\[ d\\big(M_1, (\\alpha)\\big) = \\frac{|Ax_1 + By_1 + Cz_1 + D|}{\\sqrt{A^2 + B^2 + C^2}} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Viết phương trình mặt phẳng \\((P)\\) đi qua \\(A(1; -2; 3)\\) nhận \\(\\vec{n} = (2; -1; 3)\\) làm vectơ pháp tuyến và tính \\(d(O, (P))\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\((P): 2(x - 1) - (y + 2) + 3(z - 3) = 0 \\Leftrightarrow 2x - y + 3z - 13 = 0\\).</p>
      <p>Khoảng cách từ gốc tọa độ: \\(d(O, (P)) = \\dfrac{13}{\\sqrt{14}}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính khoảng cách từ \\(M(2; -1; 3)\\) đến mặt phẳng \\((P): 2x - 2y + z - 5 = 0\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      \\[ d(M, (P)) = \\frac{|4 + 2 + 3 - 5|}{\\sqrt{4 + 4 + 1}} = \\frac{4}{3}. \\]
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c5-l15",
        title: "Bài 15. Phương trình đường thẳng trong không gian",
        theory: `<section class="math-section">
  <h3>Phương trình tham số và chính tắc</h3>
  <p>Đường thẳng \\(\\Delta\\) đi qua \\(M_0(x_0; y_0; z_0)\\), vectơ chỉ phương \\(\\vec{u} = (a; b; c) \\neq \\vec{0}\\):</p>
  <div class="formula-box">
    \\[ \\begin{cases} x = x_0 + at \\\\ y = y_0 + bt \\\\ z = z_0 + ct \\end{cases} \\;(t \\in \\mathbb{R}), \\qquad \\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c} \\;(abc \\neq 0) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Viết phương trình chính tắc đường thẳng đi qua \\(A(1; 2; -1)\\) và \\(B(3; 5; 1)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Vectơ chỉ phương \\(\\overrightarrow{AB} = (2; 3; 2)\\). Phương trình chính tắc: \\(\\dfrac{x - 1}{2} = \\dfrac{y - 2}{3} = \\dfrac{z + 1}{2}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm tọa độ giao điểm của đường thẳng \\(d: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 3 + 2t \\end{cases}\\) với mặt phẳng \\((P): x + y + z - 8 = 0\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Thay vào \\((P)\\): \\((1+t)+(2-t)+(3+2t)-8 = 0 \\Leftrightarrow 2t = 2 \\Rightarrow t = 1\\). Giao điểm \\(M(2; 1; 5)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c5-l16",
        title: "Bài 16. Công thức tính góc trong không gian",
        theory: `<section class="math-section">
  <h3>Ba công thức tính góc bằng tọa độ</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Giữa hai đường thẳng \\(\\Delta_1, \\Delta_2\\):</strong> \\(\\cos(\\Delta_1, \\Delta_2) = \\dfrac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1|\\cdot|\\vec{u}_2|}\\)</li>
      <li><strong>Giữa đường thẳng \\(\\Delta\\) và mặt phẳng \\((P)\\):</strong> \\(\\sin(\\Delta, (P)) = \\dfrac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\cdot|\\vec{n}|}\\)</li>
      <li><strong>Giữa hai mặt phẳng \\((P), (Q)\\):</strong> \\(\\cos((P), (Q)) = \\dfrac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{|\\vec{n}_P|\\cdot|\\vec{n}_Q|}\\)</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính góc giữa hai mặt phẳng \\((P): x + y - 1 = 0\\) và \\((Q): y + z + 2 = 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\vec{n}_P = (1; 1; 0),\\; \\vec{n}_Q = (0; 1; 1) \\Rightarrow \\cos((P), (Q)) = \\dfrac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow ((P), (Q)) = 60^\\circ\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính \\(\\sin\\) của góc giữa đường thẳng có \\(\\vec{u} = (1; 0; 1)\\) và mặt phẳng \\((P): x + 2y + z - 3 = 0\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\sin\\varphi = \\dfrac{|1 + 0 + 1|}{\\sqrt{2}\\cdot\\sqrt{6}} = \\dfrac{2}{2\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c5-l17",
        title: "Bài 17. Phương trình mặt cầu",
        theory: `<section class="math-section">
  <h3>Phương trình mặt cầu tâm \\(I(a; b; c)\\), bán kính \\(R\\)</h3>
  <div class="formula-box">
    \\[ (x - a)^2 + (y - b)^2 + (z - c)^2 = R^2 \\]
    \\[ x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0 \\quad \\text{với } R = \\sqrt{a^2 + b^2 + c^2 - d} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm tâm và bán kính của mặt cầu \\((S): x^2 + y^2 + z^2 - 2x + 4y - 6z + 5 = 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Tâm \\(I(1; -2; 3)\\), bán kính \\(R = \\sqrt{1 + 4 + 9 - 5} = 3\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Viết phương trình mặt cầu tâm \\(I(2; -1; 0)\\) và đi qua điểm \\(A(2; 2; 4)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(R = IA = \\sqrt{0 + 9 + 16} = 5\\). Phương trình: \\((x - 2)^2 + (y + 1)^2 + z^2 = 25\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c5-review",
        title: "Bài tập cuối chương V",
        theory: `<section class="math-section">
  <h3>Tổng kết Hình học giải tích \\(Oxyz\\)</h3>
  <p>Liên kết giữa mặt phẳng, đường thẳng, góc và mặt cầu (điều kiện tiếp xúc \\(d(I, (P)) = R\\), đường tròn giao tuyến \\(r = \\sqrt{R^2 - d^2}\\)).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Mặt cầu tâm \\(I(1; 2; 3)\\) bán kính \\(R = 5\\) cắt mặt phẳng \\((P)\\) cách \\(I\\) một khoảng \\(d = 3\\). Tính bán kính đường tròn giao tuyến.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(r = \\sqrt{R^2 - d^2} = \\sqrt{25 - 9} = 4\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương V</h4>
    <p>Viết phương trình mặt phẳng đi qua 3 điểm \\(A(2; 0; 0), B(0; -3; 0), C(0; 0; 4)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Phương trình đoạn chắn: \\(\\dfrac{x}{2} + \\dfrac{y}{-3} + \\dfrac{z}{4} = 1 \\Leftrightarrow 6x - 4y + 3z - 12 = 0\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g12-c6",
    title: "Chương VI. Xác suất có điều kiện",
    lessons: [
      {
        id: "g12-c6-l18",
        title: "Bài 18. Xác suất có điều kiện",
        theory: `<section class="math-section">
  <h3>Định nghĩa và Công thức nhân xác suất tổng quát</h3>
  <div class="formula-box">
    \\[ P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) > 0) \\]
    \\[ P(A \\cap B) = P(B)\\cdot P(A \\mid B) = P(A)\\cdot P(B \\mid A) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho \\(P(B) = 0{,}5\\) và \\(P(A \\cap B) = 0{,}2\\). Tính \\(P(A \\mid B)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ P(A \\mid B) = \\frac{0{,}2}{0{,}5} = 0{,}4. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Hộp có \\(6\\) bi đỏ và \\(4\\) bi xanh. Lấy lần lượt không hoàn lại 2 bi. Biết bi thứ nhất màu đỏ, tính xác suất bi thứ hai cũng màu đỏ.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Sau khi lấy 1 bi đỏ còn \\(5\\) bi đỏ trong \\(9\\) bi, nên \\(P(B \\mid A) = \\dfrac{5}{9}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c6-l19",
        title: "Bài 19. Công thức xác suất toàn phần và công thức Bayes",
        theory: `<section class="math-section">
  <h3>Công thức xác suất toàn phần &amp; Công thức Bayes</h3>
  <div class="formula-box">
    \\[ P(A) = P(B)\\cdot P(A \\mid B) + P(\\overline{B})\\cdot P(A \\mid \\overline{B}) \\]
    \\[ P(B \\mid A) = \\frac{P(B)\\cdot P(A \\mid B)}{P(A)} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1 (SGK Toán 12)</h4>
    <p>Hai phân xưởng I và II lần lượt sản xuất \\(60\\%\\) và \\(40\\%\\) tổng sản phẩm, tỉ lệ phế phẩm tương ứng là \\(2\\%\\) và \\(3\\%\\). Tính xác suất chọn được phế phẩm \\(P(A)\\) và xác suất phế phẩm đó do phân xưởng I sản xuất \\(P(B \\mid A)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(P(A) = 0{,}6\\cdot 0{,}02 + 0{,}4\\cdot 0{,}03 = 0{,}024 = 2{,}4\\%\\).</p>
      <p>\\(P(B \\mid A) = \\dfrac{0{,}6\\cdot 0{,}02}{0{,}024} = 0{,}5 = 50\\%\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Một xét nghiệm y tế có độ nhạy \\(P(+\\mid B) = 0{,}95\\) và tỉ lệ dương tính giả \\(P(+\\mid \\overline{B}) = 0{,}05\\). Biết tỉ lệ mắc bệnh là \\(P(B) = 0{,}1\\). Tính xác suất một người có kết quả dương tính.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(P(+) = 0{,}1\\cdot 0{,}95 + 0{,}9\\cdot 0{,}05 = 0{,}14 = 14\\%\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c6-review",
        title: "Bài tập cuối chương VI",
        theory: `<section class="math-section">
  <h3>Tổng kết Xác suất có điều kiện</h3>
  <p>Sử dụng <strong>sơ đồ hình cây</strong> để tổ chức rõ xác suất các nhánh, tính nhanh xác suất toàn phần và xác suất hậu nghiệm Bayes.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Cho \\(P(B) = 0{,}3,\\; P(A \\mid B) = 0{,}8,\\; P(A \\mid \\overline{B}) = 0{,}2\\). Tính \\(P(A)\\) và \\(P(B \\mid A)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(P(A) = 0{,}3(0{,}8) + 0{,}7(0{,}2) = 0{,}38 \\Rightarrow P(B \\mid A) = \\dfrac{0{,}24}{0{,}38} = \\dfrac{12}{19}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương VI</h4>
    <p>Nếu hai biến cố \\(A, B\\) độc lập và \\(P(B) > 0\\), thì \\(P(A \\mid B)\\) bằng bao nhiêu?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(P(A \\mid B) = P(A)\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g12-hdtn-2",
    title: "Hoạt động thực hành trải nghiệm (Tập 2) & Ôn tập cuối năm",
    lessons: [
      {
        id: "g12-hdtn-2-l1",
        title: "Tính nguyên hàm và tích phân với phần mềm GeoGebra. Tính gần đúng tích phân bằng phương pháp hình thang",
        theory: `<section class="math-section">
  <h3>Công thức hình thang tính gần đúng tích phân</h3>
  <p>Chia đoạn \\([a; b]\\) thành \\(n\\) đoạn đều nhau có độ dài \\(h = \\dfrac{b - a}{n}\\) bởi các điểm \\(x_0, x_1, \\dots, x_n\\):</p>
  <div class="formula-box">
    \\[ \\int_{a}^{b} f(x)\\,dx \\approx \\frac{b - a}{2n}\\Big[f(x_0) + 2f(x_1) + 2f(x_2) + \\dots + 2f(x_{n-1}) + f(x_n)\\Big] \\]
  </div>
  <p>Trong GeoGebra, dùng lệnh <code>Integral(f, a, b)</code> và <code>TrapezoidalSum(f, a, b, n)</code>.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực hành</h4>
    <p>Tính gần đúng \\(\\int_{0}^{2} x^2\\,dx\\) bằng quy tắc hình thang với \\(n = 2\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(h = 1\\), các mốc \\(0, 1, 2\\): \\(I \\approx \\dfrac{1}{2}\\big[0^2 + 2(1^2) + 2^2\\big] = 3\\) (giá trị đúng là \\(\\dfrac{8}{3} \\approx 2{,}67\\)).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập thực hành</h4>
    <p>Khi tăng số đoạn chia \\(n\\) trong phương pháp hình thang thì sai số xấp xỉ tích phân thay đổi như thế nào?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Khi \\(n\\) càng lớn thì tổng diện tích hình thang càng tiến sát giá trị đúng của tích phân, sai số giảm nhanh.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-hdtn-2-l2",
        title: "Vẽ đồ hoạ 3D với phần mềm GeoGebra",
        theory: `<section class="math-section">
  <h3>Dựng mặt phẳng, đường thẳng, mặt cầu và khối tròn xoay trong 3D</h3>
  <p>Sử dụng cửa sổ <strong>3D Graphics</strong> của GeoGebra để biểu diễn phương trình mặt phẳng, giao tuyến, mặt cầu và mô hình vật thể kiến trúc 3D.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực hành</h4>
    <p>Nhập mặt cầu <code>(x-1)^2 + (y-2)^2 + (z-3)^2 = 16</code> và mặt phẳng <code>z = 3</code> trong GeoGebra 3D để quan sát đường tròn lớn giao tuyến.</p>
    <details open>
      <summary>Kết quả quan sát</summary>
      <p>Mặt phẳng \\(z = 3\\) đi qua tâm \\(I(1; 2; 3)\\) nên cắt mặt cầu theo đường tròn lớn bán kính \\(R = 4\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập trải nghiệm</h4>
    <p>Thiết kế một mô hình khối nón cụt hoặc mái vòm cầu trong GeoGebra 3D từ phương trình mặt cầu và các mặt phẳng cắt song song \\((Oxy)\\).</p>
    <details>
      <summary>Gợi ý thực hiện</summary>
      <p>Dùng lệnh <code>IntersectPath(plane, sphere)</code> để hiển thị đường tròn giao tuyến.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-final-review",
        title: "Bài tập ôn tập cuối năm",
        theory: `<section class="math-section">
  <h3>Trọng tâm ôn tập tốt nghiệp THPT Toán 12</h3>
  <ul>
    <li><strong>Giải tích:</strong> Khảo sát hàm số &amp; Tối ưu thực tiễn; Nguyên hàm, Tích phân và Ứng dụng hình học.</li>
    <li><strong>Hình học \\(Oxyz\\):</strong> Vectơ không gian, Mặt phẳng, Đường thẳng, Góc, Khoảng cách và Mặt cầu.</li>
    <li><strong>Thống kê &amp; Xác suất:</strong> Độ phân tán mẫu ghép nhóm và Xác suất có điều kiện – Công thức Bayes.</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp cuối năm</h4>
    <p>Tính tích phân \\(I = \\int_{0}^{1} (2x + e^x)\\,dx\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ I = (x^2 + e^x)\\Big|_{0}^{1} = (1 + e) - (0 + 1) = e. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập tổng hợp</h4>
    <p>Trong không gian \\(Oxyz\\), viết phương trình mặt phẳng đi qua \\(M(1; 1; 1)\\) và song song với mặt phẳng \\((P): 2x - y + 3z - 5 = 0\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Mặt phẳng có dạng \\(2x - y + 3z + D = 0\\). Thay \\(M(1; 1; 1)\\): \\(2 - 1 + 3 + D = 0 \\Rightarrow D = -4\\). Vậy \\(2x - y + 3z - 4 = 0\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  }
];
