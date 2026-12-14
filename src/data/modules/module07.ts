import { CourseModule } from '../../types/course';

export const module07: CourseModule = {
  id: 'm07',
  number: 8,
  part: 'classical',
  title: 'Máy Vector Hỗ Trợ (Support Vector Machines - SVM)',
  englishTitle: 'Support Vector Machines',
  subtitle:
    'Siêu phẳng phân cách lề cực đại, bài toán đối ngẫu Lagrange & KKT, thủ thuật Kernel cho dữ liệu phi tuyến và Soft-Margin SVM với biến bù slack.',
  estimatedMinutes: 110,
  prerequisites: ['m00', 'm01'],
  pdfResources: [
    {
      title: 'Slide 2026: Support Vector Machines (SVM)',
      filename: 'SVM.pdf',
      type: 'slide',
      pageCount: 39,
    },
    {
      title: 'Slide gốc: Chapter 6 - Support Vector Machine',
      filename: 'Chapter 6 - SVM.pdf',
      type: 'slide',
      pageCount: 44,
    },
    {
      title: 'Bài tập: SVM Homework',
      filename: 'SVM_HW.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'sec-svm-geometry',
      title: 'Hình học Giải tích Siêu phẳng & SVM Biên cứng (Hard-Margin)',
      englishTerms: [
        'Hyperplane',
        'Margin',
        'Maximum Margin Classifier',
        'Support Vectors',
        'Canonical Hyperplane',
      ],
      slidePages: 'SVM.pdf p.3–13 & Chapter 6 p.3–15',
      whyItMatters: String.raw`Với hai lớp dữ liệu tách biệt tuyến tính, có **vô số** đường thẳng (hay siêu phẳng) phân tách đúng 100% tập huấn luyện. Nhưng đường nào tổng quát hóa tốt nhất trên dữ liệu kiểm thử mới? Đường đi sát rạt một lớp sẽ rất dễ phân loại sai chỉ vì một nhiễu nhỏ. **SVM** giải quyết triệt để bài toán chọn siêu phẳng tối ưu bằng cách tìm ranh giới có **lề (margin)** — khoảng trống an toàn hai bên — rộng nhất có thể.`,
      intuition: String.raw`Hãy tưởng tượng bạn cần sơn vạch kẻ phân làn đường giữa hai hàng xe đang đỗ hai bên lề (lớp $+1$ và lớp $-1$). Bạn sẽ không sơn vạch dính sát bánh xe bên trái hay bên phải, mà đặt **con đường rộng nhất có thể** lọt thỏm giữa hai hàng xe và sơn vạch kẻ ở đúng chính giữa! Những chiếc xe đỗ nhô ra sát mép đường nhất chính là các **Support Vectors** — chỉ cần chúng giữ nguyên vị trí, các chiếc xe đỗ lùi sâu vào vỉa hè không ảnh hưởng gì tới vị trí vạch kẻ giữa.`,
      mathContent: String.raw`### 1. Hình học giải tích của Siêu phẳng (Slide trang 3–13)

Xét siêu phẳng phân cách tuyến tính trong $\mathbb{R}^D$:
$$y(x) = w^T x + b = 0$$
- **Tại sao $w$ vuông góc với siêu phẳng?** Lấy hai điểm bất kỳ $x_A, x_B$ nằm trên siêu phẳng ($w^T x_A + b = 0$ và $w^T x_B + b = 0$). Trừ hai phương trình cho nhau ta được $w^T (x_A - x_B) = 0$. Mọi vector $(x_A - x_B)$ nằm trong siêu phẳng đều vuông góc với $w$, nên $w$ là **vector pháp tuyến (normal vector)** của siêu phẳng, còn $b$ quyết định độ dịch so với gốc tọa độ.
- **Khoảng cách có dấu (Signed distance)** từ điểm $x_n$ bất kỳ tới siêu phẳng:
$$d_{\text{signed}}(x_n) = \frac{y(x_n)}{\|w\|_2} = \frac{w^T x_n + b}{\|w\|_2}$$
- **Khoảng cách vuông góc (Perpendicular / Absolute distance):** Khi điểm $x_n$ có nhãn $t_n \in \{+1, -1\}$ và được phân lớp đúng ($t_n = +1 \iff y(x_n) > 0$; $t_n = -1 \iff y(x_n) < 0$), thì $t_n y(x_n) > 0$ và khoảng cách đến siêu phẳng là:
$$d(x_n) = \frac{|y(x_n)|}{\|w\|_2} = \frac{t_n (w^T x_n + b)}{\|w\|_2}$$

### 2. Bài toán Tối ưu Lề cực đại (Hard-Margin Primal, Slide trang 14–15)

**Lề (Margin)** là khoảng cách nhỏ nhất từ siêu phẳng đến điểm dữ liệu gần nhất:
$$\text{margin} = \min_{n} \frac{t_n (w^T x_n + b)}{\|w\|_2}$$
Ta muốn tìm $(w, b)$ để cực đại hóa lề: $\arg\max_{w, b} \left\{ \frac{1}{\|w\|_2} \min_n t_n (w^T x_n + b) \right\}$.
Lưu ý rằng nếu nhân cả $(w, b)$ với một hằng số $c > 0$ thì siêu phẳng $c w^T x + c b = 0$ không đổi. Lợi dụng tự do tỉ lệ này, ta **chuẩn hóa lề (canonical scaling)** sao cho tại các điểm gần nhất (**Support Vectors**):
$$t_n (w^T x_n + b) = 1$$
Khi đó mọi điểm dữ liệu đều thỏa $t_n(w^T x_n + b) \ge 1$, khoảng cách từ siêu phẳng tới mỗi đường biên là $\frac{1}{\|w\|_2}$, nên **bề rộng toàn vùng lề** là $\frac{2}{\|w\|_2}$. Cực đại hóa $\frac{1}{\|w\|_2}$ tương đương tối thiểu hóa $\frac{1}{2}\|w\|_2^2$:
$$\min_{w, b} \frac{1}{2} \|w\|_2^2 \qquad \text{với ràng buộc } t_n (w^T x_n + b) \ge 1 \quad (\forall n = 1, \dots, N)$$
Đây là bài toán **Quy hoạch toàn phương lồi (Convex Quadratic Programming)** nên có **cực tiểu toàn cục duy nhất** (không lo kẹt cực tiểu địa phương như mạng nơ-ron!).`,
      formulas: [
        {
          label: 'Khoảng cách có dấu & Khoảng cách tuyệt đối',
          latex: String.raw`d_{\text{signed}}(x) = \frac{w^T x + b}{\|w\|_2}, \qquad d_{\perp}(x) = \frac{|w^T x + b|}{\|w\|_2}`,
          meaning: String.raw`Khoảng cách Euclid từ điểm $x$ tới siêu phẳng $w^T x + b = 0$; dấu cho biết $x$ nằm về phía nào của mặt phân cách.`,
        },
        {
          label: 'Bề rộng vùng lề (Total Margin Width)',
          latex: String.raw`\text{Width} = \frac{2}{\|w\|_2}`,
          meaning: String.raw`Khoảng cách giữa hai siêu phẳng biên $w^T x + b = +1$ và $w^T x + b = -1$.`,
        },
        {
          label: 'Bài toán Gốc Hard-Margin SVM (Primal)',
          latex: String.raw`\min_{w, b} \frac{1}{2}\|w\|_2^2 \quad \text{s.t.} \quad t_n(w^T x_n + b) \ge 1,\; \forall n`,
          meaning: String.raw`Tối thiểu hóa $\|w\|^2$ để lề $\frac{2}{\|w\|}$ rộng nhất mà không có điểm nào vi phạm vùng lề.`,
        },
      ],
      keyTakeaways: [
        String.raw`Vector $w$ luôn vuông góc với siêu phẳng phân cách; bề rộng lề là $2/\|w\|$.`,
        String.raw`Support Vectors là các điểm nằm đúng trên hai biên $t_n(w^T x_n + b) = 1$.`,
        String.raw`Bài toán Hard-Margin SVM là bài toán tối ưu lồi bậc hai, đảm bảo nghiệm tối ưu toàn cục.`,
      ],
      commonPitfalls: [
        String.raw`Quên chia cho $\|w\|_2$ khi tính khoảng cách từ điểm tới siêu phẳng (nhầm giá trị $y(x)$ với khoảng cách Euclid).`,
        String.raw`Nhầm bề rộng toàn vùng lề ($2/\|w\|$) với khoảng cách từ siêu phẳng tới một biên ($1/\|w\|$).`,
      ],
    },
    {
      id: 'sec-svm-dual',
      title: 'Nhân tử Lagrange, Bài toán Đối ngẫu & Điều kiện KKT',
      englishTerms: [
        'Lagrange Multipliers',
        'Dual Problem',
        'KKT Conditions',
        'Complementary Slackness',
        'Sparsity',
      ],
      slidePages: 'SVM.pdf p.14–28 & Chapter 6 p.16–30',
      whyItMatters: String.raw`Tại sao không giải trực tiếp bài toán Primal theo $(w, b)$ mà phải chuyển sang **bài toán Đối ngẫu (Dual)** theo biến $a = (a_1, \dots, a_N)$? Có 2 lý do sống còn: (1) Bài toán Dual chỉ phụ thuộc vào **tích vô hướng** $x_n^T x_m$, mở đường cho **Kernel Trick** biến SVM thành bộ phân lớp phi tuyến trong không gian vô hạn chiều; (2) Điều kiện KKT tạo ra **tính thưa (sparsity)** — phần lớn $a_n = 0$, mô hình chỉ lưu mỗi Support Vectors!`,
      intuition: String.raw`Hãy hình dung mỗi điểm dữ liệu $x_n$ có một "lực đẩy" $a_n \ge 0$ tác động lên bức tường phân cách. Những điểm nằm tít ở xa vùng biên không cần phải đẩy tường ($a_n = 0$); chỉ những điểm nằm sát mép biên (Support Vectors) mới gồng lực $a_n > 0$ giữ cho bức tường đứng cân bằng ($\sum a_n t_n = 0$). Bức tường cuối cùng chính là tổng hợp cân bằng lực của riêng các Support Vectors!`,
      mathContent: String.raw`### 0. Ví dụ khởi động Nhân tử Lagrange (SVM.pdf p.17–18)

Trước khi giải SVM, xét bài toán tối ưu có ràng buộc đẳng thức: cực đại hóa $f(u, v) = 1 - u^2 - v^2$ với ràng buộc $g(u, v) = u + v - 1 = 0$.
Lập hàm Lagrange $L(u, v, \lambda) = (1 - u^2 - v^2) + \lambda(u + v - 1)$, giải $\frac{\partial L}{\partial u} = -2u + \lambda = 0$, $\frac{\partial L}{\partial v} = -2v + \lambda = 0$, $u+v-1=0 \implies u = v = \frac{1}{2}$. Khi chuyển sang ràng buộc bất đẳng thức $g(x) \ge 0$, điều kiện KKT bổ sung $\lambda \ge 0$ và $\lambda g(x) = 0$.

### 1. Từ Hàm Lagrange tới Bài toán Đối ngẫu (Slide trang 23–28)

Với mỗi ràng buộc bất đẳng thức $t_n(w^T x_n + b) - 1 \ge 0$, ta gán một nhân tử Lagrange $a_n \ge 0$ và lập hàm Lagrange:
$$L(w, b, a) = \frac{1}{2}\|w\|_2^2 - \sum_{n=1}^{N} a_n \big( t_n (w^T x_n + b) - 1 \big)$$
Cho đạo hàm riêng theo các biến gốc $w, b$ bằng $0$:
$$\frac{\partial L}{\partial w} = 0 \implies w = \sum_{n=1}^{N} a_n t_n x_n$$
$$\frac{\partial L}{\partial b} = 0 \implies \sum_{n=1}^{N} a_n t_n = 0$$
Thay $w = \sum_{n=1}^N a_n t_n x_n$ ngược vào $L(w, b, a)$ và rút gọn bằng $\sum a_n t_n = 0$, ta thu được **bài toán Đối ngẫu (Dual Representation)**:
$$\max_{a} \; L^*(a) = \sum_{n=1}^{N} a_n - \frac{1}{2} \sum_{n=1}^{N} \sum_{m=1}^{N} a_n a_m t_n t_m (x_n^T x_m)$$
với các ràng buộc:
$$a_n \ge 0 \quad (\forall n), \qquad \sum_{n=1}^{N} a_n t_n = 0$$

### 2. Điều kiện KKT & Giải thích Tính thưa (Sparsity)

Nghiệm tối ưu phải thỏa bộ điều kiện **Karush-Kuhn-Tucker (KKT)**:
1. Khả thi gốc: $t_n (w^T x_n + b) - 1 \ge 0$
2. Khả thi đối ngẫu: $a_n \ge 0$
3. **Bù lỏng (Complementary Slackness):**
$$a_n \big( t_n (w^T x_n + b) - 1 \big) = 0 \qquad (\forall n = 1, \dots, N)$$

Từ phương trình bù lỏng này:
- Nếu điểm $x_n$ nằm **ngoài lề** ($t_n y(x_n) > 1$), thừa số thứ hai khác $0$, bắt buộc **$a_n = 0$**! Điểm đó **biến mất hoàn toàn** khỏi tổng $w = \sum a_n t_n x_n$ và hàm dự đoán $y(x)$.
- Chỉ những điểm nằm **trên biên lề** ($t_n y(x_n) = 1$) mới có thể có $a_n > 0$ — đó chính là các **Support Vectors** (tập $\mathcal{S} = \{n : a_n > 0\}$).

### 3. Tính hệ số $b$ và Hàm quyết định (Slide trang 29–30)

Với mọi Support Vector $x_n$ ($a_n > 0$), ta có $t_n(w^T x_n + b) = 1$. Nhân hai vế với $t_n$ (lưu ý $t_n^2 = 1$):
$$b = t_n - w^T x_n = t_n - \sum_{m \in \mathcal{S}} a_m t_m (x_m^T x_n)$$
Để tăng độ ổn định số học khi tính tay hoặc lập trình, ta lấy trung bình trên toàn bộ tập Support Vectors $\mathcal{S}$:
$$b = \frac{1}{|\mathcal{S}|} \sum_{n \in \mathcal{S}} \left( t_n - \sum_{m \in \mathcal{S}} a_m t_m (x_m^T x_n) \right)$$
*(Ghi chú: Slide trang 29 gõ thiếu số hạng $t_n -$ ở đầu công thức $b$; công thức chính xác phải có $t_n -$ như trên để thỏa $t_n(w^T x_n + b) = 1$).*

Hàm quyết định cho điểm mới $x$:
$$y(x) = \sum_{n \in \mathcal{S}} a_n t_n (x_n^T x) + b, \qquad \hat{t} = \text{sign}(y(x))$$`,
      formulas: [
        {
          label: 'Biểu diễn w và ràng buộc cân bằng đối ngẫu',
          latex: String.raw`w = \sum_{n=1}^{N} a_n t_n x_n, \qquad \sum_{n=1}^{N} a_n t_n = 0`,
          meaning: String.raw`Vector pháp tuyến $w$ là tổ hợp tuyến tính của riêng các Support Vectors có $a_n > 0$.`,
        },
        {
          label: 'Hàm mục tiêu Đối ngẫu SVM',
          latex: String.raw`\max_{a \ge 0} \sum_{n=1}^{N} a_n - \frac{1}{2} \sum_{n=1}^{N}\sum_{m=1}^{N} a_n a_m t_n t_m (x_n^T x_m) \quad \text{s.t.} \quad \sum_{n=1}^{N} a_n t_n = 0`,
          meaning: String.raw`Dữ liệu $x_n$ chỉ xuất hiện qua tích vô hướng $x_n^T x_m$, cho phép thay thế bằng hàm Kernel.`,
        },
        {
          label: 'Điều kiện bù lỏng KKT (Sparsity)',
          latex: String.raw`a_n \big( t_n (w^T x_n + b) - 1 \big) = 0`,
          meaning: String.raw`Điểm ngoài biên ($t_n y(x_n) > 1$) chắc chắn có $a_n = 0$, tạo nên tính thưa đặc trưng của SVM.`,
        },
        {
          label: 'Tính hệ số chặn b từ Support Vectors',
          latex: String.raw`b = \frac{1}{|\mathcal{S}|} \sum_{n \in \mathcal{S}} \left( t_n - \sum_{m \in \mathcal{S}} a_m t_m (x_m^T x_n) \right)`,
          meaning: String.raw`Trung bình trên mọi Support Vectors giúp giảm sai số làm tròn khi giải số.`,
        },
      ],
      keyTakeaways: [
        String.raw`SVM là phương pháp nhân tử thưa (**sparse kernel method**): dự đoán điểm mới chỉ phụ thuộc vào Support Vectors ($a_n > 0$).`,
        String.raw`Điều kiện KKT $a_n(t_n y(x_n) - 1) = 0$ nối trực tiếp vị trí hình học của điểm với nhân tử $a_n$.`,
        String.raw`Luôn kiểm tra điều kiện cân bằng $\sum a_n t_n = 0$ khi giải bài toán đối ngẫu.`,
      ],
      commonPitfalls: [
        String.raw`Quên $t_n$ khi tính $b = t_n - w^T x_n$ (nếu $t_n = -1$ thì $b = -1 - w^T x_n$, không phải $1 - w^T x_n$).`,
        String.raw`Nhầm dấu trừ trong hàm Lagrange $L(w, b, a)$: bài toán gốc là $\min \frac{1}{2}\|w\|^2$, ràng buộc $g_n \ge 0$, nên trừ $\sum a_n g_n$ với $a_n \ge 0$.`,
      ],
    },
    {
      id: 'sec-kernel-trick',
      title: 'Dữ liệu Phi tuyến & Thủ thuật Kernel (Kernel Trick)',
      englishTerms: [
        'Non-linearly Separable',
        'Feature Mapping Phi(x)',
        'Kernel Trick',
        'Polynomial Kernel',
        'Gaussian RBF Kernel',
      ],
      slidePages: 'SVM.pdf p.29–35 & Chapter 6 p.31–39',
      whyItMatters: String.raw`Trong thực tế, rất nhiều tập dữ liệu **không thể tách bằng một đường thẳng** trong không gian gốc (kinh điển nhất là bài toán **XOR** hoặc hai vòng tròn đồng tâm). Nếu nâng dữ liệu lên không gian chiều cao hơn qua ánh xạ $\Phi(x)$, chúng lại trở nên tách biệt tuyến tính! Nhưng tính tường minh $\Phi(x)$ trong không gian hàng triệu hoặc vô hạn chiều là bất khả thi — **Kernel Trick** giải quyết bằng cách tính tích vô hướng $\Phi(x_n)^T \Phi(x_m)$ trực tiếp qua một hàm $K(x_n, x_m)$ siêu nhanh ở không gian gốc.`,
      intuition: String.raw`Hãy tưởng tượng các quân cờ đỏ nằm tụm ở giữa bàn và quân cờ xanh xếp thành vòng tròn bao quanh bên ngoài: trên mặt bàn phẳng 2D, bạn không thể kẻ một đường thẳng nào tách được hai màu. Nhưng nếu bạn gõ nhẹ dưới mặt bàn để hất các quân cờ bay lên không trung 3D theo quy tắc "càng xa tâm càng bay cao" ($z = x_1^2 + x_2^2$), thì lúc này quân đỏ ở dưới thấp, quân xanh bay lên cao — chỉ cần một tờ giấy phẳng cắt ngang là tách đôi hoàn hảo!`,
      mathContent: String.raw`### 1. Ý tưởng Ánh xạ Đặc trưng $\Phi(x)$ (Slide trang 32–35)

Ta biến đổi $x \mapsto \Phi(x) \in \mathbb{R}^M$ ($M > D$) để dữ liệu tách tuyến tính trong không gian mới:
- **Ví dụ 1D (trang 32):** $x \mapsto (x, x^2)$ tách được các điểm lớp $+1$ ở hai đầu và lớp $-1$ ở giữa trên trục số.
- **Ví dụ tọa độ cực (trang 33):** $(u, v) \mapsto (\sqrt{u^2+v^2}, \arctan(v/u))$ tách hoàn hảo hai vòng tròn đồng tâm.
- **Ví dụ XOR (trang 34–35):** Bốn điểm $(0,0)\to 0,\; (1,1)\to 0,\; (0,1)\to 1,\; (1,0)\to 1$ không tách tuyến tính được trên mặt phẳng 2D; thêm chiều thứ 3 (như tích $x_1 x_2$ hoặc biến chỉ thị) sẽ tách được bằng một mặt phẳng trong 3D.

### 2. Thủ thuật Kernel (Kernel Trick, Slide trang 36–39)

Trong bài toán Đối ngẫu và hàm dự đoán, $\Phi(x)$ **chỉ xuất hiện dưới dạng tích vô hướng**:
$$y(x) = \sum_{n=1}^{N} a_n t_n \, \underbrace{\Phi(x_n)^T \Phi(x)}_{K(x_n, x)} + b$$
Ta định nghĩa **hàm Kernel**: $K(u, v) = \Phi(u)^T \Phi(v)$. Thay vì biến đổi hai vector $u, v$ lên chiều cực lớn rồi nhân vô hướng tốn kém, ta chỉ cần tính thẳng giá trị $K(u, v)$ ngay trên vector gốc!

**Ví dụ kinh điển — Kernel Đa thức bậc 2 (Slide trang 39):**
Với $u, v \in \mathbb{R}^d$ và $K(u, v) = (1 + u \cdot v)^2$. Khi $d = 2$:
$$K(u, v) = (1 + u_1 v_1 + u_2 v_2)^2 = 1 + 2 u_1 v_1 + 2 u_2 v_2 + 2 u_1 u_2 v_1 v_2 + u_1^2 v_1^2 + u_2^2 v_2^2$$
Nhìn vế phải dưới dạng tích vô hướng $\Phi(u)^T \Phi(v)$, ta suy ra ngay ánh xạ tường minh lên $\mathbb{R}^6$:
$$\Phi(x) = \big(1,\; \sqrt{2}x_1,\; \sqrt{2}x_2,\; \sqrt{2}x_1 x_2,\; x_1^2,\; x_2^2\big)^T$$

### 3. Các hàm Kernel thông dụng trong thực hành

| Tên Kernel | Công thức $K(u, v)$ | Số chiều $\Phi(x)$ | Đặc điểm sử dụng |
| :--- | :--- | :--- | :--- |
| **Linear** | $u^T v$ | $D$ | Dữ liệu chiều rất cao (văn bản) hoặc đã tách tuyến tính |
| **Polynomial** | $(c + u^T v)^d$ | $\binom{D+d}{d}$ | Tạo ranh giới cong đa thức bậc $d$ (tính tương tác đặc trưng) |
| **Gaussian RBF** | $\exp\!\big(-\gamma \|u - v\|_2^2\big)$ | **Vô hạn ($\infty$)** | Mặc định phổ biến nhất; tạo vùng quyết định cục bộ trơn mượt |`,
      formulas: [
        {
          label: 'Định nghĩa Kernel Trick',
          latex: String.raw`K(x_n, x_m) = \Phi(x_n)^T \Phi(x_m)`,
          meaning: String.raw`Tính tích vô hướng trong không gian đặc trưng bậc cao mà không cần tính tường minh $\Phi(x)$.`,
        },
        {
          label: 'Kernel Đa thức (Polynomial)',
          latex: String.raw`K(u, v) = (1 + u \cdot v)^d`,
          meaning: String.raw`Tương ứng với mọi đơn thức đặc trưng bậc tối đa $d$ kèm hệ số tổ hợp.`,
        },
        {
          label: 'Kernel Gaussian RBF',
          latex: String.raw`K(u, v) = \exp\!\big(-\gamma \|u - v\|_2^2\big) \quad (\gamma > 0)`,
          meaning: String.raw`Ánh xạ vào không gian Hilbert vô hạn chiều; $\gamma$ lớn tạo ranh giới uốn lượn sát từng điểm (dễ overfit).`,
        },
      ],
      keyTakeaways: [
        String.raw`Kernel Trick chỉ khả thi nhờ dạng đối ngẫu của SVM chỉ dùng tích vô hướng $x_n^T x_m$.`,
        String.raw`Khai triển $(1 + u \cdot v)^2$ cho thấy ngay hệ số $\sqrt{2}$ ở các số hạng bậc 1 và tích chéo $x_1 x_2$.`,
        String.raw`Ánh xạ $\Phi(x)$ giúp dữ liệu dễ tách hơn nhưng **không luôn đảm bảo** tách được 100% nếu có nhiễu — đó là lý do cần Soft-Margin SVM.`,
      ],
      commonPitfalls: [
        String.raw`Quên hệ số $\sqrt{2}$ trong $\Phi(x)$ khi khai triển $(1 + u \cdot v)^2$ (nhớ rằng $2 u_1 v_1 = (\sqrt{2}u_1)(\sqrt{2}v_1)$).`,
        String.raw`Nhầm lẫn $K(u, v) = (u \cdot v)^2$ (kernel thuần nhất bậc 2) với $K(u, v) = (1 + u \cdot v)^2$ (có thêm số hạng hằng $1$ và bậc 1).`,
      ],
    },
    {
      id: 'sec-soft-margin',
      title: 'SVM Biên mềm (Soft-Margin SVM & Biến Slack)',
      englishTerms: [
        'Soft-Margin SVM',
        'Slack Variable',
        'Regularization Parameter C',
        'Box Constraint',
        'Margin Violation',
      ],
      slidePages: 'SVM.pdf p.36–38 & Chapter 6 p.40–44',
      whyItMatters: String.raw`Dữ liệu thực tế luôn chứa nhiễu (outliers) hoặc hai lớp bị chồng lấn nhẹ, kể cả sau khi ánh xạ Kernel $\Phi(x)$. Hard-Margin SVM lúc đó sẽ **vô nghiệm** (hoặc bị một điểm nhiễu đơn lẻ kéo lệch hoàn toàn siêu phẳng). **Soft-Margin SVM** cho phép một số điểm được lấn vào vùng lề hoặc thậm chí bị phân lớp sai, đổi lại thu được ranh giới tổng quát hóa tốt và bền vững trước nhiễu.`,
      intuition: String.raw`Nếu Hard-Margin là một ông thầy khó tính bắt 100% học sinh không được chạm vạch, chỉ cần 1 em đứng sai chỗ là không có đáp án; thì **Soft-Margin** cho phép học sinh vi phạm vạch nhưng mỗi em vi phạm một đoạn $\xi_n$ sẽ bị phạt tiền $C \cdot \xi_n$. Tham số $C$ giống như **mức độ nghiêm khắc**: $C$ rất lớn -> phạt nặng nên cố giữ sạch mọi điểm (lề hẹp, dễ overfit); $C$ nhỏ -> phạt nhẹ nên chấp nhận bỏ qua vài điểm nhiễu để có con đường lề rộng thênh thang.`,
      mathContent: String.raw`### 1. Biến bù (Slack Variable $\xi_n$) và Ý nghĩa Hình học (Slide trang 41–43)

Ta nới lỏng ràng buộc biên cứng bằng cách đưa vào **biến bù $\xi_n \ge 0$** cho mỗi điểm $x_n$:
$$t_n (w^T x_n + b) \ge 1 - \xi_n, \qquad \xi_n \ge 0$$

Giá trị của $\xi_n$ (hay tương đương $t_n y(x_n)$) phân loại vị trí điểm $x_n$ thành **3 trường hợp hình học rõ ràng**:

| Giá trị $t_n y(x_n)$ | Giá trị $\xi_n$ tối ưu | Vị trí hình học & Tình trạng phân lớp |
| :--- | :--- | :--- |
| $t_n y(x_n) \ge 1$ | $\xi_n = 0$ | Điểm nằm **ngoài lề hoặc đúng trên biên lề**, phân lớp đúng an toàn |
| $0 \le t_n y(x_n) < 1$ | $0 < \xi_n \le 1$ | Điểm nằm **bên trong vùng biên (inside margin)** nhưng **vẫn đúng phía** của siêu phẳng (chưa bị phân lớp sai; nếu $=0$ là nằm ngay trên mặt phân cách) |
| $t_n y(x_n) < 0$ | $\xi_n > 1$ | Điểm vượt qua mặt phân cách sang phía đối diện $\implies$ **bị phân lớp sai (misclassified)** |

### 2. Hàm mục tiêu & Tham số điều chuẩn $C$

Soft-Margin SVM tối thiểu hóa tổng dung hòa giữa **độ lớn trọng số (lề rộng)** và **tổng phạt vi phạm**:
$$\min_{w, b, \xi} \; \frac{1}{2}\|w\|_2^2 + C \sum_{n=1}^{N} \xi_n$$
*(Ghi chú: Slide trang 43 có lỗi đánh máy dấu $=$ thành $\|w\|^2 = C \sum \xi_n$; biểu thức đúng phải là dấu cộng $\frac{1}{2}\|w\|_2^2 + C\sum_{n=1}^N \xi_n$ như trong bài tập SVM_HW Câu 4).*

- **$C > 0$ lớn** ($C \to \infty$): Phạt vi phạm cực nặng $\implies$ thu hẹp lề để ép đúng tối đa trên tập train (tiệm cận Hard-Margin, bias thấp, variance cao / dễ overfit nhiễu).
- **$C > 0$ nhỏ**: Cho phép nhiều điểm có $\xi_n > 0$ $\implies$ mở rộng lề, ranh giới mượt hơn (bền với nhiễu, nhưng nếu $C$ quá nhỏ có thể underfit).

### 3. Bài toán Đối ngẫu & Điều kiện KKT cho Soft-Margin

Điều kỳ diệu khi chuyển Soft-Margin sang dạng Đối ngẫu là hàm mục tiêu $L^*(a)$ **giữ nguyên hoàn toàn**, chỉ thay đổi cận trên của $a_n$ thành **ràng buộc hộp (box constraint)**:
$$\max_{a} \sum_{n=1}^{N} a_n - \frac{1}{2}\sum_{n,m} a_n a_m t_n t_m K(x_n, x_m) \quad \text{s.t.} \quad 0 \le a_n \le C,\;\; \sum_{n=1}^{N} a_n t_n = 0$$

Bộ điều kiện KKT bù lỏng lúc này gồm **2 phương trình**:
$$a_n \big( t_n y(x_n) - 1 + \xi_n \big) = 0 \qquad \text{và} \qquad (C - a_n) \xi_n = 0$$
Suy ra 3 loại điểm theo $a_n$:
- $a_n = 0$: Ngoài lề ($\xi_n = 0, \; t_n y(x_n) \ge 1$).
- $0 < a_n < C$: **Support Vector tự do**, nằm **chính xác trên biên lề** ($\xi_n = 0, \; t_n y(x_n) = 1$) — dùng các điểm này để tính $b$!
- $a_n = C$: **Support Vector bị chặn**, có thể có $\xi_n \ge 0$ (nằm trên biên hoặc lấn vào trong biên / bị phân lớp sai).`,
      formulas: [
        {
          label: 'Bài toán Gốc Soft-Margin SVM',
          latex: String.raw`\min_{w, b, \xi} \frac{1}{2}\|w\|_2^2 + C\sum_{n=1}^{N}\xi_n \quad \text{s.t.} \quad t_n(w^T x_n + b) \ge 1 - \xi_n,\; \xi_n \ge 0`,
          meaning: String.raw`Cân bằng giữa lề rộng ($\min \|w\|^2$) và tổng lỗi vi phạm lề ($\sum \xi_n$) qua tham số $C > 0$.`,
        },
        {
          label: 'Ràng buộc hộp ở Bài toán Đối ngẫu',
          latex: String.raw`0 \le a_n \le C, \qquad \sum_{n=1}^{N} a_n t_n = 0`,
          meaning: String.raw`Tham số $C$ chặn lực kéo tối đa của một điểm nhiễu đơn lẻ, giúp siêu phẳng không bị bẻ gãy.`,
        },
        {
          label: 'Hai điều kiện bù lỏng KKT Soft-Margin',
          latex: String.raw`a_n \big( t_n y(x_n) - 1 + \xi_n \big) = 0, \qquad (C - a_n)\xi_n = 0`,
          meaning: String.raw`Khi $0 < a_n < C$ thì bắt buộc $\xi_n = 0$ và $t_n y(x_n) = 1$; khi $\xi_n > 0$ thì bắt buộc $a_n = C$.`,
        },
      ],
      keyTakeaways: [
        String.raw`$\xi_n \in (0, 1]$ nghĩa là điểm lấn vào trong vùng lề nhưng **vẫn phân lớp đúng**; chỉ khi $\xi_n > 1$ ($t_n y(x_n) < 0$) mới bị phân lớp sai!`,
        String.raw`Soft-Margin biến ràng buộc $a_n \ge 0$ thành $0 \le a_n \le C$ trong bài toán đối ngẫu.`,
        String.raw`$C$ lớn $\to$ ít dung thứ lỗi, lề hẹp; $C$ nhỏ $\to$ lề rộng, chấp nhận vi phạm lề để chống nhiễu.`,
      ],
      commonPitfalls: [
        String.raw`Lầm tưởng rằng hễ $\xi_n > 0$ (như $\xi_n = 0.2$ hay $0.7$) là điểm bị phân lớp sai — thực ra điểm chỉ bị phân lớp sai khi $\xi_n > 1$ (tương ứng $t_n y(x_n) < 0$)!`,
        String.raw`Dùng Support Vectors bị chặn ($a_n = C$, có $\xi_n > 0$) thay vào $t_n(w^T x_n + b) = 1$ để tính $b$ (chỉ dùng các SV tự do có $0 < a_n < C$ vì chúng mới có $\xi_n = 0$).`,
      ],
    },
  ],
  homework: [
    {
      id: 'hw7-q1',
      title: 'Câu 1: Khoảng cách đến đường phân cách',
      sourcePdf: 'SVM_HW.pdf',
      statement: String.raw`Cho bài toán phân lớp với đường phân cách có phương trình:
$$y(x) = 2x_1 + 3x_2 - 6 = 0$$
và vector trọng số $w = (2, 3)^T$. Xét điểm $A(1, 2)$.`,
      subQuestions: [
        {
          id: 'hw7-q1-a',
          label: 'a)',
          prompt: String.raw`Tính khoảng cách có dấu (signed distance) từ điểm $A(1, 2)$ đến đường phân cách:`,
          checkType: 'number',
          expectedValue: 0.5547,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập giá trị 2/sqrt(13) (vd: 0.5547)',
          formulaHint: String.raw`Khoảng cách có dấu là $\frac{y(A)}{\|w\|_2}$.`,
          stepByStepSolution: String.raw`Thay tọa độ $A(1, 2)$ vào hàm $y(x)$:
$$y(A) = 2(1) + 3(2) - 6 = 2 + 6 - 6 = 2$$
Tính chuẩn Euclid của $w = (2, 3)^T$:
$$\|w\|_2 = \sqrt{2^2 + 3^2} = \sqrt{4 + 9} = \sqrt{13} \approx 3.6056$$
Khoảng cách có dấu:
$$d_{\text{signed}}(A) = \frac{y(A)}{\|w\|_2} = \frac{2}{\sqrt{13}} \approx \mathbf{0.5547}$$`,
        },
        {
          id: 'hw7-q1-b',
          label: 'b)',
          prompt: String.raw`Tính khoảng cách tuyệt đối từ điểm $A(1, 2)$ đến đường phân cách:`,
          checkType: 'number',
          expectedValue: 0.5547,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập giá trị |y(A)| / ||w|| (vd: 0.5547)',
          formulaHint: String.raw`Khoảng cách tuyệt đối là $\frac{|y(A)|}{\|w\|_2}$.`,
          stepByStepSolution: String.raw`Khoảng cách tuyệt đối:
$$d_{\perp}(A) = \frac{|y(A)|}{\|w\|_2} = \frac{|2|}{\sqrt{13}} = \frac{2}{\sqrt{13}} \approx \mathbf{0.5547}$$`,
        },
        {
          id: 'hw7-q1-c',
          label: 'c)',
          prompt: String.raw`Nếu nhãn của điểm $A$ là $t_A = +1$, điểm $A$ có được phân lớp đúng không?`,
          checkType: 'text',
          expectedText: 'Có',
          unitOrFormatHint: 'Nhập Có hoặc Không',
          formulaHint: String.raw`Kiểm tra dấu của tích $t_A \cdot y(A)$: nếu $> 0$ thì phân lớp đúng.`,
          stepByStepSolution: String.raw`Vì $y(A) = +2 > 0$ và nhãn thật $t_A = +1$, ta có $t_A \cdot y(A) = (+1)(+2) = +2 > 0$ (dấu dự đoán $\text{sign}(y(A)) = +1$ khớp với $t_A$). Vậy điểm $A$ **Có** được phân lớp đúng.`,
        },
      ],
    },
    {
      id: 'hw7-q2',
      title: 'Câu 2: Bài toán tối ưu cho SVM Biên cứng',
      sourcePdf: 'SVM_HW.pdf',
      statement: String.raw`Xét bài toán phân lớp với tập dữ liệu 3 điểm:
$$x_1 = (1, 1)^T \; (t_1 = +1), \qquad x_2 = (2, 3)^T \; (t_2 = -1), \qquad x_3 = (3, 2)^T \; (t_3 = +1)$$`,
      subQuestions: [
        {
          id: 'hw7-q2-a',
          label: 'a)',
          prompt: String.raw`Viết các ràng buộc cho bài toán SVM cứng $t_n(w_1 x_{n1} + w_2 x_{n2} + b) \ge 1$.`,
          checkType: 'self_check',
          formulaHint: String.raw`Thay từng cặp $(x_n, t_n)$ vào bất đẳng thức $t_n(w_1 x_{n1} + w_2 x_{n2} + b) \ge 1$.`,
          stepByStepSolution: String.raw`Ràng buộc cho từng điểm:
- Điểm $x_1 = (1, 1),\; t_1 = +1$: $\; +1 \cdot (w_1 + w_2 + b) \ge 1 \iff w_1 + w_2 + b \ge 1$
- Điểm $x_2 = (2, 3),\; t_2 = -1$: $\; -1 \cdot (2w_1 + 3w_2 + b) \ge 1 \iff 2w_1 + 3w_2 + b \le -1$
- Điểm $x_3 = (3, 2),\; t_3 = +1$: $\; +1 \cdot (3w_1 + 2w_2 + b) \ge 1 \iff 3w_1 + 2w_2 + b \ge 1$`,
        },
        {
          id: 'hw7-q2-b',
          label: 'b)',
          prompt: String.raw`Viết hàm mục tiêu cần tối ưu của bài toán SVM cứng.`,
          checkType: 'self_check',
          formulaHint: String.raw`Cực đại hóa lề $\frac{2}{\|w\|_2}$ tương đương tối thiểu hóa $\frac{1}{2}\|w\|_2^2$.`,
          stepByStepSolution: String.raw`Hàm mục tiêu cần tối thiểu hóa là:
$$\min_{w_1, w_2, b} \; \frac{1}{2} \|w\|_2^2 = \frac{1}{2}(w_1^2 + w_2^2)$$`,
        },
        {
          id: 'hw7-q2-c',
          label: 'c)',
          prompt: String.raw`Giả sử các điểm $(1, 1)$ và $(3, 2)$ là các support vectors (cùng với điểm đối diện $(2, 3)$ trên biên $-1$), tính giá trị chính xác của $b$:`,
          checkType: 'number',
          expectedValue: 1.6667,
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập phân số 5/3 hoặc số thập phân 1.67',
          formulaHint: String.raw`Giải hệ phương trình đẳng thức trên biên $+1$ cho $(1,1), (3,2)$ và biên $-1$ cho $(2,3)$.`,
          stepByStepSolution: String.raw`Khi $(1, 1)$ và $(3, 2)$ nằm trên biên $+1$, còn điểm lớp âm duy nhất $(2, 3)$ nằm trên biên $-1$ (đây là 3 Support Vectors có $a_1 = 2/9, a_2 = 10/9, a_3 = 8/9 > 0$), ta có hệ phương trình:
$$\begin{cases} w_1 + w_2 + b = 1 & (1) \\ 3w_1 + 2w_2 + b = 1 & (2) \\ 2w_1 + 3w_2 + b = -1 & (3) \end{cases}$$
Lấy $(2) - (1)$:
$$2w_1 + w_2 = 0 \implies w_2 = -2w_1$$
Thay $w_2 = -2w_1$ vào $(1)$:
$$w_1 - 2w_1 + b = 1 \implies b = 1 + w_1$$
Thay $w_2 = -2w_1$ và $b = 1 + w_1$ vào $(3)$:
$$2w_1 + 3(-2w_1) + (1 + w_1) = -1 \implies -3w_1 + 1 = -1 \implies w_1 = \frac{2}{3}$$
Suy ra:
$$w_2 = -\frac{4}{3}, \qquad w = \begin{pmatrix} 2/3 \\ -4/3 \end{pmatrix}, \qquad b = 1 + \frac{2}{3} = \mathbf{\frac{5}{3}} \approx \mathbf{1.6667}$$
*(Mẹo hay: Bạn có thể chọn Preset "Bài tập Câu 2" trong tab **Mô Phỏng Trực Quan** để thấy chính xác bộ 3 điểm này và đường biên $b = 5/3$ được vẽ tự động!)*`,
        },
      ],
    },
    {
      id: 'hw7-q3',
      title: 'Câu 3: Phép nhân Kernel đa thức bậc 2',
      sourcePdf: 'SVM_HW.pdf',
      statement: String.raw`Xét kernel đa thức bậc 2 với hai vector 2 chiều $u = (u_1, u_2)^T$ và $v = (v_1, v_2)^T$:
$$K(u, v) = (1 + u \cdot v)^2$$`,
      subQuestions: [
        {
          id: 'hw7-q3-a',
          label: 'a)',
          prompt: String.raw`Khai triển $K(u, v)$ thành tổng các tích của các thành phần.`,
          checkType: 'self_check',
          formulaHint: String.raw`Thay $u \cdot v = u_1 v_1 + u_2 v_2$ và áp dụng hằng đẳng thức $(a + b + c)^2$.`,
          stepByStepSolution: String.raw`Ta có:
$$K(u, v) = (1 + u_1 v_1 + u_2 v_2)^2$$
$$= 1 + 2u_1 v_1 + 2u_2 v_2 + 2 u_1 u_2 v_1 v_2 + u_1^2 v_1^2 + u_2^2 v_2^2$$`,
        },
        {
          id: 'hw7-q3-b',
          label: 'b)',
          prompt: String.raw`Tìm ánh xạ $\Phi(x)$ tương ứng với kernel này sao cho $K(u, v) = \Phi(u) \cdot \Phi(v)$.`,
          checkType: 'self_check',
          formulaHint: String.raw`Tách từng số hạng trong khai triển câu a) thành tích một hàm của $u$ nhân một hàm giống hệt của $v$.`,
          stepByStepSolution: String.raw`Viết lại khai triển thành tích vô hướng giữa hai vector 6 chiều:
$$K(u, v) = (1)(1) + (\sqrt{2}u_1)(\sqrt{2}v_1) + (\sqrt{2}u_2)(\sqrt{2}v_2) + (\sqrt{2}u_1 u_2)(\sqrt{2}v_1 v_2) + (u_1^2)(v_1^2) + (u_2^2)(v_2^2)$$
Vậy ánh xạ đặc trưng tương ứng từ $\mathbb{R}^2 \to \mathbb{R}^6$ là:
$$\Phi(x) = \big( 1,\; \sqrt{2}x_1,\; \sqrt{2}x_2,\; \sqrt{2}x_1 x_2,\; x_1^2,\; x_2^2 \big)^T$$`,
        },
        {
          id: 'hw7-q3-c',
          label: 'c)',
          prompt: String.raw`Tính giá trị $K(u, v)$ khi $u = (1, 2)^T$ và $v = (3, 4)^T$:`,
          checkType: 'number',
          expectedValue: 144,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số nguyên',
          formulaHint: String.raw`Dùng trực tiếp $K(u, v) = (1 + u_1 v_1 + u_2 v_2)^2$ (nhanh hơn nhiều so với tính $\Phi(u) \cdot \Phi(v)$!).`,
          stepByStepSolution: String.raw`Tính tích vô hướng ở không gian gốc:
$$u \cdot v = 1 \cdot 3 + 2 \cdot 4 = 3 + 8 = 11$$
Thay vào hàm kernel:
$$K(u, v) = (1 + 11)^2 = 12^2 = \mathbf{144}$$
*(Kiểm tra chéo bằng $\Phi$: $\Phi(u) = (1, \sqrt{2}, 2\sqrt{2}, 2\sqrt{2}, 1, 4)$, $\Phi(v) = (1, 3\sqrt{2}, 4\sqrt{2}, 12\sqrt{2}, 9, 16) \implies 1 + 6 + 16 + 48 + 9 + 64 = 144$).*`,
        },
      ],
    },
    {
      id: 'hw7-q4',
      title: 'Câu 4: SVM Biên mềm (Soft-Margin SVM)',
      sourcePdf: 'SVM_HW.pdf',
      statement: String.raw`Xét bài toán SVM biên mềm với tham số phạt $C = 0.1$. Giả sử ta có 3 điểm dữ liệu với các giá trị $t_n y(x_n)$, $\xi_n$ và $a_n$ như sau:

| Điểm ($n$) | $t_n y(x_n)$ | $\xi_n$ | $a_n$ |
| :---: | :---: | :---: | :---: |
| **1** | $1.5$ | $0.0$ | $0.0$ |
| **2** | $0.8$ | $0.2$ | $0.05$ |
| **3** | $0.3$ | $0.7$ | $0.1$ |`,
      subQuestions: [
        {
          id: 'hw7-q4-a',
          label: 'a)',
          prompt: String.raw`Phân loại vị trí từng điểm (điểm nào nằm ngoài lề, điểm nào nằm trong vùng lề nhưng đúng phía, điểm nào bị phân lớp sai). Nhập **số lượng điểm bị phân lớp sai**:`,
          checkType: 'number',
          expectedValue: 0,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số điểm bị phân lớp sai (số nguyên)',
          formulaHint: String.raw`Phân lớp sai chỉ xảy ra khi $t_n y(x_n) < 0$ (tức $\xi_n > 1$); còn $0 < t_n y(x_n) < 1$ ($0 < \xi_n < 1$) là nằm trong vùng lề nhưng vẫn đúng phía!`,
          stepByStepSolution: String.raw`Phân tích từng điểm theo $t_n y(x_n)$ và $\xi_n$:
- **Điểm 1 ($t_1 y(x_1) = 1.5 \ge 1,\; \xi_1 = 0.0$):** Nằm **ngoài lề** (outside margin), phân lớp đúng và an toàn.
- **Điểm 2 ($t_2 y(x_2) = 0.8 \in (0, 1),\; \xi_2 = 0.2$):** Nằm **bên trong vùng lề / vùng biên** (inside margin) nhưng vẫn **đúng phía** siêu phẳng phân cách ($t_2 y(x_2) > 0$).
- **Điểm 3 ($t_3 y(x_3) = 0.3 \in (0, 1),\; \xi_3 = 0.7$):** Nằm **bên trong vùng lề / vùng biên** (inside margin), sát mặt phân cách hơn nhưng vẫn **đúng phía** ($t_3 y(x_3) > 0$).
- **Số điểm bị phân lớp sai ($t_n y(x_n) < 0 \iff \xi_n > 1$):** **0 điểm** (không có điểm nào bị phân lớp sai).`,
        },
        {
          id: 'hw7-q4-b',
          label: 'b)',
          prompt: String.raw`Tính giá trị hàm mục tiêu $\frac{1}{2}\|w\|^2 + C \sum_{n=1}^3 \xi_n$, giả sử $\|w\|^2 = 0.5$:`,
          checkType: 'number',
          expectedValue: 0.34,
          tolerance: 0.005,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.34)',
          formulaHint: String.raw`Thay $\|w\|^2 = 0.5$, $C = 0.1$ và cộng $\xi_1 + \xi_2 + \xi_3$.`,
          stepByStepSolution: String.raw`Thay số trực tiếp:
$$\text{Obj} = \frac{1}{2}\|w\|^2 + C(\xi_1 + \xi_2 + \xi_3) = \frac{1}{2}(0.5) + 0.1(0.0 + 0.2 + 0.7)$$
$$= 0.25 + 0.1(0.9) = 0.25 + 0.09 = \mathbf{0.34}$$`,
        },
        {
          id: 'hw7-q4-c',
          label: 'c)',
          prompt: String.raw`Kiểm tra điều kiện KKT $a_n \big( t_n y(x_n) - 1 + \xi_n \big) = 0$ cho từng điểm.`,
          checkType: 'self_check',
          formulaHint: String.raw`Thay $(a_n, t_n y(x_n), \xi_n)$ của từng hàng vào biểu thức $a_n(t_n y(x_n) - 1 + \xi_n)$.`,
          stepByStepSolution: String.raw`Kiểm tra từng điểm:
- **Điểm 1:** $a_1(t_1 y(x_1) - 1 + \xi_1) = 0.0 \times (1.5 - 1 + 0.0) = 0.0 \times 0.5 = \mathbf{0}$ (thỏa KKT).
- **Điểm 2:** $a_2(t_2 y(x_2) - 1 + \xi_2) = 0.05 \times (0.8 - 1 + 0.2) = 0.05 \times 0 = \mathbf{0}$ (thỏa KKT bù lỏng thứ nhất). *(Lưu ý mở rộng: với $0 < a_2 = 0.05 < C = 0.1$, điều kiện KKT thứ hai $(C - a_2)\xi_2 = 0$ ở bài toán tối ưu thực tế đòi hỏi $\xi_2 = 0$; bảng số liệu trong bài tập được cho để rèn kỹ năng kiểm tra công thức bù lỏng thứ nhất).*
- **Điểm 3:** $a_3(t_3 y(x_3) - 1 + \xi_3) = 0.1 \times (0.3 - 1 + 0.7) = 0.1 \times 0 = \mathbf{0}$ (thỏa KKT, và $(C - a_3)\xi_3 = (0.1 - 0.1)(0.7) = 0$ cũng thỏa luôn KKT thứ hai!).`,
        },
      ],
    },
    {
      id: 'hw7-q5',
      title: 'Câu 5: Biểu diễn Đối ngẫu của SVM',
      sourcePdf: 'SVM_HW.pdf',
      statement: String.raw`Cho bài toán SVM với 3 support vectors:
- $x_1 = (1, 2)^T,\; t_1 = +1,\; a_1 = 0.3$
- $x_2 = (2, 1)^T,\; t_2 = -1,\; a_2 = 0.3$
- $x_3 = (0, 1)^T,\; t_3 = +1,\; a_3 = 0.4$`,
      subQuestions: [
        {
          id: 'hw7-q5-a',
          label: 'a)',
          prompt: String.raw`Tính vector trọng số $w = \sum_{n=1}^3 a_n t_n x_n = (w_1, w_2)^T$. Nhập thành phần đầu tiên $w_1$:`,
          checkType: 'number',
          expectedValue: -0.3,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập giá trị w_1 (vd: -0.3)',
          formulaHint: String.raw`Áp dụng $w = a_1 t_1 x_1 + a_2 t_2 x_2 + a_3 t_3 x_3$.`,
          stepByStepSolution: String.raw`Ta tính:
$$w = 0.3(+1)\begin{pmatrix} 1 \\ 2 \end{pmatrix} + 0.3(-1)\begin{pmatrix} 2 \\ 1 \end{pmatrix} + 0.4(+1)\begin{pmatrix} 0 \\ 1 \end{pmatrix}$$
$$= \begin{pmatrix} 0.3 \\ 0.6 \end{pmatrix} + \begin{pmatrix} -0.6 \\ -0.3 \end{pmatrix} + \begin{pmatrix} 0 \\ 0.4 \end{pmatrix} = \begin{pmatrix} \mathbf{-0.3} \\ \mathbf{0.7} \end{pmatrix}$$`,
        },
        {
          id: 'hw7-q5-b',
          label: 'b)',
          prompt: String.raw`Tính giá trị $b$ từ support vector thứ nhất $x_1 = (1, 2)^T$ ($t_1 = +1$):`,
          checkType: 'number',
          expectedValue: -0.1,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số thập phân (vd: -0.1)',
          formulaHint: String.raw`Dùng điều kiện support vector $t_1(w^T x_1 + b) = 1 \implies b = t_1 - w^T x_1$.`,
          stepByStepSolution: String.raw`Từ $t_1(w^T x_1 + b) = 1$ với $t_1 = +1$:
$$w^T x_1 = (-0.3)(1) + (0.7)(2) = -0.3 + 1.4 = 1.1$$
Suy ra:
$$b = t_1 - w^T x_1 = 1 - 1.1 = \mathbf{-0.1}$$`,
        },
        {
          id: 'hw7-q5-c',
          label: 'c)',
          prompt: String.raw`Viết hàm quyết định $y(x)$.`,
          checkType: 'self_check',
          formulaHint: String.raw`Thay $w = (-0.3, 0.7)^T$ và $b = -0.1$ vào $y(x) = w^T x + b$.`,
          stepByStepSolution: String.raw`Hàm quyết định tuyến tính là:
$$y(x) = w_1 x_1 + w_2 x_2 + b = -0.3 x_1 + 0.7 x_2 - 0.1$$`,
        },
        {
          id: 'hw7-q5-d',
          label: 'd)',
          prompt: String.raw`Phân lớp điểm $x = (1, 1)^T$ sử dụng hàm quyết định. Nhập giá trị $y(1, 1)$:`,
          checkType: 'number',
          expectedValue: 0.3,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập giá trị y(1, 1) (vd: 0.3)',
          formulaHint: String.raw`Thay $x_1 = 1, x_2 = 1$ vào $y(x)$ rồi xét dấu.`,
          stepByStepSolution: String.raw`Thay $x = (1, 1)^T$ vào hàm quyết định:
$$y(1, 1) = -0.3(1) + 0.7(1) - 0.1 = 0.4 - 0.1 = \mathbf{0.3} > 0$$
Vì $y(1, 1) > 0$, điểm $x = (1, 1)^T$ được phân vào lớp **+1**.`,
        },
      ],
    },
  ],
};
