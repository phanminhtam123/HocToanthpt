import { Chapter } from "../types";

export const GRADE_10_TAP_2_CHAPTERS: Chapter[] = [
  {
    id: "g10-c6",
    title: "Chương VI. Hàm số, Đồ thị và Ứng dụng",
    lessons: [
      {
        id: "g10-c6-l15",
        title: "Bài 15. Hàm số",
        theory: `<section class="math-section">
  <h3>1. Khái niệm và tập xác định</h3>
  <p>Quy tắc đặt tương ứng mỗi \\(x \\in D\\) với duy nhất một giá trị \\(y = f(x) \\in \\mathbb{R}\\) gọi là hàm số. \\(D\\) là tập xác định, tập các giá trị \\(y\\) là tập giá trị.</p>
  <h3>2. Hàm số đồng biến, nghịch biến trên khoảng \\((a; b)\\)</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Đồng biến:</strong> \\(\\forall x_1, x_2 \\in (a; b),\\; x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)\\).</li>
      <li><strong>Nghịch biến:</strong> \\(\\forall x_1, x_2 \\in (a; b),\\; x_1 < x_2 \\Rightarrow f(x_1) > f(x_2)\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm tập xác định của hàm số \\(y = \\dfrac{\\sqrt{x - 1}}{x - 3}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Điều kiện: \\(\\begin{cases} x - 1 \\ge 0 \\\\ x - 3 \\neq 0 \\end{cases} \\Leftrightarrow \\begin{cases} x \\ge 1 \\\\ x \\neq 3 \\end{cases}\\). Tập xác định \\(D = [1; +\\infty) \\setminus \\{3\\}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm tập xác định của hàm số \\(y = \\sqrt{4 - 2x} + \\dfrac{1}{x + 1}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Điều kiện \\(x \\le 2\\) và \\(x \\neq -1 \\Rightarrow D = (-\\infty; 2] \\setminus \\{-1\\}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c6-l16",
        title: "Bài 16. Hàm số bậc hai",
        theory: `<section class="math-section">
  <h3>Hàm số bậc hai \\(y = ax^2 + bx + c\\; (a \\neq 0)\\)</h3>
  <div class="formula-box">
    <ul>
      <li>Đồ thị là Parabol \\((P)\\) có đỉnh \\(I\\left(-\\dfrac{b}{2a};\\; -\\dfrac{\\Delta}{4a}\\right)\\) với \\(\\Delta = b^2 - 4ac\\).</li>
      <li>Trục đối xứng: đường thẳng \\(x = -\\dfrac{b}{2a}\\).</li>
      <li>\\(a > 0\\): nghịch biến trên \\(\\left(-\\infty; -\\dfrac{b}{2a}\\right)\\), đồng biến trên \\(\\left(-\\dfrac{b}{2a}; +\\infty\\right)\\).</li>
      <li>\\(a < 0\\): đồng biến trên \\(\\left(-\\infty; -\\dfrac{b}{2a}\\right)\\), nghịch biến trên \\(\\left(-\\dfrac{b}{2a}; +\\infty\\right)\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Xác định đỉnh, trục đối xứng và các khoảng đơn điệu của hàm số \\(y = x^2 - 4x + 3\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Đỉnh \\(I(2; -1)\\), trục đối xứng \\(x = 2\\). Vì \\(a = 1 > 0\\), hàm số nghịch biến trên \\((-\\infty; 2)\\) và đồng biến trên \\((2; +\\infty)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm Parabol \\(y = ax^2 + bx + 2\\) biết đồ thị có đỉnh \\(I(1; 1)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(-\\dfrac{b}{2a} = 1\\) và \\(a + b + 2 = 1 \\Rightarrow a = 1, b = -2\\). Vậy \\(y = x^2 - 2x + 2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c6-l17",
        title: "Bài 17. Dấu của tam thức bậc hai",
        theory: `<section class="math-section">
  <h3>Định lí về dấu tam thức bậc hai \\(f(x) = ax^2 + bx + c\\; (a \\neq 0)\\)</h3>
  <div class="formula-box">
    <ul>
      <li>\\(\\Delta < 0\\): \\(f(x)\\) luôn cùng dấu với \\(a\\) với mọi \\(x \\in \\mathbb{R}\\).</li>
      <li>\\(\\Delta = 0\\): \\(f(x)\\) cùng dấu với \\(a\\) với mọi \\(x \\neq -\\dfrac{b}{2a}\\).</li>
      <li>\\(\\Delta > 0\\) (có 2 nghiệm \\(x_1 < x_2\\)): <strong>"Trong trái, ngoài cùng"</strong> dấu với hệ số \\(a\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Giải bất phương trình \\(-x^2 + 5x - 6 \\ge 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Tam thức có \\(a = -1 < 0\\) và hai nghiệm \\(x_1 = 2, x_2 = 3\\). Tập nghiệm \\(S = [2; 3]\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm \\(m\\) để \\(x^2 - 2mx + m + 2 > 0\\) với mọi \\(x \\in \\mathbb{R}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Vì \\(a = 1 > 0\\), yêu cầu tương đương \\(\\Delta' = m^2 - m - 2 < 0 \\Leftrightarrow -1 < m < 2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c6-l18",
        title: "Bài 18. Phương trình quy về phương trình bậc hai",
        theory: `<section class="math-section">
  <h3>Hai dạng phương trình chứa căn cơ bản</h3>
  <div class="formula-box">
    <p><strong>Dạng 1:</strong> \\(\\sqrt{ax^2 + bx + c} = \\sqrt{dx^2 + ex + f}\\)</p>
    <p><strong>Dạng 2:</strong> \\(\\sqrt{ax^2 + bx + c} = dx + e\\)</p>
  </div>
  <p><strong>Cách giải:</strong> Bình phương hai vế để đưa về phương trình bậc hai, giải tìm nghiệm rồi <strong>thử lại vào phương trình ban đầu</strong> (hoặc kèm điều kiện không âm trước khi bình phương) để loại nghiệm ngoại lai.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Giải phương trình \\(\\sqrt{2x^2 - 3x + 1} = x - 1\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Điều kiện: \\(x \\ge 1\\). Bình phương hai vế: \\(2x^2 - 3x + 1 = x^2 - 2x + 1 \\Leftrightarrow x^2 - x = 0 \\Leftrightarrow x = 0\\) (loại) hoặc \\(x = 1\\) (nhận).</p>
      <p>Vậy phương trình có nghiệm duy nhất \\(x = 1\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Giải phương trình \\(\\sqrt{x^2 + 2x + 4} = \\sqrt{2x + 8}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Bình phương: \\(x^2 + 2x + 4 = 2x + 8 \\Leftrightarrow x^2 = 4 \\Leftrightarrow x = \\pm 2\\). Thử lại cả \\(x = 2\\) và \\(x = -2\\) đều thỏa mãn.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c6-review",
        title: "Bài tập cuối chương VI",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương VI</h3>
  <p>Ứng dụng Parabol \\(y = ax^2 + bx + c\\) để giải các bài toán thực tế về quỹ đạo ném bóng, vòm cầu, tối ưu doanh thu – lợi nhuận và bất phương trình bậc hai.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực tế</h4>
    <p>Một quả bóng được ném lên theo phương trình độ cao \\(h(t) = -5t^2 + 20t + 1\\) (m). Tìm độ cao cực đại quả bóng đạt được.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Đỉnh Parabol tại \\(t = -\\dfrac{20}{2(-5)} = 2\\text{ s} \\Rightarrow h_{\\max} = h(2) = 21\\text{ m}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương VI</h4>
    <p>Tìm tập xác định của hàm số \\(y = \\sqrt{x^2 - 5x + 4}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(x^2 - 5x + 4 \\ge 0 \\Leftrightarrow x \\in (-\\infty; 1] \\cup [4; +\\infty)\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-c7",
    title: "Chương VII. Phương pháp toạ độ trong mặt phẳng",
    lessons: [
      {
        id: "g10-c7-l19",
        title: "Bài 19. Phương trình đường thẳng",
        theory: `<section class="math-section">
  <h3>1. Phương trình tổng quát</h3>
  <p>Đi qua \\(M_0(x_0; y_0)\\) nhận \\(\\vec{n} = (a; b) \\neq \\vec{0}\\) làm vectơ pháp tuyến:</p>
  <div class="formula-box">
    \\[ a(x - x_0) + b(y - y_0) = 0 \\iff ax + by + c = 0 \\]
  </div>
  <h3>2. Phương trình tham số</h3>
  <p>Đi qua \\(M_0(x_0; y_0)\\) nhận \\(\\vec{u} = (u_1; u_2) \\neq \\vec{0}\\) làm vectơ chỉ phương:</p>
  <div class="formula-box">
    \\[ \\begin{cases} x = x_0 + u_1 t \\\\ y = y_0 + u_2 t \\end{cases} \\quad (t \\in \\mathbb{R}) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Viết phương trình tổng quát đường thẳng đi qua \\(A(2; -1)\\) và nhận \\(\\vec{n} = (3; 4)\\) làm vectơ pháp tuyến.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ 3(x - 2) + 4(y + 1) = 0 \\Leftrightarrow 3x + 4y - 2 = 0. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Viết phương trình tổng quát đường thẳng đi qua hai điểm \\(A(1; 2)\\) và \\(B(3; 6)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\overrightarrow{AB} = (2; 4)\\) chọn \\(\\vec{n} = (2; -1)\\). Phương trình: \\(2(x - 1) - (y - 2) = 0 \\Leftrightarrow 2x - y = 0\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c7-l20",
        title: "Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách",
        theory: `<section class="math-section">
  <h3>1. Góc giữa hai đường thẳng \\(\\Delta_1, \\Delta_2\\)</h3>
  <div class="formula-box">
    \\[ \\cos(\\Delta_1, \\Delta_2) = \\frac{|a_1 a_2 + b_1 b_2|}{\\sqrt{a_1^2 + b_1^2}\\cdot\\sqrt{a_2^2 + b_2^2}} \\]
  </div>
  <h3>2. Khoảng cách từ điểm \\(M(x_0; y_0)\\) đến đường thẳng \\(\\Delta: ax + by + c = 0\\)</h3>
  <div class="formula-box">
    \\[ d(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính khoảng cách từ \\(M(2; -1)\\) đến đường thẳng \\(\\Delta: 3x - 4y + 5 = 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ d(M, \\Delta) = \\frac{|3(2) - 4(-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{15}{5} = 3. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính góc giữa hai đường thẳng \\(d_1: x - y + 1 = 0\\) và \\(d_2: x + 2y - 3 = 0\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\cos(d_1, d_2) = \\dfrac{|1 - 2|}{\\sqrt{2}\\cdot\\sqrt{5}} = \\dfrac{1}{\\sqrt{10}} \\Rightarrow (d_1, d_2) \\approx 71^\\circ 34'\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c7-l21",
        title: "Bài 21. Đường tròn trong mặt phẳng toạ độ",
        theory: `<section class="math-section">
  <h3>1. Phương trình đường tròn tâm \\(I(a; b)\\), bán kính \\(R\\)</h3>
  <div class="formula-box">
    \\[ (x - a)^2 + (y - b)^2 = R^2 \\]
    \\[ x^2 + y^2 - 2ax - 2by + c = 0 \\quad \\text{với } R = \\sqrt{a^2 + b^2 - c} \\;(a^2 + b^2 - c > 0) \\]
  </div>
  <h3>2. Phương trình tiếp tuyến tại điểm \\(M_0(x_0; y_0)\\) thuộc đường tròn</h3>
  <div class="formula-box">
    \\[ (a - x_0)(x - x_0) + (b - y_0)(y - y_0) = 0 \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm tâm và bán kính đường tròn \\((C): x^2 + y^2 - 4x + 6y - 3 = 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Ta có \\(a = 2, b = -3, c = -3\\). Tâm \\(I(2; -3)\\), bán kính \\(R = \\sqrt{2^2 + (-3)^2 - (-3)} = \\sqrt{16} = 4\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Viết phương trình tiếp tuyến của đường tròn \\((x - 1)^2 + (y + 2)^2 = 25\\) tại điểm \\(M(4; 2)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Tâm \\(I(1; -2)\\), \\(\\overrightarrow{IM} = (3; 4)\\). Tiếp tuyến: \\(3(x - 4) + 4(y - 2) = 0 \\Leftrightarrow 3x + 4y - 20 = 0\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c7-l22",
        title: "Bài 22. Ba đường conic",
        theory: `<section class="math-section">
  <h3>Phương trình chính tắc của ba đường conic</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Elip:</strong> \\(\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1 \\;(a > b > 0,\\; c^2 = a^2 - b^2)\\). Tiêu điểm \\(F_1(-c; 0), F_2(c; 0)\\).</li>
      <li><strong>Hypebol:</strong> \\(\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1 \\;(a, b > 0,\\; c^2 = a^2 + b^2)\\). Tiêu điểm \\(F_1(-c; 0), F_2(c; 0)\\).</li>
      <li><strong>Parabol:</strong> \\(y^2 = 2px \\;(p > 0)\\). Tiêu điểm \\(F\\left(\\dfrac{p}{2}; 0\\right)\\), đường chuẩn \\(\\Delta: x = -\\dfrac{p}{2}\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm tiêu điểm và độ dài trục lớn, trục nhỏ của elip \\(\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(a = 5, b = 3 \\Rightarrow c = \\sqrt{25 - 9} = 4\\). Tiêu điểm \\(F_1(-4; 0), F_2(4; 0)\\); trục lớn \\(2a = 10\\), trục nhỏ \\(2b = 6\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm tiêu điểm và đường chuẩn của parabol \\(y^2 = 8x\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(2p = 8 \\Rightarrow p = 4\\). Tiêu điểm \\(F(2; 0)\\), đường chuẩn \\(x = -2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c7-review",
        title: "Bài tập cuối chương VII",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương VII</h3>
  <p>Liên hệ điều kiện tiếp xúc giữa đường thẳng \\(\\Delta\\) và đường tròn \\((I; R)\\): \\(d(I, \\Delta) = R\\); nhận dạng nhanh ba đường conic từ phương trình chính tắc.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Viết phương trình đường tròn tâm \\(I(1; 2)\\) và tiếp xúc với đường thẳng \\(\\Delta: 3x + 4y - 1 = 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(R = d(I, \\Delta) = \\dfrac{|3 + 8 - 1|}{5} = 2\\). Phương trình: \\((x - 1)^2 + (y - 2)^2 = 4\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương VII</h4>
    <p>Tìm tiêu cự của hypebol \\(\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(c = \\sqrt{16 + 9} = 5 \\Rightarrow\\) tiêu cự \\(2c = 10\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-c8",
    title: "Chương VIII. Đại số tổ hợp",
    lessons: [
      {
        id: "g10-c8-l23",
        title: "Bài 23. Quy tắc đếm",
        theory: `<section class="math-section">
  <h3>Quy tắc cộng và Quy tắc nhân</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Quy tắc cộng:</strong> Công việc chia thành các <em>phương án độc lập</em> \\(A_1, A_2, \\dots, A_k\\) thì số cách thực hiện là \\(n_1 + n_2 + \\dots + n_k\\).</li>
      <li><strong>Quy tắc nhân:</strong> Công việc gồm các <em>công đoạn liên tiếp</em> \\(B_1, B_2, \\dots, B_k\\) thì số cách thực hiện là \\(n_1 \\cdot n_2 \\cdots n_k\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Từ các chữ số \\(\\{1; 2; 3; 4; 5\\}\\) lập được bao nhiêu số tự nhiên có \\(3\\) chữ số đôi một khác nhau?</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Chọn hàng trăm: 5 cách; hàng chục: 4 cách; hàng đơn vị: 3 cách. Theo quy tắc nhân có \\(5 \\cdot 4 \\cdot 3 = 60\\) số.</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Có \\(4\\) áo sơ mi và \\(3\\) quần âu khác nhau. Hỏi có bao nhiêu cách chọn một bộ trang phục gồm 1 áo và 1 quần?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Theo quy tắc nhân có \\(4 \\times 3 = 12\\) cách chọn.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c8-l24",
        title: "Bài 24. Hoán vị, chỉnh hợp và tổ hợp",
        theory: `<section class="math-section">
  <h3>Công thức Hoán vị, Chỉnh hợp, Tổ hợp</h3>
  <div class="formula-box">
    \\[ P_n = n! = 1 \\cdot 2 \\cdots n \\quad (0! = 1) \\]
    \\[ A_n^k = \\frac{n!}{(n - k)!} \\quad (1 \\le k \\le n) \\]
    \\[ C_n^k = \\frac{n!}{k!(n - k)!} \\quad (0 \\le k \\le n) \\]
  </div>
  <p><strong>Phân biệt nhanh:</strong> Chọn có sắp thứ tự dùng <em>Chỉnh hợp</em> \\(A_n^k\\); chọn không phân biệt thứ tự dùng <em>Tổ hợp</em> \\(C_n^k\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Từ tổ có \\(10\\) học sinh: a) Có bao nhiêu cách chọn \\(3\\) bạn làm trực nhật? b) Có bao nhiêu cách chọn \\(3\\) bạn vào 3 chức vụ lớp trưởng, lớp phó, bí thư?</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>a) Không phân biệt thứ tự: \\(C_{10}^3 = 120\\) cách.</p>
      <p>b) Có phân biệt chức vụ (thứ tự): \\(A_{10}^3 = 720\\) cách.</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Có bao nhiêu cách xếp \\(5\\) học sinh thành một hàng ngang?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Số cách xếp là \\(P_5 = 5! = 120\\) cách.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c8-l25",
        title: "Bài 25. Nhị thức Newton",
        theory: `<section class="math-section">
  <h3>Khai triển Nhị thức Newton (\\(n = 4, 5\\) trong Toán 10)</h3>
  <div class="formula-box">
    \\[ (a + b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4ab^3 + b^4 \\]
    \\[ (a + b)^5 = a^5 + 5a^4 b + 10a^3 b^2 + 10a^2 b^3 + 5ab^4 + b^5 \\]
    \\[ (a + b)^n = \\sum_{k=0}^{n} C_n^k a^{n-k} b^k \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Khai triển \\((x + 2)^4\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ (x + 2)^4 = x^4 + 4x^3(2) + 6x^2(4) + 4x(8) + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm hệ số của \\(x^3\\) trong khai triển \\((2x - 1)^5\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Số hạng chứa \\(x^3\\) là \\(C_5^2 (2x)^3 (-1)^2 = 10 \\cdot 8x^3 = 80x^3\\). Vậy hệ số là \\(80\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c8-review",
        title: "Bài tập cuối chương VIII",
        theory: `<section class="math-section">
  <h3>Tổng kết Đại số tổ hợp</h3>
  <p>Kết hợp quy tắc cộng/nhân với \\(P_n, A_n^k, C_n^k\\) để phân tích bài toán đếm phức hợp; nhớ tính chất đối xứng \\(C_n^k = C_n^{n-k}\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Một lớp có \\(6\\) nam và \\(4\\) nữ. Có bao nhiêu cách chọn nhóm \\(4\\) bạn gồm đúng \\(2\\) nam và \\(2\\) nữ?</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Số cách chọn: \\(C_6^2 \\cdot C_4^2 = 15 \\cdot 6 = 90\\) cách.</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương VIII</h4>
    <p>Tính tổng \\(S = C_5^0 + C_5^1 + C_5^2 + C_5^3 + C_5^4 + C_5^5\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Thay \\(a = 1, b = 1\\) vào khai triển \\((a + b)^5\\) ta được \\(S = (1 + 1)^5 = 32\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-c9",
    title: "Chương IX. Tính xác suất theo định nghĩa cổ điển",
    lessons: [
      {
        id: "g10-c9-l26",
        title: "Bài 26. Biến cố và định nghĩa cổ điển của xác suất",
        theory: `<section class="math-section">
  <h3>1. Không gian mẫu và Biến cố</h3>
  <ul>
    <li>Không gian mẫu \\(\\Omega\\) là tập hợp tất cả các kết quả có thể xảy ra của phép thử ngẫu nhiên.</li>
    <li>Biến cố \\(A\\) là tập con của \\(\\Omega\\); biến cố đối kí hiệu \\(\\overline{A} = \\Omega \\setminus A\\).</li>
  </ul>
  <h3>2. Định nghĩa cổ điển của xác suất</h3>
  <div class="formula-box">
    \\[ P(A) = \\frac{n(A)}{n(\\Omega)}, \\quad 0 \\le P(A) \\le 1, \\quad P(\\overline{A}) = 1 - P(A) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Gieo một con xúc xắc cân đối đồng chất. Tính xác suất để mặt xuất hiện có số chấm là số nguyên tố.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\Omega = \\{1; 2; 3; 4; 5; 6\\} \\Rightarrow n(\\Omega) = 6\\). Biến cố \\(A = \\{2; 3; 5\\} \\Rightarrow n(A) = 3\\). Vậy \\(P(A) = \\dfrac{3}{6} = \\dfrac{1}{2}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Gieo đồng thời hai đồng xu cân đối. Tính xác suất để có đúng một đồng xu xuất hiện mặt ngửa.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\Omega = \\{SS, SN, NS, NN\\}\\), \\(A = \\{SN, NS\\} \\Rightarrow P(A) = \\dfrac{2}{4} = \\dfrac{1}{2}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c9-l27",
        title: "Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển",
        theory: `<section class="math-section">
  <h3>Phương pháp tính xác suất kết hợp tổ hợp</h3>
  <ol>
    <li>Tính \\(n(\\Omega)\\) bằng quy tắc đếm hoặc \\(C_n^k, A_n^k, P_n\\).</li>
    <li>Tính \\(n(A)\\) trực tiếp hoặc qua biến cố đối \\(n(\\overline{A})\\) (đặc biệt hiệu quả với cụm từ <em>"ít nhất một"</em>).</li>
    <li>Suy ra \\(P(A) = \\dfrac{n(A)}{n(\\Omega)} = 1 - \\dfrac{n(\\overline{A})}{n(\\Omega)}\\).</li>
  </ol>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Một hộp có \\(5\\) bi đỏ và \\(4\\) bi xanh. Lấy ngẫu nhiên đồng thời \\(3\\) bi. Tính xác suất để lấy được ít nhất \\(1\\) bi đỏ.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(n(\\Omega) = C_9^3 = 84\\). Biến cố đối \\(\\overline{A}\\) (cả 3 bi xanh): \\(n(\\overline{A}) = C_4^3 = 4\\).</p>
      \\[ P(A) = 1 - \\frac{4}{84} = \\frac{20}{21}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Chọn ngẫu nhiên \\(2\\) học sinh từ tổ có \\(6\\) nam và \\(4\\) nữ. Tính xác suất chọn được \\(1\\) nam và \\(1\\) nữ.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(n(\\Omega) = C_{10}^2 = 45\\), \\(n(A) = C_6^1 \\cdot C_4^1 = 24 \\Rightarrow P(A) = \\dfrac{24}{45} = \\dfrac{8}{15}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c9-review",
        title: "Bài tập cuối chương IX",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương IX</h3>
  <p>Phân biệt rõ lấy <em>đồng thời</em> (dùng tổ hợp \\(C_n^k\\)) và lấy <em>lần lượt không hoàn lại / có hoàn lại</em> (dùng chỉnh hợp hoặc quy tắc nhân).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Rút ngẫu nhiên \\(1\\) lá bài từ bộ bài tây \\(52\\) lá. Tính xác suất rút được lá Át hoặc lá cơ.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Có \\(4\\) lá Át, \\(13\\) lá cơ và \\(1\\) lá Át cơ chung \\(\\Rightarrow n(A) = 4 + 13 - 1 = 16 \\Rightarrow P(A) = \\dfrac{16}{52} = \\dfrac{4}{13}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương IX</h4>
    <p>Gieo một con xúc xắc \\(2\\) lần liên tiếp. Tính xác suất để tổng số chấm hai lần bằng \\(7\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(n(\\Omega) = 36\\); có \\(6\\) cặp \\((1;6),(2;5),(3;4),(4;3),(5;2),(6;1) \\Rightarrow P = \\dfrac{6}{36} = \\dfrac{1}{6}\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-hdtn-2",
    title: "Hoạt động thực hành trải nghiệm (Tập 2) & Ôn tập cuối năm",
    lessons: [
      {
        id: "g10-hdtn-2-l1",
        title: "Một số nội dung cho hoạt động trải nghiệm hình học",
        theory: `<section class="math-section">
  <h3>Ứng dụng phần mềm GeoGebra vẽ đồ thị và đường conic</h3>
  <p>Vận dụng phương trình đường thẳng, đường tròn, elip, hypebol, parabol để thiết kế mô hình hình học, đo đạc gián tiếp khoảng cách và chiều cao trong thực tiễn.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thiết kế vòm cầu parabol</h4>
    <p>Một cổng vòm parabol cao \\(4\\text{ m}\\), chân cổng rộng \\(8\\text{ m}\\). Chọn đỉnh tại \\(O(0; 4)\\), viết phương trình parabol.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Parabol có dạng \\(y = ax^2 + 4\\), đi qua \\((4; 0) \\Rightarrow 16a + 4 = 0 \\Rightarrow a = -\\dfrac{1}{4}\\). Vậy \\(y = -\\dfrac{1}{4}x^2 + 4\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập trải nghiệm</h4>
    <p>Với cổng vòm ở ví dụ trên, một xe tải rộng \\(4\\text{ m}\\) đi chính giữa cổng thì chiều cao tối đa của xe là bao nhiêu?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Thay \\(x = 2\\): \\(y = -\\dfrac{1}{4}(4) + 4 = 3\\text{ m}\\). Vậy xe cao tối đa nhỏ hơn \\(3\\text{ m}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-hdtn-2-l2",
        title: "Ước tính số cá thể trong một quần thể",
        theory: `<section class="math-section">
  <h3>Phương pháp bắt – đánh dấu – thả – bắt lại (Lincoln–Petersen)</h3>
  <p>Bắt \\(M\\) cá thể, đánh dấu rồi thả lại; sau đó bắt ngẫu nhiên \\(n\\) cá thể thấy có \\(k\\) cá thể đã đánh dấu. Khi đó kích thước quần thể \\(N\\) được ước lượng theo tỉ lệ xác suất:</p>
  <div class="formula-box">
    \\[ \\frac{k}{n} \\approx \\frac{M}{N} \\implies N \\approx \\frac{M \\cdot n}{k} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực hành</h4>
    <p>Bắt \\(40\\) con cá trong ao, đánh dấu và thả lại. Hôm sau bắt \\(50\\) con thấy \\(8\\) con có đánh dấu. Ước tính tổng số cá trong ao.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ N \\approx \\frac{40 \\cdot 50}{8} = 250 \\text{ con cá.} \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập thực hành</h4>
    <p>Đánh dấu \\(60\\) hạt đậu rồi trộn vào bình đậu. Lấy ngẫu nhiên \\(100\\) hạt thấy có \\(12\\) hạt được đánh dấu. Ước lượng tổng số hạt trong bình.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(N \\approx \\dfrac{60 \\cdot 100}{12} = 500\\) hạt đậu.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-final-review",
        title: "Bài tập ôn tập cuối năm",
        theory: `<section class="math-section">
  <h3>Trọng tâm ôn tập cuối năm Toán 10</h3>
  <ul>
    <li><strong>Đại số:</strong> Mệnh đề – Tập hợp, Hệ bất phương trình bậc nhất hai ẩn, Hàm số bậc hai &amp; Tam thức bậc hai, Đại số tổ hợp.</li>
    <li><strong>Hình học:</strong> Hệ thức lượng tam giác, Vectơ và Tọa độ phẳng \\(Oxy\\) (đường thẳng, đường tròn, 3 đường conic).</li>
    <li><strong>Thống kê &amp; Xác suất:</strong> Các số đặc trưng mẫu số liệu không ghép nhóm và Xác suất cổ điển.</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp cuối năm</h4>
    <p>Trong mặt phẳng \\(Oxy\\), cho \\(A(1; 2), B(5; 4)\\). Viết phương trình đường tròn đường kính \\(AB\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Tâm là trung điểm \\(I(3; 3)\\), bán kính \\(R = IA = \\sqrt{2^2 + 1^2} = \\sqrt{5}\\).</p>
      <p>Phương trình: \\((x - 3)^2 + (y - 3)^2 = 5\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập tổng hợp 1</h4>
    <p>Giải bất phương trình \\(2x^2 - 7x + 3 \\le 0\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Nghiệm tam thức là \\(x = \\dfrac{1}{2}\\) và \\(x = 3\\). Tập nghiệm \\(S = \\left[\\dfrac{1}{2}; 3\\right]\\).</p>
    </details>
  </article>
  <article class="exercise-item">
    <h4>Bài tập tổng hợp 2</h4>
    <p>Từ các số \\(1, 2, 3, 4, 5, 6\\) chọn ngẫu nhiên một số tự nhiên có \\(3\\) chữ số khác nhau. Tính xác suất để số đó là số chẵn.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(n(\\Omega) = A_6^3 = 120\\); chọn chữ số cuối chẵn có \\(3\\) cách, 2 chữ số đầu có \\(A_5^2 = 20\\) cách \\(\\Rightarrow n(A) = 60 \\Rightarrow P(A) = \\dfrac{1}{2}\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  }
];
