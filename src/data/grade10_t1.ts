import { Chapter } from "../types";

export const GRADE_10_TAP_1_CHAPTERS: Chapter[] = [
  {
    id: "g10-c1",
    title: "Chương I. Mệnh đề và Tập hợp",
    lessons: [
      {
        id: "g10-c1-l1",
        title: "Bài 1. Mệnh đề",
        theory: `<section class="math-section">
  <h3>1. Mệnh đề và mệnh đề chứa biến</h3>
  <p><strong>Mệnh đề toán học</strong> là câu khẳng định có tính đúng hoặc sai xác định, không thể vừa đúng vừa sai.</p>
  <p><strong>Mệnh đề chứa biến</strong> là câu khẳng định chứa biến (ví dụ \\(P(x)\\)), trở thành mệnh đề khi thay biến bằng giá trị cụ thể.</p>
  <h3>2. Mệnh đề phủ định, kéo theo, tương đương</h3>
  <ul>
    <li><strong>Phủ định \\(\\overline{P}\\):</strong> Đúng khi \\(P\\) sai và sai khi \\(P\\) đúng.</li>
    <li><strong>Kéo theo \\(P \\Rightarrow Q\\):</strong> Chỉ sai khi \\(P\\) đúng và \\(Q\\) sai. Mệnh đề đảo là \\(Q \\Rightarrow P\\).</li>
    <li><strong>Tương đương \\(P \\Leftrightarrow Q\\):</strong> Đúng khi cả \\(P \\Rightarrow Q\\) và \\(Q \\Rightarrow P\\) cùng đúng.</li>
  </ul>
  <h3>3. Kí hiệu \\(\\forall\\) và \\(\\exists\\)</h3>
  <div class="formula-box">
    \\[ \\overline{\\forall x \\in X,\\, P(x)} \\equiv \\exists x \\in X,\\, \\overline{P(x)} \\]
    \\[ \\overline{\\exists x \\in X,\\, P(x)} \\equiv \\forall x \\in X,\\, \\overline{P(x)} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1 (SGK Toán 10 – Tập 1)</h4>
    <p>Xét tính đúng sai và lập mệnh đề phủ định của \\(P\\): "\\(\\forall x \\in \\mathbb{R},\\, x^2 + 1 > 0\\)" và \\(Q\\): "\\(\\exists n \\in \\mathbb{N},\\, n^2 = 2\\)".</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>1. \\(P\\) <strong>đúng</strong> vì \\(x^2 \\ge 0 \\Rightarrow x^2 + 1 \\ge 1 > 0\\). Phủ định: \\(\\overline{P}\\): "\\(\\exists x \\in \\mathbb{R},\\, x^2 + 1 \\le 0\\)".</p>
      <p>2. \\(Q\\) <strong>sai</strong> vì \\(\\pm\\sqrt{2} \\notin \\mathbb{N}\\). Phủ định: \\(\\overline{Q}\\): "\\(\\forall n \\in \\mathbb{N},\\, n^2 \\neq 2\\)".</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Phát biểu mệnh đề đảo của mệnh đề: <em>"Nếu một số tự nhiên chia hết cho \\(6\\) thì nó chia hết cho \\(3\\)"</em> và xét tính đúng sai.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Mệnh đề đảo: <em>"Nếu một số tự nhiên chia hết cho \\(3\\) thì nó chia hết cho \\(6\\)"</em> — <strong>sai</strong> (phản ví dụ: số \\(9\\)).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c1-l2",
        title: "Bài 2. Tập hợp và các phép toán trên tập hợp",
        theory: `<section class="math-section">
  <h3>1. Tập hợp con và hai tập hợp bằng nhau</h3>
  <ul>
    <li>\\(A \\subset B \\Leftrightarrow (\\forall x,\\, x \\in A \\Rightarrow x \\in B)\\).</li>
    <li>\\(A = B \\Leftrightarrow (A \\subset B \\text{ và } B \\subset A)\\). Tập có \\(n\\) phần tử có \\(2^n\\) tập con.</li>
  </ul>
  <h3>2. Các tập con thường dùng của \\(\\mathbb{R}\\)</h3>
  <p>Khoảng \\((a; b)\\), đoạn \\([a; b]\\), nửa khoảng \\([a; b)\\), \\((a; b]\\), \\((-\\infty; a)\\), \\([a; +\\infty)\\).</p>
  <h3>3. Các phép toán trên tập hợp</h3>
  <div class="formula-box">
    \\[ A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}, \\quad A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\} \\]
    \\[ A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}, \\quad C_E A = E \\setminus A \\;(A \\subset E) \\]
    \\[ n(A \\cup B) = n(A) + n(B) - n(A \\cap B) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho \\(A = [-2; 5)\\) và \\(B = (1; 7]\\). Tìm \\(A \\cap B\\), \\(A \\cup B\\), \\(A \\setminus B\\), \\(C_{\\mathbb{R}} A\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <ul>
        <li>\\(A \\cap B = (1; 5)\\); \\(A \\cup B = [-2; 7]\\).</li>
        <li>\\(A \\setminus B = [-2; 1]\\); \\(C_{\\mathbb{R}} A = (-\\infty; -2) \\cup [5; +\\infty)\\).</li>
      </ul>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Lớp 10A có \\(45\\) học sinh: \\(25\\) em thích Toán, \\(20\\) em thích Văn, \\(10\\) em không thích cả hai môn. Hỏi có bao nhiêu em thích cả hai môn?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(n(T \\cup V) = 45 - 10 = 35 \\Rightarrow n(T \\cap V) = 25 + 20 - 35 = 10\\) học sinh.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c1-review",
        title: "Bài tập cuối chương I",
        theory: `<section class="math-section">
  <h3>Hệ thống hóa kiến thức Chương I</h3>
  <ul>
    <li>Phân biệt mệnh đề, mệnh đề chứa biến, mệnh đề phủ định, kéo theo, tương đương và điều kiện cần – đủ.</li>
    <li>Thành thạo biểu diễn khoảng, đoạn trên trục số để tìm giao, hợp, hiệu, phần bù và giải bài toán đếm bằng biểu đồ Ven.</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Tìm tham số \\(m\\) để \\(A \\cap B \\neq \\varnothing\\) với \\(A = (-\\infty; m)\\) và \\(B = [2; 5]\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Để \\(A \\cap B \\neq \\varnothing\\) thì đầu mút phải \\(m\\) của \\(A\\) phải lớn hơn đầu mút trái \\(2\\) của \\(B\\), tức là \\(m > 2\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương I</h4>
    <p>Cho \\(A = \\{x \\in \\mathbb{Z} \\mid |x| \\le 2\\}\\) và \\(B = \\{x \\in \\mathbb{R} \\mid x^2 - 3x + 2 = 0\\}\\). Liệt kê các phần tử của \\(A \\cup B\\) và \\(A \\setminus B\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(A = \\{-2; -1; 0; 1; 2\\}\\), \\(B = \\{1; 2\\}\\). Vậy \\(A \\cup B = A\\) và \\(A \\setminus B = \\{-2; -1; 0\\}\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-c2",
    title: "Chương II. Bất phương trình và Hệ bất phương trình bậc nhất hai ẩn",
    lessons: [
      {
        id: "g10-c2-l3",
        title: "Bài 3. Bất phương trình bậc nhất hai ẩn",
        theory: `<section class="math-section">
  <h3>1. Định nghĩa</h3>
  <div class="formula-box">
    \\[ ax + by < c \\quad (\\text{hoặc } \\le,\\; >,\\; \\ge) \\quad \\text{với } a^2 + b^2 \\neq 0 \\]
  </div>
  <h3>2. Cách biểu diễn miền nghiệm</h3>
  <ol>
    <li>Vẽ đường thẳng \\(d: ax + by = c\\).</li>
    <li>Lấy điểm thử \\(M_0(x_0; y_0) \\notin d\\) (thường chọn \\(O(0;0)\\) nếu \\(c \\neq 0\\)).</li>
    <li>Nếu \\(ax_0 + by_0\\) thỏa bất phương trình thì nửa mặt phẳng chứa \\(M_0\\) là miền nghiệm; ngược lại là nửa mặt phẳng còn lại.</li>
  </ol>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Kiểm tra các cặp số \\((1; 1)\\) và \\((3; 0)\\) có là nghiệm của bất phương trình \\(2x - y \\le 3\\) không.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Với \\((1; 1)\\): \\(2(1) - 1 = 1 \\le 3\\) (là nghiệm). Với \\((3; 0)\\): \\(2(3) - 0 = 6 > 3\\) (không là nghiệm).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cặp số nào sau đây là nghiệm của bất phương trình \\(2x - 3y > 5\\)?</p>
    <p>A. \\((1; -1)\\) &nbsp;&nbsp; B. \\((2; 0)\\) &nbsp;&nbsp; C. \\((5; 1)\\) &nbsp;&nbsp; D. \\((1; 0)\\)</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p><strong>Đáp án đúng: C.</strong> Thay \\((5; 1)\\): \\(2(5) - 3(1) = 7 > 5\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c2-l4",
        title: "Bài 4. Hệ bất phương trình bậc nhất hai ẩn",
        theory: `<section class="math-section">
  <h3>1. Miền nghiệm của hệ</h3>
  <p>Miền nghiệm của hệ bất phương trình bậc nhất hai ẩn là <strong>giao các miền nghiệm</strong> của từng bất phương trình trong hệ.</p>
  <h3>2. Bài toán tìm GTLN, GTNN</h3>
  <div class="formula-box">
    <p>Biểu thức bậc nhất \\(F(x; y) = px + qy\\) đạt giá trị lớn nhất hoặc nhỏ nhất trên miền đa giác lồi tại một trong các <strong>đỉnh của miền đa giác nghiệm</strong>.</p>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm giá trị lớn nhất của \\(F(x; y) = 3x + 2y\\) trên miền nghiệm của hệ \\(\\begin{cases} x \\ge 0,\\; y \\ge 0 \\\\ x + y \\le 4 \\\\ x + 2y \\le 6 \\end{cases}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Miền nghiệm là tứ giác lồi với 4 đỉnh: \\(O(0;0)\\), \\(A(4;0)\\), \\(B(2;2)\\), \\(C(0;3)\\).</p>
      <p>Tính giá trị: \\(F(O) = 0, F(A) = 12, F(B) = 10, F(C) = 6\\). Vậy \\(\\max F = 12\\) tại \\((4; 0)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm giá trị nhỏ nhất của \\(F(x; y) = x + 3y\\) trên miền tam giác có các đỉnh \\(A(1; 1), B(4; 1), C(1; 5)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(F(A) = 4, F(B) = 7, F(C) = 16 \\Rightarrow \\min F = 4\\) tại \\((1; 1)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c2-review",
        title: "Bài tập cuối chương II",
        theory: `<section class="math-section">
  <h3>Quy trình giải bài toán thực tế (tối ưu tuyến tính)</h3>
  <ol>
    <li>Đặt ẩn \\(x, y\\) kèm điều kiện không âm.</li>
    <li>Lập hệ bất phương trình ràng buộc và hàm mục tiêu \\(F(x; y)\\).</li>
    <li>Xác định tọa độ các đỉnh miền nghiệm và so sánh giá trị \\(F\\) tại các đỉnh.</li>
  </ol>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực tế</h4>
    <p>Một xưởng sản xuất \\(x\\) sản phẩm A (lãi 2 triệu/sp) và \\(y\\) sản phẩm B (lãi 3 triệu/sp) thỏa \\(x \\ge 0, y \\ge 0, x + y \\le 10, x \\le 6\\). Tìm lợi nhuận lớn nhất.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Các đỉnh miền nghiệm: \\((0;0), (6;0), (6;4), (0;10)\\). Hàm lợi nhuận \\(L = 2x + 3y\\) đạt lớn nhất bằng \\(30\\) triệu tại \\((0; 10)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương II</h4>
    <p>Xác định tọa độ giao điểm của hai đường thẳng \\(x + 2y = 8\\) và \\(2x + y = 7\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Giải hệ phương trình ta được giao điểm \\(M(2; 3)\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-c3",
    title: "Chương III. Hệ thức lượng trong tam giác",
    lessons: [
      {
        id: "g10-c3-l5",
        title: "Bài 5. Giá trị lượng giác của một góc từ 0° đến 180°",
        theory: `<section class="math-section">
  <h3>1. Định nghĩa trên nửa đường tròn đơn vị</h3>
  <p>Với điểm \\(M(x_0; y_0)\\) trên nửa đường tròn đơn vị sao cho \\(\\widehat{xOM} = \\alpha\\; (0^\\circ \\le \\alpha \\le 180^\\circ)\\):</p>
  <div class="formula-box">
    \\[ \\sin\\alpha = y_0, \\quad \\cos\\alpha = x_0, \\quad \\tan\\alpha = \\frac{y_0}{x_0} \\;(\\alpha \\neq 90^\\circ), \\quad \\cot\\alpha = \\frac{x_0}{y_0} \\;(\\alpha \\neq 0^\\circ, 180^\\circ) \\]
  </div>
  <h3>2. Hai góc bù nhau và phụ nhau</h3>
  <div class="formula-box">
    \\[ \\sin(180^\\circ - \\alpha) = \\sin\\alpha, \\quad \\cos(180^\\circ - \\alpha) = -\\cos\\alpha \\]
    \\[ \\tan(180^\\circ - \\alpha) = -\\tan\\alpha, \\quad \\sin^2\\alpha + \\cos^2\\alpha = 1 \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính giá trị biểu thức \\(A = \\sin 120^\\circ + \\cos 150^\\circ - \\tan 135^\\circ\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ A = \\sin 60^\\circ - \\cos 30^\\circ - (-\\tan 45^\\circ) = \\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{3}}{2} + 1 = 1. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho góc tù \\(\\alpha\\) có \\(\\sin\\alpha = \\dfrac{4}{5}\\). Tính \\(\\cos\\alpha\\) và \\(\\tan\\alpha\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Vì \\(90^\\circ < \\alpha < 180^\\circ\\) nên \\(\\cos\\alpha = -\\sqrt{1 - \\frac{16}{25}} = -\\dfrac{3}{5}\\), suy ra \\(\\tan\\alpha = -\\dfrac{4}{3}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c3-l6",
        title: "Bài 6. Hệ thức lượng trong tam giác",
        theory: `<section class="math-section">
  <h3>1. Định lí Côsin và Định lí Sin</h3>
  <div class="formula-box">
    \\[ a^2 = b^2 + c^2 - 2bc\\cos A \\implies \\cos A = \\frac{b^2 + c^2 - a^2}{2bc} \\]
    \\[ \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R \\]
  </div>
  <h3>2. Công thức tính diện tích tam giác</h3>
  <div class="formula-box">
    \\[ S = \\frac{1}{2}ab\\sin C = \\frac{abc}{4R} = p\\cdot r = \\sqrt{p(p-a)(p-b)(p-c)} \\quad \\left(p = \\frac{a+b+c}{2}\\right) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1 (SGK Toán 10)</h4>
    <p>Cho tam giác \\(ABC\\) có \\(a = 7, b = 8, c = 5\\). Tính góc \\(A\\), diện tích \\(S\\) và bán kính \\(R\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\cos A = \\dfrac{64 + 25 - 49}{2 \\cdot 8 \\cdot 5} = \\dfrac{1}{2} \\Rightarrow A = 60^\\circ\\).</p>
      <p>\\(S = \\dfrac{1}{2} \\cdot 8 \\cdot 5 \\cdot \\sin 60^\\circ = 10\\sqrt{3}\\); \\(R = \\dfrac{a}{2\\sin A} = \\dfrac{7\\sqrt{3}}{3}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho tam giác \\(ABC\\) có \\(b = 6, c = 10, \\widehat{A} = 120^\\circ\\). Tính độ dài cạnh \\(a\\) và diện tích \\(S\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(a^2 = 36 + 100 - 120\\left(-\\dfrac{1}{2}\\right) = 196 \\Rightarrow a = 14\\); \\(S = 15\\sqrt{3}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c3-review",
        title: "Bài tập cuối chương III",
        theory: `<section class="math-section">
  <h3>Tổng kết giải tam giác &amp; ứng dụng đo đạc</h3>
  <ul>
    <li>Biết 2 cạnh và góc xen giữa (hoặc 3 cạnh) \\(\\rightarrow\\) dùng <strong>Định lí Côsin</strong>.</li>
    <li>Biết 1 cạnh và 2 góc (hoặc cạnh và góc đối) \\(\\rightarrow\\) dùng <strong>Định lí Sin</strong>.</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ ứng dụng thực tế</h4>
    <p>Để đo khoảng cách giữa hai điểm \\(A, B\\) bị ngăn cách bởi hồ nước, người ta chọn điểm \\(C\\) đo được \\(CA = 50\\text{ m}, CB = 80\\text{ m}, \\widehat{ACB} = 60^\\circ\\). Tính \\(AB\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ AB = \\sqrt{50^2 + 80^2 - 2\\cdot 50\\cdot 80\\cdot \\cos 60^\\circ} = \\sqrt{4900} = 70\\text{ m}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương III</h4>
    <p>Tam giác \\(ABC\\) có \\(a = 13, b = 14, c = 15\\). Tính diện tích \\(S\\) và bán kính đường tròn nội tiếp \\(r\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(p = 21 \\Rightarrow S = \\sqrt{21\\cdot 8\\cdot 7\\cdot 6} = 84\\); \\(r = \\dfrac{S}{p} = 4\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-c4",
    title: "Chương IV. Vectơ",
    lessons: [
      {
        id: "g10-c4-l7",
        title: "Bài 7. Các khái niệm mở đầu",
        theory: `<section class="math-section">
  <h3>Khái niệm vectơ</h3>
  <ul>
    <li><strong>Vectơ</strong> là đoạn thẳng có hướng, kí hiệu \\(\\overrightarrow{AB}\\) (điểm đầu \\(A\\), điểm cuối \\(B\\)).</li>
    <li><strong>Hai vectơ cùng phương:</strong> giá của chúng song song hoặc trùng nhau.</li>
    <li><strong>Hai vectơ bằng nhau (\\(\\vec{a} = \\vec{b}\\)):</strong> cùng hướng và cùng độ dài (\\(|\\vec{a}| = |\\vec{b}|\\)).</li>
    <li><strong>Vectơ-không \\(\\vec{0}\\):</strong> điểm đầu trùng điểm cuối, cùng phương và cùng hướng với mọi vectơ, \\(|\\vec{0}| = 0\\).</li>
  </ul>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho hình bình hành \\(ABCD\\). Chỉ ra các vectơ bằng \\(\\overrightarrow{AB}\\) và ngược hướng với \\(\\overrightarrow{AD}\\) có điểm đầu, điểm cuối là các đỉnh hình bình hành.</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Vectơ bằng \\(\\overrightarrow{AB}\\) là \\(\\overrightarrow{DC}\\). Các vectơ ngược hướng với \\(\\overrightarrow{AD}\\) là \\(\\overrightarrow{DA}\\) và \\(\\overrightarrow{CB}\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Từ \\(4\\) điểm phân biệt \\(A, B, C, D\\) lập được bao nhiêu vectơ khác \\(\\vec{0}\\)?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Có \\(4 \\times 3 = 12\\) vectơ khác \\(\\vec{0}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c4-l8",
        title: "Bài 8. Tổng và hiệu của hai vectơ",
        theory: `<section class="math-section">
  <h3>Các quy tắc cộng, trừ vectơ</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Quy tắc ba điểm:</strong> \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\).</li>
      <li><strong>Quy tắc hình bình hành:</strong> Với hình bình hành \\(ABCD\\), \\(\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}\\).</li>
      <li><strong>Quy tắc hiệu:</strong> \\(\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Rút gọn biểu thức \\(\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{BC} + \\overrightarrow{DA}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ \\vec{u} = (\\overrightarrow{AB} + \\overrightarrow{BC}) + (\\overrightarrow{CD} + \\overrightarrow{DA}) = \\overrightarrow{AC} + \\overrightarrow{CA} = \\vec{0}. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho hình vuông \\(ABCD\\) cạnh \\(a\\). Tính độ dài vectơ \\(\\overrightarrow{AB} + \\overrightarrow{AD}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(|\\overrightarrow{AB} + \\overrightarrow{AD}| = |\\overrightarrow{AC}| = a\\sqrt{2}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c4-l9",
        title: "Bài 9. Tích của một vectơ với một số",
        theory: `<section class="math-section">
  <h3>1. Định nghĩa</h3>
  <p>Vectơ \\(k\\vec{a}\\) cùng hướng với \\(\\vec{a}\\) nếu \\(k > 0\\), ngược hướng nếu \\(k < 0\\), và có độ dài \\(|k\\vec{a}| = |k|\\cdot |\\vec{a}|\\).</p>
  <h3>2. Hệ thức trung điểm và trọng tâm</h3>
  <div class="formula-box">
    <ul>
      <li>\\(I\\) là trung điểm \\(AB \\Leftrightarrow \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0} \\Leftrightarrow \\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}\\).</li>
      <li>\\(G\\) là trọng tâm \\(\\triangle ABC \\Leftrightarrow \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0} \\Leftrightarrow \\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}\\).</li>
      <li>Ba điểm \\(A, B, C\\) thẳng hàng \\(\\Leftrightarrow \\overrightarrow{AB} = k\\overrightarrow{AC}\\).</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho tam giác \\(ABC\\) với trung tuyến \\(AM\\) và trọng tâm \\(G\\). Biểu diễn \\(\\overrightarrow{AG}\\) theo \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{AC}\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ \\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AM} = \\frac{2}{3} \\cdot \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC}) = \\frac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC}). \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho điểm \\(M\\) thuộc đoạn \\(AB\\) sao cho \\(AM = 2MB\\). Biểu diễn \\(\\overrightarrow{OM}\\) theo \\(\\overrightarrow{OA}\\) và \\(\\overrightarrow{OB}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\overrightarrow{AM} = 2\\overrightarrow{MB} \\Leftrightarrow \\overrightarrow{OM} - \\overrightarrow{OA} = 2(\\overrightarrow{OB} - \\overrightarrow{OM}) \\Rightarrow \\overrightarrow{OM} = \\dfrac{1}{3}\\overrightarrow{OA} + \\dfrac{2}{3}\\overrightarrow{OB}\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c4-l10",
        title: "Bài 10. Vectơ trong mặt phẳng toạ độ",
        theory: `<section class="math-section">
  <h3>Biểu thức tọa độ trong \\(Oxy\\)</h3>
  <p>Cho \\(\\vec{u} = (x_1; y_1)\\), \\(\\vec{v} = (x_2; y_2)\\), \\(A(x_A; y_A)\\), \\(B(x_B; y_B)\\):</p>
  <div class="formula-box">
    \\[ \\vec{u} \\pm \\vec{v} = (x_1 \\pm x_2;\\; y_1 \\pm y_2), \\quad k\\vec{u} = (kx_1;\\; ky_1) \\]
    \\[ \\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A), \\quad AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} \\]
    \\[ \\text{Trung điểm } I\\left(\\frac{x_A+x_B}{2};\\; \\frac{y_A+y_B}{2}\\right), \\quad \\text{Trọng tâm } G\\left(\\frac{x_A+x_B+x_C}{3};\\; \\frac{y_A+y_B+y_C}{3}\\right) \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Cho \\(A(1; 2), B(4; -2), C(1; 6)\\). Tìm tọa độ \\(\\overrightarrow{AB}\\), độ dài \\(AB\\) và trọng tâm \\(G\\) của \\(\\triangle ABC\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\overrightarrow{AB} = (3; -4) \\Rightarrow AB = \\sqrt{3^2 + (-4)^2} = 5\\).</p>
      <p>Trọng tâm \\(G\\left(\\dfrac{1+4+1}{3}; \\dfrac{2-2+6}{3}\\right) = (2; 2)\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm tọa độ điểm \\(D\\) để \\(ABCD\\) là hình bình hành với \\(A(1; 3), B(2; 0), C(5; 1)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\overrightarrow{AB} = \\overrightarrow{DC} \\Leftrightarrow (1; -3) = (5 - x_D; 1 - y_D) \\Rightarrow D(4; 4)\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c4-l11",
        title: "Bài 11. Tích vô hướng của hai vectơ",
        theory: `<section class="math-section">
  <h3>1. Định nghĩa và biểu thức tọa độ</h3>
  <div class="formula-box">
    \\[ \\vec{u} \\cdot \\vec{v} = |\\vec{u}|\\cdot|\\vec{v}|\\cdot\\cos(\\vec{u}, \\vec{v}) \\]
    \\[ \\vec{u} = (x_1; y_1),\\; \\vec{v} = (x_2; y_2) \\implies \\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 \\]
  </div>
  <h3>2. Ứng dụng</h3>
  <div class="formula-box">
    \\[ \\vec{u} \\perp \\vec{v} \\Leftrightarrow x_1 x_2 + y_1 y_2 = 0 \\]
    \\[ \\cos(\\vec{u}, \\vec{v}) = \\frac{x_1 x_2 + y_1 y_2}{\\sqrt{x_1^2 + y_1^2}\\cdot\\sqrt{x_2^2 + y_2^2}} \\]
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính góc giữa hai vectơ \\(\\vec{a} = (1; 2)\\) và \\(\\vec{b} = (-3; 1)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ \\cos(\\vec{a}, \\vec{b}) = \\frac{1(-3) + 2(1)}{\\sqrt{5}\\cdot\\sqrt{10}} = \\frac{-1}{5\\sqrt{2}} = -\\frac{\\sqrt{2}}{10} \\Rightarrow (\\vec{a}, \\vec{b}) \\approx 98^\\circ 8'. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm \\(m\\) để \\(\\vec{u} = (2; m)\\) vuông góc với \\(\\vec{v} = (3; -6)\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 2(3) + m(-6) = 0 \\Leftrightarrow m = 1\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c4-review",
        title: "Bài tập cuối chương IV",
        theory: `<section class="math-section">
  <h3>Tổng hợp kiến thức Chương IV</h3>
  <p>Kết nối tư duy hình học (quy tắc cộng, trừ, tích với số, trung điểm, trọng tâm) và phương pháp tọa độ trong \\(Oxy\\) để chứng minh thẳng hàng, vuông góc, tính góc và độ dài.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ tổng hợp</h4>
    <p>Chứng minh tam giác \\(ABC\\) vuông tại \\(A\\) với \\(A(1; 1), B(4; 2), C(0; 4)\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\overrightarrow{AB} = (3; 1)\\), \\(\\overrightarrow{AC} = (-1; 3)\\). Ta có \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 3(-1) + 1(3) = 0 \\Rightarrow AB \\perp AC\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương IV</h4>
    <p>Cho \\(\\vec{a} = (2; -1)\\), \\(\\vec{b} = (1; 3)\\). Tính \\((2\\vec{a} - \\vec{b}) \\cdot \\vec{b}\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(2\\vec{a} - \\vec{b} = (3; -5) \\Rightarrow (2\\vec{a} - \\vec{b}) \\cdot \\vec{b} = 3(1) + (-5)(3) = -12\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-c5",
    title: "Chương V. Các số đặc trưng của mẫu số liệu không ghép nhóm",
    lessons: [
      {
        id: "g10-c5-l12",
        title: "Bài 12. Số gần đúng và sai số",
        theory: `<section class="math-section">
  <h3>1. Sai số tuyệt đối và sai số tương đối</h3>
  <p>Nếu \\(a\\) là số gần đúng của số đúng \\(\\overline{a}\\) với độ chính xác \\(d\\):</p>
  <div class="formula-box">
    \\[ \\Delta_a = |\\overline{a} - a| \\le d \\implies a - d \\le \\overline{a} \\le a + d \\]
    \\[ \\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{d}{|a|} \\]
  </div>
  <h3>2. Quy tròn số gần đúng</h3>
  <p>Khi viết \\(\\overline{a} = a \\pm d\\), quy tròn \\(a\\) đến hàng lớn hơn một bậc so với hàng cao nhất của độ chính xác \\(d\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Viết số quy tròn của số gần đúng \\(a = 3{,}14159\\) biết \\(\\overline{a} = 3{,}14159 \\pm 0{,}002\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Hàng cao nhất của \\(d = 0{,}002\\) là hàng phần nghìn, nên quy tròn \\(a\\) đến hàng phần trăm: \\(3{,}14\\).</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Quy tròn số gần đúng \\(a = 15284\\) biết độ chính xác \\(d = 50\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Hàng cao nhất của \\(d\\) là hàng chục \\(\\Rightarrow\\) quy tròn đến hàng trăm được \\(15300\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c5-l13",
        title: "Bài 13. Các số đặc trưng đo xu thế trung tâm",
        theory: `<section class="math-section">
  <h3>Các số đặc trưng đo xu thế trung tâm</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Số trung bình:</strong> \\(\\overline{x} = \\dfrac{x_1 + x_2 + \\dots + x_n}{n}\\).</li>
      <li><strong>Trung vị \\(M_e\\):</strong> Giá trị chính giữa sau khi sắp xếp mẫu số liệu không giảm (nếu \\(n\\) chẵn, lấy trung bình cộng 2 số giữa).</li>
      <li><strong>Tứ phân vị \\(Q_1, Q_2, Q_3\\):</strong> \\(Q_2 = M_e\\); \\(Q_1\\) là trung vị nửa dưới; \\(Q_3\\) là trung vị nửa trên.</li>
      <li><strong>Mốt \\(M_o\\):</strong> Giá trị có tần số lớn nhất trong mẫu.</li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tìm số trung bình, trung vị và tứ phân vị của mẫu số liệu: \\(2; 4; 5; 6; 7; 8; 10\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <ul>
        <li>\\(\\overline{x} = \\dfrac{42}{7} = 6\\).</li>
        <li>\\(Q_2 = M_e = 6\\); nửa dưới \\(\\{2; 4; 5\\} \\Rightarrow Q_1 = 4\\); nửa trên \\(\\{7; 8; 10\\} \\Rightarrow Q_3 = 8\\).</li>
      </ul>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Tìm mốt và trung vị của điểm kiểm tra: \\(6; 7; 7; 8; 8; 8; 9; 10\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Mốt \\(M_o = 8\\) (xuất hiện 3 lần); trung vị \\(M_e = \\dfrac{8 + 8}{2} = 8\\).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c5-l14",
        title: "Bài 14. Các số đặc trưng đo độ phân tán",
        theory: `<section class="math-section">
  <h3>Đo mức độ phân tán của mẫu số liệu</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Khoảng biến thiên:</strong> \\(R = x_{\\max} - x_{\\min}\\).</li>
      <li><strong>Khoảng tứ phân vị:</strong> \\(\\Delta_Q = Q_3 - Q_1\\). Giá trị bất thường nếu \\(x > Q_3 + 1{,}5\\Delta_Q\\) hoặc \\(x < Q_1 - 1{,}5\\Delta_Q\\).</li>
      <li><strong>Phương sai và Độ lệch chuẩn:</strong>
        \\[ s^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\overline{x})^2, \\quad s = \\sqrt{s^2} \\]
      </li>
    </ul>
  </div>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ 1</h4>
    <p>Tính khoảng biến thiên, phương sai và độ lệch chuẩn của mẫu: \\(2; 4; 6; 8\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(R = 8 - 2 = 6\\); \\(\\overline{x} = 5\\).</p>
      \\[ s^2 = \\frac{(-3)^2 + (-1)^2 + 1^2 + 3^2}{4} = \\frac{20}{4} = 5 \\implies s = \\sqrt{5} \\approx 2{,}24. \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập 1</h4>
    <p>Cho mẫu số liệu có \\(Q_1 = 10, Q_3 = 18\\). Giá trị \\(x = 32\\) có phải là giá trị bất thường không?</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(\\Delta_Q = 8 \\Rightarrow Q_3 + 1{,}5\\Delta_Q = 18 + 12 = 30\\). Vì \\(32 > 30\\) nên \\(32\\) là <strong>giá trị bất thường</strong>.</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-c5-review",
        title: "Bài tập cuối chương V",
        theory: `<section class="math-section">
  <h3>Tổng kết Chương V</h3>
  <p>Khi mẫu số liệu có giá trị ngoại lệ (bất thường), ưu tiên dùng <strong>trung vị \\(M_e\\)</strong> và <strong>khoảng tứ phân vị \\(\\Delta_Q\\)</strong> thay cho trung bình \\(\\overline{x}\\) và độ lệch chuẩn \\(s\\).</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ so sánh hai tổ học sinh</h4>
    <p>Hai tổ có điểm trung bình bằng nhau là \\(7{,}5\\); độ lệch chuẩn tổ 1 là \\(0{,}8\\), tổ 2 là \\(1{,}6\\). Tổ nào học đều hơn?</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>Tổ 1 có độ lệch chuẩn nhỏ hơn (\\(0{,}8 < 1{,}6\\)) nên điểm số tập trung quanh trung bình hơn, học đều hơn.</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập ôn tập chương V</h4>
    <p>Tìm \\(Q_1, Q_2, Q_3\\) và \\(\\Delta_Q\\) của mẫu: \\(3; 5; 7; 9; 11; 13; 15; 17\\).</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>\\(Q_2 = 10\\), \\(Q_1 = 6\\), \\(Q_3 = 14 \\Rightarrow \\Delta_Q = 8\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  },
  {
    id: "g10-hdtn-1",
    title: "Hoạt động thực hành trải nghiệm (Tập 1)",
    lessons: [
      {
        id: "g10-hdtn-1-l1",
        title: "Tìm hiểu một số kiến thức về tài chính",
        theory: `<section class="math-section">
  <h3>Lãi đơn và Lãi kép trong tài chính cá nhân</h3>
  <div class="formula-box">
    <ul>
      <li><strong>Lãi đơn:</strong> \\(T_n = A(1 + n \\cdot r)\\)</li>
      <li><strong>Lãi kép:</strong> \\(T_n = A(1 + r)^n\\)</li>
    </ul>
  </div>
  <p>Trong đó \\(A\\) là số tiền gốc ban đầu, \\(r\\) là lãi suất mỗi kì hạn, \\(n\\) là số kì hạn gửi/vay.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ thực tế</h4>
    <p>Gửi tiết kiệm \\(100\\) triệu đồng với lãi suất kép \\(6\\%/\\text{năm}\\). Sau \\(3\\) năm thu được cả gốc lẫn lãi là bao nhiêu?</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      \\[ T_3 = 100(1 + 0{,}06)^3 \\approx 119{,}10 \\text{ triệu đồng.} \\]
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập vận dụng</h4>
    <p>So sánh tiền lãi nhận được sau \\(2\\) năm khi gửi \\(50\\) triệu đồng lãi suất \\(8\\%/\\text{năm}\\) theo hình thức lãi đơn và lãi kép.</p>
    <details>
      <summary>Đáp án &amp; Hướng dẫn giải</summary>
      <p>Lãi đơn: \\(50 \\cdot 2 \\cdot 0{,}08 = 8\\) triệu. Lãi kép: \\(50(1{,}08^2 - 1) = 8{,}32\\) triệu (nhiều hơn \\(320\\,000\\) đồng).</p>
    </details>
  </article>
</section>`
      },
      {
        id: "g10-hdtn-1-l2",
        title: "Mạng xã hội: Lợi và hại",
        theory: `<section class="math-section">
  <h3>Thu thập và phân tích số liệu thống kê thực tế</h3>
  <p>Vận dụng các số đặc trưng Chương V (trung bình \\(\\overline{x}\\), trung vị \\(M_e\\), tứ phân vị \\(Q_1, Q_3\\), biểu đồ cột/tròn) để khảo sát thời lượng sử dụng mạng xã hội của học sinh lớp 10 và đánh giá tác động tích cực, tiêu cực.</p>
</section>`,
        examples: `<section class="math-examples">
  <article class="example-item">
    <h4>Ví dụ phân tích khảo sát</h4>
    <p>Thời gian dùng mạng xã hội (giờ/ngày) của 5 học sinh: \\(1{,}5;\\; 2{,}0;\\; 2{,}5;\\; 3{,}0;\\; 6{,}0\\). Tính \\(\\overline{x}\\) và \\(M_e\\).</p>
    <details open>
      <summary>Lời giải chi tiết</summary>
      <p>\\(\\overline{x} = 3{,}0\\) giờ/ngày; \\(M_e = 2{,}5\\) giờ/ngày. Do giá trị \\(6{,}0\\) khá cao nên trung vị \\(2{,}5\\) phản ánh sát mức phổ biến hơn.</p>
    </details>
  </article>
</section>`,
        exercises: `<section class="math-exercises">
  <article class="exercise-item">
    <h4>Bài tập thực hành</h4>
    <p>Thu thập thời gian tự học và thời gian dùng mạng xã hội trong 1 tuần của 10 bạn cùng lớp, sau đó tính \\(\\overline{x}, M_e, R\\) và nhận xét.</p>
    <details>
      <summary>Gợi ý thực hiện</summary>
      <p>Lập bảng tần số, sắp xếp mẫu không giảm để tìm \\(Q_1, Q_2, Q_3\\) và kiểm tra giá trị bất thường bằng công thức \\(Q_3 + 1{,}5\\Delta_Q\\).</p>
    </details>
  </article>
</section>`
      }
    ]
  }
];
