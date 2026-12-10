import { Chapter } from "../types";

export const GRADE_12_TAP_1_CHAPTERS: Chapter[] = [
  {
    id: "g12-c1",
    title: "Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    lessons: [
      {
        id: "g12-c1-l1",
        title: "Bài 1. Tính đơn điệu và cực trị của hàm số",
        theory: `<section class="math-section">
  <h3>1. Tính đơn điệu của hàm số</h3>
  <p>Cho hàm số \\(y = f(x)\\) có đạo hàm trên khoảng \\(K\\):</p>
  <ul>
    <li>\\(f'(x) \\ge 0,\\; \\forall x \\in K\\) (bằng 0 tại hữu hạn điểm) \\(\\Rightarrow\\) hàm số <strong>đồng biến</strong> trên \\(K\\).</li>
    <li>\\(f'(x) \\le 0,\\; \\forall x \\in K\\) (bằng 0 tại hữu hạn điểm) \\(\\Rightarrow\\) hàm số <strong>nghịch biến</strong> trên \\(K\\).</li>
  </ul>
  <h3>2. Cực trị của hàm số</h3>
  <div class="formula-box">
    <ul>
      <li>\\(f'(x)\\) đổi dấu từ <strong>dương sang âm</strong> qua \\(x_0 \\Rightarrow x_0\\) là điểm <strong>cực đại</strong>.</li>
      <li>\\(f'(x)\\) đổi dấu từ <strong>âm sang dương</strong> qua \\(x_0 \\Rightarrow x_0\\) là điểm <strong>cực tiểu</strong>.</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1 (SGK Toán 12)</h4>
    <p>Tìm khoảng đơn điệu và cực trị của hàm số \\(y = x^3 - 3x^2 + 2\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(y' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0\\) hoặc \\(x = 2\\).</p>
      <ul>
        <li>Đồng biến trên \\((-\\infty; 0)\\) và \\((2; +\\infty)\\); nghịch biến trên \\((0; 2)\\).</li>
        <li>Cực đại tại \\(x = 0,\\; y_{\\text{CĐ}} = 2\\); cực tiểu tại \\(x = 2,\\; y_{\\text{CT}} = -2\\).</li>
      </ul>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm giá trị cực tiểu của hàm số \\(y = x^3 - 3x + 4\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(y' = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1\\). Đạt cực tiểu tại \\(x = 1\\) với \\(y_{\\text{CT}} = 2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c1-l2",
        title: "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
        theory: `<section class="math-section">
  <h3>Quy tắc tìm GTLN, GTNN của hàm số liên tục trên đoạn \\([a; b]\\)</h3>
  <ol>
    <li>Tìm các điểm \\(x_i \\in (a; b)\\) tại đó \\(f'(x_i) = 0\\) hoặc không xác định.</li>
    <li>Tính \\(f(a), f(b)\\) và các giá trị \\(f(x_i)\\).</li>
    <li>So sánh tất cả các giá trị đó để kết luận \\(\\max_{[a;b]} f(x)\\) và \\(\\min_{[a;b]} f(x)\\).</li>
  </ol>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm GTLN và GTNN của \\(y = x^3 - 3x^2 - 9x + 1\\) trên đoạn \\([-2; 4]\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(y' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1\\) hoặc \\(x = 3\\). Tính \\(y(-2) = -1,\\; y(-1) = 6,\\; y(3) = -26,\\; y(4) = -19\\).</p>
      <p>Vậy \\(\\max_{[-2;4]} y = 6\\) và \\(\\min_{[-2;4]} y = -26\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm giá trị nhỏ nhất của hàm số \\(y = x + \\dfrac{4}{x}\\) trên đoạn \\([1; 3]\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(y' = 1 - \\dfrac{4}{x^2} = 0 \\Rightarrow x = 2 \\in (1; 3)\\). So sánh \\(y(1) = 5,\\; y(2) = 4,\\; y(3) = \\dfrac{13}{3} \\Rightarrow \\min_{[1;3]} y = 4\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c1-l3",
        title: "Bài 3. Đường tiệm cận của đồ thị hàm số",
        theory: `<section class="math-section">
  <h3>Ba loại đường tiệm cận của đồ thị \\(y = f(x)\\)</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Tiệm cận ngang \\(y = y_0\\):</strong> \\(\\lim_{x \\to +\\infty} f(x) = y_0\\) hoặc \\(\\lim_{x \\to -\\infty} f(x) = y_0\\).</li>
      <li><strong>Tiệm cận đứng \\(x = x_0\\):</strong> ít nhất một trong các giới hạn \\(\\lim_{x \\to x_0^\\pm} f(x) = \\pm\\infty\\).</li>
      <li><strong>Tiệm cận xiên \\(y = ax + b\\; (a \\neq 0)\\):</strong> \\(\\lim_{x \\to \\pm\\infty} \\big[f(x) - (ax + b)\\big] = 0\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm đường tiệm cận đứng và tiệm cận xiên của đồ thị hàm số \\(y = \\dfrac{x^2 + 2x - 1}{x - 1}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Chia đa thức: \\(y = x + 3 + \\dfrac{2}{x - 1}\\). Tiệm cận đứng \\(x = 1\\); tiệm cận xiên \\(y = x + 3\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm tiệm cận đứng và tiệm cận ngang của đồ thị hàm số \\(y = \\dfrac{2x - 1}{x + 3}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Tiệm cận đứng \\(x = -3\\); tiệm cận ngang \\(y = 2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c1-l4",
        title: "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
        theory: `<section class="math-section">
  <h3>Sơ đồ khảo sát 3 dạng hàm số trọng tâm</h3>
  <ol>
    <li>Tìm tập xác định.</li>
    <li>Khảo sát sự biến thiên: đạo hàm \\(y'\\), cực trị, giới hạn – tiệm cận, bảng biến thiên.</li>
    <li>Vẽ đồ thị (tìm giao điểm trục tọa độ, tâm đối xứng).</li>
  </ol>
  <p>Ba dạng cơ bản: hàm bậc ba \\(y = ax^3 + bx^2 + cx + d\\), hàm phân thức bậc nhất/bậc nhất \\(y = \\dfrac{ax+b}{cx+d}\\), và hàm bậc hai/bậc nhất \\(y = \\dfrac{ax^2+bx+c}{px+q}\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Xác định tâm đối xứng của đồ thị hàm số \\(y = x^3 - 3x^2 + 2\\) và \\(y = \\dfrac{2x + 1}{x - 1}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>1. Hàm bậc ba có điểm uốn \\(y'' = 6x - 6 = 0 \\Rightarrow x = 1,\\; y = 0\\), nên tâm đối xứng \\(I(1; 0)\\).</p>
      <p>2. Giao hai tiệm cận \\(x = 1\\) và \\(y = 2\\), nên tâm đối xứng \\(I(1; 2)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Đồ thị hàm số \\(y = \\dfrac{x^2 + x + 1}{x - 1}\\) nhận điểm nào làm tâm đối xứng?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(y = x + 2 + \\dfrac{3}{x - 1}\\). Giao của tiệm cận đứng \\(x = 1\\) và tiệm cận xiên \\(y = x + 2\\) là tâm đối xứng \\(I(1; 3)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c1-l5",
        title: "Bài 5. Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn",
        theory: `<section class="math-section">
  <h3>Quy trình giải bài toán tối ưu thực tiễn</h3>
  <ol>
    <li>Chọn biến số \\(x\\) và xác định miền giá trị thực tế của \\(x\\).</li>
    <li>Thiết lập hàm mục tiêu \\(f(x)\\) (chi phí, doanh thu, lợi nhuận, thể tích, diện tích, tốc độ biến thiên).</li>
    <li>Dùng đạo hàm tìm GTLN hoặc GTNN của \\(f(x)\\) trên miền xác định và kết luận theo ngữ cảnh bài toán.</li>
  </ol>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Từ tấm bìa vuông cạnh \\(12\\text{ cm}\\), cắt 4 góc 4 hình vuông cạnh \\(x\\) rồi gấp thành hộp không nắp. Tìm \\(x\\) để thể tích hộp lớn nhất.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Thể tích \\(V(x) = x(12 - 2x)^2\\) với \\(0 < x < 6\\). Đạo hàm \\(V'(x) = 12(x - 2)(x - 6) = 0 \\Rightarrow x = 2\\text{ cm}\\).</p>
      <p>Thể tích lớn nhất \\(V(2) = 128\\text{ cm}^3\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Hàm lợi nhuận \\(P(x) = -2x^2 + 80x - 300\\) (triệu đồng) theo số lượng sản phẩm \\(x\\). Cần sản xuất bao nhiêu sản phẩm để lợi nhuận đạt cực đại?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(P'(x) = -4x + 80 = 0 \\Rightarrow x = 20\\) sản phẩm, lợi nhuận tối đa \\(500\\) triệu đồng.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c1-review",
        title: "Bài tập cuối chương I",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương I</h3>
  <p>Nhận diện đồ thị hàm số qua dấu hệ số \\(a\\), điểm cực trị, giao trục tung và đường tiệm cận; thành thạo bài toán tối ưu thực tiễn.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Tìm \\(m\\) để hàm số \\(y = x^3 - 3x^2 + mx + 1\\) đồng biến trên \\(\\mathbb{R}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(y' = 3x^2 - 6x + m \\ge 0,\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = 9 - 3m \\le 0 \\Leftrightarrow m \\ge 3\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương I</h4>
    <p>Tìm số đường tiệm cận của đồ thị hàm số \\(y = \\dfrac{x - 1}{x^2 - 4}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Có 3 đường tiệm cận: hai tiệm cận đứng \\(x = 2, x = -2\\) và một tiệm cận ngang \\(y = 0\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g12-c2",
    title: "Chương II. Vectơ và hệ trục toạ độ trong không gian",
    lessons: [
      {
        id: "g12-c2-l6",
        title: "Bài 6. Vectơ trong không gian",
        theory: `<section class="math-section">
  <h3>Quy tắc hình hộp và Tích vô hướng trong không gian</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Quy tắc hình hộp:</strong> Với hình hộp \\(ABCD.A'B'C'D'\\): \\(\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}\\).</li>
      <li><strong>Tích vô hướng:</strong> \\(\\vec{u} \\cdot \\vec{v} = |\\vec{u}|\\cdot|\\vec{v}|\\cdot\\cos(\\vec{u}, \\vec{v})\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Tính \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC'}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}\\). Vì \\(\\overrightarrow{AB}\\) vuông góc với \\(\\overrightarrow{AD}, \\overrightarrow{AA'}\\) nên \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC'} = AB^2 = a^2\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho tứ diện \\(ABCD\\), gọi \\(G\\) là trọng tâm tứ diện. Viết hệ thức vectơ đặc trưng của \\(G\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c2-l7",
        title: "Bài 7. Hệ trục toạ độ trong không gian",
        theory: `<section class="math-section">
  <h3>Hệ trục tọa độ \\(Oxyz\\)</h3>
  <p>Ba trục \\(Ox, Oy, Oz\\) đôi một vuông góc với ba vectơ đơn vị \\(\\vec{i}, \\vec{j}, \\vec{k}\\):</p>
  <div class="formula-box">
    \\[ M(x; y; z) \\iff \\overrightarrow{OM} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\]
    \\[ \\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A;\\; z_B - z_A) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm hình chiếu vuông góc của điểm \\(M(2; -3; 5)\\) trên mặt phẳng \\((Oxy)\\) và trên trục \\(Oz\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Hình chiếu trên \\((Oxy)\\) là \\(M_1(2; -3; 0)\\); hình chiếu trên \\(Oz\\) là \\(M_2(0; 0; 5)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho \\(\\vec{u} = 2\\vec{i} - 3\\vec{k}\\). Xác định tọa độ của vectơ \\(\\vec{u}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\vec{u} = (2; 0; -3)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c2-l8",
        title: "Bài 8. Biểu thức toạ độ của các phép toán vectơ",
        theory: `<section class="math-section">
  <h3>Công thức tọa độ trong \\(Oxyz\\)</h3>
  <p>Cho \\(\\vec{u} = (x_1; y_1; z_1),\\; \\vec{v} = (x_2; y_2; z_2)\\):</p>
  <div class="formula-box">
    \\[ \\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2, \\quad |\\vec{u}| = \\sqrt{x_1^2 + y_1^2 + z_1^2} \\]
    \\[ \\cos(\\vec{u}, \\vec{v}) = \\frac{x_1 x_2 + y_1 y_2 + z_1 z_2}{\\sqrt{x_1^2+y_1^2+z_1^2}\\sqrt{x_2^2+y_2^2+z_2^2}} \\]
    \\[ [\\vec{u}, \\vec{v}] = \\left(\\begin{vmatrix} y_1 & z_1 \\\\ y_2 & z_2 \\end{vmatrix};\\; \\begin{vmatrix} z_1 & x_1 \\\\ z_2 & x_2 \\end{vmatrix};\\; \\begin{vmatrix} x_1 & y_1 \\\\ x_2 & y_2 \\end{vmatrix}\\right) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho \\(\\vec{a} = (1; 2; -1)\\) và \\(\\vec{b} = (2; -1; 3)\\). Tính \\(\\vec{a} \\cdot \\vec{b}\\) và tích có hướng \\([\\vec{a}, \\vec{b}]\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\vec{a} \\cdot \\vec{b} = 2 - 2 - 3 = -3\\). Tích có hướng \\([\\vec{a}, \\vec{b}] = (5; -5; -5)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho \\(A(1; 0; 2), B(3; 2; 0), C(2; 4; 4)\\). Tìm tọa độ trung điểm \\(I\\) của \\(AB\\) và trọng tâm \\(G\\) của \\(\\triangle ABC\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(I(2; 1; 1)\\) và \\(G(2; 2; 2)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c2-review",
        title: "Bài tập cuối chương II",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương II</h3>
  <p>Vận dụng tọa độ hóa không gian \\(Oxyz\\) để tính khoảng cách, góc giữa hai vectơ và giải bài toán thực tế về radar, định vị máy bay, lực kéo cáp.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực tế</h4>
    <p>Một chiếc máy bay không người lái bay từ \\(A(10; 20; 5)\\) đến \\(B(40; 60; 5)\\) (đơn vị mét). Tính quãng đường bay thẳng \\(AB\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ AB = \\sqrt{30^2 + 40^2 + 0^2} = 50\\text{ m.} \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương II</h4>
    <p>Tìm \\(m\\) để \\(\\vec{u} = (1; m; 2)\\) vuông góc với \\(\\vec{v} = (2; -1; 3)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(1(2) + m(-1) + 2(3) = 0 \\Leftrightarrow m = 8\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g12-c3",
    title: "Chương III. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm",
    lessons: [
      {
        id: "g12-c3-l9",
        title: "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
        theory: `<section class="math-section">
  <h3>Khoảng biến thiên &amp; Khoảng tứ phân vị của mẫu ghép nhóm</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Khoảng biến thiên:</strong> \\(R = a_{k+1} - a_1\\) (hiệu giữa đầu mút phải nhóm cuối và đầu mút trái nhóm đầu có tần số dương).</li>
      <li><strong>Khoảng tứ phân vị:</strong> \\(\\Delta_Q = Q_3 - Q_1\\). Không bị ảnh hưởng bởi các giá trị ngoại lệ.</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Mẫu số liệu ghép nhóm có nhóm đầu \\([10; 20)\\) và nhóm cuối \\([50; 60)\\), với \\(Q_1 = 24{,}5\\) và \\(Q_3 = 42{,}5\\). Tính \\(R\\) và \\(\\Delta_Q\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(R = 60 - 10 = 50\\); \\(\\Delta_Q = 42{,}5 - 24{,}5 = 18\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho biết \\(\\Delta_Q\\) đo độ phân tán của bao nhiêu phần trăm dữ liệu ở vùng giữa của mẫu số liệu?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Khoảng tứ phân vị \\(\\Delta_Q = Q_3 - Q_1\\) đo độ phân tán của \\(50\\%\\) dữ liệu ở nửa giữa của mẫu.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c3-l10",
        title: "Bài 10. Phương sai và độ lệch chuẩn",
        theory: `<section class="math-section">
  <h3>Phương sai và Độ lệch chuẩn của mẫu số liệu ghép nhóm</h3>
  <div class="formula-box">
    \\[ s^2 = \\frac{1}{n}\\sum_{i=1}^{k} m_i (c_i - \\overline{x})^2 = \\frac{1}{n}\\sum_{i=1}^{k} m_i c_i^2 - \\overline{x}^2 \\]
    \\[ s = \\sqrt{s^2} \\]
  </div>
  <p>Độ lệch chuẩn \\(s\\) có cùng đơn vị đo với dữ liệu; \\(s\\) càng nhỏ thì dữ liệu càng ổn định, ít rủi ro.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho bảng ghép nhóm: \\([0; 2): 2,\\; [2; 4): 6,\\; [4; 6): 2\\) (\\(n = 10\\)). Tính phương sai và độ lệch chuẩn.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Giá trị đại diện: \\(1, 3, 5 \\Rightarrow \\overline{x} = 3\\).</p>
      \\[ s^2 = \\frac{2(1-3)^2 + 6(3-3)^2 + 2(5-3)^2}{10} = \\frac{16}{10} = 1{,}6 \\implies s = \\sqrt{1{,}6} \\approx 1{,}26. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cổ phiếu A có lợi suất trung bình \\(10\\%\\) với độ lệch chuẩn \\(s_A = 2{,}1\\%\\); cổ phiếu B cùng trung bình \\(10\\%\\) với \\(s_B = 4{,}5\\%\\). Cổ phiếu nào ít rủi ro hơn?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Cổ phiếu A ít rủi ro hơn vì có độ lệch chuẩn nhỏ hơn (\\(2{,}1\\% < 4{,}5\\%\\)).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-c3-review",
        title: "Bài tập cuối chương III",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương III</h3>
  <p>Kết hợp bốn đại lượng \\(R, \\Delta_Q, s^2, s\\) để so sánh mức độ đồng đều, biến động giữa hai nhóm số liệu ghép nhóm.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Một mẫu ghép nhóm có \\(\\sum m_i c_i^2 = 1040,\\; n = 20,\\; \\overline{x} = 7\\). Tính độ lệch chuẩn \\(s\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ s^2 = \\frac{1040}{20} - 7^2 = 52 - 49 = 3 \\implies s = \\sqrt{3} \\approx 1{,}73. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương III</h4>
    <p>Nếu mọi giá trị trong mẫu số liệu đều tăng thêm \\(5\\) đơn vị thì phương sai thay đổi thế nào?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Phương sai và độ lệch chuẩn <strong>không đổi</strong> khi tịnh tiến toàn bộ mẫu số liệu thêm một hằng số.</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g12-hdtn-1",
    title: "Hoạt động thực hành trải nghiệm (Tập 1)",
    lessons: [
      {
        id: "g12-hdtn-1-l1",
        title: "Khảo sát và vẽ đồ thị hàm số với phần mềm GeoGebra",
        theory: `<section class="math-section">
  <h3>Các lệnh GeoGebra cơ bản cho khảo sát hàm số</h3>
  <ul>
    <li>Nhập hàm trực tiếp: <code>f(x) = x^3 - 3x^2 + 2</code>.</li>
    <li>Tìm cực trị: <code>Extremum(f)</code>; tìm tiệm cận: <code>Asymptote(f)</code>; đạo hàm: <code>Derivative(f)</code>.</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực hành</h4>
    <p>Dùng GeoGebra vẽ đồ thị \\(y = \\dfrac{x^2 + 1}{x - 1}\\) và đối chiếu 2 đường tiệm cận bằng lệnh <code>Asymptote</code>.</p>
    <details open>
      <summary>Kết quả đối chiếu</summary>
      <p>Phần mềm hiển thị đúng tiệm cận đứng \\(x = 1\\) và tiệm cận xiên \\(y = x + 1\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập thực hành</h4>
    <p>Tạo thanh trượt tham số \\(m\\) trong GeoGebra để quan sát số giao điểm của \\(y = x^3 - 3x\\) với đường thẳng \\(y = m\\).</p>
    <details>
      <summary>Gợi ý kết quả</summary>
      <p>Có 3 nghiệm phân biệt khi \\(-2 < m < 2\\), 2 nghiệm khi \\(m = \\pm 2\\), 1 nghiệm khi \\(|m| > 2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-hdtn-1-l2",
        title: "Vẽ vectơ tổng của ba vectơ trong không gian bằng phần mềm GeoGebra",
        theory: `<section class="math-section">
  <h3>Minh họa quy tắc hình hộp bằng GeoGebra 3D</h3>
  <p>Trong cửa sổ <strong>3D Graphics</strong>, khai báo 3 vectơ không đồng phẳng \\(\\vec{u}, \\vec{v}, \\vec{w}\\) và dùng lệnh <code>u + v + w</code> để kiểm chứng trực quan đường chéo hình hộp.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực hành</h4>
    <p>Với \\(\\vec{u} = (2; 0; 0),\\; \\vec{v} = (0; 3; 0),\\; \\vec{w} = (0; 0; 4)\\), tính tọa độ và độ dài vectơ tổng.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\vec{u} + \\vec{v} + \\vec{w} = (2; 3; 4)\\), độ dài \\(\\sqrt{4 + 9 + 16} = \\sqrt{29}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập thực hành</h4>
    <p>Dựng điểm \\(A(1; 2; 3)\\) và kiểm tra 3 hình chiếu vuông góc trên các mặt phẳng tọa độ trong GeoGebra 3D.</p>
    <details>
      <summary>Đáp án đối chiếu</summary>
      <p>Các hình chiếu lần lượt là \\((1; 2; 0),\\; (1; 0; 3),\\; (0; 2; 3)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g12-hdtn-1-l3",
        title: "Độ dài gang tay (gang tay của bạn dài bao nhiêu?)",
        theory: `<section class="math-section">
  <h3>Thực hành thống kê mẫu số liệu ghép nhóm</h3>
  <p>Đo độ dài gang tay (cm) của học sinh trong lớp, phân nhóm dữ liệu, tính \\(\\overline{x}, \\Delta_Q, s^2, s\\) để so sánh sự phân tán giữa nhóm nam và nhóm nữ.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ xử lí dữ liệu</h4>
    <p>Nếu khoảng tứ phân vị gang tay nhóm A là \\(1{,}4\\text{ cm}\\) và nhóm B là \\(2{,}1\\text{ cm}\\), nhóm nào có độ dài gang tay đồng đều hơn?</p>
    <details open>
      <summary>Nhận xét</summary>
      <p>Nhóm A đồng đều hơn do khoảng tứ phân vị nhỏ hơn.</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập trải nghiệm</h4>
    <p>Lập bảng tần số ghép nhóm với độ dài nhóm \\(1\\text{ cm}\\) cho dữ liệu gang tay đo được ở tổ em và tính độ lệch chuẩn \\(s\\).</p>
    <details>
      <summary>Gợi ý thực hiện</summary>
      <p>Chọn giá trị đại diện \\(c_i\\) của từng nhóm rồi áp dụng công thức \\(s = \\sqrt{\\frac{1}{n}\\sum m_i c_i^2 - \\overline{x}^2}\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  }
];
