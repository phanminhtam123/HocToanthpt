import { Chapter } from "../types";

export const GRADE_11_TAP_2_CHAPTERS: Chapter[] = [
  {
    id: "g11-c6",
    title: "Chương VI. Hàm số mũ và hàm số lôgarit",
    lessons: [
      {
        id: "g11-c6-l18",
        title: "Bài 18. Luỹ thừa với số mũ thực",
        theory: `<section class="math-section">
  <h3>Tính chất lũy thừa với cơ số \\(a, b > 0\\) và \\(\\alpha, \\beta \\in \\mathbb{R}\\)</h3>
  <div class="formula-box">
    \\[ a^{\\frac{m}{n}} = \\sqrt[n]{a^m}, \\quad a^{-n} = \\frac{1}{a^n} \\]
    \\[ a^\\alpha \\cdot a^\\beta = a^{\\alpha + \\beta}, \\quad \\frac{a^\\alpha}{a^\\beta} = a^{\\alpha - \\beta}, \\quad (a^\\alpha)^\\beta = a^{\\alpha\\beta} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Rút gọn biểu thức \\(P = a^{\\frac{1}{3}} \\cdot \\sqrt{a}\\) với \\(a > 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ P = a^{\\frac{1}{3}} \\cdot a^{\\frac{1}{2}} = a^{\\frac{1}{3} + \\frac{1}{2}} = a^{\\frac{5}{6}}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính giá trị \\(A = 27^{\\frac{2}{3}} + 16^{-\\frac{1}{4}}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(A = (3^3)^{\\frac{2}{3}} + (2^4)^{-\\frac{1}{4}} = 9 + \\dfrac{1}{2} = \\dfrac{19}{2}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c6-l19",
        title: "Bài 19. Lôgarit",
        theory: `<section class="math-section">
  <h3>Định nghĩa và quy tắc tính lôgarit (\\(0 < a \\neq 1,\\; b, c > 0\\))</h3>
  <div class="formula-box">
    \\[ \\log_a b = \\alpha \\iff a^\\alpha = b \\]
    \\[ \\log_a(bc) = \\log_a b + \\log_a c, \\quad \\log_a\\frac{b}{c} = \\log_a b - \\log_a c \\]
    \\[ \\log_a b^\\alpha = \\alpha\\log_a b, \\quad \\log_a b = \\frac{\\log_c b}{\\log_c a} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính giá trị biểu thức \\(B = \\log_2 12 - \\log_2 3 + \\log_3 9\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ B = \\log_2\\frac{12}{3} + 2 = \\log_2 4 + 2 = 2 + 2 = 4. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho \\(\\log_2 3 = a\\). Biểu diễn \\(\\log_4 27\\) theo \\(a\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\log_{2^2} 3^3 = \\dfrac{3}{2}\\log_2 3 = \\dfrac{3a}{2}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c6-l20",
        title: "Bài 20. Hàm số mũ và hàm số lôgarit",
        theory: `<section class="math-section">
  <h3>Tính chất đồ thị hàm số \\(y = a^x\\) và \\(y = \\log_a x\\) (\\(0 < a \\neq 1\\))</h3>
  <table>
    <thead>
      <tr><th>Hàm số</th><th>Tập xác định</th><th>Tập giá trị</th><th>Tính đơn điệu</th></tr>
    </thead>
    <tbody>
      <tr><td>\\(y = a^x\\)</td><td>\\(\\mathbb{R}\\)</td><td>\\((0; +\\infty)\\)</td><td>Đồng biến khi \\(a > 1\\), nghịch biến khi \\(0 < a < 1\\)</td></tr>
      <tr><td>\\(y = \\log_a x\\)</td><td>\\((0; +\\infty)\\)</td><td>\\(\\mathbb{R}\\)</td><td>Đồng biến khi \\(a > 1\\), nghịch biến khi \\(0 < a < 1\\)</td></tr>
    </tbody>
  </table>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm tập xác định của hàm số \\(y = \\log_3(2x - 4)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Điều kiện: \\(2x - 4 > 0 \\Leftrightarrow x > 2\\). Tập xác định \\(D = (2; +\\infty)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>So sánh hai số \\(\\log_{0{,}5} 3\\) và \\(\\log_{0{,}5} 5\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Vì cơ số \\(0{,}5 \\in (0; 1)\\) nên hàm nghịch biến: \\(3 < 5 \\Rightarrow \\log_{0{,}5} 3 > \\log_{0{,}5} 5\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c6-l21",
        title: "Bài 21. Phương trình, bất phương trình mũ và lôgarit",
        theory: `<section class="math-section">
  <h3>Phương trình và bất phương trình cơ bản</h3>
  <div class="formula-box">
    <ul>
      <li>\\(a^x = b\\; (b > 0) \\Leftrightarrow x = \\log_a b\\); \\(\\log_a x = b \\Leftrightarrow x = a^b\\).</li>
      <li>Khi \\(a > 1\\): giữ nguyên chiều bất đẳng thức. Khi \\(0 < a < 1\\): <strong>đổi chiều</strong> bất đẳng thức (nhớ đặt điều kiện xác định của lôgarit).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Giải phương trình \\(\\log_2(x - 1) = 3\\) và bất phương trình \\(3^{2x - 1} > 27\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>1. ĐK \\(x > 1\\): \\(x - 1 = 2^3 = 8 \\Rightarrow x = 9\\).</p>
      <p>2. Cơ số \\(3 > 1\\): \\(3^{2x - 1} > 3^3 \\Leftrightarrow 2x - 1 > 3 \\Leftrightarrow x > 2\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Giải bất phương trình \\(\\log_{0{,}5}(x + 1) > -2\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>ĐK \\(x > -1\\). Đổi chiều do \\(0{,}5 < 1\\): \\(x + 1 < (0{,}5)^{-2} = 4 \\Leftrightarrow x < 3\\). Vậy \\(S = (-1; 3)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c6-review",
        title: "Bài tập cuối chương VI",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương VI</h3>
  <p>Ứng dụng hàm mũ và lôgarit trong độ pH (\\(\\text{pH} = -\\log[\\text{H}^+]\\)), độ lớn động đất Richter, phóng xạ và tăng trưởng dân số.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực tế</h4>
    <p>Giải phương trình \\(4^x - 5\\cdot 2^x + 4 = 0\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Đặt \\(t = 2^x > 0\\): \\(t^2 - 5t + 4 = 0 \\Leftrightarrow t = 1\\) hoặc \\(t = 4 \\Rightarrow x = 0\\) hoặc \\(x = 2\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương VI</h4>
    <p>Giải phương trình \\(\\log_3 x + \\log_3(x - 2) = 1\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>ĐK \\(x > 2\\). Phương trình \\(\\Leftrightarrow x(x - 2) = 3 \\Leftrightarrow x^2 - 2x - 3 = 0 \\Rightarrow x = 3\\) (nhận).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-c7",
    title: "Chương VII. Quan hệ vuông góc trong không gian",
    lessons: [
      {
        id: "g11-c7-l22",
        title: "Bài 22. Hai đường thẳng vuông góc",
        theory: `<section class="math-section">
  <h3>Góc giữa hai đường thẳng trong không gian</h3>
  <p>Góc giữa hai đường thẳng \\(a\\) và \\(b\\) là góc giữa hai đường thẳng \\(a', b'\\) cùng đi qua một điểm và lần lượt song song với \\(a, b\\): \\(0^\\circ \\le (a, b) \\le 90^\\circ\\). Hai đường thẳng vuông góc khi \\((a, b) = 90^\\circ\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình lập phương \\(ABCD.A'B'C'D'\\). Tính góc giữa hai đường thẳng \\(AB\\) và \\(B'C'\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Vì \\(B'C' \\parallel BC\\) nên \\((AB, B'C') = (AB, BC) = 90^\\circ\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Trong hình lập phương \\(ABCD.A'B'C'D'\\), tính góc giữa \\(AC\\) và \\(A'D'\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(A'D' \\parallel AD \\Rightarrow (AC, A'D') = (AC, AD) = \\widehat{CAD} = 45^\\circ\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c7-l23",
        title: "Bài 23. Đường thẳng vuông góc với mặt phẳng",
        theory: `<section class="math-section">
  <h3>Điều kiện vuông góc và Định lí ba đường vuông góc</h3>
  <div class="formula-box">
    <p>Nếu \\(d\\) vuông góc với hai đường thẳng cắt nhau \\(a, b\\) nằm trong \\((P)\\) thì \\(d \\perp (P)\\).</p>
    <p><strong>Định lí ba đường vuông góc:</strong> Với \\(a \\subset (P)\\) và \\(b'\\) là hình chiếu của \\(b\\) lên \\((P)\\): \\(a \\perp b \\iff a \\perp b'\\).</p>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\) và \\(\\triangle ABC\\) vuông tại \\(B\\). Chứng minh \\(BC \\perp (SAB)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Ta có \\(BC \\perp AB\\) và \\(BC \\perp SA\\) (do \\(SA \\perp (ABC)\\)). Suy ra \\(BC \\perp (SAB)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Từ Ví dụ 1, chứng minh \\(BC \\perp SB\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Vì \\(BC \\perp (SAB)\\) và \\(SB \\subset (SAB)\\) nên \\(BC \\perp SB\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c7-l24",
        title: "Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng",
        theory: `<section class="math-section">
  <h3>Góc giữa đường thẳng \\(d\\) và mặt phẳng \\((P)\\)</h3>
  <p>Nếu \\(d\\) không vuông góc với \\((P)\\), góc giữa \\(d\\) và \\((P)\\) là góc giữa \\(d\\) và hình chiếu vuông góc \\(d'\\) của nó trên \\((P)\\): \\(0^\\circ \\le (d, (P)) \\le 90^\\circ\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình chóp \\(S.ABCD\\) có \\(SA \\perp (ABCD)\\), đáy hình vuông cạnh \\(a\\) và \\(SA = a\\). Tính góc giữa \\(SB\\) và \\((ABCD)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Hình chiếu của \\(SB\\) lên \\((ABCD)\\) là \\(AB\\). Suy ra \\((SB, (ABCD)) = \\widehat{SBA}\\). Trong \\(\\triangle SAB\\) vuông cân tại \\(A\\): \\(\\widehat{SBA} = 45^\\circ\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Với dữ kiện Ví dụ 1, tính \\(\\tan\\) của góc giữa \\(SC\\) và \\((ABCD)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(AC = a\\sqrt{2} \\Rightarrow \\tan\\widehat{SCA} = \\dfrac{SA}{AC} = \\dfrac{a}{a\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c7-l25",
        title: "Bài 25. Hai mặt phẳng vuông góc",
        theory: `<section class="math-section">
  <h3>1. Góc nhị diện và Hai mặt phẳng vuông góc</h3>
  <ul>
    <li>Góc phẳng nhị diện \\([P, d, Q]\\) đo từ \\(0^\\circ\\) đến \\(180^\\circ\\).</li>
    <li>\\((P) \\perp (Q)\\) nếu mặt phẳng này chứa một đường thẳng vuông góc với mặt phẳng kia.</li>
    <li>Nếu \\((P) \\perp (Q)\\) theo giao tuyến \\(\\Delta\\), đường thẳng \\(a \\subset (P)\\) vuông góc \\(\\Delta\\) thì \\(a \\perp (Q)\\).</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\) và \\(\\triangle ABC\\) vuông tại \\(B\\). Chứng minh \\((SBC) \\perp (SAB)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Vì \\(BC \\perp (SAB)\\) và \\(BC \\subset (SBC)\\) nên \\((SBC) \\perp (SAB)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho hình chóp \\(S.ABCD\\) đáy hình vuông tâm \\(O\\), \\(SA \\perp (ABCD)\\). Chứng minh \\((SBD) \\perp (SAC)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(BD \\perp AC\\) và \\(BD \\perp SA \\Rightarrow BD \\perp (SAC) \\Rightarrow (SBD) \\perp (SAC)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c7-l26",
        title: "Bài 26. Khoảng cách",
        theory: `<section class="math-section">
  <h3>Các loại khoảng cách trong không gian</h3>
  <ul>
    <li><strong>Từ điểm \\(M\\) đến \\((P)\\):</strong> \\(d(M, (P)) = MH\\) với \\(H\\) là hình chiếu vuông góc của \\(M\\) trên \\((P)\\).</li>
    <li><strong>Giữa hai đường thẳng chéo nhau \\(a, b\\):</strong> độ dài đoạn vuông góc chung, hoặc \\(d(a, (P))\\) với \\((P) \\supset b\\) và \\((P) \\parallel a\\).</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), \\(SA = a\\), \\(\\triangle ABC\\) vuông cân tại \\(B\\) với \\(AB = a\\). Tính \\(d(A, (SBC))\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Kẻ \\(AH \\perp SB\\). Do \\(BC \\perp (SAB)\\) nên \\(BC \\perp AH \\Rightarrow AH \\perp (SBC)\\). Vậy \\(d(A, (SBC)) = AH = \\dfrac{a\\sqrt{2}}{2}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Tính khoảng cách giữa hai đường thẳng chéo nhau \\(AA'\\) và \\(BD\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Đoạn vuông góc chung là \\(AO\\) (với \\(O = AC \\cap BD\\)), nên \\(d(AA', BD) = AO = \\dfrac{a\\sqrt{2}}{2}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c7-l27",
        title: "Bài 27. Thể tích",
        theory: `<section class="math-section">
  <h3>Công thức tính thể tích khối đa diện</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Khối lăng trụ:</strong> \\(V = S_{\\text{đáy}} \\cdot h\\)</li>
      <li><strong>Khối chóp:</strong> \\(V = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h\\)</li>
      <li><strong>Khối chóp cụt đều:</strong> \\(V = \\dfrac{1}{3} h\\left(S + \\sqrt{SS'} + S'\\right)\\)</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính thể tích khối chóp \\(S.ABCD\\) có đáy hình vuông cạnh \\(a\\) và đường cao \\(SA = 3a\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ V = \\frac{1}{3} \\cdot a^2 \\cdot 3a = a^3. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính thể tích khối lăng trụ đứng tam giác đều có cạnh đáy bằng \\(2a\\) và cạnh bên bằng \\(3a\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(S_{\\text{đáy}} = \\dfrac{(2a)^2\\sqrt{3}}{4} = a^2\\sqrt{3} \\Rightarrow V = a^2\\sqrt{3} \\cdot 3a = 3a^3\\sqrt{3}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c7-review",
        title: "Bài tập cuối chương VII",
        theory: `<section class="math-section">
  <h3>Tổng kết Quan hệ vuông góc &amp; Thể tích</h3>
  <p>Tóm tắt quy trình tính góc, khoảng cách từ chân đường cao và vận dụng công thức thể tích để tính ngược khoảng cách \\(d = \\dfrac{3V}{S}\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc với \\(OA = a, OB = b, OC = c\\). Tính thể tích \\(V\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ V = \\frac{1}{6}abc. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương VII</h4>
    <p>Cho tứ diện \\(OABC\\) vuông tại \\(O\\) với \\(OA = OB = OC = 2\\). Tính khoảng cách từ \\(O\\) đến mặt phẳng \\((ABC)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\dfrac{1}{d^2} = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2} = \\dfrac{3}{4} \\Rightarrow d = \\dfrac{2\\sqrt{3}}{3}\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-c8",
    title: "Chương VIII. Các quy tắc tính xác suất",
    lessons: [
      {
        id: "g11-c8-l28",
        title: "Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập",
        theory: `<section class="math-section">
  <h3>Các khái niệm cơ bản</h3>
  <ul>
    <li><strong>Biến cố hợp \\(A \\cup B\\):</strong> "Ít nhất một trong hai biến cố \\(A, B\\) xảy ra".</li>
    <li><strong>Biến cố giao \\(A \\cap B\\) (hay \\(AB\\)):</strong> "Cả \\(A\\) và \\(B\\) cùng xảy ra".</li>
    <li><strong>Xung khắc:</strong> \\(A \\cap B = \\varnothing\\).</li>
    <li><strong>Độc lập:</strong> Việc xảy ra hay không của biến cố này không ảnh hưởng xác suất xảy ra của biến cố kia.</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Gieo một con xúc xắc. Xét \\(A\\): "Số chấm chẵn" và \\(B\\): "Số chấm chia hết cho 3". Tìm \\(A \\cap B\\) và \\(A \\cup B\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(A = \\{2; 4; 6\\},\\; B = \\{3; 6\\} \\Rightarrow A \\cap B = \\{6\\}\\) và \\(A \\cup B = \\{2; 3; 4; 6\\}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Hai biến cố \\(A\\) và \\(B\\) ở Ví dụ 1 có độc lập không?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(P(A) = \\dfrac{1}{2},\\; P(B) = \\dfrac{1}{3},\\; P(AB) = \\dfrac{1}{6} = P(A)\\cdot P(B)\\). Vậy \\(A\\) và \\(B\\) <strong>độc lập</strong>.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c8-l29",
        title: "Bài 29. Công thức cộng xác suất",
        theory: `<section class="math-section">
  <h3>Công thức cộng xác suất</h3>
  <div class="formula-box">
    \\[ P(A \\cup B) = P(A) + P(B) - P(A \\cap B) \\]
    \\[ \\text{Nếu } A, B \\text{ xung khắc: } P(A \\cup B) = P(A) + P(B) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho \\(P(A) = 0{,}5,\\; P(B) = 0{,}4,\\; P(A \\cap B) = 0{,}2\\). Tính \\(P(A \\cup B)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ P(A \\cup B) = 0{,}5 + 0{,}4 - 0{,}2 = 0{,}7. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Chọn ngẫu nhiên 1 số từ \\(1\\) đến \\(20\\). Tính xác suất số đó chia hết cho \\(2\\) hoặc chia hết cho \\(5\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(P(A) = \\dfrac{10}{20},\\; P(B) = \\dfrac{4}{20},\\; P(A \\cap B) = \\dfrac{2}{20} \\Rightarrow P(A \\cup B) = \\dfrac{12}{20} = \\dfrac{3}{5}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c8-l30",
        title: "Bài 30. Công thức nhân xác suất cho hai biến cố độc lập",
        theory: `<section class="math-section">
  <h3>Công thức nhân xác suất</h3>
  <div class="formula-box">
    \\[ A, B \\text{ độc lập} \\implies P(AB) = P(A)\\cdot P(B) \\]
  </div>
  <p>Nếu \\(A, B\\) độc lập thì các cặp \\((A, \\overline{B}), (\\overline{A}, B), (\\overline{A}, \\overline{B})\\) cũng độc lập.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Hai xạ thủ bắn độc lập vào bia với xác suất trúng lần lượt là \\(0{,}7\\) và \\(0{,}8\\). Tính xác suất để ít nhất một người bắn trúng.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Xác suất cả hai cùng trượt: \\(0{,}3 \\cdot 0{,}2 = 0{,}06\\). Vậy xác suất có ít nhất một người trúng là \\(1 - 0{,}06 = 0{,}94\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Với dữ kiện Ví dụ 1, tính xác suất để có đúng một người bắn trúng bia.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(P = 0{,}7 \\cdot 0{,}2 + 0{,}3 \\cdot 0{,}8 = 0{,}14 + 0{,}24 = 0{,}38\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c8-review",
        title: "Bài tập cuối chương VIII",
        theory: `<section class="math-section">
  <h3>Tổng kết Quy tắc tính xác suất</h3>
  <p>Kết hợp công thức cộng, công thức nhân và biến cố đối để giải các bài toán thực tế về độ tin cậy hệ thống mạch điện, bắn bia, rút thẻ.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Cho \\(A, B\\) độc lập với \\(P(A) = 0{,}4,\\; P(B) = 0{,}5\\). Tính \\(P(A \\cup B)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(P(AB) = 0{,}4 \\cdot 0{,}5 = 0{,}2 \\Rightarrow P(A \\cup B) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương VIII</h4>
    <p>Một bệnh nhân dùng 2 loại thuốc độc lập có xác suất khỏi bệnh tương ứng là \\(0{,}6\\) và \\(0{,}7\\). Tính xác suất ít nhất một thuốc có hiệu quả.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(P = 1 - (1 - 0{,}6)(1 - 0{,}7) = 1 - 0{,}12 = 0{,}88\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-c9",
    title: "Chương IX. Đạo hàm",
    lessons: [
      {
        id: "g11-c9-l31",
        title: "Bài 31. Định nghĩa và ý nghĩa của đạo hàm",
        theory: `<section class="math-section">
  <h3>1. Định nghĩa đạo hàm tại \\(x_0\\)</h3>
  <div class="formula-box">
    \\[ f'(x_0) = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} \\]
  </div>
  <h3>2. Ý nghĩa hình học và vật lí</h3>
  <div class="formula-box">
    <p><strong>Phương trình tiếp tuyến tại \\(M_0(x_0; y_0)\\):</strong> \\(y = f'(x_0)(x - x_0) + y_0\\)</p>
    <p><strong>Vận tốc tức thời:</strong> \\(v(t) = s'(t)\\)</p>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Viết phương trình tiếp tuyến của đồ thị \\(y = x^3 - 3x + 1\\) tại điểm có hoành độ \\(x_0 = 2\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(y' = 3x^2 - 3 \\Rightarrow y'(2) = 9\\), \\(y(2) = 3\\). Phương trình tiếp tuyến: \\(y = 9(x - 2) + 3 = 9x - 15\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Một vật chuyển động theo quy luật \\(s(t) = t^2 + 3t\\) (m). Tính vận tốc tức thời tại thời điểm \\(t = 4\\text{ s}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(v(t) = s'(t) = 2t + 3 \\Rightarrow v(4) = 11\\text{ m/s}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c9-l32",
        title: "Bài 32. Các quy tắc tính đạo hàm",
        theory: `<section class="math-section">
  <h3>1. Bảng đạo hàm cơ bản</h3>
  <table>
    <thead>
      <tr><th>Hàm số \\(y\\)</th><th>Đạo hàm \\(y'\\)</th><th>Hàm hợp \\(u = u(x)\\)</th></tr>
    </thead>
    <tbody>
      <tr><td>\\(x^n\\)</td><td>\\(nx^{n-1}\\)</td><td>\\((u^n)' = nu^{n-1}u'\\)</td></tr>
      <tr><td>\\(\\sin x\\)</td><td>\\(\\cos x\\)</td><td>\\((\\sin u)' = u'\\cos u\\)</td></tr>
      <tr><td>\\(\\cos x\\)</td><td>\\(-\\sin x\\)</td><td>\\((\\cos u)' = -u'\\sin u\\)</td></tr>
      <tr><td>\\(e^x\\)</td><td>\\(e^x\\)</td><td>\\((e^u)' = u'e^u\\)</td></tr>
      <tr><td>\\(\\ln x\\)</td><td>\\(\\dfrac{1}{x}\\)</td><td>\\((\\ln u)' = \\dfrac{u'}{u}\\)</td></tr>
    </tbody>
  </table>
  <h3>2. Quy tắc tính đạo hàm</h3>
  <div class="formula-box">
    \\[ (uv)' = u'v + uv', \\quad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính đạo hàm của hàm số \\(y = \\dfrac{2x + 1}{x - 1}\\) và \\(y = e^{2x}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>1. \\(y' = \\dfrac{2(-1) - 1(1)}{(x - 1)^2} = \\dfrac{-3}{(x - 1)^2}\\). &nbsp; 2. \\((e^{2x})' = 2e^{2x}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tính đạo hàm của hàm số \\(y = \\ln(x^2 + 1)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(y' = \\dfrac{(x^2 + 1)'}{x^2 + 1} = \\dfrac{2x}{x^2 + 1}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c9-l33",
        title: "Bài 33. Đạo hàm cấp hai",
        theory: `<section class="math-section">
  <h3>Đạo hàm cấp hai và gia tốc tức thời</h3>
  <div class="formula-box">
    \\[ f''(x) = \\big(f'(x)\\big)', \\quad a(t) = v'(t) = s''(t) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính đạo hàm cấp hai của hàm số \\(y = \\sin 2x\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(y' = 2\\cos 2x \\Rightarrow y'' = -4\\sin 2x\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Một chất điểm chuyển động theo phương trình \\(s(t) = t^3 - 3t^2 + 2t\\). Tính gia tốc tại \\(t = 2\\text{ s}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(v(t) = 3t^2 - 6t + 2 \\Rightarrow a(t) = 6t - 6 \\Rightarrow a(2) = 6\\text{ m/s}^2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-c9-review",
        title: "Bài tập cuối chương IX",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương IX</h3>
  <p>Thành thạo đạo hàm hàm hợp, tiếp tuyến song song/vuông góc với đường thẳng cho trước và ứng dụng đạo hàm cấp hai trong cơ học.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Giải bất phương trình \\(f'(x) > 0\\) biết \\(f(x) = x^3 - 3x^2\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(f'(x) = 3x^2 - 6x > 0 \\Leftrightarrow x < 0\\) hoặc \\(x > 2\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương IX</h4>
    <p>Tính đạo hàm của \\(y = x\\cdot e^x\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(y' = e^x + x e^x = (x + 1)e^x\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g11-hdtn-2",
    title: "Hoạt động thực hành trải nghiệm (Tập 2) & Ôn tập cuối năm",
    lessons: [
      {
        id: "g11-hdtn-2-l1",
        title: "Một vài mô hình toán học sử dụng hàm số mũ và hàm số lôgarit",
        theory: `<section class="math-section">
  <h3>Mô hình tăng trưởng mũ và phân rã phóng xạ</h3>
  <div class="formula-box">
    \\[ N(t) = N_0 e^{kt}, \\quad m(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{\\frac{t}{T}} \\]
  </div>
  <p>Ứng dụng trong định tuổi cổ vật bằng cacbon-14, độ lớn động đất (thang Richter), cường độ âm (đề-xi-ben).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ phân rã phóng xạ</h4>
    <p>Một chất phóng xạ có chu kì bán rã \\(T = 10\\) ngày, khối lượng ban đầu \\(m_0 = 80\\text{ g}\\). Sau \\(30\\) ngày còn lại bao nhiêu gam?</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ m(30) = 80 \\cdot \\left(\\frac{1}{2}\\right)^{\\frac{30}{10}} = 80 \\cdot \\frac{1}{8} = 10\\text{ g.} \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập thực hành</h4>
    <p>Dung dịch có nồng độ \\([\\text{H}^+] = 10^{-4}\\text{ mol/l}\\). Tính độ pH của dung dịch.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\text{pH} = -\\log(10^{-4}) = 4\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-hdtn-2-l2",
        title: "Hoạt động thực hành trải nghiệm Hình học",
        theory: `<section class="math-section">
  <h3>Thiết kế mô hình &amp; Đo góc, khoảng cách trong không gian</h3>
  <p>Vận dụng quan hệ song song, vuông góc, thể tích khối chóp – lăng trụ và phần mềm GeoGebra 3D để dựng mô hình kiến trúc thực tế.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thiết kế mái nhà hình chóp tứ giác đều</h4>
    <p>Mái chóp tứ giác đều đáy vuông cạnh \\(6\\text{ m}\\), chiều cao \\(4\\text{ m}\\). Tính thể tích không gian phần mái.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ V = \\frac{1}{3} \\cdot 6^2 \\cdot 4 = 48\\text{ m}^3. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập trải nghiệm</h4>
    <p>Tính diện tích xung quanh của phần mái hình chóp tứ giác đều ở ví dụ trên.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Trung đoạn \\(d = \\sqrt{4^2 + 3^2} = 5\\text{ m} \\Rightarrow S_{\\text{xq}} = 4 \\cdot \\dfrac{1}{2} \\cdot 6 \\cdot 5 = 60\\text{ m}^2\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g11-final-review",
        title: "Bài tập ôn tập cuối năm",
        theory: `<section class="math-section">
  <h3>Trọng tâm ôn tập cuối năm Toán 11</h3>
  <ul>
    <li><strong>Giải tích:</strong> Lượng giác, Dãy số – CSC – CSN, Giới hạn &amp; Liên tục, Mũ – Lôgarit, Đạo hàm.</li>
    <li><strong>Hình học không gian:</strong> Quan hệ song song, Quan hệ vuông góc, Góc, Khoảng cách và Thể tích.</li>
    <li><strong>Thống kê &amp; Xác suất:</strong> Mẫu số liệu ghép nhóm và Quy tắc cộng, nhân xác suất.</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp cuối năm</h4>
    <p>Viết phương trình tiếp tuyến của đồ thị \\(y = \\dfrac{x + 1}{x - 1}\\) tại điểm có hoành độ \\(x_0 = 2\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(y' = \\dfrac{-2}{(x - 1)^2} \\Rightarrow y'(2) = -2\\), \\(y(2) = 3\\). Tiếp tuyến: \\(y = -2(x - 2) + 3 = -2x + 7\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập tổng hợp</h4>
    <p>Giải phương trình \\(2^{x + 1} = 16\\) và tính \\(\\lim_{x \\to 3} \\dfrac{x^2 - 9}{x - 3}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>1. \\(x + 1 = 4 \\Rightarrow x = 3\\). &nbsp; 2. \\(\\lim_{x \\to 3}(x + 3) = 6\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  }
];
