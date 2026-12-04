import { CourseModule } from '../../types/course';

export const module00: CourseModule = {
  id: 'm00',
  number: 0,
  part: 'foundation',
  title: 'Toán Nền Tảng Cho Machine Learning',
  englishTitle: 'Mathematics Foundations for Machine Learning',
  subtitle:
    'Xây dựng nền móng vững chắc về Đại số tuyến tính & Giải tích ma trận (theo slide Dimensionality Reduction), Giải tích tối ưu và Xác suất thống kê trước khi bước vào các thuật toán Học Máy.',
  estimatedMinutes: 90,
  prerequisites: [],
  pdfResources: [
    {
      title: 'Matrix Calculus (trích Dimensionality Reduction)',
      filename: 'Dimensionality Reduction.pdf',
      type: 'slide',
      pageCount: 74,
    },
  ],
  sections: [
    {
      id: 'm00-s1',
      title: '1. Đại số tuyến tính & Giải tích ma trận',
      englishTerms: [
        'Dot Product',
        'Vector Projection',
        'Matrix Differentiation',
        'Quadratic Form',
        'Eigenvalues & Eigenvectors',
        'Diagonalization',
      ],
      slidePages: '3–21 (Dimensionality Reduction.pdf)',
      whyItMatters: String.raw`Hầu như mọi bài toán Học Máy đều biểu diễn dữ liệu thành vector và ma trận: một ảnh, một câu văn hay một hồ sơ bệnh nhân đều là vector $x \in \mathbb{R}^n$, còn tập dữ liệu là ma trận $X$. Khi huấn luyện mô hình (Linear Regression, PCA, LDA, SVM, Neural Networks), ta liên tục phải tính khoảng cách, phép chiếu, lấy đạo hàm theo vector $x$ hoặc ma trận trọng số $W$, và phân rã trị riêng của ma trận hiệp phương sai.`,
      intuition: String.raw`Hãy tưởng tượng mỗi vector là một mũi tên xuất phát từ gốc tọa độ. **Tích vô hướng (dot product)** $a^T b$ đo mức độ hai mũi tên "cùng hướng" với nhau. **Phép chiếu (projection)** giống như việc bạn chiếu đèn pin vuông góc xuống đường thẳng của vector $b$ để xem bóng của $a$ dài bao nhiêu theo phương $b$. Còn **ma trận $A$** giống như một cỗ máy biến hình không gian: khi đưa mọi mũi tên vào $A$, chúng bị xoay và kéo giãn; riêng những mũi tên đặc biệt gọi là **vector riêng (eigenvectors)** sẽ không bị xoay lệch phương mà chỉ co dãn đúng bằng hệ số **trị riêng (eigenvalue)** $\lambda$.`,
      mathContent: String.raw`### 1.1 Vector cột, Tích vô hướng & Phép chiếu vector (Slide trang 4–5)

Trong môn học, mặc định một vector $x \in \mathbb{R}^n$ được viết ở dạng **vector cột (column matrix)** kích thước $n \times 1$:

$$x = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}, \qquad a^T b = \sum_{i=1}^{n} a_i b_i$$

Độ dài (chuẩn Euclid / $L_2$ norm) của vector $b$ là $\|b\| = \sqrt{b^T b} = \sqrt{\sum_{i=1}^n b_i^2}$.

**Phép chiếu vector $a$ lên phương của vector $b$:**
- Độ dài có dấu của hình chiếu là:

$$r = \frac{a \cdot b}{\|b\|} = \frac{a^T b}{\|b\|}$$

- Vector hình chiếu $a_1$ (cùng phương với $b$) là tích của độ dài $r$ với vector đơn vị $\frac{b}{\|b\|}$:

$$a_1 = r \cdot \frac{b}{\|b\|} = \frac{a^T b}{\|b\|^2} b = \frac{a^T b}{b^T b} b$$

Lưu ý từ slide: $a \cdot b = \sum_i b_i a_i$ chính là một **tổ hợp tuyến tính (linear combination)** các thành phần của $a$ — đây là cơ sở của phép chiếu dữ liệu nhiều chiều xuống 1 chiều $y = w^T x$ trong PCA và LDA.

### 1.2 Đạo hàm theo vector & Dạng toàn phương (Slide trang 6–10)

Giả sử $y = \Psi(x)$ là hàm vector ánh xạ $x \in \mathbb{R}^n$ sang $y \in \mathbb{R}^m$. Ma trận đạo hàm (Jacobian) kích thước $m \times n$ có phần tử hàng $i$, cột $j$ là $\frac{\partial y_i}{\partial x_j}$:

$$\frac{\partial y}{\partial x} = \begin{bmatrix} \frac{\partial y_1}{\partial x_1} & \frac{\partial y_1}{\partial x_2} & \dots & \frac{\partial y_1}{\partial x_n} \\ \frac{\partial y_2}{\partial x_1} & \frac{\partial y_2}{\partial x_2} & \dots & \frac{\partial y_2}{\partial x_n} \\ \vdots & \vdots & \ddots & \vdots \\ \frac{\partial y_m}{\partial x_1} & \frac{\partial y_m}{\partial x_2} & \dots & \frac{\partial y_m}{\partial x_n} \end{bmatrix}$$

Với hàm vô hướng tuyến tính $f(x) = a^T x = \sum_{i=1}^n a_i x_i$, đạo hàm từng thành phần $\frac{\partial f}{\partial x_k} = a_k$, nên vector gradient (dạng cột) là:

$$\nabla_x (a^T x) = a \qquad \left(\text{hay dạng hàng theo quy ước Jacobian: } \frac{\partial (a^T x)}{\partial x} = a^T\right)$$

**Dạng toàn phương (Quadratic form):** $\alpha = x^T A x$ với $x \in \mathbb{R}^{n \times 1}$ và $A \in \mathbb{R}^{n \times n}$ không phụ thuộc $x$.

Khai triển $\alpha = \sum_{i=1}^n \sum_{j=1}^n a_{ij} x_i x_j$. Khi lấy đạo hàm riêng theo $x_k$:
- Những số hạng chứa $x_k$ ở chỉ số đầu ($i=k$) đóng góp $\sum_{j=1}^n a_{kj} x_j$ (tức hàng $k$ của $Ax$, hay cột $k$ của $x^T A^T$).
- Những số hạng chứa $x_k$ ở chỉ số sau ($j=k$) đóng góp $\sum_{i=1}^n a_{ik} x_i$ (tức cột $k$ của $x^T A$).

Do đó ta có 3 mệnh đề quan trọng trên slide (trang 7–10):
- **Mệnh đề 1 (Ma trận $A$ bất kỳ):** $\frac{\partial (x^T A x)}{\partial x} = x^T (A + A^T)$ (dạng gradient cột: $\nabla_x (x^T A x) = (A + A^T)x$).
- **Mệnh đề 2 (Khi $A$ đối xứng, $A^T = A$):** $\frac{\partial (x^T A x)}{\partial x} = 2 x^T A$.
- **Mệnh đề 3 (Khi $A$ đối xứng, viết dạng cột):** $\nabla_x (x^T A x) = 2 A x$.

### 1.3 Trị riêng, Vector riêng & Chéo hóa ma trận (Slide trang 11–21)

Cho ma trận vuông $A \in \mathbb{R}^{n \times n}$. Một vector khác không $v \in \mathbb{R}^n$ được gọi là **vector riêng (eigenvector)** ứng với **trị riêng (eigenvalue)** $\lambda$ nếu:

$$A v = \lambda v$$

**Cách tìm $\lambda$ và $v$:**
1. Chuyển vế: $(A - \lambda I) v = 0$.
2. Để có nghiệm $v \neq 0$, ma trận $(A - \lambda I)$ phải suy biến, tức định thức bằng $0$:

$$\det(A - \lambda I) = 0$$

3. Giải phương trình đặc trưng tìm các $\lambda_i$, rồi thay từng $\lambda_i$ vào hệ $(A - \lambda_i I)v = 0$ để tìm $v_i$.

**Ví dụ từ slide (trang 14–15):** Với $A = \begin{bmatrix} 0.8 & 0.3 \\ 0.2 & 0.7 \end{bmatrix}$:
- $\det(A - \lambda I) = (0.8 - \lambda)(0.7 - \lambda) - 0.06 = \lambda^2 - \frac{3}{2}\lambda + \frac{1}{2} = 0 \implies \lambda_1 = 1, \;\lambda_2 = \frac{1}{2}$.
- Thay $\lambda_1 = 1$: $(A - I)v_1 = 0 \implies -0.2 v_{11} + 0.3 v_{12} = 0 \implies v_1 = \begin{bmatrix} 0.6 \\ 0.4 \end{bmatrix}$ (hoặc $\begin{bmatrix} 3 \\ 2 \end{bmatrix}$).
- Thay $\lambda_2 = \frac{1}{2}$: $(A - \frac{1}{2}I)v_2 = 0 \implies 0.3 v_{21} + 0.3 v_{22} = 0 \implies v_2 = \frac{1}{2}\begin{bmatrix} 1 \\ -1 \end{bmatrix}$.

**Tính chất ma trận đối xứng & Chéo hóa (Mệnh đề 4 & 5, trang 16–18):**
- Nếu $A$ là ma trận thực **đối xứng** ($A = A^T$), thì mọi trị riêng của $A$ đều là **số thực** và $A$ luôn có đủ $n$ vector riêng độc lập tuyến tính (các vector riêng ứng với các trị riêng khác nhau sẽ vuông góc với nhau).
- Khi $A$ có $n$ vector riêng độc lập tuyến tính $v_1, \dots, v_n$, đặt $P = [v_1, v_2, \dots, v_n]$ và $D = \text{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$, ta chứng minh được:

$$P^{-1} A P = D \iff A = P D P^{-1}$$

Đây gọi là phép **chéo hóa ma trận (diagonalization)**, là nền tảng để tìm các trục chính trong PCA.`,
      formulas: [
        {
          label: 'Phép chiếu vector a lên b',
          latex: String.raw`a_1 = \frac{a^T b}{b^T b} b, \qquad r = \frac{a^T b}{\|b\|}`,
          meaning: String.raw`$r$ là độ dài hình chiếu, $a_1$ là vector hình chiếu cùng phương $b$.`,
        },
        {
          label: 'Gradient dạng tuyến tính & toàn phương (A đối xứng)',
          latex: String.raw`\nabla_x (a^T x) = a, \qquad \nabla_x (x^T A x) = 2Ax`,
          meaning: String.raw`Công thức trụ cột để giải bài toán bình phương tối thiểu và PCA.`,
        },
        {
          label: 'Phương trình trị riêng & đặc trưng',
          latex: String.raw`A v = \lambda v, \qquad \det(A - \lambda I) = 0`,
          meaning: String.raw`Tìm phương bất biến $v$ và hệ số co giãn $\lambda$ của phép biến đổi $A$.`,
        },
        {
          label: 'Chéo hóa ma trận',
          latex: String.raw`A = P D P^{-1}, \qquad D = \mathrm{diag}(\lambda_1, \dots, \lambda_n)`,
          meaning: String.raw`Phân tích $A$ qua ma trận cột vector riêng $P$ và ma trận đường chéo $D$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Tích vô hướng $a^T b$ vừa đo độ tương đồng hướng, vừa cho phép tính độ dài hình chiếu $r = \frac{a^T b}{\|b\|}$.`,
        String.raw`Với ma trận bất kỳ $\nabla_x(x^T A x) = (A + A^T)x$; khi $A$ đối xứng thì rút gọn thành $2Ax$.`,
        String.raw`Ma trận đối xứng thực (như ma trận hiệp phương sai) luôn có trị riêng thực và đủ $n$ vector riêng độc lập tuyến tính (có thể chọn trực chuẩn).`,
        String.raw`Kiểm tra nhanh trị riêng $2\times 2$: $\lambda_1 + \lambda_2 = \mathrm{tr}(A)$ và $\lambda_1 \lambda_2 = \det(A)$.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm quy ước hàng/cột khi lấy đạo hàm: $\frac{\partial (x^T A x)}{\partial x} = 2x^T A$ là vector hàng, còn gradient $\nabla_x (x^T A x) = 2Ax$ là vector cột.`,
        String.raw`Quên điều kiện đối xứng $A = A^T$ khi áp dụng $2Ax$: nếu $A$ không đối xứng phải dùng $(A + A^T)x$.`,
        String.raw`Nghĩ rằng vector riêng là duy nhất: nếu $v$ là vector riêng thì $c \cdot v$ ($c \neq 0$) cũng là vector riêng ứng với cùng $\lambda$.`,
      ],
    },
    {
      id: 'm00-s2',
      title: '2. Giải tích tối ưu (Gradient, Chain Rule & Nhân tử Lagrange)',
      englishTerms: [
        'Partial Derivative',
        'Gradient Descent',
        'Chain Rule',
        'Hessian Matrix',
        'Lagrange Multipliers',
      ],
      slidePages: '44–46 (ứng dụng trong PCA)',
      whyItMatters: String.raw`Học Máy bản chất là giải bài toán tối ưu: tìm tham số $\theta$ sao cho hàm mất mát $L(\theta)$ nhỏ nhất (Linear Regression, Logistic Regression, Neural Network) hoặc tìm hướng chiếu $u$ sao cho phương sai lớn nhất nhưng vẫn giữ độ dài $\|u\|=1$ (PCA, SVM). Nếu không nắm Gradient, Chain Rule và Nhân tử Lagrange, ta không thể hiểu thuật toán học như thế nào.`,
      intuition: String.raw`Hãy tưởng tượng bạn đang bị bịt mắt đứng trên một ngọn đồi có sương mù dày đặc và muốn đi xuống thung lũng thấp nhất. Bạn dùng chân dò độ dốc xung quanh để biết hướng nào đang dốc lên nhất (**Gradient** $\nabla f$), rồi bước một bước nhỏ theo **hướng ngược lại** ($-\nabla f$) — đó chính là **Gradient Descent**. Còn nếu có thêm một con đường ray bắt buộc phải đi trên đó (ràng buộc $g(x)=0$), bạn chỉ dừng lại khi hướng dốc của ngọn đồi vuông góc với đường ray, tức $\nabla f$ song song với $\nabla g$ — đó chính là ý tưởng của **Nhân tử Lagrange**!`,
      mathContent: String.raw`### 2.1 Đạo hàm riêng & Vector Gradient

Cho hàm đa biến $f(x_1, x_2, \dots, x_n): \mathbb{R}^n \to \mathbb{R}$. **Đạo hàm riêng** $\frac{\partial f}{\partial x_i}$ là đạo hàm theo biến $x_i$ khi xem tất cả các biến khác là hằng số. Gom tất cả đạo hàm riêng thành vector cột ta được **Gradient**:

$$\nabla_x f(x) = \begin{bmatrix} \frac{\partial f}{\partial x_1} \\ \frac{\partial f}{\partial x_2} \\ \vdots \\ \frac{\partial f}{\partial x_n} \end{bmatrix}$$

**Tính chất hình học cốt lõi:**
- $\nabla f(x)$ chỉ theo **hướng tăng nhanh nhất** của hàm $f$ tại điểm $x$.
- Do đó $-\nabla f(x)$ là **hướng giảm nhanh nhất**. Thuật toán **Gradient Descent** cập nhật tham số lặp đi lặp lại với tốc độ học (learning rate) $\eta > 0$:

$$x^{(t+1)} = x^{(t)} - \eta \nabla f\left(x^{(t)}\right)$$

Tại điểm cực trị tự do (không ràng buộc), độ dốc bằng $0$: $\nabla f(x^*) = \mathbf{0}$. Để kiểm tra là cực tiểu hay cực đại, ta xét **ma trận Hessian** $H$ với $H_{ij} = \frac{\partial^2 f}{\partial x_i \partial x_j}$ (nếu $H$ xác định dương thì $x^*$ là cực tiểu địa phương; nếu hàm $f$ lồi thì đó là cực tiểu toàn cục).

### 2.2 Quy tắc dây chuyền (Chain Rule)

Khi một hàm hợp được lồng qua nhiều lớp (như trong mạng nơ-ron hay hàm mất mát phức tạp), đạo hàm của đầu ra theo biến đầu vào bằng tích các đạo hàm trung gian:

- **1 biến:** Nếu $L = g(y)$ và $y = h(w)$ thì:

$$\frac{dL}{dw} = \frac{dL}{dy} \cdot \frac{dy}{dw}$$

- **Nhiều biến:** Nếu $L$ phụ thuộc vào các biến trung gian $z_1, z_2, \dots, z_m$ và mỗi $z_k$ đều phụ thuộc vào $w$, ta phải cộng dồn đóng góp qua tất cả các nhánh:

$$\frac{\partial L}{\partial w} = \sum_{k=1}^{m} \frac{\partial L}{\partial z_k} \cdot \frac{\partial z_k}{\partial w}$$

Đây chính là cơ chế toán học duy nhất đứng sau thuật toán **Backpropagation (Lan truyền ngược)** ở các chương mạng nơ-ron.

### 2.3 Tối ưu có ràng buộc & Nhân tử Lagrange

Nhiều bài toán ML yêu cầu cực đại hoặc cực tiểu hàm $f(x)$ nhưng $x$ phải thỏa điều kiện ràng buộc đẳng thức $g(x) = 0$. Ví dụ trong PCA (slide trang 44–46): muốn cực đại hóa phương sai chiếu $u^T S u$ nhưng bắt buộc $u$ là vector đơn vị $u^T u = 1$ (nếu không cho $\|u\| \to \infty$ thì phương sai sẽ tăng ra vô cực!).

**Phương pháp Nhân tử Lagrange (Lagrange Multipliers):**
1. Lập **hàm Lagrange**:

$$\mathcal{L}(x, \lambda) = f(x) + \lambda g(x) \qquad (\text{hoặc } f(x) - \lambda g(x))$$

2. Lấy đạo hàm theo $x$ và theo $\lambda$ rồi cho bằng $0$:

$$\nabla_x \mathcal{L}(x, \lambda) = \mathbf{0} \implies \nabla f(x) = -\lambda \nabla g(x), \qquad \frac{\partial \mathcal{L}}{\partial \lambda} = g(x) = 0$$

**Ứng dụng trực tiếp vào PCA (Slide trang 45–46):**
- Hàm mục tiêu: $f(u) = u^T S u$, ràng buộc: $g(u) = 1 - u^T u = 0$.
- Hàm Lagrange: $\mathcal{L}(u, \lambda) = u^T S u + \lambda (1 - u^T u)$.
- Vì $S$ đối xứng, lấy gradient theo $u$: $\nabla_u \mathcal{L} = 2 S u - 2 \lambda u = 0 \implies S u = \lambda u$.
Nhờ Nhân tử Lagrange, bài toán tối ưu phương sai có ràng buộc biến ngay thành bài toán tìm **trị riêng và vector riêng** của ma trận hiệp phương sai $S$!`,
      formulas: [
        {
          label: 'Cập nhật Gradient Descent',
          latex: String.raw`x^{(t+1)} = x^{(t)} - \eta \nabla f(x^{(t)})`,
          meaning: String.raw`Bước nhảy ngược hướng gradient với kích thước bước $\eta$ để giảm dần hàm mất mát.`,
        },
        {
          label: 'Chain Rule đa biến',
          latex: String.raw`\frac{\partial L}{\partial w} = \sum_{k=1}^{m} \frac{\partial L}{\partial z_k} \frac{\partial z_k}{\partial w}`,
          meaning: String.raw`Tổng hợp đạo hàm qua mọi đường đi ảnh hưởng từ $w$ tới $L$.`,
        },
        {
          label: 'Điều kiện Nhân tử Lagrange',
          latex: String.raw`\mathcal{L}(x, \lambda) = f(x) + \lambda g(x), \qquad \nabla_x \mathcal{L} = 0 \iff \nabla f(x) = -\lambda \nabla g(x)`,
          meaning: String.raw`Tại điểm cực trị có ràng buộc, gradient của hàm mục tiêu cùng phương với gradient hàm ràng buộc.`,
        },
      ],
      keyTakeaways: [
        String.raw`Gradient $\nabla f(x)$ chỉ hướng tăng nhanh nhất; luôn đi ngược $-\nabla f(x)$ để cực tiểu hóa hàm mất mát.`,
        String.raw`Chain Rule cho phép chia nhỏ đạo hàm phức tạp thành từng bước cục bộ — nền tảng của Backpropagation.`,
        String.raw`Nhân tử Lagrange biến bài toán tối ưu có ràng buộc đẳng thức $g(x)=0$ thành hệ phương trình $\nabla f = \lambda \nabla g$ và $g(x)=0$.`,
      ],
      commonPitfalls: [
        String.raw`Quên đặt điều kiện $g(x) = 0$ sau khi giải $\nabla_x \mathcal{L} = 0$: hệ Lagrange luôn gồm cả hai điều kiện $\nabla_x \mathcal{L} = 0$ và $\nabla_\lambda \mathcal{L} = 0$.`,
        String.raw`Chọn learning rate $\eta$ quá lớn làm Gradient Descent nhảy vọt qua đáy và phân kỳ, hoặc quá nhỏ làm hội tụ rất chậm.`,
        String.raw`Quên dấu cộng khi biến $w$ đi qua nhiều nhánh trong Chain Rule.`,
      ],
    },
    {
      id: 'm00-s3',
      title: '3. Xác suất & Thống kê cốt lõi cho Học Máy',
      englishTerms: [
        'Conditional Probability',
        'Bayes Theorem',
        'Expectation & Variance',
        'Covariance Matrix',
        'Bernoulli Distribution',
        'Gaussian Distribution',
      ],
      whyItMatters: String.raw`Dữ liệu thực tế luôn chứa nhiễu và bất định. Học Máy sử dụng xác suất để định lượng độ tin cậy của dự đoán (Naive Bayes, Logistic Regression, Gaussian Mixture, Bayesian Learning) và dùng thống kê (Kỳ vọng, Phương sai, Ma trận hiệp phương sai) để mô tả phân bố dữ liệu, đo sai số (Bias–Variance) và giảm chiều (PCA).`,
      intuition: String.raw`**Xác suất có điều kiện** $P(A \mid B)$ giống như việc bạn "thu hẹp thế giới lại" chỉ còn những ngày trời có mây ($B$), rồi đếm xem bao nhiêu phần trăm trong những ngày đó trời mưa ($A$). **Định lý Bayes** giúp ta đảo ngược chiều suy luận: từ triệu chứng quan sát được (ví dụ email có chữ "trúng thưởng"), suy ngược lại xác suất nguyên nhân (email đó là Spam). Còn **Phương sai** và **Hiệp phương sai** đo xem các điểm dữ liệu tản mát rộng đến đâu và hai đặc trưng có hay tăng giảm cùng chiều với nhau hay không.`,
      mathContent: String.raw`### 3.1 Xác suất có điều kiện, Xác suất toàn phần & Định lý Bayes

- **Xác suất có điều kiện** của biến cố $A$ khi biết $B$ đã xảy ra ($P(B) > 0$):

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} \implies P(A \cap B) = P(A \mid B) P(B) = P(B \mid A) P(A)$$

- **Công thức xác suất toàn phần:** Nếu $\{H_1, H_2, \dots, H_k\}$ là một phân hoạch của không gian mẫu (đôi một xung khắc và tổng xác suất bằng $1$), thì với mọi biến cố $D$:

$$P(D) = \sum_{i=1}^{k} P(D \mid H_i) P(H_i)$$

- **Định lý Bayes:** Cập nhật niềm tin về giả thuyết $H$ sau khi quan sát bằng chứng $D$:

$$P(H \mid D) = \frac{P(D \mid H) \, P(H)}{P(D)}$$

Trong đó: $P(H)$ là **tiên nghiệm (Prior)**, $P(D \mid H)$ là **khả năng hợp lý (Likelihood)**, $P(D)$ là **bằng chứng (Evidence)**, và $P(H \mid D)$ là **hậu nghiệm (Posterior)**.

### 3.2 Kỳ vọng, Phương sai & Ma trận hiệp phương sai

Với biến ngẫu nhiên $X$:
- **Kỳ vọng (Expectation / Mean):** $\mu = \mathbb{E}[X] = \sum_x x P(X=x)$ (rời rạc) hoặc $\int_{-\infty}^{\infty} x p(x)\,dx$ (liên tục). Kỳ vọng có tính tuyến tính: $\mathbb{E}[aX + bY + c] = a\mathbb{E}[X] + b\mathbb{E}[Y] + c$ (ngay cả khi $X, Y$ không độc lập!).
- **Phương sai (Variance):** đo mức độ phân tán quanh trung bình:

$$\mathrm{Var}(X) = \mathbb{E}\left[(X - \mu)^2\right] = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$$

Lưu ý thực hành: trên mẫu dữ liệu $\{x_1, \dots, x_N\}$ có trung bình $\bar{x}$, **phương sai tổng thể (population variance)** chia cho $N$: $\sigma^2 = \frac{1}{N}\sum_{i=1}^N (x_i - \bar{x})^2$, còn **phương sai mẫu không chệch (sample variance)** chia cho $N-1$: $s^2 = \frac{1}{N-1}\sum_{i=1}^N (x_i - \bar{x})^2$.
- **Hiệp phương sai (Covariance):** $\mathrm{Cov}(X, Y) = \mathbb{E}[(X - \mu_X)(Y - \mu_Y)]$. Nếu $\mathrm{Cov} > 0$, $X$ và $Y$ có xu hướng tăng giảm cùng chiều.
- **Ma trận hiệp phương sai (Covariance Matrix):** Với tập $N$ vector dữ liệu $D$ chiều $\{x_1, \dots, x_N\}$ có vector trung bình $m = \frac{1}{N}\sum_{n=1}^N x_n$:

$$S = \frac{1}{N} \sum_{n=1}^{N} (x_n - m)(x_n - m)^T \in \mathbb{R}^{D \times D}$$

Phần tử $S_{ij}$ là hiệp phương sai giữa chiều $i$ và chiều $j$; đường chéo $S_{ii}$ chính là phương sai của chiều $i$. $S$ luôn đối xứng và nửa xác định dương.

### 3.3 Hai phân phối xác suất kinh điển trong ML

1. **Phân phối Bernoulli** $X \sim \mathrm{Bern}(p)$ (mô hình hóa phép thử nhị phân $0/1$ như tung đồng xu, phân loại Spam/Ham):

$$P(X = k) = p^k (1 - p)^{1-k}, \quad k \in \{0, 1\}, \qquad \mathbb{E}[X] = p, \quad \mathrm{Var}(X) = p(1 - p)$$

2. **Phân phối Chuẩn / Gaussian** $X \sim \mathcal{N}(\mu, \sigma^2)$ (phổ biến nhất cho biến liên tục và nhiễu $\epsilon \sim \mathcal{N}(0, \sigma^2)$):

$$f(x) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(x - \mu)^2}{2\sigma^2}\right)$$

Với vector ngẫu nhiên $x \in \mathbb{R}^D$, phân phối **Gaussian đa biến** $\mathcal{N}(\mu, \Sigma)$ có mật độ:

$$f(x) = \frac{1}{(2\pi)^{D/2} |\Sigma|^{1/2}} \exp\left(-\frac{1}{2}(x - \mu)^T \Sigma^{-1} (x - \mu)\right)$$`,
      formulas: [
        {
          label: 'Định lý Bayes & Xác suất toàn phần',
          latex: String.raw`P(H \mid D) = \frac{P(D \mid H) P(H)}{\sum_i P(D \mid H_i) P(H_i)}`,
          meaning: String.raw`Công thức nền tảng để cập nhật xác suất giả thuyết khi có dữ liệu mới.`,
        },
        {
          label: 'Công thức rút gọn Phương sai',
          latex: String.raw`\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2`,
          meaning: String.raw`Tính nhanh phương sai bằng kỳ vọng bình phương trừ bình phương kỳ vọng.`,
        },
        {
          label: 'Ma trận hiệp phương sai',
          latex: String.raw`S = \frac{1}{N}\sum_{n=1}^{N} (x_n - m)(x_n - m)^T`,
          meaning: String.raw`Ma trận đối xứng $D \times D$ mô tả phương sai từng chiều và tương quan giữa mọi cặp đặc trưng.`,
        },
        {
          label: 'Hàm mật độ Gaussian 1D',
          latex: String.raw`f(x) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(x - \mu)^2}{2\sigma^2}\right)`,
          meaning: String.raw`Phân phối hình chuông đối xứng quanh $\mu$ với độ rộng đặc trưng $\sigma$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Phân biệt rõ $P(A \mid B)$ và $P(B \mid A)$ — chúng chỉ liên hệ qua định lý Bayes chứ không bằng nhau!`,
        String.raw`$\mathrm{Var}(aX + b) = a^2 \mathrm{Var}(X)$: hằng số cộng $b$ không làm thay đổi độ phân tán, còn hệ số nhân $a$ bình phương lên.`,
        String.raw`Trong phân phối Bernoulli $\mathrm{Bern}(p)$, phương sai $p(1-p)$ đạt cực đại khi $p = 0.5$ (bất định nhất).`,
        String.raw`Ma trận hiệp phương sai $S$ có dạng $(x_n - m)(x_n - m)^T$ (tích ngoài $D \times 1$ nhân $1 \times D$ ra ma trận $D \times D$).`,
      ],
      commonPitfalls: [
        String.raw`Nhầm lẫn phép chia $1/N$ và $1/(N-1)$ khi tính phương sai từ dữ liệu mẫu — khi làm bài thi cần đọc kỹ đề yêu cầu population hay sample variance.`,
        String.raw`Quên dấu bình phương khi tính $\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$ hoặc nhầm $(x_n - m)^T (x_n - m)$ (ra số vô hướng) với $(x_n - m)(x_n - m)^T$ (ra ma trận $D \times D$).`,
      ],
    },
  ],
  homework: [
    {
      id: 'm00-hw1',
      title: 'Bài tập khởi động 1: Phép chiếu vector & Đạo hàm dạng toàn phương',
      isSupplemental: true,
      statement: String.raw`Cho hai vector $a = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$, $b = \begin{bmatrix} 4 \\ 0 \end{bmatrix}$ và ma trận đối xứng $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$. Xét điểm $x = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$. Hãy tính các đại lượng sau:`,
      subQuestions: [
        {
          id: 'm00-hw1-a',
          label: '1a',
          prompt: String.raw`Tính tích vô hướng $a^T b$.`,
          checkType: 'number',
          expectedValue: 12,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 12)',
          formulaHint: String.raw`$a^T b = a_1 b_1 + a_2 b_2$`,
          stepByStepSolution: String.raw`Áp dụng công thức tích vô hướng cho hai vector 2 chiều:
$$a^T b = 3 \times 4 + 4 \times 0 = 12 + 0 = 12$$`,
        },
        {
          id: 'm00-hw1-b',
          label: '1b',
          prompt: String.raw`Tính độ dài hình chiếu $r = \frac{a \cdot b}{\|b\|}$ của vector $a$ lên vector $b$.`,
          checkType: 'number',
          expectedValue: 3,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 3)',
          formulaHint: String.raw`$r = \frac{a^T b}{\|b\|}$ với $\|b\| = \sqrt{b_1^2 + b_2^2}$`,
          stepByStepSolution: String.raw`Bước 1: Tính chuẩn Euclidean của $b$:
$$\|b\| = \sqrt{4^2 + 0^2} = 4$$

Bước 2: Tính độ dài hình chiếu:
$$r = \frac{a^T b}{\|b\|} = \frac{12}{4} = 3$$

(Ngoài ra, vector hình chiếu $a_1 = r \frac{b}{\|b\|} = 3 \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 3 \\ 0 \end{bmatrix}$, khớp trực quan với hoành độ của $a$!)`,
        },
        {
          id: 'm00-hw1-c',
          label: '1c',
          prompt: String.raw`Tính giá trị dạng toàn phương $\alpha = x^T A x$ tại $x = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
          checkType: 'number',
          expectedValue: 18,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Tính $Ax$ trước rồi nhân $x^T (Ax)$`,
          stepByStepSolution: String.raw`Bước 1: Tính tích ma trận - vector $Ax$:
$$Ax = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix} \begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 2(1) + 1(2) \\ 1(1) + 3(2) \end{bmatrix} = \begin{bmatrix} 4 \\ 7 \end{bmatrix}$$

Bước 2: Nhân tiếp với $x^T$:
$$\alpha = x^T (Ax) = \begin{bmatrix} 1 & 2 \end{bmatrix} \begin{bmatrix} 4 \\ 7 \end{bmatrix} = 1(4) + 2(7) = 18$$`,
        },
        {
          id: 'm00-hw1-d',
          label: '1d',
          prompt: String.raw`Sử dụng công thức $\nabla_x (x^T A x) = 2Ax$ (do $A$ đối xứng), tính thành phần thứ nhất của vector gradient $\nabla_x \alpha$ tại $x = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
          checkType: 'number',
          expectedValue: 8,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`$\nabla_x (x^T A x) = 2Ax$ khi $A = A^T$`,
          stepByStepSolution: String.raw`Vì $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ đối xứng ($A^T = A$), ta có:
$$\nabla_x (x^T A x) = 2Ax = 2 \begin{bmatrix} 4 \\ 7 \end{bmatrix} = \begin{bmatrix} 8 \\ 14 \end{bmatrix}$$

Vậy thành phần thứ nhất của vector gradient là **$8$**. (Kiểm tra chéo bằng khai triển: $\alpha = 2x_1^2 + 2x_1 x_2 + 3x_2^2 \implies \frac{\partial \alpha}{\partial x_1} = 4x_1 + 2x_2 = 4(1) + 2(2) = 8$, hoàn toàn khớp!)`,
        },
      ],
    },
    {
      id: 'm00-hw2',
      title: 'Bài tập khởi động 2: Tìm Trị riêng & Vector riêng',
      isSupplemental: true,
      statement: String.raw`Cho ma trận vuông $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$. Hãy tìm trị riêng và vector riêng của $A$:`,
      subQuestions: [
        {
          id: 'm00-hw2-a',
          label: '2a',
          prompt: String.raw`Tính trị riêng lớn hơn $\lambda_1$ của $A$.`,
          checkType: 'number',
          expectedValue: 5,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Giải phương trình đặc trưng $\det(A - \lambda I) = 0$`,
          stepByStepSolution: String.raw`Lập phương trình đặc trưng:
$$\det(A - \lambda I) = \det \begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = 0$$

Khai triển:
$$\lambda^2 - 7\lambda + 12 - 2 = \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0$$

Suy ra hai trị riêng là $\lambda_1 = 5$ và $\lambda_2 = 2$. Trị riêng lớn hơn là **$5$**.`,
        },
        {
          id: 'm00-hw2-b',
          label: '2b',
          prompt: String.raw`Tính trị riêng nhỏ hơn $\lambda_2$ của $A$.`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Kiểm tra nhanh: $\lambda_1 + \lambda_2 = \mathrm{tr}(A) = 4 + 3 = 7$`,
          stepByStepSolution: String.raw`Từ phương trình đặc trưng $(\lambda - 5)(\lambda - 2) = 0$, ta thu được trị riêng nhỏ hơn là $\lambda_2 = 2$.

Kiểm tra nhanh: $\lambda_1 + \lambda_2 = 5 + 2 = 7 = \mathrm{tr}(A)$ và $\lambda_1 \lambda_2 = 5 \times 2 = 10 = \det(A)$.`,
        },
        {
          id: 'm00-hw2-c',
          label: '2c',
          prompt: String.raw`Ứng với $\lambda_1 = 5$, tìm vector riêng dạng $v_1 = \begin{bmatrix} 1 \\ y \end{bmatrix}$. Nhập giá trị của $y$.`,
          checkType: 'number',
          expectedValue: 1,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Giải hệ $(A - \lambda_1 I) v_1 = 0$`,
          stepByStepSolution: String.raw`Thay $\lambda_1 = 5$ vào $(A - 5I)v_1 = 0$:
$$\begin{bmatrix} 4 - 5 & 1 \\ 2 & 3 - 5 \end{bmatrix} \begin{bmatrix} 1 \\ y \end{bmatrix} = \begin{bmatrix} -1 & 1 \\ 2 & -2 \end{bmatrix} \begin{bmatrix} 1 \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

Từ phương trình đầu: $-1 + y = 0 \implies y = 1$.

Kiểm tra lại: $A v_1 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 5 \\ 5 \end{bmatrix} = 5 \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. Chính xác!`,
        },
      ],
    },
    {
      id: 'm00-hw3',
      title: 'Bài tập khởi động 3: Gradient Descent & Nhân tử Lagrange',
      isSupplemental: true,
      statement: String.raw`Xét hai bài toán tối ưu cơ bản sau:
- **Phần A:** Hàm mất mát $f(w_1, w_2) = (w_1 - 3)^2 + 2(w_2 + 1)^2$. Khởi tạo tại $w^{(0)} = (1, 1)$ và dùng learning rate $\eta = 0.1$.
- **Phần B:** Tối ưu có ràng buộc: tìm giá trị lớn nhất của $g(x, y) = xy$ với ràng buộc $x + y = 10$ ($x, y > 0$).`,
      subQuestions: [
        {
          id: 'm00-hw3-a',
          label: '3a',
          prompt: String.raw`Ở Phần A, tính đạo hàm riêng $\frac{\partial f}{\partial w_1}$ tại điểm $w^{(0)} = (1, 1)$.`,
          checkType: 'number',
          expectedValue: -4,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (có dấu nếu âm)',
          formulaHint: String.raw`$\frac{\partial f}{\partial w_1} = 2(w_1 - 3)$`,
          stepByStepSolution: String.raw`Lấy đạo hàm riêng của $f(w_1, w_2)$ theo $w_1$ (xem $w_2$ là hằng số):
$$\frac{\partial f}{\partial w_1} = 2(w_1 - 3)$$

Tại $w_1 = 1$:
$$\frac{\partial f}{\partial w_1}(1, 1) = 2(1 - 3) = -4$$`,
        },
        {
          id: 'm00-hw3-b',
          label: '3b',
          prompt: String.raw`Ở Phần A, thực hiện 1 bước Gradient Descent $w^{(1)} = w^{(0)} - \eta \nabla f(w^{(0)})$ với $\eta = 0.1$. Tính giá trị mới $w_2^{(1)}$.`,
          checkType: 'number',
          expectedValue: 0.2,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.2)',
          formulaHint: String.raw`$w_2^{(1)} = w_2^{(0)} - \eta \frac{\partial f}{\partial w_2}(w^{(0)})$`,
          stepByStepSolution: String.raw`Bước 1: Tính đạo hàm riêng theo $w_2$:
$$\frac{\partial f}{\partial w_2} = 2 \cdot 2(w_2 + 1) = 4(w_2 + 1)$$

Tại $w_2^{(0)} = 1$:
$$\frac{\partial f}{\partial w_2}(1, 1) = 4(1 + 1) = 8$$

Bước 2: Cập nhật Gradient Descent với $\eta = 0.1$:
$$w_2^{(1)} = 1 - 0.1 \times 8 = 1 - 0.8 = 0.2$$

(Lưu ý điểm cực tiểu thật sự là $w_2^* = -1$, nên $w_2$ đã tiến từ $1$ về $0.2$, đúng hướng!)`,
        },
        {
          id: 'm00-hw3-c',
          label: '3c',
          prompt: String.raw`Ở Phần B, dùng Nhân tử Lagrange để tìm giá trị cực đại của $g(x, y) = xy$ thỏa $x + y = 10$.`,
          checkType: 'number',
          expectedValue: 25,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Lập $\mathcal{L}(x, y, \lambda) = xy + \lambda(10 - x - y)$ rồi giải $\nabla \mathcal{L} = 0$`,
          stepByStepSolution: String.raw`Lập hàm Lagrange:
$$\mathcal{L}(x, y, \lambda) = xy + \lambda(10 - x - y)$$

Cho các đạo hàm riêng bằng $0$:
- $\frac{\partial \mathcal{L}}{\partial x} = y - \lambda = 0 \implies y = \lambda$
- $\frac{\partial \mathcal{L}}{\partial y} = x - \lambda = 0 \implies x = \lambda$
- $\frac{\partial \mathcal{L}}{\partial \lambda} = 10 - x - y = 0 \implies x + y = 10$

Từ đó $x = y = 5$. Giá trị cực đại là $g_{\max} = 5 \times 5 = 25$.`,
        },
      ],
    },
    {
      id: 'm00-hw4',
      title: 'Bài tập khởi động 4: Định lý Bayes, Kỳ vọng & Phương sai',
      isSupplemental: true,
      statement: String.raw`Một hệ thống lọc email rác ghi nhận: tỷ lệ email là Spam ($S$) trong thực tế là $P(S) = 0.2$ (nên $P(\neg S) = 0.8$). Xác suất một email Spam chứa từ khóa "khuyến mãi" ($K$) là $P(K \mid S) = 0.75$, trong khi xác suất email thường chứa từ khóa này là $P(K \mid \neg S) = 0.10$.

Ngoài ra, xét biến ngẫu nhiên $X$ là số lỗi trên một trang tài liệu với phân phối xác suất: $P(X=0)=0.5$, $P(X=1)=0.3$, $P(X=2)=0.2$.`,
      subQuestions: [
        {
          id: 'm00-hw4-a',
          label: '4a',
          prompt: String.raw`Tính xác suất toàn phần $P(K)$ (xác suất một email ngẫu nhiên có chứa từ khóa "khuyến mãi").`,
          checkType: 'number',
          expectedValue: 0.23,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.23)',
          formulaHint: String.raw`$P(K) = P(K \mid S)P(S) + P(K \mid \neg S)P(\neg S)$`,
          stepByStepSolution: String.raw`Áp dụng công thức xác suất toàn phần:
$$P(K) = P(K \mid S)P(S) + P(K \mid \neg S)P(\neg S) = 0.75 \times 0.2 + 0.10 \times 0.8 = 0.15 + 0.08 = 0.23$$`,
        },
        {
          id: 'm00-hw4-b',
          label: '4b',
          prompt: String.raw`Áp dụng định lý Bayes, tính xác suất hậu nghiệm $P(S \mid K)$ (email là Spam biết rằng nó chứa từ khóa "khuyến mãi").`,
          checkType: 'number',
          expectedValue: 0.6522,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (4 chữ số) hoặc phân số 15/23',
          formulaHint: String.raw`$P(S \mid K) = \frac{P(K \mid S)P(S)}{P(K)}$`,
          stepByStepSolution: String.raw`Áp dụng định lý Bayes:
$$P(S \mid K) = \frac{P(K \mid S) P(S)}{P(K)} = \frac{0.75 \times 0.2}{0.23} = \frac{0.15}{0.23} = \frac{15}{23} \approx 0.6522$$

Nhờ quan sát từ khóa "khuyến mãi", xác suất nghi ngờ Spam tăng vọt từ $20\%$ (Prior) lên $65.22\%$ (Posterior)!`,
        },
        {
          id: 'm00-hw4-c',
          label: '4c',
          prompt: String.raw`Tính phương sai $\mathrm{Var}(X)$ của biến ngẫu nhiên $X$.`,
          checkType: 'number',
          expectedValue: 0.61,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.61)',
          formulaHint: String.raw`$\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$`,
          stepByStepSolution: String.raw`Bước 1: Tính kỳ vọng $\mathbb{E}[X]$:
$$\mathbb{E}[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0 + 0.3 + 0.4 = 0.7$$

Bước 2: Tính kỳ vọng bình phương $\mathbb{E}[X^2]$:
$$\mathbb{E}[X^2] = 0^2(0.5) + 1^2(0.3) + 2^2(0.2) = 0 + 0.3 + 0.8 = 1.1$$

Bước 3: Tính phương sai:
$$\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2 = 1.1 - 0.7^2 = 1.1 - 0.49 = 0.61$$`,
        },
      ],
    },
  ],
};
