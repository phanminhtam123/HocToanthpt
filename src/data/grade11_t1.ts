import { Chapter } from "../types";

export const GRADE_11_TAP_1_CHAPTERS: Chapter[] = [
  {
    id: "g11-c1",
    title: "Chương I. Hàm số lượng giác và phương trình lượng giác",
    lessons: [
      {
        id: "g11-c1-l1",
        title: "Bài 1. Giá trị lượng giác của góc lượng giác",
        theory: `<section class="math-section">
  <h3>1. Đơn vị đo góc và độ dài cung tròn</h3>
  <div class="formula-box">
    \\[ 180^\\circ = \\pi\\text{ rad}, \\quad l = R\\cdot\\alpha \\;(\\alpha\\text{ tính bằng rad}) \\]
  </div>
  <h3>2. Hệ thức lượng giác cơ bản</h3>
  <div class="formula-box">
    \\[ \\sin^2\\alpha + \\cos^2\\alpha = 1, \\quad \\tan\\alpha\\cdot\\cot\\alpha = 1 \\]
    \\[ 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}, \\quad 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha} \\]
  </div>
  <h3>3. Góc có liên quan đặc biệt</h3>
  <p>Ghi nhớ nhanh: <em>"Cos đối, sin bù, phụ chéo, khác pi tan – cot"</em>.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1 (SGK Toán 11)</h4>
    <p>Cho \\(\\sin\\alpha = \\dfrac{3}{5}\\) với \\(\\dfrac{\\pi}{2} < \\alpha < \\pi\\). Tính \\(\\cos\\alpha\\) và \\(\\tan\\alpha\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Do \\(\\dfrac{\\pi}{2} < \\alpha < \\pi\\) nên \\(\\cos\\alpha < 0\\):</p>
      \\[ \\cos\\alpha = -\\sqrt{1 - \\frac{9}{25}} = -\\frac{4}{5} \\implies \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = -\\frac{3}{4}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Đổi số đo góc \\(135^\\circ\\) sang radian và tính độ dài cung chắn góc đó trên đường tròn bán kính \\(R = 4\\text{ cm}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(135^\\circ = \\dfrac{3\\pi}{4}\\text{ rad}\\); độ dài cung \\(l = 4 \\cdot \\dfrac{3\\pi}{4} = 3\\pi\\text{ cm}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c1-l2",
        title: "Bài 2. Công thức lượng giác",
        theory: `<section class="math-section">
  <h3>1. Công thức cộng</h3>
  <div class="formula-box">
    \\[ \\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b \\]
    \\[ \\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b \\]
    \\[ \\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a\\tan b} \\]
  </div>
  <h3>2. Công thức nhân đôi và hạ bậc</h3>
  <div class="formula-box">
    \\[ \\sin 2a = 2\\sin a\\cos a, \\quad \\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a \\]
    \\[ \\cos^2 a = \\frac{1 + \\cos 2a}{2}, \\quad \\sin^2 a = \\frac{1 - \\cos 2a}{2} \\]
  </div>
  <h3>3. Biến đổi tích thành tổng và tổng thành tích</h3>
  <div class="formula-box">
    \\[ \\cos a + \\cos b = 2\\cos\\frac{a+b}{2}\\cos\\frac{a-b}{2}, \\quad \\sin a + \\sin b = 2\\sin\\frac{a+b}{2}\\cos\\frac{a-b}{2} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính giá trị chính xác của \\(\\cos 75^\\circ\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ \\cos 75^\\circ = \\cos(45^\\circ + 30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ - \\sin 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{6} - \\sqrt{2}}{4}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Rút gọn biểu thức \\(A = \\dfrac{\\sin 2x}{1 + \\cos 2x}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(A = \\dfrac{2\\sin x\\cos x}{2\\cos^2 x} = \\tan x\\) (với \\(\\cos x \\neq 0\\)).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c1-l3",
        title: "Bài 3. Hàm số lượng giác",
        theory: `<section class="math-section">
  <h3>Tính chất 4 hàm số lượng giác cơ bản</h3>
  <table>
    <thead>
      <tr><th>Hàm số</th><th>Tập xác định</th><th>Tập giá trị</th><th>Chẵn/Lẻ &amp; Chu kì</th></tr>
    </thead>
    <tbody>
      <tr><td>\\(y = \\sin x\\)</td><td>\\(\\mathbb{R}\\)</td><td>\\([-1; 1]\\)</td><td>Hàm lẻ, \\(T = 2\\pi\\)</td></tr>
      <tr><td>\\(y = \\cos x\\)</td><td>\\(\\mathbb{R}\\)</td><td>\\([-1; 1]\\)</td><td>Hàm chẵn, \\(T = 2\\pi\\)</td></tr>
      <tr><td>\\(y = \\tan x\\)</td><td>\\(\\mathbb{R} \\setminus \\{\\frac{\\pi}{2}+k\\pi\\}\\)</td><td>\\(\\mathbb{R}\\)</td><td>Hàm lẻ, \\(T = \\pi\\)</td></tr>
      <tr><td>\\(y = \\cot x\\)</td><td>\\(\\mathbb{R} \\setminus \\{k\\pi\\}\\)</td><td>\\(\\mathbb{R}\\)</td><td>Hàm lẻ, \\(T = \\pi\\)</td></tr>
    </tbody>
  </table>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm giá trị lớn nhất và nhỏ nhất của hàm số \\(y = 3\\sin x - 2\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Vì \\(-1 \\le \\sin x \\le 1 \\Rightarrow -5 \\le 3\\sin x - 2 \\le 1\\). Vậy \\(\\max y = 1\\) và \\(\\min y = -5\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm tập xác định của hàm số \\(y = \\tan\\left(x - \\dfrac{\\pi}{4}\\right)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Điều kiện \\(x - \\dfrac{\\pi}{4} \\neq \\dfrac{\\pi}{2} + k\\pi \\Leftrightarrow x \\neq \\dfrac{3\\pi}{4} + k\\pi\\; (k \\in \\mathbb{Z})\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c1-l4",
        title: "Bài 4. Phương trình lượng giác cơ bản",
        theory: `<section class="math-section">
  <h3>Công thức nghiệm phương trình lượng giác cơ bản (\\(k \\in \\mathbb{Z}\\))</h3>
  <div class="formula-box">
    \\[ \\sin x = \\sin\\alpha \\Leftrightarrow \\left[\\begin{aligned} x &= \\alpha + k2\\pi \\\\ x &= \\pi - \\alpha + k2\\pi \\end{aligned}\\right. \\]
    \\[ \\cos x = \\cos\\alpha \\Leftrightarrow x = \\pm\\alpha + k2\\pi \\]
    \\[ \\tan x = \\tan\\alpha \\Leftrightarrow x = \\alpha + k\\pi, \\quad \\cot x = \\cot\\alpha \\Leftrightarrow x = \\alpha + k\\pi \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Giải phương trình \\(2\\sin\\left(x - \\dfrac{\\pi}{6}\\right) = \\sqrt{3}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ \\sin\\left(x - \\frac{\\pi}{6}\\right) = \\sin\\frac{\\pi}{3} \\Leftrightarrow \\left[\\begin{aligned} x &= \\frac{\\pi}{2} + k2\\pi \\\\ x &= \\frac{5\\pi}{6} + k2\\pi \\end{aligned}\\right. \\;(k \\in \\mathbb{Z}). \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm tất cả nghiệm của phương trình \\(\\cos 2x = -\\dfrac{1}{2}\\) trên đoạn \\([0; \\pi]\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(x = \\pm\\dfrac{\\pi}{3} + k\\pi\\). Trên \\([0; \\pi]\\) có hai nghiệm \\(x = \\dfrac{\\pi}{3}\\) và \\(x = \\dfrac{2\\pi}{3}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c1-review",
        title: "Bài tập cuối chương I",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương I</h3>
  <p>Liên kết công thức lượng giác để biến đổi phương trình về dạng cơ bản và tìm nghiệm trên một khoảng/đoạn cho trước.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Giải phương trình \\(\\cos 2x + \\sin x = 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\cos 2x = -\\sin x = \\cos\\left(\\dfrac{\\pi}{2} + x\\right) \\Leftrightarrow x = \\dfrac{\\pi}{2} + k2\\pi\\) hoặc \\(x = -\\dfrac{\\pi}{6} + k\\dfrac{2\\pi}{3}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương I</h4>
    <p>Giải phương trình \\(\\tan\\left(2x + \\dfrac{\\pi}{3}\\right) = 1\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(2x + \\dfrac{\\pi}{3} = \\dfrac{\\pi}{4} + k\\pi \\Leftrightarrow x = -\\dfrac{\\pi}{24} + k\\dfrac{\\pi}{2}\\; (k \\in \\mathbb{Z})\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-c2",
    title: "Chương II. Dãy số. Cấp số cộng và cấp số nhân",
    lessons: [
      {
        id: "g11-c2-l5",
        title: "Bài 5. Dãy số",
        theory: `<section class="math-section">
  <h3>Tính đơn điệu và tính bị chặn của dãy số \\((u_n)\\)</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Dãy tăng:</strong> \\(u_{n+1} > u_n,\\; \\forall n \\in \\mathbb{N}^*\\); <strong>Dãy giảm:</strong> \\(u_{n+1} < u_n\\).</li>
      <li><strong>Bị chặn:</strong> Tồn tại \\(m, M\\) sao cho \\(m \\le u_n \\le M,\\; \\forall n \\in \\mathbb{N}^*\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Xét tính tăng, giảm của dãy số \\(u_n = \\dfrac{n}{n + 1}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ u_{n+1} - u_n = \\frac{n+1}{n+2} - \\frac{n}{n+1} = \\frac{1}{(n+1)(n+2)} > 0 \\implies (u_n)\\text{ là dãy số tăng.} \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho dãy số truy hồi \\(u_1 = 2,\\; u_{n+1} = 2u_n - 1\\). Tính \\(u_2, u_3, u_4\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(u_2 = 3,\\; u_3 = 5,\\; u_4 = 9\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c2-l6",
        title: "Bài 6. Cấp số cộng",
        theory: `<section class="math-section">
  <h3>Cấp số cộng có số hạng đầu \\(u_1\\) và công sai \\(d\\)</h3>
  <div class="formula-box">
    \\[ u_{n+1} = u_n + d, \\quad u_n = u_1 + (n - 1)d \\]
    \\[ S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n\\big[2u_1 + (n - 1)d\\big]}{2} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho cấp số cộng \\((u_n)\\) có \\(u_1 = 3\\) và \\(u_5 = 15\\). Tính công sai \\(d\\) và tổng \\(10\\) số hạng đầu \\(S_{10}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(u_5 = u_1 + 4d \\Rightarrow d = 3\\). Tổng \\(S_{10} = \\dfrac{10[6 + 27]}{2} = 165\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm \\(x\\) để ba số \\(2; x; 10\\) lập thành một cấp số cộng.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(2x = 2 + 10 \\Rightarrow x = 6\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c2-l7",
        title: "Bài 7. Cấp số nhân",
        theory: `<section class="math-section">
  <h3>Cấp số nhân có số hạng đầu \\(u_1\\) và công bội \\(q\\)</h3>
  <div class="formula-box">
    \\[ u_{n+1} = u_n \\cdot q, \\quad u_n = u_1 \\cdot q^{n-1} \\]
    \\[ S_n = u_1 \\cdot \\frac{1 - q^n}{1 - q} \\quad (q \\neq 1) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho cấp số nhân \\((u_n)\\) có \\(u_1 = 2, q = 3\\). Tính \\(u_4\\) và \\(S_5\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(u_4 = 2 \\cdot 3^3 = 54\\); \\(S_5 = 2 \\cdot \\dfrac{1 - 3^5}{1 - 3} = 242\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho cấp số nhân có \\(u_2 = 6\\) và \\(u_5 = 48\\). Tìm \\(u_1\\) và công bội \\(q\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(q^3 = \\dfrac{u_5}{u_2} = 8 \\Rightarrow q = 2 \\Rightarrow u_1 = 3\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c2-review",
        title: "Bài tập cuối chương II",
        theory: `<section class="math-section">
  <h3>So sánh Cấp số cộng và Cấp số nhân</h3>
  <ul>
    <li>Cấp số cộng: \\(u_{k-1} + u_{k+1} = 2u_k\\) (tăng trưởng tuyến tính).</li>
    <li>Cấp số nhân: \\(u_{k-1} \\cdot u_{k+1} = u_k^2\\) (tăng trưởng hàm mũ / lãi kép).</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực tế</h4>
    <p>Một rạp hát có 15 hàng ghế, hàng đầu có 16 ghế, mỗi hàng sau nhiều hơn hàng trước 2 ghế. Tính tổng số ghế trong rạp.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Đây là cấp số cộng \\(u_1 = 16, d = 2, n = 15 \\Rightarrow S_{15} = \\dfrac{15[32 + 28]}{2} = 450\\) ghế.</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương II</h4>
    <p>Tính tổng \\(S = 1 + 2 + 4 + 8 + \\dots + 512\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Cấp số nhân có \\(u_1 = 1, q = 2, n = 10 \\Rightarrow S = 2^{10} - 1 = 1023\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-c3",
    title: "Chương III. Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm",
    lessons: [
      {
        id: "g11-c3-l8",
        title: "Bài 8. Mẫu số liệu ghép nhóm",
        theory: `<section class="math-section">
  <h3>Cấu trúc mẫu số liệu ghép nhóm</h3>
  <p>Nhóm số liệu \\([a_i; a_{i+1})\\) có:</p>
  <div class="formula-box">
    <ul>
      <li><strong>Độ dài nhóm:</strong> \\(h_i = a_{i+1} - a_i\\).</li>
      <li><strong>Giá trị đại diện:</strong> \\(c_i = \\dfrac{a_i + a_{i+1}}{2}\\).</li>
      <li><strong>Cỡ mẫu:</strong> \\(n = m_1 + m_2 + \\dots + m_k\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Nhóm chiều cao \\([160; 165)\\) (cm) có tần số \\(12\\). Tìm độ dài nhóm và giá trị đại diện.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Độ dài nhóm \\(h = 165 - 160 = 5\\text{ cm}\\); giá trị đại diện \\(c = \\dfrac{160 + 165}{2} = 162{,}5\\text{ cm}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Khi ghép nhóm dữ liệu nguyên rời rạc \\(10\\text{–}14, 15\\text{–}19\\), ta hiệu chỉnh các đầu mút như thế nào để được các nửa khoảng liên tiếp?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Hiệu chỉnh thành \\([9{,}5; 14{,}5)\\) và \\([14{,}5; 19{,}5)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c3-l9",
        title: "Bài 9. Các số đặc trưng đo xu thế trung tâm",
        theory: `<section class="math-section">
  <h3>Công thức cho mẫu số liệu ghép nhóm</h3>
  <div class="formula-box">
    \\[ \\overline{x} = \\frac{m_1 c_1 + m_2 c_2 + \\dots + m_k c_k}{n} \\]
    \\[ M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m}\\cdot(u_{m+1} - u_m) \\]
    \\[ Q_1 = u_p + \\frac{\\frac{n}{4} - C_1}{n_p}(u_{p+1} - u_p), \\quad Q_3 = u_q + \\frac{\\frac{3n}{4} - C_3}{n_q}(u_{q+1} - u_q) \\]
    \\[ M_o = u_j + \\frac{n_j - n_{j-1}}{(n_j - n_{j-1}) + (n_j - n_{j+1})}\\cdot(u_{j+1} - u_j) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho bảng ghép nhóm: \\([0; 2)\\) có 4; \\([2; 4)\\) có 10; \\([4; 6)\\) có 6 (tổng \\(n = 20\\)). Tính số trung bình và trung vị.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Giá trị đại diện: \\(1, 3, 5 \\Rightarrow \\overline{x} = \\dfrac{4(1) + 10(3) + 6(5)}{20} = 3{,}2\\).</p>
      <p>Nhóm chứa trung vị là \\([2; 4)\\) vì \\(4 < 10 \\le 14\\): \\(M_e = 2 + \\dfrac{10 - 4}{10}\\cdot 2 = 3{,}2\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Với bảng số liệu ở Ví dụ 1, tính mốt \\(M_o\\) của mẫu số liệu ghép nhóm.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Nhóm chứa mốt là \\([2; 4)\\): \\(M_o = 2 + \\dfrac{10 - 4}{(10 - 4) + (10 - 6)}\\cdot 2 = 2 + \\dfrac{6}{10}\\cdot 2 = 3{,}2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c3-review",
        title: "Bài tập cuối chương III",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương III</h3>
  <p>Tứ phân vị \\(Q_1, Q_2 = M_e, Q_3\\) chia mẫu số liệu thành 4 phần bằng nhau (mỗi phần chiếm \\(25\\%\\) dữ liệu).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Với mẫu \\([0;2): 4,\\; [2;4): 10,\\; [4;6): 6\\) (\\(n = 20\\)), tìm \\(Q_1\\) và \\(Q_3\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\dfrac{n}{4} = 5 \\in (4; 14] \\Rightarrow Q_1 = 2 + \\dfrac{5 - 4}{10}\\cdot 2 = 2{,}2\\). \\(\\dfrac{3n}{4} = 15 \\in (14; 20] \\Rightarrow Q_3 = 4 + \\dfrac{15 - 14}{6}\\cdot 2 \\approx 4{,}33\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương III</h4>
    <p>Nêu ý nghĩa của nhóm chứa mốt khi thống kê cỡ giày bán chạy nhất trong một cửa hàng.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Mốt \\(M_o\\) cho biết kích cỡ được khách hàng mua nhiều nhất, giúp cửa hàng nhập hàng phù hợp hơn số trung bình.</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-c4",
    title: "Chương IV. Quan hệ song song trong không gian",
    lessons: [
      {
        id: "g11-c4-l10",
        title: "Bài 10. Đường thẳng và mặt phẳng trong không gian",
        theory: `<section class="math-section">
  <h3>Cách xác định mặt phẳng &amp; Giao tuyến</h3>
  <ul>
    <li>Một mặt phẳng được xác định bởi: 3 điểm không thẳng hàng; 1 điểm và 1 đường thẳng không đi qua nó; hoặc 2 đường thẳng cắt nhau.</li>
    <li>Để tìm <strong>giao tuyến của hai mặt phẳng</strong>, tìm 2 điểm chung phân biệt của chúng.</li>
    <li>Để tìm <strong>giao điểm của đường thẳng \\(d\\) và \\((P)\\)</strong>, chọn mặt phẳng phụ \\((Q) \\supset d\\), tìm \\(\\Delta = (P) \\cap (Q)\\) rồi lấy \\(I = d \\cap \\Delta\\).</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình chóp \\(S.ABCD\\) có đáy \\(ABCD\\) là hình bình hành tâm \\(O\\). Tìm giao tuyến của \\((SAC)\\) và \\((SBD)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Hai mặt phẳng có hai điểm chung là \\(S\\) và \\(O = AC \\cap BD\\). Vậy \\((SAC) \\cap (SBD) = SO\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Trong không gian, cho 4 điểm không đồng phẳng. Xác định số mặt phẳng phân biệt đi qua 3 trong 4 điểm đó.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Có \\(C_4^3 = 4\\) mặt phẳng (tạo thành một tứ diện).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c4-l11",
        title: "Bài 11. Hai đường thẳng song song",
        theory: `<section class="math-section">
  <h3>Vị trí tương đối &amp; Định lí về giao tuyến của ba mặt phẳng</h3>
  <ul>
    <li>Hai đường thẳng trong không gian có thể: đồng phẳng (cắt nhau, song song, trùng nhau) hoặc <strong>chéo nhau</strong>.</li>
    <li><strong>Định lí:</strong> Nếu hai mặt phẳng cắt nhau lần lượt chứa hai đường thẳng song song thì giao tuyến của chúng song song với hai đường thẳng đó (hoặc trùng một trong hai).</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình chóp \\(S.ABCD\\) đáy hình thang \\(AB \\parallel CD\\). Tìm giao tuyến của \\((SAB)\\) và \\((SCD)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Hai mặt phẳng có điểm chung \\(S\\) và lần lượt chứa \\(AB \\parallel CD\\) nên giao tuyến là đường thẳng \\(Sx\\) đi qua \\(S\\) và song song với \\(AB, CD\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho tứ diện \\(ABCD\\), gọi \\(M, N\\) lần lượt là trung điểm \\(AB, AC\\). Chứng minh \\(MN \\parallel BC\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Trong \\(\\triangle ABC\\), \\(MN\\) là đường trung bình nên \\(MN \\parallel BC\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c4-l12",
        title: "Bài 12. Đường thẳng và mặt phẳng song song",
        theory: `<section class="math-section">
  <h3>Dấu hiệu nhận biết và tính chất</h3>
  <div class="formula-box">
    \\[ \\begin{cases} d \\not\\subset (P) \\\\ d \\parallel d' \\subset (P) \\end{cases} \\implies d \\parallel (P) \\]
    \\[ \\begin{cases} d \\parallel (P) \\\\ d \\subset (Q),\\; (P) \\cap (Q) = \\Delta \\end{cases} \\implies d \\parallel \\Delta \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho tứ diện \\(ABCD\\), gọi \\(G_1, G_2\\) là trọng tâm \\(\\triangle ABC\\) và \\(\\triangle ABD\\). Chứng minh \\(G_1G_2 \\parallel (BCD)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Gọi \\(M, N\\) là trung điểm \\(BC, BD\\). Ta có \\(\\dfrac{AG_1}{AM} = \\dfrac{AG_2}{AN} = \\dfrac{2}{3} \\Rightarrow G_1G_2 \\parallel MN \\subset (BCD) \\Rightarrow G_1G_2 \\parallel (BCD)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho hình chóp \\(S.ABCD\\) đáy hình bình hành, \\(M\\) là trung điểm \\(SC\\). Chứng minh \\(SA \\parallel (MBD)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Gọi \\(O = AC \\cap BD\\). Trong \\(\\triangle SAC\\), \\(OM\\) là đường trung bình nên \\(SA \\parallel OM \\subset (MBD) \\Rightarrow SA \\parallel (MBD)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c4-l13",
        title: "Bài 13. Hai mặt phẳng song song",
        theory: `<section class="math-section">
  <h3>Dấu hiệu nhận biết &amp; Định lí Thalès trong không gian</h3>
  <div class="formula-box">
    <p>Nếu \\((P)\\) chứa hai đường thẳng cắt nhau \\(a, b\\) cùng song song với \\((Q)\\) thì \\((P) \\parallel (Q)\\).</p>
  </div>
  <p><strong>Định lí Thalès:</strong> Ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kì những đoạn thẳng tương ứng tỉ lệ.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình chóp \\(S.ABCD\\) đáy hình bình hành, \\(M, N, P\\) là trung điểm \\(SA, SB, SC\\). Chứng minh \\((MNP) \\parallel (ABCD)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(MN \\parallel AB \\subset (ABCD)\\) và \\(NP \\parallel BC \\subset (ABCD)\\). Vì \\(MN\\) cắt \\(NP\\) nên \\((MNP) \\parallel (ABCD)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Trong hình lăng trụ tam giác \\(ABC.A'B'C'\\), mặt phẳng \\((ABC)\\) song song với mặt phẳng nào?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Hai mặt đáy của hình lăng trụ song song với nhau: \\((ABC) \\parallel (A'B'C')\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c4-l14",
        title: "Bài 14. Phép chiếu song song",
        theory: `<section class="math-section">
  <h3>Tính chất cơ bản của phép chiếu song song</h3>
  <ul>
    <li>Biến đường thẳng thành đường thẳng (nếu không song song phương chiếu), biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau.</li>
    <li><strong>Bảo toàn tỉ số độ dài</strong> của hai đoạn thẳng nằm trên cùng một đường thẳng hoặc trên hai đường thẳng song song: \\(\\dfrac{A'B'}{C'D'} = \\dfrac{AB}{CD}\\).</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Hình biểu diễn của hình bình hành, hình chữ nhật, hình vuông qua phép chiếu song song là hình gì?</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Vì phép chiếu song song bảo toàn tính song song nên hình biểu diễn của chúng là một <strong>hình bình hành</strong> (khi mặt phẳng chứa hình không song song với phương chiếu).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Qua phép chiếu song song, trung điểm \\(M\\) của đoạn thẳng \\(AB\\) có ảnh \\(M'\\) như thế nào so với \\(A'B'\\)?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Do bảo toàn tỉ số đoạn thẳng, \\(M'\\) là trung điểm của đoạn \\(A'B'\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c4-review",
        title: "Bài tập cuối chương IV",
        theory: `<section class="math-section">
  <h3>Tổng kết Quan hệ song song trong không gian</h3>
  <p>Nắm vững chuỗi suy luận: đường song song đường \\(\\rightarrow\\) đường song song mặt \\(\\rightarrow\\) mặt song song mặt và hình lăng trụ, hình hộp.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Cho hình hộp \\(ABCD.A'B'C'D'\\). Chứng minh \\((BDA') \\parallel (B'D'C)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Ta có \\(BD \\parallel B'D'\\) và \\(A'B \\parallel D'C\\) nên \\((BDA') \\parallel (B'D'C)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương IV</h4>
    <p>Cho hình chóp \\(S.ABCD\\) đáy hình bình hành. Giao tuyến của hai mặt phẳng \\((SAD)\\) và \\((SBC)\\) song song với đường thẳng nào?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Song song với \\(AD\\) và \\(BC\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-c5",
    title: "Chương V. Giới hạn. Hàm số liên tục",
    lessons: [
      {
        id: "g11-c5-l15",
        title: "Bài 15. Giới hạn của dãy số",
        theory: `<section class="math-section">
  <h3>Giới hạn cơ bản &amp; Tổng cấp số nhân lùi vô hạn</h3>
  <div class="formula-box">
    \\[ \\lim \\frac{1}{n^k} = 0 \\;(k \\in \\mathbb{N}^*), \\quad \\lim q^n = 0 \\;(|q| < 1) \\]
    \\[ S = u_1 + u_1 q + u_1 q^2 + \\dots = \\frac{u_1}{1 - q} \\quad (|q| < 1) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính \\(\\lim \\dfrac{3n^2 - 2n + 1}{2n^2 + 5}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ \\lim \\frac{3 - \\frac{2}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n^2}} = \\frac{3}{2}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính tổng cấp số nhân lùi vô hạn \\(S = 1 + \\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{8} + \\dots\\)</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(u_1 = 1, q = \\dfrac{1}{2} \\Rightarrow S = \\dfrac{1}{1 - \\frac{1}{2}} = 2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c5-l16",
        title: "Bài 16. Giới hạn của hàm số",
        theory: `<section class="math-section">
  <h3>1. Giới hạn hữu hạn, giới hạn một bên và giới hạn vô cực</h3>
  <div class="formula-box">
    \\[ \\lim_{x \\to x_0} f(x) = L \\iff \\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = L \\]
  </div>

  <h3>2. Phương pháp khử các dạng vô định của giới hạn hàm số</h3>
  <p>Khi thay trực tiếp giá trị giới hạn vào biểu thức mà gặp một trong 4 dạng vô định cơ bản \\(\\dfrac{0}{0},\\; \\dfrac{\\infty}{\\infty},\\; \\infty - \\infty,\\; 0 \\cdot \\infty\\), ta biến đổi khử dạng vô định theo từng trường hợp:</p>

  <table>
    <thead>
      <tr><th>Dạng vô định</th><th>Dấu hiệu nhận biết</th><th>Phương pháp khử chuẩn</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Dạng \\(\\dfrac{0}{0}\\)</strong> (hữu tỉ)</td>
        <td>\\(P(x_0) = Q(x_0) = 0\\)</td>
        <td>Phân tích tử và mẫu thành nhân tử chứa \\((x - x_0)\\) (hằng đẳng thức, sơ đồ Horner), rút gọn rồi thay \\(x = x_0\\).</td>
      </tr>
      <tr>
        <td><strong>Dạng \\(\\dfrac{0}{0}\\)</strong> (chứa căn)</td>
        <td>Tử hoặc mẫu chứa căn thức bằng \\(0\\) tại \\(x_0\\)</td>
        <td>Nhân cả tử và mẫu với <strong>biểu thức liên hợp</strong> để làm xuất hiện nhân tử \\((x - x_0)\\) rồi rút gọn.</td>
      </tr>
      <tr>
        <td><strong>Dạng \\(\\dfrac{\\infty}{\\infty}\\)</strong></td>
        <td>\\(x \\to \\pm\\infty\\), cả tử và mẫu tiến tới \\(\\pm\\infty\\)</td>
        <td>Chia cả tử và mẫu cho lũy thừa bậc cao nhất \\(x^k\\). Đặc biệt lưu ý dấu của \\(\\sqrt{x^2} = |x|\\).</td>
      </tr>
      <tr>
        <td><strong>Dạng \\(\\infty - \\infty\\)</strong></td>
        <td>Hiệu hai biểu thức cùng tiến tới \\(+\\infty\\) (hoặc \\(-\\infty\\))</td>
        <td>Nhân và chia cho biểu thức liên hợp (nếu có căn) hoặc quy đồng mẫu thức (nếu là hiệu hai phân thức) để đưa về \\(\\dfrac{\\infty}{\\infty}\\) hoặc \\(\\dfrac{0}{0}\\).</td>
      </tr>
      <tr>
        <td><strong>Dạng \\(0 \\cdot \\infty\\)</strong></td>
        <td>Tích một thừa số tiến tới \\(0\\) và thừa số kia tiến tới \\(\\pm\\infty\\)</td>
        <td>Biến đổi đại số (nhân liên hợp, quy đồng hoặc đưa nhân tử vào trong căn) để chuyển về dạng \\(\\dfrac{0}{0}\\) hoặc \\(\\dfrac{\\infty}{\\infty}\\).</td>
      </tr>
    </tbody>
  </table>

  <h3>3. Các công thức liên hợp và quy tắc dấu cần nhớ</h3>
  <div class="formula-box">
    \\[ A - B = \\frac{A^2 - B^2}{A + B}, \\qquad A \\pm B = \\frac{A^3 \\pm B^3}{A^2 \\mp AB + B^2} \\]
    \\[ \\sqrt{x^2} = |x| = \\begin{cases} x & \\text{khi } x \\to +\\infty \\\\ -x & \\text{khi } x \\to -\\infty \\end{cases} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1 (Dạng \\(\\dfrac{0}{0}\\) – Hằng đẳng thức cơ bản)</h4>
    <p>Tính \\(\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ \\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4. \\]
    </details>
  </article>

  <article class="example-item">
    <h4>Ví dụ 2 (Dạng \\(\\dfrac{0}{0}\\) – Phân tích đa thức bậc cao thành nhân tử)</h4>
    <p>Tính \\(I = \\lim_{x \\to 1} \\dfrac{x^3 - 2x^2 + 1}{x^2 - 1}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Thay \\(x = 1\\) vào tử và mẫu đều bằng \\(0\\) (dạng \\(\\dfrac{0}{0}\\)). Phân tích nhân tử chứa \\((x - 1)\\):</p>
      \\[ I = \\lim_{x \\to 1} \\frac{(x - 1)(x^2 - x - 1)}{(x - 1)(x + 1)} = \\lim_{x \\to 1} \\frac{x^2 - x - 1}{x + 1} = \\frac{1 - 1 - 1}{1 + 1} = -\\frac{1}{2}. \\]
    </details>
  </article>

  <article class="example-item">
    <h4>Ví dụ 3 (Dạng \\(\\dfrac{0}{0}\\) – Nhân liên hợp căn bậc hai)</h4>
    <p>Tính \\(J = \\lim_{x \\to 2} \\dfrac{\\sqrt{x + 2} - 2}{x^2 - 4}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Nhân cả tử và mẫu với biểu thức liên hợp \\(\\sqrt{x + 2} + 2\\):</p>
      \\[ J = \\lim_{x \\to 2} \\frac{(x + 2) - 4}{(x - 2)(x + 2)(\\sqrt{x + 2} + 2)} = \\lim_{x \\to 2} \\frac{1}{(x + 2)(\\sqrt{x + 2} + 2)} = \\frac{1}{4 \\cdot 4} = \\frac{1}{16}. \\]
    </details>
  </article>

  <article class="example-item">
    <h4>Ví dụ 4 (Dạng \\(\\dfrac{0}{0}\\) – Nhân liên hợp căn bậc ba)</h4>
    <p>Tính \\(K = \\lim_{x \\to 1} \\dfrac{\\sqrt[3]{x + 7} - 2}{x - 1}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Áp dụng hằng đẳng thức \\(a - b = \\dfrac{a^3 - b^3}{a^2 + ab + b^2}\\) với \\(a = \\sqrt[3]{x + 7},\\; b = 2\\):</p>
      \\[ K = \\lim_{x \\to 1} \\frac{(x + 7) - 8}{(x - 1)\\Big(\\sqrt[3]{(x + 7)^2} + 2\\sqrt[3]{x + 7} + 4\\Big)} = \\lim_{x \\to 1} \\frac{1}{\\sqrt[3]{(x + 7)^2} + 2\\sqrt[3]{x + 7} + 4} = \\frac{1}{4 + 4 + 4} = \\frac{1}{12}. \\]
    </details>
  </article>

  <article class="example-item">
    <h4>Ví dụ 5 (Dạng \\(\\dfrac{\\infty}{\\infty}\\) khi \\(x \\to -\\infty\\) chứa căn bậc hai)</h4>
    <p>Tính \\(M = \\lim_{x \\to -\\infty} \\dfrac{\\sqrt{4x^2 - 3x + 1} + x}{2x - 5}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Vì \\(x \\to -\\infty\\) nên \\(x < 0 \\Rightarrow \\sqrt{x^2} = |x| = -x\\). Đưa \\(x^2\\) ra khỏi căn rồi chia tử và mẫu cho \\(x\\):</p>
      \\[ M = \\lim_{x \\to -\\infty} \\frac{-x\\sqrt{4 - \\frac{3}{x} + \\frac{1}{x^2}} + x}{2x - 5} = \\lim_{x \\to -\\infty} \\frac{-\\sqrt{4 - \\frac{3}{x} + \\frac{1}{x^2}} + 1}{2 - \\frac{5}{x}} = \\frac{-2 + 1}{2} = -\\frac{1}{2}. \\]
    </details>
  </article>

  <article class="example-item">
    <h4>Ví dụ 6 (Dạng \\(\\infty - \\infty\\) – Nhân liên hợp đưa về \\(\\dfrac{\\infty}{\\infty}\\))</h4>
    <p>Tính \\(N = \\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 6x - 1} - x\\right)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Biểu thức có dạng \\(\\infty - \\infty\\). Nhân và chia cho biểu thức liên hợp \\(\\sqrt{x^2 + 6x - 1} + x\\):</p>
      \\[ N = \\lim_{x \\to +\\infty} \\frac{(x^2 + 6x - 1) - x^2}{\\sqrt{x^2 + 6x - 1} + x} = \\lim_{x \\to +\\infty} \\frac{6 - \\frac{1}{x}}{\\sqrt{1 + \\frac{6}{x} - \\frac{1}{x^2}} + 1} = \\frac{6}{1 + 1} = 3. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1 (Dạng \\(\\dfrac{\\infty}{\\infty}\\) cơ bản)</h4>
    <p>Tính \\(\\lim_{x \\to +\\infty} \\dfrac{2x + 3}{x - 1}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Chia cả tử và mẫu cho \\(x\\): \\(\\lim_{x \\to +\\infty} \\dfrac{2 + \\frac{3}{x}}{1 - \\frac{1}{x}} = 2\\).</p>
    </details>
  </article>

  <article class="exercise-item">
    <h4>Bài tập 2 (Dạng \\(\\dfrac{0}{0}\\) – Phân tích nhân tử)</h4>
    <p>Tính \\(L_1 = \\lim_{x \\to 3} \\dfrac{x^2 - 5x + 6}{x^2 - 9}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      \\[ L_1 = \\lim_{x \\to 3} \\frac{(x - 3)(x - 2)}{(x - 3)(x + 3)} = \\lim_{x \\to 3} \\frac{x - 2}{x + 3} = \\frac{1}{6}. \\]
    </details>
  </article>

  <article class="exercise-item">
    <h4>Bài tập 3 (Dạng \\(\\dfrac{0}{0}\\) – Nhân liên hợp căn bậc hai)</h4>
    <p>Tính \\(L_2 = \\lim_{x \\to 0} \\dfrac{\\sqrt{2x + 9} - 3}{x}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      \\[ L_2 = \\lim_{x \\to 0} \\frac{(2x + 9) - 9}{x(\\sqrt{2x + 9} + 3)} = \\lim_{x \\to 0} \\frac{2}{\\sqrt{2x + 9} + 3} = \\frac{2}{3 + 3} = \\frac{1}{3}. \\]
    </details>
  </article>

  <article class="exercise-item">
    <h4>Bài tập 4 (Dạng \\(\\dfrac{\\infty}{\\infty}\\) khi \\(x \\to -\\infty\\))</h4>
    <p>Tính \\(L_3 = \\lim_{x \\to -\\infty} \\dfrac{\\sqrt{9x^2 - 2x + 5} - x}{2x + 3}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Vì \\(x \\to -\\infty\\) nên \\(\\sqrt{x^2} = -x\\). Chia cả tử và mẫu cho \\(x\\):</p>
      \\[ L_3 = \\lim_{x \\to -\\infty} \\frac{-\\sqrt{9 - \\frac{2}{x} + \\frac{5}{x^2}} - 1}{2 + \\frac{3}{x}} = \\frac{-3 - 1}{2} = -2. \\]
    </details>
  </article>

  <article class="exercise-item">
    <h4>Bài tập 5 (Dạng \\(\\infty - \\infty\\))</h4>
    <p>Tính \\(L_4 = \\lim_{x \\to +\\infty} \\left(\\sqrt{4x^2 + 4x + 3} - 2x\\right)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Nhân và chia cho liên hợp \\(\\sqrt{4x^2 + 4x + 3} + 2x\\):</p>
      \\[ L_4 = \\lim_{x \\to +\\infty} \\frac{4x + 3}{\\sqrt{4x^2 + 4x + 3} + 2x} = \\lim_{x \\to +\\infty} \\frac{4 + \\frac{3}{x}}{\\sqrt{4 + \\frac{4}{x} + \\frac{3}{x^2}} + 2} = \\frac{4}{2 + 2} = 1. \\]
    </details>
  </article>

  <article class="exercise-item">
    <h4>Bài tập 6 (Dạng \\(0 \\cdot \\infty\\))</h4>
    <p>Tính \\(L_5 = \\lim_{x \\to +\\infty} x\\left(\\sqrt{x^2 + 4} - x\\right)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Biểu thức có dạng \\(\\infty \\cdot 0\\). Nhân và chia biểu thức trong ngoặc với \\(\\sqrt{x^2 + 4} + x\\):</p>
      \\[ L_5 = \\lim_{x \\to +\\infty} \\frac{4x}{\\sqrt{x^2 + 4} + x} = \\lim_{x \\to +\\infty} \\frac{4}{\\sqrt{1 + \\frac{4}{x^2}} + 1} = \\frac{4}{1 + 1} = 2. \\]
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c5-l17",
        title: "Bài 17. Hàm số liên tục",
        theory: `<section class="math-section">
  <h3>Định nghĩa hàm số liên tục tại \\(x_0\\)</h3>
  <div class="formula-box">
    \\[ f(x)\\text{ liên tục tại } x_0 \\iff \\lim_{x \\to x_0} f(x) = f(x_0) \\]
  </div>
  <p>Hàm đa thức, phân thức hữu tỉ, lượng giác liên tục trên từng khoảng xác định của chúng.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\dfrac{x^2 - 1}{x - 1} & (x \\neq 1) \\\\ m & (x = 1) \\end{cases}\\) liên tục tại \\(x = 1\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\lim_{x \\to 1} f(x) = \\lim_{x \\to 1}(x + 1) = 2\\). Để liên tục tại \\(x = 1\\) thì \\(f(1) = m = 2\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Chứng minh phương trình \\(x^3 - 3x + 1 = 0\\) có ít nhất một nghiệm thuộc khoảng \\((0; 1)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Hàm \\(f(x) = x^3 - 3x + 1\\) liên tục trên \\([0; 1]\\), có \\(f(0) = 1 > 0\\) và \\(f(1) = -1 < 0 \\Rightarrow f(0)\\cdot f(1) < 0\\), nên có ít nhất 1 nghiệm thuộc \\((0; 1)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c5-review",
        title: "Bài tập cuối chương V",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương V</h3>
  <p>Nắm vững khử các dạng vô định \\(\\dfrac{0}{0}, \\dfrac{\\infty}{\\infty}, \\infty - \\infty\\) và điều kiện liên tục tại điểm ghép nhánh.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Tính \\(\\lim_{x \\to 0} \\dfrac{\\sqrt{x + 4} - 2}{x}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ \\lim_{x \\to 0} \\frac{(x + 4) - 4}{x(\\sqrt{x + 4} + 2)} = \\lim_{x \\to 0} \\frac{1}{\\sqrt{x + 4} + 2} = \\frac{1}{4}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương V</h4>
    <p>Tính \\(\\lim_{x \\to -\\infty} \\dfrac{\\sqrt{4x^2 + 1}}{x + 2}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Vì \\(x < 0\\) nên \\(\\sqrt{x^2} = -x\\), kết quả giới hạn bằng \\(-2\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-hdtn-1",
    title: "Hoạt động thực hành trải nghiệm (Tập 1)",
    lessons: [
      {
        id: "g11-hdtn-1-l1",
        title: "Một vài áp dụng của Toán học trong tài chính",
        theory: `<section class="math-section">
  <h3>Lãi kép và bài toán gửi góp định kì (Cấp số nhân)</h3>
  <div class="formula-box">
    \\[ T_n = A(1 + r)^n, \\quad S_n = a\\cdot \\frac{1 + r}{r}\\big[(1 + r)^n - 1\\big] \\]
  </div>
  <p>Trong đó \\(a\\) là số tiền gửi đều đặn đầu mỗi kì với lãi suất \\(r\\) mỗi kì trong \\(n\\) kì.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực tế</h4>
    <p>Mỗi tháng gửi tiết kiệm \\(2\\) triệu đồng vào đầu tháng, lãi suất \\(0{,}5\\%/\\text{tháng}\\). Sau 12 tháng thu được bao nhiêu?</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ S_{12} = 2 \\cdot \\frac{1{,}005}{0{,}005}(1{,}005^{12} - 1) \\approx 24{,}79 \\text{ triệu đồng.} \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập thực hành</h4>
    <p>Gửi \\(50\\) triệu với lãi suất kép \\(0{,}6\\%/\\text{tháng}\\). Tính số tiền nhận được sau \\(10\\) tháng.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(T_{10} = 50(1 + 0{,}006)^{10} \\approx 53{,}08\\) triệu đồng.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-hdtn-1-l2",
        title: "Lực căng mặt ngoài của nước",
        theory: `<section class="math-section">
  <h3>Ứng dụng thống kê ghép nhóm trong thí nghiệm Vật lí</h3>
  <p>Thu thập kết quả đo hệ số căng bề mặt của nước nhiều lần, lập bảng mẫu số liệu ghép nhóm và tính các số đặc trưng đo xu thế trung tâm (\\(\\overline{x}, M_e, M_o\\)) để ước lượng giá trị thí nghiệm chính xác.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ phân tích thí nghiệm</h4>
    <p>Tính giá trị trung bình của 3 lần đo lực căng: \\(0{,}071;\\; 0{,}073;\\; 0{,}072\\text{ N/m}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\overline{\\sigma} = \\dfrac{0{,}071 + 0{,}073 + 0{,}072}{3} = 0{,}072\\text{ N/m}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập trải nghiệm</h4>
    <p>Vì sao cần đo lặp lại nhiều lần và tính số trung bình khi đo lực căng mặt ngoài trong phòng thí nghiệm?</p>
    <details>
      <summary>Gợi ý trả lời</summary>
      <p>Giúp giảm sai số ngẫu nhiên của phép đo và kiểm soát độ ổn định của kết quả thí nghiệm.</p>
    </details>
  </article>
</section>`
      }
    ]
  }
];
