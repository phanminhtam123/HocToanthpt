import { EnrichmentMap } from "./lessonBuilder";

export const ENRICHMENT_G10_T1: EnrichmentMap = {
  "g10-c1-l1": {
    methods: [
      [
        "Nhận diện mệnh đề và xét tính đúng – sai",
        "Một câu khẳng định có tính đúng hoặc sai xác định (không đồng thời cả hai) là mệnh đề. Câu hỏi, câu cảm thán, câu cầu khiến và mệnh đề chứa biến chưa gán giá trị không phải mệnh đề.",
      ],
      [
        "Lập mệnh đề phủ định và phủ định lượng từ",
        "Thêm/bớt từ \"không\" trước vị ngữ. Với lượng từ: phủ định \\(\\forall x \\in X, P(x)\\) là \\(\\exists x \\in X, \\overline{P(x)}\\); phủ định \\(\\exists x \\in X, P(x)\\) là \\(\\forall x \\in X, \\overline{P(x)}\\).",
      ],
      [
        "Xét mệnh đề kéo theo, mệnh đề đảo và tương đương",
        "\\(P \\Rightarrow Q\\) chỉ sai khi \\(P\\) đúng và \\(Q\\) sai. \\(P \\Leftrightarrow Q\\) đúng khi cả \\(P \\Rightarrow Q\\) và \\(Q \\Rightarrow P\\) đều đúng.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Nhận diện mệnh đề và mệnh đề chứa biến",
        "Trong các câu sau, câu nào là mệnh đề, câu nào là mệnh đề chứa biến?<br/>a) \\(2025\\) chia hết cho \\(5\\).<br/>b) \\(x + 3 > 7\\).<br/>c) Hôm nay trời có mưa không?",
        "a) Là mệnh đề đúng (vì \\(2025\\) tận cùng là \\(5\\)).<br/>b) Là mệnh đề chứa biến \\(x\\).<br/>c) Là câu hỏi nên không phải mệnh đề.",
      ],
      [
        "Ví dụ 3. Lập mệnh đề phủ định chứa lượng từ",
        "Lập mệnh đề phủ định của \\(A: \"\\exists x \\in \\mathbb{R}, x^2 - 4x + 5 = 0\"\\) và xét tính đúng sai của \\(\\overline{A}\\).",
        "\\(\\overline{A}: \"\\forall x \\in \\mathbb{R}, x^2 - 4x + 5 \\neq 0\"\\).<br/>Ta có \\(x^2 - 4x + 5 = (x - 2)^2 + 1 \\ge 1 > 0\\) với mọi \\(x \\in \\mathbb{R}\\), nên \\(\\overline{A}\\) là mệnh đề đúng.",
      ],
      [
        "Ví dụ 4. Điều kiện cần và điều kiện đủ",
        "Phát biểu định lí \"Nếu tứ giác là hình chữ nhật thì hai đường chéo bằng nhau\" bằng thuật ngữ điều kiện cần, điều kiện đủ.",
        "Tứ giác là hình chữ nhật là <em>điều kiện đủ</em> để hai đường chéo bằng nhau. Hai đường chéo bằng nhau là <em>điều kiện cần</em> để tứ giác là hình chữ nhật.",
      ],
      [
        "Ví dụ 5. Mệnh đề tương đương",
        "Xét tính đúng sai của mệnh đề: \"Tam giác \\(ABC\\) cân tại \\(A\\) khi và chỉ khi \\(\\widehat{B} = \\widehat{C}\\\".",
        "Chiều thuận: \\(\\triangle ABC\\) cân tại \\(A \\Rightarrow \\widehat{B} = \\widehat{C}\\) (đúng).<br/>Chiều đảo: \\(\\widehat{B} = \\widehat{C} \\Rightarrow \\triangle ABC\\) cân tại \\(A\\) (đúng).<br/>Vậy mệnh đề tương đương là đúng.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Lập mệnh đề phủ định của \\(P: \"\\forall n \\in \\mathbb{N}, n^2 + 1\\) không chia hết cho \\(4\"\\).",
        "\\(\\overline{P}: \"\\exists n \\in \\mathbb{N}, n^2 + 1\\) chia hết cho \\(4\"\\). (Chú ý: \\(P\\) đúng nên \\(\\overline{P}\\) sai).",
      ],
      [
        "Bài tập 3",
        "Tìm giá trị nguyên dương nhỏ nhất của \\(n\\) để mệnh đề chứa biến \\(Q(n): \"2^n > 10n\"\\) là mệnh đề đúng.",
        "Thử \\(n = 5: 32 < 50\\) (sai); \\(n = 6: 64 > 60\\) (đúng). Vậy \\(n = 6\\).",
      ],
      [
        "Bài tập 4",
        "Xét tính đúng sai của mệnh đề đảo: \"Nếu số tự nhiên \\(n\\) chia hết cho \\(6\\) thì \\(n\\) chia hết cho \\(3\\)\".",
        "Mệnh đề đảo là \"Nếu \\(n\\) chia hết cho \\(3\\) thì \\(n\\) chia hết cho \\(6\\)\" — <strong>sai</strong>, phản ví dụ \\(n = 9\\).",
      ],
      [
        "Bài tập 5",
        "Dùng kí hiệu \\(\\forall, \\exists\\) viết mệnh đề \"Mọi số thực bình phương lên đều không âm\" và lập phủ định của nó.",
        "Mệnh đề: \\(\\forall x \\in \\mathbb{R}, x^2 \\ge 0\\). Phủ định: \\(\\exists x \\in \\mathbb{R}, x^2 < 0\\).",
      ],
    ],
  },

  "g10-c1-l2": {
    methods: [
      [
        "Biểu diễn tập hợp và xác định tập con",
        "Chuyển từ dạng nêu tính chất đặc trưng sang liệt kê phần tử (hoặc khoảng/đoạn trên trục số). Tập có \\(n\\) phần tử có đúng \\(2^n\\) tập con.",
      ],
      [
        "Thực hiện phép toán giao, hợp, hiệu, phần bù trên trục số",
        "Biểu diễn các khoảng/đoạn trên trục số: \\(A \\cap B\\) lấy phần chung, \\(A \\cup B\\) lấy toàn bộ phần được tô, \\(A \\setminus B\\) lấy phần thuộc \\(A\\) nhưng bỏ phần thuộc \\(B\\).",
      ],
      [
        "Bài toán đếm bằng sơ đồ Ven",
        "Áp dụng công thức cộng lực lượng: \\(n(A \\cup B) = n(A) + n(B) - n(A \\cap B)\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Liệt kê phần tử và đếm số tập con",
        "Viết tập \\(A = \\{x \\in \\mathbb{Z} \\mid |x| \\le 2\\}\\) bằng cách liệt kê và tính số tập con của \\(A\\).",
        "\\(A = \\{-2; -1; 0; 1; 2\\}\\) có \\(5\\) phần tử. Số tập con của \\(A\\) là \\(2^5 = 32\\).",
      ],
      [
        "Ví dụ 3. Phép toán trên tập con của \\(\\mathbb{R}\\)",
        "Cho \\(A = (-\\infty; 4]\\) và \\(B = (1; 7)\\). Tìm \\(A \\cap B\\), \\(A \\cup B\\) và \\(A \\setminus B\\).",
        "\\(A \\cap B = (1; 4]\\); \\(A \\cup B = (-\\infty; 7)\\); \\(A \\setminus B = (-\\infty; 1]\\).",
      ],
      [
        "Ví dụ 4. Tìm phần bù trên \\(\\mathbb{R}\\)",
        "Cho \\(E = [-3; 5)\\). Tìm \\(C_{\\mathbb{R}}E\\).",
        "\\(C_{\\mathbb{R}}E = \\mathbb{R} \\setminus [-3; 5) = (-\\infty; -3) \\cup [5; +\\infty)\\).",
      ],
      [
        "Ví dụ 5. Ứng dụng sơ đồ Ven",
        "Lớp 10A có \\(40\\) học sinh, trong đó \\(25\\) bạn thích Toán, \\(22\\) bạn thích Vật lí và \\(12\\) bạn thích cả hai môn. Hỏi có bao nhiêu bạn không thích môn nào trong hai môn đó?",
        "Số bạn thích ít nhất một môn: \\(n(T \\cup L) = 25 + 22 - 12 = 35\\). Số bạn không thích môn nào là \\(40 - 35 = 5\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(A = \\{0; 2; 4; 6\\}\\) và \\(B = \\{1; 2; 3; 4\\}\\). Tìm \\(A \\cap B\\), \\(A \\cup B\\), \\(B \\setminus A\\).",
        "\\(A \\cap B = \\{2; 4\\}\\); \\(A \\cup B = \\{0; 1; 2; 3; 4; 6\\}\\); \\(B \\setminus A = \\{1; 3\\}\\).",
      ],
      [
        "Bài tập 3",
        "Tìm tham số \\(m\\) để \\([m; m+2] \\cap (3; 8) = \\emptyset\\).",
        "Điều kiện: \\(m + 2 \\le 3\\) hoặc \\(m \\ge 8 \\Leftrightarrow m \\le 1\\) hoặc \\(m \\ge 8\\).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(C_{\\mathbb{R}}((-2; 3] \\cup [5; +\\infty))\\).",
        "\\((-\\infty; -2] \\cup (3; 5)\\).",
      ],
      [
        "Bài tập 5",
        "Một nhóm có \\(30\\) người, \\(18\\) người biết tiếng Anh, \\(15\\) người biết tiếng Pháp, mọi người đều biết ít nhất một trong hai thứ tiếng. Hỏi có bao nhiêu người biết cả hai thứ tiếng?",
        "\\(n(A \\cap P) = 18 + 15 - 30 = 3\\) người.",
      ],
    ],
  },

  "g10-c1-review": {
    methods: [
      [
        "Chứng minh bằng phản chứng",
        "Giả sử kết luận sai (lập phủ định của kết luận), suy luận logic dẫn đến điều mâu thuẫn với giả thiết hoặc kiến thức đúng, từ đó khẳng định định lí đúng.",
      ],
      [
        "Tìm điều kiện tham số để tập hợp này là con hoặc giao khác rỗng với tập kia",
        "Vẽ hai khoảng/đoạn trên trục số, thiết lập hệ bất đẳng thức đầu mút và kiểm tra kĩ dấu \"\\(=\\)\" tại các đầu mút tròn/vuông.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Chứng minh phản chứng",
        "Chứng minh rằng nếu \\(n^2\\) chia hết cho \\(3\\) thì \\(n\\) chia hết cho \\(3\\) (với \\(n \\in \\mathbb{Z}\\)).",
        "Giả sử \\(n\\) không chia hết cho \\(3\\), tức \\(n = 3k \\pm 1\\). Khi đó \\(n^2 = 9k^2 \\pm 6k + 1\\) chia \\(3\\) dư \\(1\\), mâu thuẫn giả thiết \\(n^2 \\vdots 3\\). Vậy \\(n \\vdots 3\\).",
      ],
      [
        "Ví dụ 3. Tham số để \\(A \\subset B\\)",
        "Tìm \\(m\\) để \\(A = [m-1; m+3] \\subset B = [-2; 6]\\).",
        "\\(A \\subset B \\Leftrightarrow \\begin{cases} m - 1 \\ge -2 \\\\ m + 3 \\le 6 \\end{cases} \\Leftrightarrow -1 \\le m \\le 3\\).",
      ],
      [
        "Ví dụ 4. Tập nghiệm phương trình",
        "Liệt kê các phần tử của \\(X = \\{x \\in \\mathbb{Q} \\mid (x^2 - 2)(2x^2 - 5x + 2) = 0\\}\\).",
        "Giải \\(x^2 - 2 = 0 \\Rightarrow x = \\pm\\sqrt{2} \\notin \\mathbb{Q}\\); \\(2x^2 - 5x + 2 = 0 \\Rightarrow x = 2\\) hoặc \\(x = \\frac{1}{2}\\). Vậy \\(X = \\left\\{\\frac{1}{2}; 2\\right\\}\\).",
      ],
      [
        "Ví dụ 5. Sơ đồ Ven 3 tập hợp đơn giản",
        "Trong \\(45\\) học sinh, \\(28\\) bạn chơi bóng đá, \\(20\\) bạn chơi cầu lông, \\(8\\) bạn không chơi môn nào. Tính số bạn chỉ chơi đúng một môn.",
        "Số bạn chơi ít nhất một môn: \\(45 - 8 = 37\\). Số bạn chơi cả hai môn: \\(28 + 20 - 37 = 11\\). Số bạn chỉ chơi đúng một môn: \\(37 - 11 = 26\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm \\(m\\) để \\((m; m+2) \\subset (-1; 5)\\).",
        "\\(-1 \\le m\\) và \\(m + 2 \\le 5 \\Leftrightarrow -1 \\le m \\le 3\\).",
      ],
      [
        "Bài tập 3",
        "Cho \\(A = (-\\infty; 2)\\) và \\(B = [0; 5]\\). Tìm \\((A \\cup B) \\setminus (A \\cap B)\\).",
        "\\(A \\cup B = (-\\infty; 5]\\), \\(A \\cap B = [0; 2)\\). Hiệu cần tìm là \\((-\\infty; 0) \\cup [2; 5]\\).",
      ],
      [
        "Bài tập 4",
        "Chứng minh bằng phản chứng: Nếu \\(a + b > 2\\) thì có ít nhất một trong hai số \\(a, b\\) lớn hơn \\(1\\).",
        "Giả sử \\(a \\le 1\\) và \\(b \\le 1\\). Cộng vế theo vế được \\(a + b \\le 2\\), mâu thuẫn với \\(a + b > 2\\). Suy ra đpcm.",
      ],
      [
        "Bài tập 5",
        "Có bao nhiêu tập hợp \\(X\\) thỏa mãn \\(\\{1; 2\\} \\subset X \\subset \\{1; 2; 3; 4; 5\\}\\)?",
        "\\(X\\) gồm \\(\\{1; 2\\}\\) hợp với một tập con bất kì của \\(\\{3; 4; 5\\}\\), nên có \\(2^3 = 8\\) tập \\(X\\).",
      ],
    ],
  },

  "g10-c2-l3": {
    methods: [
      [
        "Kiểm tra nghiệm của bất phương trình bậc nhất hai ẩn",
        "Thay cặp số \\((x_0; y_0)\\) vào bất phương trình \\(ax + by \\le c\\) (hoặc \\(<, >, \\ge\\)). Nếu được bất đẳng thức đúng thì \\((x_0; y_0)\\) là một nghiệm.",
      ],
      [
        "Biểu diễn miền nghiệm trên mặt phẳng tọa độ",
        "Bước 1: Vẽ đường thẳng bờ \\(d: ax + by = c\\) (nét liền nếu có dấu \\(=\\), nét đứt nếu \\(<, >\\)). Bước 2: Chọn điểm thử \\(M_0(x_0; y_0) \\notin d\\) (thường chọn \\(O(0;0)\\) khi \\(c \\neq 0\\)). Bước 3: Giữ lại nửa mặt phẳng chứa \\(M_0\\) nếu \\(M_0\\) thỏa mãn, gạch bỏ phần còn lại.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Kiểm tra nghiệm",
        "Cặp số nào sau đây là nghiệm của bất phương trình \\(3x - 2y > 4\\): \\(A(2; 1)\\), \\(B(3; 2)\\)?",
        "Thay \\(A(2; 1)\\): \\(3(2) - 2(1) = 4\\) (không lớn hơn \\(4\\), loại). Thay \\(B(3; 2)\\): \\(3(3) - 2(2) = 5 > 4\\) (đúng). Vậy \\(B(3; 2)\\) là nghiệm.",
      ],
      [
        "Ví dụ 3. Miền nghiệm qua gốc tọa độ",
        "Xác định miền nghiệm của bất phương trình \\(x - 2y \\ge 0\\).",
        "Đường thẳng bờ \\(d: x - 2y = 0\\) đi qua \\(O(0;0)\\) và \\((2;1)\\). Chọn điểm thử \\(M(1;0) \\notin d\\): \\(1 - 0 = 1 \\ge 0\\) (đúng). Miền nghiệm là nửa mặt phẳng bờ \\(d\\) chứa điểm \\((1;0)\\), kể cả bờ \\(d\\).",
      ],
      [
        "Ví dụ 4. Tìm bất phương trình từ miền nghiệm",
        "Viết bất phương trình bậc nhất hai ẩn có miền nghiệm là nửa mặt phẳng không chứa \\(O(0;0)\\), kể cả bờ là đường thẳng đi qua \\(A(2;0)\\) và \\(B(0;3)\\).",
        "Phương trình đường thẳng \\(AB\\): \\(\\frac{x}{2} + \\frac{y}{3} = 1 \\Leftrightarrow 3x + 2y = 6\\). Tại \\(O(0;0)\\): \\(0 < 6\\). Vì miền nghiệm không chứa \\(O\\) nên bất phương trình là \\(3x + 2y \\ge 6\\).",
      ],
      [
        "Ví dụ 5. Bài toán ngân sách thực tế",
        "Một người có \\(500\\) nghìn đồng mua \\(x\\) kg táo (\\(60\\) nghìn/kg) và \\(y\\) kg cam (\\(40\\) nghìn/kg). Lập bất phương trình ràng buộc.",
        "Tổng tiền không vượt quá \\(500\\) nghìn nên \\(60x + 40y \\le 500 \\Leftrightarrow 3x + 2y \\le 25\\) (với \\(x \\ge 0, y \\ge 0\\)).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm \\(m\\) để cặp số \\((2; -1)\\) là nghiệm của bất phương trình \\(mx + 3y < 5\\).",
        "Thay \\(x = 2, y = -1\\): \\(2m - 3 < 5 \\Leftrightarrow 2m < 8 \\Leftrightarrow m < 4\\).",
      ],
      [
        "Bài tập 3",
        "Điểm \\(O(0;0)\\) có thuộc miền nghiệm của bất phương trình \\(2x + 5y - 10 \\le 0\\) không?",
        "Thay \\((0;0)\\): \\(-10 \\le 0\\) (đúng). Vậy \\(O(0;0)\\) thuộc miền nghiệm.",
      ],
      [
        "Bài tập 4",
        "Biểu diễn miền nghiệm của bất phương trình \\(y < 2x - 1\\).",
        "Vẽ đường thẳng nét đứt \\(d: 2x - y = 1\\) qua \\((0;-1)\\) và \\((1;1)\\). Thử \\(O(0;0)\\): \\(0 < -1\\) (sai). Miền nghiệm là nửa mặt phẳng bờ \\(d\\) không chứa \\(O\\) và không kể bờ.",
      ],
      [
        "Bài tập 5",
        "Một xưởng sản xuất \\(x\\) chiếc bàn (cần \\(2\\) giờ) và \\(y\\) chiếc ghế (cần \\(1\\) giờ). Thời gian làm việc tối đa mỗi ngày là \\(16\\) giờ. Viết bất phương trình biểu thị điều kiện.",
        "\\(2x + y \\le 16\\) với \\(x, y \\in \\mathbb{N}\\).",
      ],
    ],
  },

  "g10-c2-l4": {
    methods: [
      [
        "Xác định miền nghiệm của hệ bất phương trình bậc nhất hai ẩn",
        "Vẽ từng đường thẳng bờ trên cùng hệ trục \\(Oxy\\), lần lượt gạch bỏ nửa mặt phẳng không thỏa mãn mỗi bất phương trình. Miền còn lại không bị gạch là miền nghiệm (thường là miền đa giác lồi).",
      ],
      [
        "Giải bài toán tối ưu (quy hoạch tuyến tính bậc nhất hai ẩn)",
        "Bước 1: Đặt ẩn \\(x, y\\), lập hệ bất phương trình ràng buộc và hàm mục tiêu \\(F(x;y) = ax + by\\). Bước 2: Tìm tọa độ tất cả các đỉnh của miền đa giác nghiệm. Bước 3: Tính giá trị \\(F\\) tại từng đỉnh và kết luận GTLN/GTNN.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Kiểm tra nghiệm của hệ",
        "Cặp \\((1; 2)\\) có phải nghiệm của hệ \\(\\begin{cases} x + y \\le 4 \\\\ 2x - y \\ge -1 \\\\ y \\ge 0 \\end{cases}\\) không?",
        "Thay \\(x = 1, y = 2\\): \\(1+2=3 \\le 4\\) (đúng); \\(2(1)-2=0 \\ge -1\\) (đúng); \\(2 \\ge 0\\) (đúng). Vậy \\((1;2)\\) là nghiệm của hệ.",
      ],
      [
        "Ví dụ 3. Tìm các đỉnh miền nghiệm tam giác",
        "Tìm tọa độ các đỉnh của miền nghiệm hệ \\(\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + 2y \\le 4 \\end{cases}\\).",
        "Giao của 3 đường \\(x=0\\), \\(y=0\\), \\(x+2y=4\\) là các đỉnh \\(O(0;0)\\), \\(A(4;0)\\), \\(B(0;2)\\).",
      ],
      [
        "Ví dụ 4. Tìm giá trị nhỏ nhất của hàm mục tiêu",
        "Tìm GTNN của \\(F = 2x + 3y\\) trên miền nghiệm hệ \\(\\begin{cases} x \\ge 1 \\\\ y \\ge 0 \\\\ x + y \\ge 3 \\\\ x + 2y \\le 8 \\end{cases}\\).",
        "Các đỉnh miền nghiệm thỏa mãn hệ gồm \\(A(3;0)\\), \\(B(8;0)\\), \\(C(1;2)\\), \\(D(1; 3{,}5)\\). Tính \\(F(3;0)=6\\), \\(F(8;0)=16\\), \\(F(1;2)=8\\), \\(F(1;3{,}5)=12{,}5\\). Vậy \\(\\min F = 6\\) tại \\((3;0)\\).",
      ],
      [
        "Ví dụ 5. Bài toán dinh dưỡng",
        "Một bữa ăn cần ít nhất \\(12\\) đơn vị đạm và \\(10\\) đơn vị chất xơ từ \\(x\\) phần thực phẩm A (\\(3\\) đạm, \\(2\\) xơ, giá \\(20\\) nghìn) và \\(y\\) phần thực phẩm B (\\(2\\) đạm, \\(5\\) xơ, giá \\(25\\) nghìn). Tìm chi phí thấp nhất.",
        "Hệ: \\(x \\ge 0, y \\ge 0, 3x+2y \\ge 12, 2x+5y \\ge 10\\). Các đỉnh của miền nghiệm: \\(A(5;0)\\), \\(B(0;6)\\), \\(C\\left(\\frac{40}{11}; \\frac{6}{11}\\right)\\). Chi phí \\(T = 20x + 25y\\): \\(T(A)=100\\), \\(T(B)=150\\), \\(T(C) = \\frac{950}{11} \\approx 86{,}36\\) nghìn đồng. Vậy thấp nhất là \\(\\frac{950}{11}\\) nghìn đồng.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính diện tích miền nghiệm của hệ \\(\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ 2x + y \\le 6 \\end{cases}\\).",
        "Miền nghiệm là tam giác vuông đỉnh \\(O(0;0), A(3;0), B(0;6)\\). Diện tích \\(S = \\frac{1}{2} \\cdot 3 \\cdot 6 = 9\\).",
      ],
      [
        "Bài tập 3",
        "Tìm GTLN của \\(F = x + 4y\\) trên miền \\(\\begin{cases} x \\ge 0, y \\ge 0 \\\\ x + y \\le 5 \\\\ y \\le 3 \\end{cases}\\).",
        "Các đỉnh: \\((0;0), (5;0), (2;3), (0;3)\\). Tính \\(F\\): \\(0, 5, 14, 12\\). Vậy \\(\\max F = 14\\) tại \\((2;3)\\).",
      ],
      [
        "Bài tập 4",
        "Tìm GTLN của \\(F = 5x + 2y\\) trên miền tứ giác có các đỉnh \\((0;0), (4;0), (3;2), (0;3)\\).",
        "Tính \\(F\\): \\(F(0;0)=0\\), \\(F(4;0)=20\\), \\(F(3;2)=19\\), \\(F(0;3)=6\\). Vậy \\(\\max F = 20\\) tại \\((4;0)\\).",
      ],
      [
        "Bài tập 5",
        "Một nông trại trồng tối đa \\(10\\) ha lúa (lãi \\(30\\) triệu/ha, cần \\(10\\) ngày công/ha) và ngô (lãi \\(40\\) triệu/ha, cần \\(20\\) ngày công/ha) với tối đa \\(140\\) ngày công. Tìm lãi lớn nhất.",
        "Hệ \\(x,y \\ge 0; x+y \\le 10; x+2y \\le 14\\). Đỉnh: \\((0;0), (10;0), (6;4), (0;7)\\). Lãi \\(L=30x+40y\\): tại \\((6;4)\\) đạt \\(L = 180 + 160 = 340\\) triệu (lớn nhất).",
      ],
    ],
  },

  "g10-c2-review": {
    methods: [
      [
        "Lập mô hình toán học từ đề bài thực tế",
        "Đọc kĩ các đại lượng giới hạn (nguyên liệu, nhân công, ngân sách, diện tích), gán ẩn \\(x, y \\ge 0\\), viết từng điều kiện thành một bất phương trình bậc nhất.",
      ],
      [
        "Xác định nhanh đỉnh tối ưu",
        "Giải từng cặp phương trình bờ cắt nhau để lấy tọa độ đỉnh, loại các giao điểm không thỏa mãn các bất phương trình còn lại, rồi so sánh giá trị hàm mục tiêu \\(F(x;y)\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Diện tích miền tứ giác nghiệm",
        "Tính diện tích miền nghiệm của hệ \\(\\begin{cases} 0 \\le x \\le 4 \\\\ 0 \\le y \\le 3 \\\\ x + y \\le 5 \\end{cases}\\).",
        "Hình chữ nhật \\(4 \\times 3 = 12\\) bị cắt góc trên phải bởi đường \\(x+y=5\\) tại \\((2;3)\\) và \\((4;1)\\), tạo tam giác vuông cạnh \\(2\\) và \\(2\\) có diện tích \\(2\\). Diện tích miền nghiệm: \\(12 - 2 = 10\\).",
      ],
      [
        "Ví dụ 3. Bài toán pha chế đồ uống",
        "Pha \\(x\\) lít nước cam (cần \\(20\\)g đường, \\(1\\)g hương liệu, thưởng \\(60\\) điểm) và \\(y\\) lít nước chanh (cần \\(30\\)g đường, \\(4\\)g hương liệu, thưởng \\(80\\) điểm) với tối đa \\(210\\)g đường và \\(24\\)g hương liệu, \\(x+y \\le 9\\). Tìm điểm tối đa.",
        "Hệ: \\(x,y \\ge 0; x+y \\le 9; 2x+3y \\le 21; x+4y \\le 24\\). Các đỉnh đáng chú ý: \\((9;0)\\) cho \\(540\\), \\((6;3)\\) cho \\(600\\), \\((3;5)\\) loại vì \\(3+20=23\\) nhưng \\(2(3)+3(5)=21\\) cho \\(180+400=580\\), \\((0;6)\\) cho \\(480\\). Đạt lớn nhất \\(600\\) điểm tại \\(x=6, y=3\\).",
      ],
      [
        "Ví dụ 4. Tìm tham số trong miền nghiệm",
        "Tìm \\(m\\) để điểm \\(A(1; 2)\\) thuộc miền nghiệm hệ \\(\\begin{cases} x + y \\le 4 \\\\ mx - y \\ge 1 \\end{cases}\\).",
        "Thay \\(A(1;2)\\): \\(1+2=3 \\le 4\\) (đúng); \\(m(1) - 2 \\ge 1 \\Leftrightarrow m \\ge 3\\).",
      ],
      [
        "Ví dụ 5. Cực trị trên miền tam giác",
        "Tìm GTNN của \\(F = 3x - 2y\\) trên miền tam giác có 3 đỉnh \\(A(1;1), B(4;2), C(2;5)\\).",
        "Tính \\(F(A) = 1\\), \\(F(B) = 8\\), \\(F(C) = -4\\). Vậy \\(\\min F = -4\\) tại \\(C(2;5)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm GTLN của \\(F = 4x + 5y\\) trên miền \\(\\begin{cases} x \\ge 0, y \\ge 0 \\\\ x + y \\le 6 \\\\ 2x + y \\le 8 \\end{cases}\\).",
        "Các đỉnh: \\((0;0), (4;0), (2;4), (0;6)\\). Tính \\(F\\): \\(0, 16, 28, 30\\). Vậy \\(\\max F = 30\\) tại \\((0;6)\\).",
      ],
      [
        "Bài tập 3",
        "Miền nghiệm của hệ \\(\\begin{cases} x + y \\le 2 \\\\ x - y \\le 2 \\\\ y \\ge -1 \\end{cases}\\) là hình gì? Tính diện tích của nó.",
        "Đỉnh giao nhau: \\(A(0;2), B(3;-1), C(-3;-1)\\) là tam giác cân đáy \\(BC = 6\\), cao \\(h = 3\\). Diện tích \\(S = \\frac{1}{2} \\cdot 6 \\cdot 3 = 9\\).",
      ],
      [
        "Bài tập 4",
        "Tìm GTNN của \\(P = x + 2y\\) với \\(x \\ge 0, y \\ge 0, x + y \\ge 4, 2x + y \\ge 6\\).",
        "Các đỉnh miền nghiệm: \\((6;0), (2;2), (0;6)\\). Tính \\(P\\): \\(6, 6, 12\\). Vậy \\(\\min P = 6\\) (đạt trên đoạn nối \\((6;0)\\) và \\((2;2)\\)).",
      ],
      [
        "Bài tập 5",
        "Một công ty cần thuê \\(x\\) xe tải loại I (chở \\(20\\) người, \\(0{,}6\\) tấn hàng, giá \\(4\\) triệu) và \\(y\\) xe loại II (chở \\(10\\) người, \\(1{,}5\\) tấn hàng, giá \\(3\\) triệu) để chở ít nhất \\(140\\) người và \\(9\\) tấn hàng (có tối đa \\(10\\) xe loại I, \\(9\\) xe loại II). Tìm chi phí thấp nhất.",
        "Hệ \\(0 \\le x \\le 10; 0 \\le y \\le 9; 2x+y \\ge 14; 0{,}6x+1{,}5y \\ge 9 \\Leftrightarrow 2x+5y \\ge 30\\). Giao \\(2x+y=14\\) và \\(2x+5y=30\\) là \\(x=5, y=4\\), chi phí \\(4(5)+3(4)=32\\) triệu đồng (nhỏ nhất).",
      ],
    ],
  },

  "g10-c3-l5": {
    methods: [
      [
        "Tính giá trị lượng giác của góc tù nhờ quan hệ bù nhau",
        "Với \\(90^\\circ < \\alpha \\le 180^\\circ\\), đưa về góc nhọn \\(180^\\circ - \\alpha\\): \\(\\sin(180^\\circ-\\alpha)=\\sin\\alpha\\), còn \\(\\cos, \\tan, \\cot\\) đổi dấu.",
      ],
      [
        "Tính các giá trị lượng giác còn lại khi biết một giá trị",
        "Sử dụng \\(\\sin^2\\alpha + \\cos^2\\alpha = 1\\), \\(1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}\\), \\(\\tan\\alpha \\cdot \\cot\\alpha = 1\\), chú ý dấu của \\(\\cos\\alpha, \\tan\\alpha\\) theo góc nhọn hay tù.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính giá trị lượng giác của góc đặc biệt tù",
        "Tính \\(\\sin 150^\\circ\\), \\(\\cos 135^\\circ\\), \\(\\tan 120^\\circ\\).",
        "\\(\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}\\); \\(\\cos 135^\\circ = -\\cos 45^\\circ = -\\frac{\\sqrt{2}}{2}\\); \\(\\tan 120^\\circ = -\\tan 60^\\circ = -\\sqrt{3}\\).",
      ],
      [
        "Ví dụ 3. Cho \\(\\cos\\alpha\\), tính \\(\\sin\\alpha, \\tan\\alpha\\)",
        "Cho \\(\\cos\\alpha = -\\frac{5}{13}\\) với \\(0^\\circ \\le \\alpha \\le 180^\\circ\\). Tính \\(\\sin\\alpha\\) và \\(\\tan\\alpha\\).",
        "Vì \\(\\sin\\alpha \\ge 0\\) nên \\(\\sin\\alpha = \\sqrt{1 - \\left(-\\frac{5}{13}\\right)^2} = \\frac{12}{13}\\). Suy ra \\(\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = -\\frac{12}{5}\\).",
      ],
      [
        "Ví dụ 4. Tính biểu thức đồng bậc theo \\(\\tan\\alpha\\)",
        "Cho \\(\\tan\\alpha = -2\\). Tính \\(P = \\frac{3\\sin\\alpha + \\cos\\alpha}{\\sin\\alpha - 2\\cos\\alpha}\\).",
        "Chia cả tử và mẫu cho \\(\\cos\\alpha \\neq 0\\): \\(P = \\frac{3\\tan\\alpha + 1}{\\tan\\alpha - 2} = \\frac{3(-2) + 1}{-2 - 2} = \\frac{-5}{-4} = \\frac{5}{4}\\).",
      ],
      [
        "Ví dụ 5. Rút gọn tổng giá trị lượng giác góc phụ và bù",
        "Tính \\(A = \\cos 20^\\circ + \\cos 40^\\circ + \\cos 140^\\circ + \\cos 160^\\circ\\).",
        "Vì \\(\\cos 160^\\circ = -\\cos 20^\\circ\\) và \\(\\cos 140^\\circ = -\\cos 40^\\circ\\) nên \\(A = 0\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(\\sin\\alpha = \\frac{4}{5}\\) và \\(90^\\circ < \\alpha < 180^\\circ\\). Tính \\(\\cos\\alpha\\) và \\(\\cot\\alpha\\).",
        "Vì \\(\\alpha\\) tù nên \\(\\cos\\alpha = -\\sqrt{1 - \\frac{16}{25}} = -\\frac{3}{5}\\), \\(\\cot\\alpha = -\\frac{3}{4}\\).",
      ],
      [
        "Bài tập 3",
        "Tính giá trị \\(B = \\sin^2 15^\\circ + \\sin^2 75^\\circ + \\cos 120^\\circ\\).",
        "\\(\\sin 75^\\circ = \\cos 15^\\circ \\Rightarrow \\sin^2 15^\\circ + \\cos^2 15^\\circ = 1\\). Vậy \\(B = 1 - \\frac{1}{2} = \\frac{1}{2}\\).",
      ],
      [
        "Bài tập 4",
        "Cho \\(\\cot\\alpha = 3\\). Tính \\(Q = \\frac{2\\sin\\alpha - \\cos\\alpha}{\\sin\\alpha + \\cos\\alpha}\\).",
        "Chia tử mẫu cho \\(\\sin\\alpha\\): \\(Q = \\frac{2 - \\cot\\alpha}{1 + \\cot\\alpha} = \\frac{2 - 3}{1 + 3} = -\\frac{1}{4}\\).",
      ],
      [
        "Bài tập 5",
        "Trong tam giác \\(ABC\\), chứng minh \\(\\sin(A+B) = \\sin C\\) và \\(\\cos(A+B) = -\\cos C\\).",
        "Vì \\(A + B = 180^\\circ - C\\) là hai góc bù nhau nên \\(\\sin(A+B) = \\sin(180^\\circ - C) = \\sin C\\) và \\(\\cos(A+B) = -\\cos C\\).",
      ],
    ],
  },

  "g10-c3-l6": {
    methods: [
      [
        "Chọn đúng định lí giải tam giác",
        "Biết 2 cạnh và góc xen giữa, hoặc biết 3 cạnh \\(\\Rightarrow\\) dùng <strong>định lí côsin</strong>. Biết 1 cạnh và 2 góc, hoặc biết bán kính \\(R\\) \\(\\Rightarrow\\) dùng <strong>định lí sin</strong>.",
      ],
      [
        "Tính diện tích, bán kính ngoại tiếp \\(R\\), nội tiếp \\(r\\) và đường trung tuyến",
        "Dùng công thức Hê-rông khi biết 3 cạnh: \\(S = \\sqrt{p(p-a)(p-b)(p-c)}\\). Suy ra \\(R = \\frac{abc}{4S}\\), \\(r = \\frac{S}{p}\\), \\(h_a = \\frac{2S}{a}\\), \\(m_a^2 = \\frac{2(b^2+c^2)-a^2}{4}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Định lí sin và bán kính ngoại tiếp",
        "Tam giác \\(ABC\\) có \\(a = 10\\), \\(\\widehat{A} = 30^\\circ\\), \\(\\widehat{B} = 45^\\circ\\). Tính \\(R\\) và cạnh \\(b\\).",
        "\\(2R = \\frac{a}{\\sin A} = \\frac{10}{1/2} = 20 \\Rightarrow R = 10\\). Cạnh \\(b = 2R\\sin B = 20 \\cdot \\frac{\\sqrt{2}}{2} = 10\\sqrt{2}\\).",
      ],
      [
        "Ví dụ 3. Công thức Hê-rông và bán kính nội tiếp",
        "Tam giác \\(ABC\\) có \\(a = 13, b = 14, c = 15\\). Tính diện tích \\(S\\), \\(r\\) và chiều cao \\(h_b\\).",
        "Nửa chu vi \\(p = 21\\). \\(S = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84\\). Suy ra \\(r = \\frac{84}{21} = 4\\) và \\(h_b = \\frac{2 \\cdot 84}{14} = 12\\).",
      ],
      [
        "Ví dụ 4. Tính góc lớn nhất của tam giác",
        "Cho tam giác có ba cạnh \\(3, 5, 7\\). Tính góc lớn nhất của tam giác.",
        "Góc đối diện cạnh \\(7\\) lớn nhất: \\(\\cos C = \\frac{3^2 + 5^2 - 7^2}{2 \\cdot 3 \\cdot 5} = \\frac{-15}{30} = -\\frac{1}{2} \\Rightarrow \\widehat{C} = 120^\\circ\\).",
      ],
      [
        "Ví dụ 5. Ứng dụng đo khoảng cách gián tiếp",
        "Hai tàu rời cảng \\(O\\) đi theo hai hướng tạo góc \\(60^\\circ\\) với vận tốc \\(20\\) km/h và \\(30\\) km/h. Hỏi sau \\(2\\) giờ hai tàu cách nhau bao xa?",
        "Sau \\(2\\) giờ: \\(OA = 40\\) km, \\(OB = 60\\) km. \\(AB = \\sqrt{40^2 + 60^2 - 2 \\cdot 40 \\cdot 60 \\cdot \\cos 60^\\circ} = \\sqrt{2800} = 20\\sqrt{7} \\approx 52{,}9\\) km.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tam giác \\(ABC\\) có \\(a = 6, b = 8, \\widehat{C} = 120^\\circ\\). Tính cạnh \\(c\\) và diện tích \\(S\\).",
        "\\(c = \\sqrt{36 + 64 - 2(6)(8)(-1/2)} = \\sqrt{148} = 2\\sqrt{37}\\); \\(S = \\frac{1}{2} \\cdot 6 \\cdot 8 \\cdot \\frac{\\sqrt{3}}{2} = 12\\sqrt{3}\\).",
      ],
      [
        "Bài tập 3",
        "Tính độ dài đường trung tuyến \\(m_a\\) của tam giác có \\(a = 6, b = 5, c = 7\\).",
        "\\(m_a^2 = \\frac{2(25+49)-36}{4} = \\frac{112}{4} = 28 \\Rightarrow m_a = 2\\sqrt{7}\\).",
      ],
      [
        "Bài tập 4",
        "Tam giác \\(ABC\\) có \\(a = 5, b = 12, c = 13\\). Tính \\(R\\) và \\(r\\).",
        "Vì \\(5^2+12^2=13^2\\) nên tam giác vuông cạnh huyền \\(13\\). \\(R = \\frac{13}{2} = 6{,}5\\), \\(S = 30\\), \\(p = 15 \\Rightarrow r = 2\\).",
      ],
      [
        "Bài tập 5",
        "Từ hai điểm \\(A, B\\) cách nhau \\(100\\) m trên mặt đất thẳng hàng với chân tháp \\(H\\), đo được góc nâng đỉnh tháp \\(C\\) là \\(\\widehat{CAH}=30^\\circ\\) và \\(\\widehat{CBH}=45^\\circ\\) (\\(B\\) nằm giữa \\(A, H\\)). Tính chiều cao tháp \\(CH\\).",
        "Đặt \\(CH = h \\Rightarrow BH = h, AH = h\\sqrt{3}\\). Ta có \\(AH - BH = 100 \\Rightarrow h(\\sqrt{3}-1) = 100 \\Rightarrow h = 50(\\sqrt{3}+1) \\approx 136{,}6\\) m.",
      ],
    ],
  },

  "g10-c3-review": {
    methods: [
      [
        "Kết hợp định lí sin và côsin để nhận dạng tam giác",
        "Thay \\(\\sin A = \\frac{a}{2R}\\), \\(\\cos A = \\frac{b^2+c^2-a^2}{2bc}\\) vào đẳng thức đề cho để rút gọn về mối quan hệ đại số giữa các cạnh \\(a, b, c\\).",
      ],
      [
        "Giải toán đo đạc thực tiễn bằng mô hình tam giác",
        "Vẽ hình minh họa, xác định góc trong của tam giác từ góc phương vị/góc nâng, rồi áp dụng định lí sin hoặc côsin.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Nhận dạng tam giác",
        "Tam giác \\(ABC\\) thỏa mãn \\(a = 2b\\cos C\\). Chứng minh tam giác \\(ABC\\) cân.",
        "Thay \\(\\cos C = \\frac{a^2+b^2-c^2}{2ab}\\): \\(a = 2b \\cdot \\frac{a^2+b^2-c^2}{2ab} \\Leftrightarrow a^2 = a^2 + b^2 - c^2 \\Leftrightarrow b = c\\). Vậy tam giác cân tại \\(A\\).",
      ],
      [
        "Ví dụ 3. Tính góc và bán kính ngoại tiếp",
        "Cho tam giác \\(ABC\\) có \\(a = 7, b = 8, c = 5\\). Tính \\(\\widehat{A}\\) và \\(R\\).",
        "\\(\\cos A = \\frac{64 + 25 - 49}{2 \\cdot 8 \\cdot 5} = \\frac{1}{2} \\Rightarrow \\widehat{A} = 60^\\circ\\). \\(R = \\frac{7}{2\\sin 60^\\circ} = \\frac{7\\sqrt{3}}{3}\\).",
      ],
      [
        "Ví dụ 4. Diện tích tứ giác lồi",
        "Tứ giác \\(ABCD\\) có hai đường chéo \\(AC = 8, BD = 10\\) tạo với nhau góc \\(60^\\circ\\). Tính diện tích tứ giác.",
        "\\(S_{ABCD} = \\frac{1}{2} AC \\cdot BD \\cdot \\sin 60^\\circ = \\frac{1}{2} \\cdot 8 \\cdot 10 \\cdot \\frac{\\sqrt{3}}{2} = 20\\sqrt{3}\\).",
      ],
      [
        "Ví dụ 5. Tính chiều rộng con sông",
        "Từ hai điểm \\(A, B\\) cùng bờ sông cách nhau \\(50\\) m, ngắm điểm \\(C\\) bên kia bờ được \\(\\widehat{CAB} = 60^\\circ\\) và \\(\\widehat{CBA} = 75^\\circ\\). Tính khoảng cách từ \\(C\\) tới bờ \\(AB\\).",
        "\\(\\widehat{C} = 45^\\circ\\). Theo định lí sin: \\(AC = \\frac{50\\sin 75^\\circ}{\\sin 45^\\circ}\\). Khoảng cách \\(h = AC\\sin 60^\\circ = \\frac{50\\sin 75^\\circ \\sin 60^\\circ}{\\sin 45^\\circ} \\approx 59{,}15\\) m.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tam giác \\(ABC\\) có \\(b^2 + c^2 = a^2 + bc\\). Tính góc \\(A\\).",
        "\\(\\cos A = \\frac{b^2+c^2-a^2}{2bc} = \\frac{bc}{2bc} = \\frac{1}{2} \\Rightarrow \\widehat{A} = 60^\\circ\\).",
      ],
      [
        "Bài tập 3",
        "Cho tam giác \\(ABC\\) đều cạnh \\(a\\). Tính \\(R\\) và \\(r\\) theo \\(a\\).",
        "\\(S = \\frac{a^2\\sqrt{3}}{4}\\), \\(p = \\frac{3a}{2} \\Rightarrow r = \\frac{a\\sqrt{3}}{6}\\), \\(R = \\frac{a}{2\\sin 60^\\circ} = \\frac{a\\sqrt{3}}{3}\\).",
      ],
      [
        "Bài tập 4",
        "Tính giá trị \\(M = \\sin 120^\\circ \\cos 150^\\circ - \\tan 135^\\circ\\).",
        "\\(M = \\frac{\\sqrt{3}}{2}\\left(-\\frac{\\sqrt{3}}{2}\\right) - (-1) = -\\frac{3}{4} + 1 = \\frac{1}{4}\\).",
      ],
      [
        "Bài tập 5",
        "Cho tam giác \\(ABC\\) có \\(a = 4, b = 5, c = 6\\). Tính \\(\\sin A\\).",
        "\\(\\cos A = \\frac{25+36-16}{60} = \\frac{3}{4} \\Rightarrow \\sin A = \\sqrt{1 - \\frac{9}{16}} = \\frac{\\sqrt{7}}{4}\\).",
      ],
    ],
  },

  "g10-c4-l7": {
    methods: [
      [
        "Nhận biết vectơ cùng phương, cùng hướng, bằng nhau",
        "Hai vectơ cùng phương khi giá song song hoặc trùng nhau. Hai vectơ bằng nhau khi vừa cùng hướng vừa cùng độ dài.",
      ],
      [
        "Chứng minh hình bình hành bằng vectơ",
        "Tứ giác \\(ABCD\\) (không có 3 đỉnh thẳng hàng) là hình bình hành \\(\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Đếm số vectơ khác vectơ-không",
        "Cho \\(4\\) điểm phân biệt \\(A, B, C, D\\). Có bao nhiêu vectơ khác \\(\\vec{0}\\) có điểm đầu và điểm cuối lấy từ \\(4\\) điểm đó?",
        "Chọn điểm đầu có \\(4\\) cách, chọn điểm cuối khác điểm đầu có \\(3\\) cách. Tổng cộng \\(4 \\times 3 = 12\\) vectơ.",
      ],
      [
        "Ví dụ 3. Vectơ bằng nhau trong lục giác đều",
        "Cho lục giác đều \\(ABCDEF\\) tâm \\(O\\). Kể tên các vectơ bằng \\(\\overrightarrow{OA}\\) có đỉnh là các đỉnh lục giác hoặc tâm \\(O\\).",
        "Các vectơ bằng \\(\\overrightarrow{OA}\\) là \\(\\overrightarrow{DO}, \\overrightarrow{CB}, \\overrightarrow{EF}\\).",
      ],
      [
        "Ví dụ 4. Độ dài vectơ trong hình vuông",
        "Cho hình vuông \\(ABCD\\) cạnh \\(a\\) tâm \\(O\\). Tính \\(|\\overrightarrow{AC}|\\) và \\(|\\overrightarrow{OB}|\\).",
        "\\(|\\overrightarrow{AC}| = a\\sqrt{2}\\); \\(|\\overrightarrow{OB}| = \\frac{a\\sqrt{2}}{2}\\).",
      ],
      [
        "Ví dụ 5. Dùng vectơ chứng minh tứ giác là hình bình hành",
        "Cho hình bình hành \\(ABCD\\). Gọi \\(M, N\\) lần lượt là trung điểm của \\(AB, CD\\). Chứng minh \\(AMCN\\) là hình bình hành.",
        "Vì \\(\\overrightarrow{AB} = \\overrightarrow{DC}\\) và \\(M, N\\) là trung điểm nên \\(\\overrightarrow{AM} = \\overrightarrow{NC}\\). Do \\(A, M, C\\) không thẳng hàng nên \\(AMCN\\) là hình bình hành.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(5\\) điểm phân biệt. Lập được bao nhiêu vectơ khác \\(\\vec{0}\\) từ \\(5\\) điểm đó?",
        "\\(5 \\times 4 = 20\\) vectơ.",
      ],
      [
        "Bài tập 3",
        "Cho hình thoi \\(ABCD\\) cạnh \\(4\\), \\(\\widehat{A} = 60^\\circ\\). Tính \\(|\\overrightarrow{BD}|\\) và \\(|\\overrightarrow{AC}|\\).",
        "Tam giác \\(ABD\\) đều nên \\(|\\overrightarrow{BD}| = 4\\); \\(|\\overrightarrow{AC}| = 4\\sqrt{3}\\).",
      ],
      [
        "Bài tập 4",
        "Trong tam giác \\(ABC\\), gọi \\(M, N, P\\) là trung điểm \\(BC, CA, AB\\). Tìm các vectơ bằng \\(\\overrightarrow{PN}\\).",
        "\\(PN\\) là đường trung bình song song và bằng nửa \\(BC\\), nên \\(\\overrightarrow{PN} = \\overrightarrow{BM} = \\overrightarrow{MC}\\).",
      ],
      [
        "Bài tập 5",
        "Mệnh đề \"Nếu \\(|\\vec{a}| = |\\vec{b}|\\) thì \\(\\vec{a} = \\vec{b}\\)\" đúng hay sai? Giải thích.",
        "<strong>Sai</strong>, vì hai vectơ cùng độ dài nhưng có thể khác phương hoặc ngược hướng (ví dụ hai cạnh liên tiếp của hình vuông).",
      ],
    ],
  },

  "g10-c4-l8": {
    methods: [
      [
        "Biến đổi tổng, hiệu vectơ bằng quy tắc ba điểm và quy tắc hình bình hành",
        "Quy tắc nối đuôi: \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\). Quy tắc trừ chung gốc: \\(\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}\\). Quy tắc hình bình hành: \\(\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}\\).",
      ],
      [
        "Tính độ dài vectơ tổng, hiệu",
        "Thu gọn biểu thức về một vectơ duy nhất (dùng trung điểm, hình bình hành, quy tắc ba điểm) rồi mới tính độ dài đoạn thẳng tương ứng.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Rút gọn tổng nhiều vectơ",
        "Rút gọn \\(\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{BC} + \\overrightarrow{DA}\\).",
        "\\(\\vec{u} = (\\overrightarrow{AB} + \\overrightarrow{BC}) + (\\overrightarrow{CD} + \\overrightarrow{DA}) = \\overrightarrow{AC} + \\overrightarrow{CA} = \\vec{0}\\).",
      ],
      [
        "Ví dụ 3. Quy tắc trừ",
        "Với \\(4\\) điểm bất kì \\(A, B, C, D\\), chứng minh \\(\\overrightarrow{AB} - \\overrightarrow{CD} = \\overrightarrow{AC} - \\overrightarrow{BD}\\).",
        "\\(\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}\\); \\(\\overrightarrow{CD} - \\overrightarrow{BD} = \\overrightarrow{CD} + \\overrightarrow{DB} = \\overrightarrow{CB}\\). Suy ra \\(\\overrightarrow{AB} - \\overrightarrow{CD} = \\overrightarrow{AC} - \\overrightarrow{BD}\\).",
      ],
      [
        "Ví dụ 4. Tính độ dài tổng hai vectơ vuông góc",
        "Cho tam giác \\(ABC\\) vuông cân tại \\(A\\) có \\(AB = a\\). Tính \\(|\\overrightarrow{AB} + \\overrightarrow{AC}|\\) và \\(|\\overrightarrow{AB} - \\overrightarrow{AC}|\\).",
        "Dựng hình vuông \\(ABDC\\): \\(|\\overrightarrow{AB}+\\overrightarrow{AC}| = AD = a\\sqrt{2}\\). Hiệu \\(|\\overrightarrow{AB}-\\overrightarrow{AC}| = |\\overrightarrow{CB}| = a\\sqrt{2}\\).",
      ],
      [
        "Ví dụ 5. Hợp lực vật lí",
        "Hai lực \\(\\vec{F_1}, \\vec{F_2}\\) đồng quy có độ lớn \\(30\\text{ N}\\) và \\(40\\text{ N}\\) tạo góc \\(90^\\circ\\). Tính độ lớn hợp lực.",
        "\\(|\\vec{F_1} + \\vec{F_2}| = \\sqrt{30^2 + 40^2} = 50\\text{ N}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Rút gọn \\(\\overrightarrow{MN} - \\overrightarrow{PN} + \\overrightarrow{PQ}\\).",
        "\\(\\overrightarrow{MN} + \\overrightarrow{NP} + \\overrightarrow{PQ} = \\overrightarrow{MQ}\\).",
      ],
      [
        "Bài tập 3",
        "Cho hình vuông \\(ABCD\\) cạnh \\(2\\). Tính \\(|\\overrightarrow{AB} + \\overrightarrow{AD}|\\) và \\(|\\overrightarrow{BA} - \\overrightarrow{BC}|\\).",
        "\\(|\\overrightarrow{AB}+\\overrightarrow{AD}| = AC = 2\\sqrt{2}\\); \\(|\\overrightarrow{BA}-\\overrightarrow{BC}| = |\\overrightarrow{CA}| = 2\\sqrt{2}\\).",
      ],
      [
        "Bài tập 4",
        "Cho tam giác đều \\(ABC\\) cạnh \\(a\\). Tính \\(|\\overrightarrow{AB} + \\overrightarrow{AC}|\\).",
        "Dựng hình thoi \\(ABDC\\) góc \\(60^\\circ\\): \\(|\\overrightarrow{AB}+\\overrightarrow{AC}| = AD = a\\sqrt{3}\\).",
      ],
      [
        "Bài tập 5",
        "Cho hình bình hành \\(ABCD\\) tâm \\(O\\). Tính \\(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD}\\).",
        "Vì \\(\\overrightarrow{OA} + \\overrightarrow{OC} = \\vec{0}\\) và \\(\\overrightarrow{OB} + \\overrightarrow{OD} = \\vec{0}\\) nên tổng bằng \\(\\vec{0}\\).",
      ],
    ],
  },

  "g10-c4-l9": {
    methods: [
      [
        "Phân tích một vectơ theo hai vectơ không cùng phương",
        "Chèn điểm thích hợp và vận dụng hệ thức trung điểm \\(\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}\\), \\(\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}\\), trọng tâm \\(\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}=3\\overrightarrow{MG}\\).",
      ],
      [
        "Chứng minh 3 điểm thẳng hàng hoặc 2 đường thẳng song song",
        "Biểu diễn \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{AC}\\) theo hai vectơ cơ sở \\(\\vec{a}, \\vec{b}\\), rồi chỉ ra \\(\\overrightarrow{AB} = k\\overrightarrow{AC}\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Biểu diễn vectơ trung tuyến",
        "Cho tam giác \\(ABC\\), trung tuyến \\(AM\\), trọng tâm \\(G\\). Biểu diễn \\(\\overrightarrow{AG}\\) theo \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{AC}\\).",
        "\\(\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC})\\), suy ra \\(\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}\\).",
      ],
      [
        "Ví dụ 3. Xác định vị trí điểm từ đẳng thức vectơ",
        "Cho đoạn thẳng \\(AB\\). Tìm điểm \\(M\\) sao cho \\(2\\overrightarrow{MA} + 3\\overrightarrow{MB} = \\vec{0}\\).",
        "\\(2\\overrightarrow{MA} + 3(\\overrightarrow{MA} + \\overrightarrow{AB}) = \\vec{0} \\Leftrightarrow 5\\overrightarrow{MA} = -3\\overrightarrow{AB} \\Leftrightarrow \\overrightarrow{AM} = \\frac{3}{5}\\overrightarrow{AB}\\). Vậy \\(M\\) nằm trên đoạn \\(AB\\) sao cho \\(AM = \\frac{3}{5}AB\\).",
      ],
      [
        "Ví dụ 4. Chứng minh 3 điểm thẳng hàng",
        "Cho tam giác \\(ABC\\), trung điểm \\(M\\) của \\(BC\\). Lấy \\(N\\) trên \\(AC\\) sao cho \\(AN = \\frac{1}{3}AC\\), \\(I\\) là trung điểm \\(AM\\). Chứng minh \\(B, I, N\\) thẳng hàng.",
        "\\(\\overrightarrow{BI} = \\frac{1}{2}(\\overrightarrow{BA}+\\overrightarrow{BM}) = -\\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{4}(\\overrightarrow{AC}-\\overrightarrow{AB}) = -\\frac{3}{4}\\overrightarrow{AB} + \\frac{1}{4}\\overrightarrow{AC}\\). Lại có \\(\\overrightarrow{BN} = -\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC} = \\frac{4}{3}\\overrightarrow{BI}\\). Vậy \\(B, I, N\\) thẳng hàng.",
      ],
      [
        "Ví dụ 5. Đẳng thức trọng tâm của hai tam giác",
        "Gọi \\(G\\) là trọng tâm \\(\\triangle ABC\\). Lấy \\(A', B', C'\\) lần lượt là trung điểm \\(BC, CA, AB\\). Chứng minh \\(G\\) cũng là trọng tâm \\(\\triangle A'B'C'\\).",
        "\\(\\overrightarrow{GA'} + \\overrightarrow{GB'} + \\overrightarrow{GC'} = \\frac{1}{2}(\\overrightarrow{GB}+\\overrightarrow{GC}) + \\frac{1}{2}(\\overrightarrow{GC}+\\overrightarrow{GA}) + \\frac{1}{2}(\\overrightarrow{GA}+\\overrightarrow{GB}) = \\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC} = \\vec{0}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho tam giác \\(ABC\\) với điểm \\(D\\) thuộc cạnh \\(BC\\) sao cho \\(BD = 2DC\\). Biểu diễn \\(\\overrightarrow{AD}\\) theo \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{AC}\\).",
        "\\(\\overrightarrow{AD} = \\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{BC} = \\frac{1}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AC}\\).",
      ],
      [
        "Bài tập 3",
        "Cho hình bình hành \\(ABCD\\) tâm \\(O\\). Đặt \\(\\overrightarrow{AB} = \\vec{a}, \\overrightarrow{AD} = \\vec{b}\\). Biểu diễn \\(\\overrightarrow{BO}\\) theo \\(\\vec{a}, \\vec{b}\\).",
        "\\(\\overrightarrow{BO} = \\frac{1}{2}\\overrightarrow{BD} = \\frac{1}{2}(\\vec{b} - \\vec{a})\\).",
      ],
      [
        "Bài tập 4",
        "Cho tứ giác \\(ABCD\\), \\(M, N\\) là trung điểm \\(AB, CD\\). Chứng minh \\(\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{MN}\\).",
        "Chèn \\(M, N\\): \\(\\overrightarrow{AD} + \\overrightarrow{BC} = (\\overrightarrow{AM}+\\overrightarrow{MN}+\\overrightarrow{ND}) + (\\overrightarrow{BM}+\\overrightarrow{MN}+\\overrightarrow{NC}) = 2\\overrightarrow{MN}\\).",
      ],
      [
        "Bài tập 5",
        "Cho tam giác \\(ABC\\) đều cạnh \\(a\\) trọng tâm \\(G\\). Tính \\(|\\overrightarrow{AB} + \\overrightarrow{AC} + 2\\overrightarrow{AG}|\\).",
        "Vì \\(\\overrightarrow{AB} + \\overrightarrow{AC} = 3\\overrightarrow{AG}\\) nên tổng bằng \\(|5\\overrightarrow{AG}| = 5 \\cdot \\frac{a\\sqrt{3}}{3} = \\frac{5a\\sqrt{3}}{3}\\).",
      ],
    ],
  },

  "g10-c4-l10": {
    methods: [
      [
        "Tính tọa độ vectơ, trung điểm và trọng tâm",
        "\\(\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)\\), trung điểm \\(I\\left(\\frac{x_A+x_B}{2}; \\frac{y_A+y_B}{2}\\right)\\), trọng tâm \\(G\\left(\\frac{x_A+x_B+x_C}{3}; \\frac{y_A+y_B+y_C}{3}\\right)\\).",
      ],
      [
        "Điều kiện hai vectơ cùng phương và tìm điểm thỏa mãn đẳng thức vectơ",
        "\\(\\vec{u}(u_1; u_2)\\) cùng phương \\(\\vec{v}(v_1; v_2) \\Leftrightarrow u_1 v_2 - u_2 v_1 = 0\\). Muốn tìm điểm \\(M(x;y)\\), lập hệ phương trình hoành độ và tung độ.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Phép toán tọa độ vectơ",
        "Cho \\(\\vec{a} = (2; -3)\\), \\(\\vec{b} = (-1; 4)\\). Tìm tọa độ \\(\\vec{u} = 3\\vec{a} - 2\\vec{b}\\).",
        "\\(\\vec{u} = (3(2) - 2(-1); 3(-3) - 2(4)) = (8; -17)\\).",
      ],
      [
        "Ví dụ 3. Tìm đỉnh thứ tư hình bình hành",
        "Cho \\(A(1; 2), B(4; 3), C(2; -1)\\). Tìm tọa độ điểm \\(D\\) để \\(ABCD\\) là hình bình hành.",
        "\\(\\overrightarrow{AB} = (3; 1)\\), \\(\\overrightarrow{DC} = (2-x_D; -1-y_D)\\). Giải \\(\\overrightarrow{AB} = \\overrightarrow{DC} \\Rightarrow D(-1; -2)\\).",
      ],
      [
        "Ví dụ 4. Kiểm tra ba điểm thẳng hàng",
        "Tìm \\(m\\) để ba điểm \\(A(1; 2), B(3; 6), C(4; m)\\) thẳng hàng.",
        "\\(\\overrightarrow{AB} = (2; 4)\\), \\(\\overrightarrow{AC} = (3; m-2)\\). Cùng phương \\(\\Leftrightarrow 2(m-2) - 4 \\cdot 3 = 0 \\Leftrightarrow m = 8\\).",
      ],
      [
        "Ví dụ 5. Phân tích vectơ theo hai vectơ cho trước",
        "Biểu diễn \\(\\vec{c} = (5; 1)\\) theo \\(\\vec{a} = (2; -1)\\) và \\(\\vec{b} = (1; 3)\\).",
        "Giả sử \\(\\vec{c} = m\\vec{a} + n\\vec{b} \\Leftrightarrow \\begin{cases} 2m + n = 5 \\\\ -m + 3n = 1 \\end{cases} \\Leftrightarrow m = 2, n = 1\\). Vậy \\(\\vec{c} = 2\\vec{a} + \\vec{b}\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(A(-2; 5), B(4; -1), C(1; 2)\\). Tìm tọa độ trung điểm \\(M\\) của \\(AB\\) và trọng tâm \\(G\\) của \\(\\triangle ABC\\).",
        "\\(M(1; 2)\\), \\(G(1; 2)\\) (nhận xét: \\(C \\equiv M\\) nên 3 điểm thẳng hàng).",
      ],
      [
        "Bài tập 3",
        "Tìm tọa độ điểm \\(M\\) thỏa mãn \\(\\overrightarrow{MA} + 2\\overrightarrow{MB} = \\vec{0}\\) với \\(A(0; 3), B(3; 0)\\).",
        "\\(x_M = \\frac{0 + 2(3)}{3} = 2\\), \\(y_M = \\frac{3 + 2(0)}{3} = 1 \\Rightarrow M(2; 1)\\).",
      ],
      [
        "Bài tập 4",
        "Tìm \\(x\\) để \\(\\vec{u} = (x; 2)\\) cùng phương với \\(\\vec{v} = (6; -4)\\).",
        "\\(-4x - 12 = 0 \\Leftrightarrow x = -3\\).",
      ],
      [
        "Bài tập 5",
        "Tính chu vi tam giác \\(ABC\\) với \\(A(0;0), B(3;0), C(0;4)\\).",
        "\\(AB = 3, AC = 4, BC = 5 \\Rightarrow\\) chu vi bằng \\(12\\).",
      ],
    ],
  },

  "g10-c4-l11": {
    methods: [
      [
        "Tính tích vô hướng theo định nghĩa và theo tọa độ",
        "Hình học: \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos(\\vec{a}, \\vec{b})\\). Tọa độ: \\(\\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2\\). Đặc biệt \\(\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a}\\cdot\\vec{b} = 0\\).",
      ],
      [
        "Tính góc giữa hai vectơ và ứng dụng chứng minh vuông góc",
        "\\(\\cos(\\vec{a}, \\vec{b}) = \\frac{a_1 b_1 + a_2 b_2}{\\sqrt{a_1^2+a_2^2}\\sqrt{b_1^2+b_2^2}}\\). Để chứng minh \\(AB \\perp CD\\), tính \\(\\overrightarrow{AB} \\cdot \\overrightarrow{CD} = 0\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính góc giữa hai vectơ trong tọa độ",
        "Cho \\(\\vec{u} = (1; 3)\\) và \\(\\vec{v} = (2; -1)\\). Tính \\(\\cos(\\vec{u}, \\vec{v})\\).",
        "\\(\\vec{u}\\cdot\\vec{v} = 2 - 3 = -1\\); \\(|\\vec{u}| = \\sqrt{10}\\), \\(|\\vec{v}| = \\sqrt{5}\\). Vậy \\(\\cos(\\vec{u}, \\vec{v}) = \\frac{-1}{\\sqrt{50}} = -\\frac{\\sqrt{2}}{10}\\).",
      ],
      [
        "Ví dụ 3. Điều kiện vuông góc",
        "Tìm \\(m\\) để \\(\\vec{a} = (m; 2)\\) vuông góc với \\(\\vec{b} = (3; m - 5)\\).",
        "\\(\\vec{a}\\cdot\\vec{b} = 0 \\Leftrightarrow 3m + 2(m - 5) = 0 \\Leftrightarrow 5m = 10 \\Leftrightarrow m = 2\\).",
      ],
      [
        "Ví dụ 4. Tích vô hướng trong tam giác đều",
        "Cho tam giác đều \\(ABC\\) cạnh \\(a\\). Tính \\(\\overrightarrow{AB} \\cdot \\overrightarrow{BC}\\).",
        "Góc \\((\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ\\) (cẩn thận không nhầm \\(60^\\circ\\)!). Vậy \\(\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = a \\cdot a \\cdot \\cos 120^\\circ = -\\frac{a^2}{2}\\).",
      ],
      [
        "Ví dụ 5. Tìm chân đường cao bằng tọa độ",
        "Cho \\(A(1; 3), B(0; 0), C(4; 0)\\). Tìm tọa độ hình chiếu vuông góc \\(H\\) của \\(A\\) trên \\(BC\\).",
        "\\(BC\\) nằm trên trục \\(Ox\\) nên \\(H(x; 0)\\). \\(\\overrightarrow{AH} = (x-1; -3) \\perp \\overrightarrow{BC} = (4; 0) \\Leftrightarrow 4(x-1) = 0 \\Leftrightarrow x = 1\\). Vậy \\(H(1; 0)\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(A(1;1), B(3;2), C(2;4)\\). Chứng minh tam giác \\(ABC\\) vuông cân tại \\(B\\).",
        "\\(\\overrightarrow{BA} = (-2;-1)\\), \\(\\overrightarrow{BC} = (-1;2)\\). \\(\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 2 - 2 = 0\\) và \\(BA = BC = \\sqrt{5}\\).",
      ],
      [
        "Bài tập 3",
        "Tính góc giữa \\(\\vec{a} = (1; -1)\\) và \\(\\vec{b} = (0; 3)\\).",
        "\\(\\cos(\\vec{a}, \\vec{b}) = \\frac{-3}{\\sqrt{2} \\cdot 3} = -\\frac{\\sqrt{2}}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 135^\\circ\\).",
      ],
      [
        "Bài tập 4",
        "Cho \\(|\\vec{a}| = 3, |\\vec{b}| = 4\\) và \\(|\\vec{a} + \\vec{b}| = 5\\). Tính \\(\\vec{a} \\cdot \\vec{b}\\).",
        "Bình phương hai vế: \\(a^2 + 2\\vec{a}\\cdot\\vec{b} + b^2 = 25 \\Leftrightarrow 9 + 16 + 2\\vec{a}\\cdot\\vec{b} = 25 \\Rightarrow \\vec{a}\\cdot\\vec{b} = 0\\).",
      ],
      [
        "Bài tập 5",
        "Một lực \\(\\vec{F}\\) có độ lớn \\(50\\text{ N}\\) kéo vật trượt \\(10\\text{ m}\\) theo phương hợp với \\(\\vec{F}\\) góc \\(60^\\circ\\). Tính công sinh bởi lực \\(\\vec{F}\\).",
        "\\(A = \\vec{F}\\cdot\\vec{d} = 50 \\cdot 10 \\cdot \\cos 60^\\circ = 250\\text{ J}\\).",
      ],
    ],
  },

  "g10-c4-review": {
    methods: [
      [
        "Chọn phương pháp hình học thuần túy hoặc phương pháp tọa độ",
        "Nếu bài cho hệ trục hoặc dễ gắn tọa độ (hình vuông, chữ nhật, tam giác vuông) thì dùng tọa độ tính rất nhanh; nếu bài hình tổng quát thì dùng phân tích vectơ và tích vô hướng.",
      ],
      [
        "Cực trị độ dài tổng vectơ",
        "Thu gọn \\(|\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB}| = |\\alpha + \\beta| \\cdot MI\\) với \\(I\\) là điểm thỏa mãn \\(\\alpha\\overrightarrow{IA} + \\beta\\overrightarrow{IB} = \\vec{0}\\), rồi tìm vị trí \\(M\\) sao cho \\(MI\\) nhỏ nhất.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tìm trực tâm tam giác bằng tọa độ",
        "Cho \\(A(0; 4), B(-2; 0), C(2; 0)\\). Tìm trực tâm \\(H\\) của tam giác \\(ABC\\).",
        "Tam giác cân tại \\(A\\) trên \\(Oy\\) nên \\(H(0; y)\\). \\(\\overrightarrow{BH}=(2; y) \\perp \\overrightarrow{AC}=(2; -4) \\Leftrightarrow 4 - 4y = 0 \\Leftrightarrow y = 1\\). Vậy \\(H(0; 1)\\).",
      ],
      [
        "Ví dụ 3. Tích vô hướng hai đường chéo hình chữ nhật",
        "Cho hình chữ nhật \\(ABCD\\) có \\(AB = 4, AD = 3\\). Tính \\(\\overrightarrow{AC} \\cdot \\overrightarrow{BD}\\).",
        "\\(\\overrightarrow{AC} \\cdot \\overrightarrow{BD} = (\\overrightarrow{AB}+\\overrightarrow{AD})(\\overrightarrow{AD}-\\overrightarrow{AB}) = AD^2 - AB^2 = 9 - 16 = -7\\).",
      ],
      [
        "Ví dụ 4. Cực trị độ dài tổng vectơ trên trục \\(Ox\\)",
        "Cho \\(A(1; 2), B(5; 4)\\). Tìm điểm \\(M \\in Ox\\) để \\(|\\overrightarrow{MA} + \\overrightarrow{MB}|\\) nhỏ nhất.",
        "Gọi \\(I(3; 3)\\) là trung điểm \\(AB\\). Ta có \\(|\\overrightarrow{MA} + \\overrightarrow{MB}| = 2MI\\) nhỏ nhất khi \\(M\\) là hình chiếu của \\(I\\) lên \\(Ox\\), tức \\(M(3; 0)\\).",
      ],
      [
        "Ví dụ 5. Chứng minh vuông góc bằng tích vô hướng",
        "Cho hình vuông \\(ABCD\\), \\(M\\) là trung điểm \\(BC\\), \\(N\\) là trung điểm \\(CD\\). Chứng minh \\(AM \\perp BN\\).",
        "Gắn \\(A(0;0), B(2;0), C(2;2), D(0;2)\\) suy ra \\(M(2;1), N(1;2)\\). \\(\\overrightarrow{AM}=(2;1)\\), \\(\\overrightarrow{BN}=(-1;2)\\), tích vô hướng \\(-2+2=0 \\Rightarrow AM \\perp BN\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Cho \\(A(1; 0), B(0; 3), C(-3; -5)\\). Tìm tâm đường tròn ngoại tiếp tam giác \\(ABC\\) biết nó nằm trên trục \\(Oy\\) hay không? Hãy tìm trực tiếp \\(I(x;y)\\) sao cho \\(IA = IB = IC\\).",
        "Giải \\(IA^2=IB^2 \\Rightarrow -2x+1=-6y+9 \\Rightarrow x-3y=-4\\) và \\(IA^2=IC^2 \\Rightarrow 8x+10y=33\\). Được \\(I\\left(\\frac{59}{34}; \\frac{65}{34}\\right)\\).",
      ],
      [
        "Bài tập 3",
        "Cho \\(|\\vec{a}| = 2, |\\vec{b}| = 3, (\\vec{a}, \\vec{b}) = 60^\\circ\\). Tính \\(|2\\vec{a} - \\vec{b}|\\).",
        "\\(|2\\vec{a}-\\vec{b}|^2 = 4a^2 - 4\\vec{a}\\cdot\\vec{b} + b^2 = 16 - 4(2)(3)(1/2) + 9 = 13 \\Rightarrow |2\\vec{a}-\\vec{b}| = \\sqrt{13}\\).",
      ],
      [
        "Bài tập 4",
        "Tìm điểm \\(M \\in Oy\\) sao cho \\(\\triangle MAB\\) vuông tại \\(M\\) với \\(A(2; 1), B(2; 5)\\).",
        "\\(M(0; y)\\): \\(\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 4 + (1-y)(5-y) = y^2 - 6y + 9 = (y-3)^2 = 0 \\Rightarrow y = 3\\). Vậy \\(M(0;3)\\).",
      ],
      [
        "Bài tập 5",
        "Cho \\(A(-1; 2), B(3; 0), C(2; 4)\\). Tính góc \\(\\widehat{BAC}\\).",
        "\\(\\overrightarrow{AB}=(4;-2), \\overrightarrow{AC}=(3;2) \\Rightarrow \\cos A = \\frac{12-4}{\\sqrt{20}\\sqrt{13}} = \\frac{4}{\\sqrt{65}} \\Rightarrow \\widehat{A} \\approx 60^\\circ 15'\\).",
      ],
    ],
  },

  "g10-c5-l12": {
    methods: [
      [
        "Xác định sai số tuyệt đối, sai số tương đối",
        "Sai số tuyệt đối \\(\\Delta_a = |\\bar{a} - a| \\le d\\); sai số tương đối \\(\\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{d}{|a|}\\). Sai số tương đối càng nhỏ thì phép đo càng chính xác.",
      ],
      [
        "Quy tròn số theo độ chính xác \\(d\\) cho trước",
        "Xác định hàng lớn nhất của \\(d\\), sau đó quy tròn số gần đúng \\(a\\) đến <strong>hàng lớn hơn một bậc</strong> ngay bên trái hàng đó.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Quy tròn với độ chính xác ở phần thập phân",
        "Viết số quy tròn của \\(a = 3{,}141592\\) với độ chính xác \\(d = 0{,}005\\).",
        "Hàng lớn nhất của \\(d = 0{,}005\\) là hàng phần nghìn, nên quy tròn \\(a\\) đến hàng phần trăm: \\(3{,}14\\).",
      ],
      [
        "Ví dụ 3. Quy tròn với độ chính xác ở phần nguyên",
        "Viết số quy tròn của dân số \\(a = 98\\,564\\,210\\) với độ chính xác \\(d = 300\\).",
        "Hàng lớn nhất của \\(d = 300\\) là hàng trăm, nên quy tròn \\(a\\) đến hàng nghìn: \\(98\\,564\\,000\\).",
      ],
      [
        "Ví dụ 4. So sánh độ chính xác hai phép đo",
        "Phép đo A cho \\(100\\text{ cm} \\pm 0{,}5\\text{ cm}\\); phép đo B cho \\(20\\text{ cm} \\pm 0{,}2\\text{ cm}\\). Phép đo nào chính xác hơn?",
        "\\(\\delta_A \\le \\frac{0{,}5}{100} = 0{,}5\\%\\); \\(\\delta_B \\le \\frac{0{,}2}{20} = 1\\%\\). Vì \\(\\delta_A < \\delta_B\\) nên phép đo A chính xác hơn.",
      ],
      [
        "Ví dụ 5. Ước lượng sai số tuyệt đối của số gần đúng",
        "Dùng giá trị \\(1{,}41\\) xấp xỉ cho \\(\\sqrt{2} = 1{,}41421...\\). Ước lượng sai số tuyệt đối và sai số tương đối.",
        "\\(\\Delta = |\\sqrt{2} - 1{,}41| < 0{,}005\\); \\(\\delta < \\frac{0{,}005}{1{,}41} \\approx 0{,}35\\%\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Quy tròn số \\(a = 15{,}7846\\) với độ chính xác \\(d = 0{,}02\\).",
        "Hàng lớn nhất của \\(d\\) là hàng phần trăm \\(\\Rightarrow\\) quy tròn đến hàng phần mười: \\(15{,}8\\).",
      ],
      [
        "Bài tập 3",
        "Quy tròn số \\(b = 247\\,689\\) với độ chính xác \\(d = 50\\).",
        "Hàng lớn nhất của \\(d\\) là hàng chục \\(\\Rightarrow\\) quy tròn đến hàng trăm: \\(247\\,700\\).",
      ],
      [
        "Bài tập 4",
        "Biết \\(\\bar{a} = 12{,}45 \\pm 0{,}03\\). Tìm khoảng chứa giá trị đúng \\(\\bar{a}\\).",
        "\\(\\bar{a} \\in [12{,}42; 12{,}48]\\).",
      ],
      [
        "Bài tập 5",
        "Cho \\(\\frac{1}{3} \\approx 0{,}33\\). Tính sai số tuyệt đối và đánh giá sai số tương đối.",
        "\\(\\Delta = \\frac{1}{3} - 0{,}33 = \\frac{1}{300} \\approx 0{,}0033\\); \\(\\delta = \\frac{1/300}{0{,}33} = \\frac{1}{99} \\approx 1{,}01\\%\\).",
      ],
    ],
  },

  "g10-c5-l13": {
    methods: [
      [
        "Tính số trung bình cộng và mốt",
        "\\(\\bar{x} = \\frac{x_1+x_2+\\dots+x_n}{n}\\) (hoặc bảng tần số \\(\\bar{x} = \\frac{\\sum n_i x_i}{n}\\)). Mốt \\(M_o\\) là giá trị có tần số xuất hiện lớn nhất.",
      ],
      [
        "Tìm trung vị \\(M_e\\) và tứ phân vị \\(Q_1, Q_2, Q_3\\)",
        "Bước 1: Sắp xếp mẫu theo thứ tự không giảm. Bước 2: \\(Q_2 = M_e\\) là số chính giữa (\\(n\\) lẻ) hoặc trung bình cộng hai số giữa (\\(n\\) chẵn). Bước 3: \\(Q_1\\) là trung vị nửa bên trái \\(Q_2\\), \\(Q_3\\) là trung vị nửa bên phải \\(Q_2\\) (không tính phần tử chính giữa khi \\(n\\) lẻ).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Trung bình, trung vị, mốt của mẫu cỡ lẻ",
        "Cho mẫu điểm: \\(5; 7; 7; 8; 9; 9; 9\\). Tìm \\(\\bar{x}, M_e, M_o\\).",
        "\\(\\bar{x} = \\frac{54}{7} \\approx 7{,}71\\); \\(M_e = 8\\) (vị trí thứ 4); \\(M_o = 9\\) (xuất hiện 3 lần).",
      ],
      [
        "Ví dụ 3. Tứ phân vị của mẫu cỡ chẵn",
        "Tìm \\(Q_1, Q_2, Q_3\\) của mẫu: \\(2; 4; 5; 7; 8; 10; 12; 15\\).",
        "\\(n = 8\\). \\(Q_2 = \\frac{7+8}{2} = 7{,}5\\). Nửa trái \\(\\{2;4;5;7\\} \\Rightarrow Q_1 = \\frac{4+5}{2} = 4{,}5\\). Nửa phải \\(\\{8;10;12;15\\} \\Rightarrow Q_3 = \\frac{10+12}{2} = 11\\).",
      ],
      [
        "Ví dụ 4. Tứ phân vị của mẫu cỡ lẻ",
        "Tìm \\(Q_1, Q_2, Q_3\\) của mẫu: \\(3; 5; 6; 8; 10; 11; 14\\).",
        "\\(n = 7\\). \\(Q_2 = 8\\). Nửa trái \\(\\{3; 5; 6\\} \\Rightarrow Q_1 = 5\\). Nửa phải \\(\\{10; 11; 14\\} \\Rightarrow Q_3 = 11\\).",
      ],
      [
        "Ví dụ 5. Lựa chọn số trung bình hay trung vị khi có ngoại lệ",
        "Lương (triệu đồng) của 5 nhân viên là \\(7; 8; 8; 9; 50\\). Tính \\(\\bar{x}\\) và \\(M_e\\); số nào đại diện hợp lí hơn?",
        "\\(\\bar{x} = 16{,}4\\), \\(M_e = 8\\). Vì giá trị \\(50\\) là ngoại lệ quá lớn làm lệch số trung bình, nên trung vị \\(M_e = 8\\) đại diện hợp lí hơn.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm \\(\\bar{x}, M_e, Q_1, Q_3\\) của mẫu: \\(10; 12; 15; 15; 18; 20\\).",
        "\\(\\bar{x} = 15\\); \\(Q_2 = M_e = 15\\); \\(Q_1 = 12\\); \\(Q_3 = 18\\).",
      ],
      [
        "Bài tập 3",
        "Bảng cỡ giày bán ra: cỡ \\(38\\) (4 đôi), \\(39\\) (11 đôi), \\(40\\) (9 đôi), \\(41\\) (6 đôi). Tìm mốt và cỡ trung bình.",
        "\\(M_o = 39\\); \\(\\bar{x} = \\frac{38\\cdot 4 + 39\\cdot 11 + 40\\cdot 9 + 41\\cdot 6}{30} = \\frac{1187}{30} \\approx 39{,}57\\).",
      ],
      [
        "Bài tập 4",
        "Điểm kiểm tra của 9 học sinh sau khi sắp xếp là \\(4; 5; 6; 6; 7; 8; 8; 9; 10\\). Tìm tứ phân vị.",
        "\\(Q_2 = 7\\); \\(Q_1 = \\frac{5+6}{2} = 5{,}5\\); \\(Q_3 = \\frac{8+9}{2} = 8{,}5\\).",
      ],
      [
        "Bài tập 5",
        "Một mẫu 5 số có trung bình là \\(12\\). Thêm một số \\(x\\) vào mẫu thì trung bình mới là \\(14\\). Tìm \\(x\\).",
        "Tổng 5 số ban đầu là \\(60\\), tổng 6 số sau là \\(84 \\Rightarrow x = 84 - 60 = 24\\).",
      ],
    ],
  },

  "g10-c5-l14": {
    methods: [
      [
        "Tính khoảng biến thiên, khoảng tứ phân vị và phát hiện giá trị bất thường",
        "\\(R = x_{\\max} - x_{\\min}\\), \\(\\Delta_Q = Q_3 - Q_1\\). Giá trị \\(x\\) là bất thường (ngoại lệ) nếu \\(x > Q_3 + 1{,}5\\Delta_Q\\) hoặc \\(x < Q_1 - 1{,}5\\Delta_Q\\).",
      ],
      [
        "Tính phương sai và độ lệch chuẩn",
        "\\(s^2 = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^n x_i^2 - \\bar{x}^2\\); độ lệch chuẩn \\(s = \\sqrt{s^2}\\). \\(s\\) càng nhỏ thì số liệu càng tập trung (ổn định).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính phương sai bằng công thức rút gọn",
        "Tính phương sai và độ lệch chuẩn của mẫu: \\(2; 4; 6; 8; 10\\).",
        "\\(\\bar{x} = 6\\). \\(s^2 = \\frac{(2-6)^2+(4-6)^2+0+(8-6)^2+(10-6)^2}{5} = \\frac{40}{5} = 8\\); \\(s = 2\\sqrt{2} \\approx 2{,}83\\).",
      ],
      [
        "Ví dụ 3. Phát hiện giá trị bất thường",
        "Cho mẫu: \\(10; 11; 12; 13; 14; 15; 30\\). Kiểm tra xem \\(30\\) có phải giá trị bất thường không.",
        "\\(Q_1 = 11, Q_3 = 15 \\Rightarrow \\Delta_Q = 4\\). Ngưỡng trên \\(Q_3 + 1{,}5\\Delta_Q = 15 + 6 = 21\\). Vì \\(30 > 21\\) nên \\(30\\) là giá trị bất thường.",
      ],
      [
        "Ví dụ 4. So sánh độ ổn định của hai học sinh",
        "An có điểm: \\(7; 8; 8; 9\\). Bình có điểm: \\(5; 8; 9; 10\\). Ai học ổn định hơn?",
        "Cả hai cùng có \\(\\bar{x} = 8\\). \\(s_{An}^2 = \\frac{1+0+0+1}{4} = 0{,}5\\); \\(s_{Binh}^2 = \\frac{9+0+1+4}{4} = 3{,}5\\). Vì \\(s_{An} < s_{Binh}\\) nên An học ổn định hơn.",
      ],
      [
        "Ví dụ 5. Khoảng biến thiên và khoảng tứ phân vị",
        "Cho mẫu: \\(3; 5; 7; 8; 9; 11; 12; 16\\). Tính \\(R\\) và \\(\\Delta_Q\\).",
        "\\(R = 16 - 3 = 13\\). \\(Q_1 = 6, Q_3 = 11{,}5 \\Rightarrow \\Delta_Q = 5{,}5\\).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tính phương sai và độ lệch chuẩn của mẫu: \\(1; 3; 5; 7\\).",
        "\\(\\bar{x} = 4\\); \\(s^2 = \\frac{9+1+1+9}{4} = 5\\); \\(s = \\sqrt{5} \\approx 2{,}24\\).",
      ],
      [
        "Bài tập 3",
        "Nếu cộng thêm \\(5\\) vào tất cả các số liệu của một mẫu thì số trung bình và phương sai thay đổi thế nào?",
        "Số trung bình tăng thêm \\(5\\), còn phương sai và độ lệch chuẩn <strong>không đổi</strong>.",
      ],
      [
        "Bài tập 4",
        "Mẫu số liệu có \\(Q_1 = 20, Q_3 = 32\\). Xác định khoảng các giá trị không bất thường.",
        "\\(\\Delta_Q = 12\\), \\(1{,}5\\Delta_Q = 18\\). Các giá trị bình thường nằm trong \\([2; 50]\\).",
      ],
      [
        "Bài tập 5",
        "Bảng tần số: giá trị \\(6\\) (2 lần), \\(7\\) (3 lần), \\(8\\) (3 lần), \\(9\\) (2 lần). Tính phương sai.",
        "\\(n = 10, \\bar{x} = 7{,}5\\). \\(s^2 = \\frac{2(2{,}25)+3(0{,}25)+3(0{,}25)+2(2{,}25)}{10} = 1{,}05\\).",
      ],
    ],
  },

  "g10-c5-review": {
    methods: [
      [
        "Quy trình phân tích đầy đủ một mẫu số liệu không ghép nhóm",
        "Sắp xếp tăng dần \\(\\rightarrow\\) tìm \\(\\bar{x}, M_o, Q_1, Q_2, Q_3\\) \\(\\rightarrow\\) tính \\(R, \\Delta_Q, s^2, s\\) \\(\\rightarrow\\) lọc ngoại lệ và nhận xét độ phân tán.",
      ],
      [
        "Biến đổi tuyến tính mẫu số liệu",
        "Nếu \\(y_i = ax_i + b\\) thì \\(\\bar{y} = a\\bar{x} + b\\) và \\(s_y = |a|s_x\\).",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tổng hợp 5 số đặc trưng",
        "Cho mẫu: \\(4; 6; 6; 8; 10; 14\\). Tính \\(\\bar{x}, M_e, M_o, R, \\Delta_Q\\).",
        "\\(\\bar{x} = 8\\); \\(M_e = 7\\); \\(M_o = 6\\); \\(R = 10\\); \\(Q_1 = 6, Q_3 = 10 \\Rightarrow \\Delta_Q = 4\\).",
      ],
      [
        "Ví dụ 3. Quy tròn và tính sai số tương đối",
        "Một cây cầu dài \\(1248\\text{ m} \\pm 2\\text{ m}\\). Hãy viết số quy tròn và ước lượng sai số tương đối.",
        "\\(d = 2\\) (hàng đơn vị) \\(\\Rightarrow\\) quy tròn hàng chục: \\(1250\\text{ m}\\). \\(\\delta \\le \\frac{2}{1248} \\approx 0{,}16\\%\\).",
      ],
      [
        "Ví dụ 4. Ảnh hưởng của nhân hằng số lên độ lệch chuẩn",
        "Một mẫu có \\(\\bar{x} = 10\\) và \\(s = 2\\). Nếu nhân mỗi giá trị với \\(3\\) rồi trừ \\(4\\) thì trung bình và độ lệch chuẩn mới là bao nhiêu?",
        "\\(\\bar{y} = 3(10) - 4 = 26\\); \\(s_y = 3 \\cdot 2 = 6\\).",
      ],
      [
        "Ví dụ 5. Đánh giá hai dây chuyền đóng gói",
        "Khối lượng (g) gói trà dây chuyền I: \\(99; 100; 100; 101\\); dây chuyền II: \\(97; 100; 100; 103\\). Dây chuyền nào đạt chuẩn đều hơn?",
        "Cả hai đều có \\(\\bar{x} = 100\\). \\(s_I = \\sqrt{0{,}5} \\approx 0{,}71\\), \\(s_{II} = \\sqrt{4{,}5} \\approx 2{,}12\\). Dây chuyền I ổn định hơn.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Tìm giá trị bất thường (nếu có) trong mẫu: \\(2; 15; 16; 17; 18; 19; 20\\).",
        "\\(Q_1 = 15, Q_3 = 19, \\Delta_Q = 4\\). Ngưỡng dưới \\(15 - 6 = 9\\). Vì \\(2 < 9\\) nên \\(2\\) là giá trị bất thường.",
      ],
      [
        "Bài tập 3",
        "Tính phương sai của mẫu: \\(10; 10; 12; 14; 14\\).",
        "\\(\\bar{x} = 12\\); \\(s^2 = \\frac{4+4+0+4+4}{5} = 3{,}2\\).",
      ],
      [
        "Bài tập 4",
        "Viết số quy tròn của \\(0{,}87342\\) với độ chính xác \\(d = 0{,}004\\).",
        "Quy tròn đến hàng phần trăm: \\(0{,}87\\).",
      ],
      [
        "Bài tập 5",
        "Mẫu 4 số \\(a, b, c, d\\) có tổng bằng \\(20\\) và tổng bình phương bằng \\(116\\). Tính phương sai của mẫu.",
        "\\(\\bar{x} = 5\\); \\(s^2 = \\frac{116}{4} - 5^2 = 29 - 25 = 4\\).",
      ],
    ],
  },

  "g10-hdtn-1-l1": {
    methods: [
      [
        "Tính lãi đơn và lãi kép trong tiết kiệm",
        "Lãi đơn: \\(A = P(1 + nr)\\). Lãi kép: \\(A = P(1 + r)^n\\), trong đó \\(P\\) là vốn gốc, \\(r\\) là lãi suất mỗi kì, \\(n\\) là số kì hạn.",
      ],
      [
        "Lập kế hoạch chi tiêu và cân đối ngân sách",
        "Phân loại khoản thu nhập, chi tiêu thiết yếu, chi tiêu linh hoạt và tiết kiệm (ví dụ quy tắc 50-30-20), dùng bất phương trình bậc nhất kiểm soát ngân sách.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. So sánh lãi đơn và lãi kép",
        "Gửi \\(20\\) triệu đồng lãi suất \\(6\\%/\\text{năm}\\) trong \\(3\\) năm. Tính số tiền nhận được theo lãi đơn và lãi kép.",
        "Lãi đơn: \\(20(1 + 3 \\cdot 0{,}06) = 23{,}6\\) triệu. Lãi kép: \\(20(1{,}06)^3 \\approx 23{,}82\\) triệu đồng.",
      ],
      [
        "Ví dụ 3. Quy đổi lãi suất theo kì ghép lãi",
        "Gửi \\(10\\) triệu với lãi suất \\(8\\%/\\text{năm}\\), ghép lãi theo quý trong \\(1\\) năm. Tính số tiền nhận được.",
        "Mỗi quý lãi \\(r = 2\\%\\), có \\(4\\) quý: \\(A = 10(1{,}02)^4 \\approx 10{,}824\\) triệu đồng.",
      ],
      [
        "Ví dụ 4. Thuế giá trị gia tăng và chiết khấu",
        "Một chiếc máy tính giá niêm yết \\(15\\) triệu được giảm \\(10\\%\\), sau đó cộng thêm \\(8\\%\\) VAT. Tính giá phải trả.",
        "Sau giảm giá: \\(15 \\cdot 0{,}9 = 13{,}5\\) triệu. Cộng VAT: \\(13{,}5 \\cdot 1{,}08 = 14{,}58\\) triệu đồng.",
      ],
      [
        "Ví dụ 5. Mua trả góp có lãi suất đơn giản",
        "Mua điện thoại \\(12\\) triệu, trả trước \\(3\\) triệu, phần còn lại trả góp trong \\(6\\) tháng với lãi \\(1{,}5\\%/\\text{tháng}\\) tính trên dư nợ gốc. Tính tiền trả mỗi tháng.",
        "Nợ gốc \\(9\\) triệu; lãi mỗi tháng \\(9 \\cdot 0{,}015 = 0{,}135\\) triệu; gốc mỗi tháng \\(1{,}5\\) triệu \\(\\Rightarrow\\) trả \\(1{,}635\\) triệu/tháng.",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Gửi \\(50\\) triệu lãi kép \\(7\\%/\\text{năm}\\) trong \\(2\\) năm. Tính tiền lãi thu được.",
        "\\(A = 50(1{,}07)^2 = 57{,}245\\) triệu \\(\\Rightarrow\\) tiền lãi là \\(7{,}245\\) triệu đồng.",
      ],
      [
        "Bài tập 3",
        "Thu nhập tháng \\(12\\) triệu theo quy tắc 50-30-20. Tính số tiền dành cho tiết kiệm sau \\(1\\) năm.",
        "Tiết kiệm mỗi tháng \\(20\\% \\cdot 12 = 2{,}4\\) triệu; sau \\(1\\) năm là \\(28{,}8\\) triệu đồng.",
      ],
      [
        "Bài tập 4",
        "Một món hàng giảm giá \\(20\\%\\) còn \\(400\\) nghìn đồng. Tìm giá gốc ban đầu.",
        "Giá gốc \\(= \\frac{400}{0{,}8} = 500\\) nghìn đồng.",
      ],
      [
        "Bài tập 5",
        "So sánh giảm giá liên tiếp \\(10\\%\\) rồi \\(10\\%\\) với giảm một lần \\(20\\%\\).",
        "Giảm liên tiếp còn \\(0{,}9 \\times 0{,}9 = 81\\%\\) (tức giảm \\(19\\%\\)), ít hơn mức giảm một lần \\(20\\%\\).",
      ],
    ],
  },

  "g10-hdtn-1-l2": {
    methods: [
      [
        "Thu thập và xử lí số liệu khảo sát về mạng xã hội",
        "Thiết kế bảng hỏi định lượng (số giờ dùng/ngày, mục đích sử dụng), lập bảng tần số, tính số trung bình, trung vị, tứ phân vị và độ lệch chuẩn để rút ra kết luận khách quan.",
      ],
      [
        "Phát hiện nhóm sử dụng quá mức bằng ngưỡng ngoại lệ",
        "Tính \\(Q_1, Q_3, \\Delta_Q\\) của thời gian dùng mạng xã hội mỗi ngày; học sinh có thời gian \\(> Q_3 + 1{,}5\\Delta_Q\\) cần cảnh báo điều chỉnh thói quen.",
      ],
    ],
    extraExamples: [
      [
        "Ví dụ 2. Tính thời gian trung bình và trung vị",
        "Thời gian (giờ/ngày) dùng mạng xã hội của 7 học sinh là: \\(1; 1{,}5; 2; 2; 2{,}5; 3; 6\\). Tính \\(\\bar{x}, M_e\\).",
        "\\(\\bar{x} = \\frac{18}{7} \\approx 2{,}57\\) giờ; \\(M_e = 2\\) giờ.",
      ],
      [
        "Ví dụ 3. Xác định học sinh dùng quá mức",
        "Với mẫu số liệu ở Ví dụ 2, kiểm tra xem \\(6\\) giờ/ngày có phải giá trị bất thường không.",
        "\\(Q_1 = 1{,}5; Q_3 = 3 \\Rightarrow \\Delta_Q = 1{,}5\\). Ngưỡng trên \\(3 + 1{,}5(1{,}5) = 5{,}25\\). Vì \\(6 > 5{,}25\\) nên \\(6\\) giờ/ngày là bất thường.",
      ],
      [
        "Ví dụ 4. Phân tích tỉ lệ mục đích sử dụng",
        "Khảo sát \\(40\\) học sinh: \\(28\\) em dùng mạng xã hội để học tập, \\(30\\) em để giải trí, \\(22\\) em dùng cho cả hai mục đích. Tính tỉ lệ em chỉ dùng để giải trí.",
        "Số em chỉ giải trí: \\(30 - 22 = 8\\), chiếm \\(\\frac{8}{40} = 20\\%\\).",
      ],
      [
        "Ví dụ 5. Đánh giá mức độ đồng đều thời gian sử dụng",
        "Nhóm A dùng trung bình \\(2\\) giờ/ngày (\\(s = 0{,}4\\)), nhóm B dùng trung bình \\(2\\) giờ/ngày (\\(s = 1{,}5\\)). Nhận xét sự khác biệt.",
        "Nhóm A có thói quen đồng đều quanh \\(2\\) giờ/ngày, còn nhóm B phân hóa mạnh (có bạn dùng rất ít và có bạn dùng quá nhiều).",
      ],
    ],
    extraExercises: [
      [
        "Bài tập 2",
        "Số giờ dùng mạng xã hội trong tuần của 5 bạn là \\(7; 10; 12; 14; 17\\). Tính trung bình và độ lệch chuẩn.",
        "\\(\\bar{x} = 12\\); \\(s^2 = \\frac{25+4+0+4+25}{5} = 11{,}6 \\Rightarrow s \\approx 3{,}41\\) giờ.",
      ],
      [
        "Bài tập 3",
        "Trong \\(50\\) học sinh, \\(35\\) em từng gặp tin giả, \\(20\\) em biết kiểm chứng nguồn tin. Có ít nhất bao nhiêu em vừa từng gặp tin giả vừa biết kiểm chứng?",
        "Ít nhất \\(35 + 20 - 50 = 5\\) em.",
      ],
      [
        "Bài tập 4",
        "Tính khoảng tứ phân vị của số giờ online/ngày: \\(0{,}5; 1; 1{,}5; 2; 2{,}5; 3; 4; 5\\).",
        "\\(Q_1 = 1{,}25; Q_3 = 3{,}5 \\Rightarrow \\Delta_Q = 2{,}25\\) giờ.",
      ],
      [
        "Bài tập 5",
        "Nếu mỗi ngày bạn giảm thời gian lướt mạng từ \\(3\\) giờ xuống \\(1{,}5\\) giờ thì trong \\(1\\) năm (\\(365\\) ngày) tiết kiệm được bao nhiêu giờ?",
        "Tiết kiệm \\(1{,}5 \\times 365 = 547{,}5\\) giờ.",
      ],
    ],
  },
};
