import { CourseModule } from '../../types/course';

export const module06: CourseModule = {
  id: 'm06',
  number: 6,
  part: 'classical',
  title: 'Giảm Chiều Dữ Liệu & Chọn Đặc Trưng (PCA, LDA, t-SNE)',
  englishTitle: 'Dimensionality Reduction & Feature Selection',
  subtitle:
    'Từ Lời nguyền Đa chiều đến phép chiếu PCA tối đa phương sai, LDA tối đa phân tách lớp, chọn lọc từ khóa văn bản và nhúng phi tuyến t-SNE.',
  estimatedMinutes: 110,
  prerequisites: ['m00', 'm01'],
  pdfResources: [
    {
      title: 'Slide: Dimensionality Reduction (Matrix Calculus, LDA, PCA, Feature Selection, t-SNE)',
      filename: 'Dimensionality Reduction.pdf',
      type: 'slide',
      pageCount: 74,
    },
    {
      title: 'Bài tập: PCA & LDA Homework',
      filename: 'PCA_LDA_HW.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'sec-why-dim-reduction',
      title: 'Lời nguyền Đa chiều, Chọn vs Trích xuất Đặc trưng & Giải tích Ma trận',
      englishTerms: [
        'Curse of Dimensionality',
        'Feature Extraction',
        'Feature Selection',
        'Matrix Calculus',
        'Eigendecomposition',
      ],
      slidePages: '1–21, 23–26',
      whyItMatters: String.raw`Dữ liệu thực tế thường có hàng nghìn đến hàng triệu chiều (ảnh độ phân giải cao, văn bản Bag-of-Words có hàng chục nghìn từ, dữ liệu gen). Khi số chiều $D$ quá lớn so với số mẫu $N$, thể tích không gian tăng theo hàm mũ khiến dữ liệu trở nên cực kỳ thưa thớt (**Curse of Dimensionality**): khoảng cách giữa các điểm gần nhất và xa nhất tiệm cận nhau, mô hình dễ bị quá khớp (**overfitting**), và chi phí tính toán tăng vọt. Giảm chiều dữ liệu giúp nén thông tin cốt lõi, loại bỏ nhiễu, tăng tốc huấn luyện và trực quan hóa dữ liệu về 2D/3D.`,
      intuition: String.raw`Hãy tưởng tượng bạn chụp ảnh một chiếc ấm trà 3D. Dù ấm trà nằm trong không gian 3 chiều, một bức ảnh 2D chụp từ góc nghiêng phù hợp vẫn cho bạn nhận ra đầy đủ hình dáng quai ấm, vòi ấm và thân ấm — đó là **Trích xuất đặc trưng (Feature Extraction)** (tạo trục tọa độ mới kết hợp các trục cũ, như PCA/LDA). Ngược lại, nếu trong 100 cảm biến có 90 cảm biến bị hỏng hoặc đo nhiệt độ phòng không đổi, bạn chỉ giữ lại 10 cảm biến tốt nhất — đó là **Chọn lọc đặc trưng (Feature Selection)**.`,
      mathContent: String.raw`### 1. Hai nhánh tiếp cận Giảm Chiều Dữ Liệu

| Tiêu chí | Chọn lọc đặc trưng (Feature Selection) | Trích xuất đặc trưng (Feature Extraction) |
| :--- | :--- | :--- |
| **Cách làm** | Chọn tập con $M < D$ đặc trưng gốc quan trọng nhất, bỏ các đặc trưng nhiễu/dư thừa | Biến đổi tuyến tính hoặc phi tuyến toàn bộ $D$ đặc trưng gốc thành $M < D$ đặc trưng mới |
| **Ý nghĩa trục mới** | Giữ nguyên ý nghĩa vật lý ban đầu của từng cột dữ liệu | Trục mới là tổ hợp các đặc trưng cũ (ví dụ $w^T x$), khó diễn giải trực tiếp hơn |
| **Ví dụ điển hình** | Gini Index, Information Gain, Mutual Information | PCA (không nhãn), LDA (có nhãn), t-SNE (phi tuyến) |

Slide (trang 23–26) nhấn mạnh hai tình huống kinh điển:
- **Tổ hợp đặc trưng có ích (Case 1):** Đôi khi từng đặc trưng đơn lẻ không tách tốt các lớp, nhưng một tổ hợp tuyến tính $y = w^T x$ lại phân tách hoàn hảo.
- **Đặc trưng bất biến (Case 2):** Một đặc trưng có giá trị gần như không đổi trên toàn bộ mẫu ($x_j \approx \text{const}$, phương sai $\approx 0$) không mang thông tin phân biệt cho phân lớp.

### 2. Công cụ Giải tích Ma trận nền tảng (Slide trang 3–21)

Để chứng minh các định lý PCA và LDA, ta dùng 4 kết quả cốt lõi sau:

- **Hình chiếu vector:** Hình chiếu của vector $a$ lên phương vector $b$ có độ dài có dấu $r = \frac{a \cdot b}{\|b\|} = \frac{a^T b}{\|b\|}$ và vector hình chiếu là $a_1 = r \frac{b}{\|b\|}$. Khi $u$ là vector đơn vị ($\|u\| = 1$), độ dài hình chiếu đơn giản là $u^T x$.
- **Đạo hàm dạng toàn phương đối xứng:** Với $\alpha = x^T A x$ ($x \in \mathbb{R}^{n\times 1}$, $A \in \mathbb{R}^{n\times n}$ không phụ thuộc $x$):
$$\frac{\partial (x^T A x)}{\partial x} = x^T (A + A^T)$$
Nếu $A$ **đối xứng** ($A = A^T$, như mọi ma trận hiệp phương sai $S$), thì theo quy ước vector cột ta có:
$$\nabla_x (x^T A x) = 2 A x$$
- **Trị riêng và Vector riêng (Eigenvalues & Eigenvectors):** Vector $v \neq 0$ thỏa $A v = \lambda v$, tìm bằng phương trình đặc trưng $\det(A - \lambda I) = 0$ rồi giải hệ $(A - \lambda I)v = 0$.
- **Định lý phổ cho ma trận đối xứng (Proposition 4 & 5):** Mọi ma trận thực đối xứng $n \times n$ đều có $n$ trị riêng thực và tồn tại $n$ vector riêng trực giao từng đôi một, cho phép chéo hóa $A = P D P^{-1}$ (với $P$ trực giao thì $P^{-1} = P^T$).`,
      formulas: [
        {
          label: 'Hình chiếu lên vector đơn vị u',
          latex: String.raw`z = u^T x \quad (\text{với } \|u\|_2 = 1)`,
          meaning: String.raw`Tọa độ vô hướng của điểm $x$ sau khi chiếu vuông góc lên trục có hướng $u$.`,
        },
        {
          label: 'Gradient dạng toàn phương (A đối xứng)',
          latex: String.raw`\frac{\partial}{\partial x}(x^T A x) = 2 A x`,
          meaning: String.raw`Công thức đạo hàm chủ chốt dùng trong chứng minh Lagrange của PCA và LDA.`,
        },
        {
          label: 'Phương trình đặc trưng trị riêng',
          latex: String.raw`\det(A - \lambda I) = 0, \qquad (A - \lambda I)v = 0`,
          meaning: String.raw`Tìm trị riêng $\lambda$ và không gian vector riêng $v$ tương ứng của ma trận vuông $A$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Feature Selection giữ lại tập con đặc trưng gốc; Feature Extraction tạo $M$ trục mới bằng tổ hợp đặc trưng cũ.`,
        String.raw`Ma trận hiệp phương sai $S$ luôn đối xứng và nửa xác định dương nên mọi trị riêng đều thực và $\ge 0$.`,
        String.raw`Các vector riêng ứng với các trị riêng khác nhau của ma trận đối xứng luôn trực giao với nhau.`,
      ],
      commonPitfalls: [
        String.raw`Quên chuẩn hóa vector chỉ phương thành vector đơn vị ($\|u\| = 1$) trước khi tính tọa độ hình chiếu $u^T x$.`,
        String.raw`Nhầm lẫn đạo hàm ma trận tổng quát $x^T(A + A^T)$ với trường hợp $A$ đối xứng $2Ax$.`,
      ],
    },
    {
      id: 'sec-pca',
      title: 'Phân Tích Thành Phần Chính (PCA - Principal Component Analysis)',
      englishTerms: [
        'Principal Component Analysis',
        'Maximum Variance Formulation',
        'Covariance Matrix',
        'Lagrange Multiplier',
        'Reconstruction Error',
      ],
      slidePages: '39–48',
      whyItMatters: String.raw`PCA là thuật toán giảm chiều **không giám sát (unsupervised)** phổ biến nhất trong Học máy. Khi không cần dùng đến nhãn lớp, PCA nén dữ liệu từ $D$ chiều xuống $M$ chiều sao cho giữ lại lượng thông tin (biến thiên/phương sai) nhiều nhất có thể, đồng thời giúp khử tương quan giữa các chiều (các thành phần chính trực giao nhau) và giảm nhiễu.`,
      intuition: String.raw`Hãy tưởng tượng bạn cần đặt một cây đèn pin để chiếu bóng một đám mây điểm 3D lên một đường thẳng 1D hoặc mặt phẳng 2D. Nếu bạn chiếu từ góc khiến các điểm chồng khít lên nhau thành một cụm nhỏ, bạn mất hết thông tin phân biệt. Góc chiếu tốt nhất là góc làm cho **bóng của các điểm trải rộng nhất có thể** (phương sai lớn nhất) — tương đương với việc đặt màn chiếu sát trục dài nhất của đám mây sao cho tổng bình phương khoảng cách từ điểm thật tới bóng (sai số khôi phục) là nhỏ nhất.`,
      mathContent: String.raw`### 1. Thiết lập bài toán Tối đa Phương sai (Slide trang 40–46)

Cho $N$ điểm dữ liệu chưa gán nhãn $\{x_1, \dots, x_N\} \subset \mathbb{R}^D$.
- **Vector trung bình (Mean):**
$$\mu = \frac{1}{N} \sum_{n=1}^{N} x_n$$
- **Ma trận hiệp phương sai (Data Covariance Matrix):**
$$S = \frac{1}{N} \sum_{n=1}^{N} (x_n - \mu)(x_n - \mu)^T \in \mathbb{R}^{D \times D}$$
*(Lưu ý: một số tài liệu thống kê chia $N - 1$ cho phương sai mẫu không chệch; cả hai chỉ khác hằng số tỉ lệ nên cho cùng hướng eigenvector).*

Khi chiếu toàn bộ dữ liệu lên hướng đơn vị $u_1$ ($u_1^T u_1 = 1$), giá trị chiếu của $x_n$ là $z_n = u_1^T x_n$ (hoặc $u_1^T(x_n - \mu)$ nếu đã quy tâm). Phương sai của dữ liệu sau chiếu là:
$$\text{Var}(z) = \frac{1}{N} \sum_{n=1}^{N} (u_1^T x_n - u_1^T \mu)^2 = u_1^T S u_1$$

### 2. Chứng minh bằng Nhân tử Lagrange

Ta muốn tối đa hóa $u_1^T S u_1$ với ràng buộc $u_1^T u_1 = 1$. Lập hàm Lagrange:
$$\mathcal{L}(u_1, \lambda_1) = u_1^T S u_1 + \lambda_1 (1 - u_1^T u_1)$$
Lấy đạo hàm theo $u_1$ và cho bằng $0$ (dùng $S = S^T$):
$$\frac{\partial \mathcal{L}}{\partial u_1} = 2 S u_1 - 2 \lambda_1 u_1 = 0 \iff S u_1 = \lambda_1 u_1$$
Nhân bên trái hai vế với $u_1^T$ (nhớ $u_1^T u_1 = 1$):
$$u_1^T S u_1 = \lambda_1 u_1^T u_1 = \lambda_1$$
**Kết luận tuyệt đẹp:** Phương sai sau chiếu đạt đúng bằng trị riêng $\lambda_1$! Do đó, để tối đa phương sai, $u_1$ **phải là eigenvector ứng với eigenvalue lớn nhất $\lambda_1$** của $S$. Tương tự, thành phần chính thứ $k$ ($u_k$, trực giao với $u_1, \dots, u_{k-1}$) chính là eigenvector ứng với eigenvalue lớn thứ $k$.

### 3. Quy trình 5 bước tính PCA bằng tay (Chuẩn đi thi)

1. **Bước 1 — Quy tâm (Centering):** Tính $\mu = \frac{1}{N}\sum_{n=1}^N x_n$ và dịch dữ liệu $\tilde{x}_n = x_n - \mu$.
2. **Bước 2 — Ma trận hiệp phương sai:** Tính $S = \frac{1}{N}\sum_{n=1}^N \tilde{x}_n \tilde{x}_n^T = \frac{1}{N}\tilde{X}^T \tilde{X}$.
3. **Bước 3 — Trị riêng & Vector riêng:** Giải $\det(S - \lambda I) = 0$ để tìm $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_D$, giải $(S - \lambda_i I)u_i = 0$ và chuẩn hóa $\|u_i\|_2 = 1$. Chọn $M$ cột đầu lập thành $\hat{U} = [u_1, \dots, u_M] \in \mathbb{R}^{D \times M}$.
4. **Bước 4 — Chiếu giảm chiều (Projection):** Với điểm mới $x$, tọa độ trong không gian $M$ chiều là:
$$z = \hat{U}^T (x - \mu) \in \mathbb{R}^M$$
5. **Bước 5 — Phục hồi & Sai số khôi phục (Reconstruction):**
$$\hat{x} = \mu + \hat{U} z = \mu + \hat{U}\hat{U}^T(x - \mu), \qquad E_{\text{recon}} = \|x - \hat{x}\|_2^2$$
Tỉ lệ phương sai giữ lại khi chọn $M$ chiều là $\frac{\sum_{i=1}^M \lambda_i}{\sum_{j=1}^D \lambda_j}$.`,
      formulas: [
        {
          label: 'Phương trình trị riêng PCA',
          latex: String.raw`S u_i = \lambda_i u_i, \qquad \text{Var}(u_i^T x) = u_i^T S u_i = \lambda_i`,
          meaning: String.raw`Phương sai của dữ liệu chiếu lên eigenvector đơn vị $u_i$ chính bằng eigenvalue $\lambda_i$.`,
        },
        {
          label: 'Phép chiếu (Encode) xuống M chiều',
          latex: String.raw`z = \hat{U}^T (x - \mu) \in \mathbb{R}^M`,
          meaning: String.raw`Trong đó $\hat{U} = [u_1, \dots, u_M]$ là $M$ cột eigenvector ứng với $M$ eigenvalue lớn nhất.`,
        },
        {
          label: 'Phục hồi (Decode) về D chiều',
          latex: String.raw`\hat{x} = \mu + \hat{U} z`,
          meaning: String.raw`Tái tạo xấp xỉ vector gốc từ biểu diễn nén $z$; mất mát nằm ở các thành phần trực giao bị bỏ.`,
        },
        {
          label: 'Sai số khôi phục (Reconstruction Error)',
          latex: String.raw`\|x - \hat{x}\|_2^2 = \sum_{d=1}^D (x_d - \hat{x}_d)^2`,
          meaning: String.raw`Tổng bình phương sai lệch giữa vector gốc và vector phục hồi; trên toàn tập mẫu đúng bằng $\sum_{i=M+1}^D \lambda_i$.`,
        },
      ],
      keyTakeaways: [
        String.raw`PCA tối đa hóa phương sai sau chiếu — tương đương tối thiểu hóa tổng bình phương sai số khôi phục.`,
        String.raw`Luôn trừ trung bình $\mu$ trước khi chiếu $z = \hat{U}^T(x - \mu)$ và cộng lại $\mu$ khi phục hồi $\hat{x} = \mu + \hat{U}z$.`,
        String.raw`Các trục thành phần chính $u_1, \dots, u_M$ trực giao từng đôi một ($\hat{U}^T \hat{U} = I_M$).`,
      ],
      commonPitfalls: [
        String.raw`Quên cộng/trừ $\mu$ khi chuyển đổi giữa $x$ và $z$ (dẫn đến sai hoàn toàn cả tọa độ $z$ lẫn $\hat{x}$).`,
        String.raw`Quên chuẩn hóa eigenvector $u_i$ về độ dài đơn vị $\|u_i\| = 1$ trước khi lập ma trận $\hat{U}$.`,
        String.raw`Không sắp xếp eigenvalues theo thứ tự giảm dần trước khi chọn $M$ cột đầu tiên.`,
      ],
    },
    {
      id: 'sec-lda',
      title: 'Phân Tích Biệt Tuyến Tính Fisher (LDA - Linear Discriminant Analysis)',
      englishTerms: [
        'Linear Discriminant Analysis',
        'Within-Class Scatter',
        'Between-Class Scatter',
        'Fisher Criterion',
        'Generalized Eigenvalue Problem',
      ],
      slidePages: '22, 27–38',
      whyItMatters: String.raw`PCA hoàn toàn "mù" trước nhãn lớp (unsupervised). Trong bài toán phân lớp có giám sát, hướng có phương sai tổng thể lớn nhất chưa chắc là hướng tách các lớp tốt nhất — thậm chí PCA có thể làm hai lớp tách biệt hoàn toàn bị trộn lẫn vào nhau! **Fisher's LDA** giải quyết triệt để vấn đề này bằng cách sử dụng nhãn lớp để tìm phép chiếu giúp các lớp **tách xa nhau nhất** và mỗi lớp **co cụm chặt nhất**.`,
      intuition: String.raw`Hãy hình dung hai đám mây điểm hình điếu xì gà dài đặt song song gần nhau (bạn có thể thử ngay ở tab **Mô Phỏng Trực Quan** với Preset 2!). Nếu nhìn dọc theo chiều dài điếu xì gà, độ trải rộng tổng thể rất lớn nên **PCA** sẽ chọn chiếu dọc theo chiều dài — kết quả là bóng của hai điếu xì gà đè bẹp lên nhau hoàn toàn! Ngược lại, **LDA** nhìn vào khe hở hẹp giữa hai điếu xì gà và chọn chiếu **vuông góc** với thân điếu xì gà: khi đó khoảng cách giữa hai tâm lớp lớn so với độ dày mỏng manh của mỗi lớp, hai lớp tách bạch 100%.`,
      mathContent: String.raw`### 1. Bài toán 2 lớp & Tiêu chuẩn Fisher (Slide trang 27–38)

Xét $N_1$ điểm thuộc lớp $C_1$ và $N_2$ điểm thuộc lớp $C_2$. Trung bình của từng lớp trong không gian gốc là:
$$m_1 = \frac{1}{N_1}\sum_{n \in C_1} x_n, \qquad m_2 = \frac{1}{N_2}\sum_{n \in C_2} x_n$$

Khi chiếu lên vector trọng số $w$ theo $y_n = w^T x_n$:
- Trung bình hình chiếu của hai lớp là $\tilde{m}_k = w^T m_k$, khoảng cách bình phương giữa hai tâm là $(\tilde{m}_2 - \tilde{m}_1)^2 = w^T S_B w$, với **ma trận scatter giữa các lớp (Between-class scatter matrix)**:
$$S_B = (m_2 - m_1)(m_2 - m_1)^T$$
- Độ phân tán (within-class variance) sau chiếu của lớp $k$ là $s_k^2 = \sum_{n \in C_k} (y_n - \tilde{m}_k)^2$, nên tổng độ phân tán nội tại là $s_1^2 + s_2^2 = w^T S_W w$, với **ma trận scatter nội tại trong lớp (Within-class scatter matrix)**:
$$S_W = \sum_{n \in C_1}(x_n - m_1)(x_n - m_1)^T + \sum_{n \in C_2}(x_n - m_2)(x_n - m_2)^T$$

**Hàm mục tiêu Fisher** cần cực đại hóa là tỉ số Rayleigh:
$$J(w) = \frac{(\tilde{m}_2 - \tilde{m}_1)^2}{s_1^2 + s_2^2} = \frac{w^T S_B w}{w^T S_W w}$$

### 2. Giải tích tìm hướng $w$ tối ưu cho 2 lớp

Lấy đạo hàm $\frac{\partial J(w)}{\partial w} = 0$ theo quy tắc thương số:
$$2 S_B w (w^T S_W w) - 2 S_W w (w^T S_B w) = 0 \implies (w^T S_B w) S_W w = (w^T S_W w) S_B w$$
Nhân hai vế với $S_W^{-1}$:
$$(w^T S_B w)\, w = (w^T S_W w)\, S_W^{-1} S_B w$$
Chú ý rằng $(w^T S_B w)$ và $(w^T S_W w)$ chỉ là các **hằng số vô hướng**, còn $S_B w = (m_2 - m_1)\underbrace{(m_2 - m_1)^T w}_{\text{vô hướng}}$ luôn cùng phương với $(m_2 - m_1)$. Vì LDA chỉ quan tâm đến **phương** của $w$ (không phụ thuộc độ dài $\|w\|$), ta suy ra ngay nghiệm đóng:
$$w \propto S_W^{-1}(m_2 - m_1)$$

### 3. Mở rộng cho bài toán đa lớp ($C$ lớp) & Giới hạn số chiều

Với $C \ge 2$ lớp và trung bình chung $m = \frac{1}{N}\sum_{k=1}^C N_k m_k$:
$$S_W = \sum_{k=1}^{C} \sum_{n \in C_k} (x_n - m_k)(x_n - m_k)^T, \qquad S_B = \sum_{k=1}^{C} N_k (m_k - m)(m_k - m)^T$$
Bài toán tối ưu dẫn tới **phương trình trị riêng tổng quát (Generalized Eigenvalue Problem)**:
$$S_W^{-1} S_B w = \lambda w$$
*(Lưu ý: Với 2 lớp, $S_B = \frac{N_1 N_2}{N}(m_2 - m_1)(m_2 - m_1)^T$ chỉ khác công thức $(m_2-m_1)(m_2-m_1)^T$ một hệ số vô hướng nên hướng $w$ hoàn toàn như nhau).*

**Tại sao số chiều tối đa của LDA là $M \le C - 1$?**
Vì $S_B$ là tổng của $C$ ma trận hạng $1$ dạng $(m_k - m)(m_k - m)^T$, nhưng các vector $(m_k - m)$ lại thỏa mãn ràng buộc tuyến tính $\sum_{k=1}^C N_k (m_k - m) = 0$. Do đó $\text{rank}(S_B) \le C - 1$, và xét thêm số chiều gốc $D$, số trị riêng khác $0$ tối đa của $S_W^{-1} S_B$ là:
$$M_{\max} = \min(D, \, C - 1)$$
Ví dụ: bài toán 2 lớp chỉ chiếu được tối đa xuống 1D; bài toán 3 lớp trong không gian 10D chỉ chiếu được tối đa xuống 2D!`,
      formulas: [
        {
          label: 'Tiêu chuẩn Fisher (Rayleigh Quotient)',
          latex: String.raw`J(w) = \frac{w^T S_B w}{w^T S_W w}`,
          meaning: String.raw`Tối đa hóa tỉ số giữa phương sai giữa các lớp và phương sai nội tại trong từng lớp.`,
        },
        {
          label: 'Nghiệm đóng LDA cho 2 lớp',
          latex: String.raw`w \propto S_W^{-1}(m_2 - m_1)`,
          meaning: String.raw`Hướng chiếu tối ưu giúp tách 2 lớp tốt nhất; khi $S_W = \sigma^2 I$ thì trùng hướng nối hai tâm $(m_2 - m_1)$.`,
        },
        {
          label: 'Ma trận Scatter đa lớp (C lớp)',
          latex: String.raw`S_B = \sum_{k=1}^{C} N_k (m_k - m)(m_k - m)^T, \qquad S_W^{-1} S_B w = \lambda w`,
          meaning: String.raw`Các trục chiếu LDA là các eigenvector ứng với $M$ trị riêng lớn nhất của $S_W^{-1} S_B$.`,
        },
        {
          label: 'Giới hạn hạng của LDA',
          latex: String.raw`\text{rank}(S_B) \le C - 1 \implies M_{\max} \le \min(D, \, C - 1)`,
          meaning: String.raw`LDA không thể tạo nhiều hơn $C-1$ trục chiếu có ích, bất kể số chiều gốc $D$ lớn đến đâu.`,
        },
      ],
      keyTakeaways: [
        String.raw`PCA là unsupervised (tối đa phương sai tổng thể); LDA là supervised (tối đa tỉ lệ phân tách lớp $S_B / S_W$).`,
        String.raw`Trong LDA 2 lớp, chỉ cần tính $S_W^{-1}(m_2 - m_1)$ mà không cần giải phương trình đặc trưng bậc cao.`,
        String.raw`LDA bị giới hạn số chiều sau giảm tối đa là $\min(D, C - 1)$, còn PCA có thể chọn bất kỳ $M \le D$.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm lẫn $S_W$ (trừ đi trung bình từng lớp $m_k$) với ma trận hiệp phương sai tổng thể $S$ của PCA (trừ đi trung bình chung $m$).`,
        String.raw`Quên nghịch đảo $S_W^{-1}$ mà lấy thẳng $w = m_2 - m_1$ (chỉ đúng khi $S_W$ tỉ lệ với ma trận đơn vị $I$, còn khi các lớp kéo dãn chéo thì hướng $m_2 - m_1$ sẽ sai lệch lớn).`,
        String.raw`Nghĩ rằng bài toán 3 lớp có thể dùng LDA giảm từ 50D xuống 10D (thực tế tối đa chỉ còn $3-1=2$ chiều).`,
      ],
    },
    {
      id: 'sec-feature-selection',
      title: 'Chọn Đặc Trưng cho Phân Lớp Văn Bản (Gini, Information Gain, Mutual Information)',
      englishTerms: [
        'Bag of Words',
        'Gini Index',
        'Information Gain',
        'Mutual Information',
        'Stop-words & Stemming',
      ],
      slidePages: '49–66',
      whyItMatters: String.raw`Khi phân loại văn bản (ví dụ lọc email rác, phân loại tin tức), bộ từ điển có thể lên tới hàng chục nghìn từ vựng (**high dimensionality**), trong đó phần lớn các từ là từ nối vô nghĩa hoặc từ nhiễu (không chỉ dư thừa mà còn gây hại cho độ chính xác phân lớp). Ta cần các độ đo thống kê nhanh để chấm điểm "sức mạnh phân biệt lớp" của từng từ $w$ và lọc giữ lại những từ khóa đắt giá nhất.`,
      intuition: String.raw`Giả sử bạn đang phân loại bài báo vào 3 mục: Thể thao, Công nghệ, Kinh tế. Từ **"cầu thủ"** xuất hiện 95% ở mục Thể thao và rất hiếm ở mục khác -> nó có độ thuần khiết cao (Gini Index cao, Information Gain lớn, Mutual Information dương mạnh với Thể thao). Ngược lại, từ **"hôm nay"** xuất hiện đều ở cả 3 mục theo đúng tỉ lệ bài báo -> nó vô dụng trong việc đoán nhãn.`,
      mathContent: String.raw`### 1. Biểu diễn văn bản & Tiền xử lý cơ bản (Slide trang 50–52)

- **Biểu diễn văn bản:** Túi từ (**Bag of Words** — phổ biến nhất), chuỗi từ (n-grams/strings), kết hợp yếu tố ngữ pháp/ngữ nghĩa, hoặc phân phối xác suất trên các chủ đề (Topic Modeling).
- **Lọc thô cơ bản:** Loại bỏ từ dừng (**stop-words**: mạo từ, liên từ, giới từ như *the, is, và, của...*) và chuẩn hóa gốc từ (**stemming**: gom *running, runs, ran* về cùng gốc *run*).

### 2. Gini Index & Phê bình độ lệch lớp (Slide trang 54–58)

Xét một từ $w$ và $k$ nhãn lớp. Gọi $p_n(w) = P(\text{văn bản} \in \text{lớp } n \mid \text{chứa } w)$ sao cho $\sum_{n=1}^k p_n(w) = 1$.
- **Gini Index gốc của từ $w$** (lưu ý: trong bài giảng dùng độ đo thuần khiết $\sum p_n^2$, càng gần $1$ càng tốt):
$$G(w) = \sum_{n=1}^{k} p_n(w)^2 \in \left[\frac{1}{k},\, 1\right]$$
Giá trị $G(w)$ **càng lớn**, sức mạnh phân biệt lớp của từ $w$ càng cao ($G(w) = 1$ khi $w$ chỉ xuất hiện duy nhất ở 1 lớp; $G(w) = 1/k$ khi phân bố đều ở mọi lớp).

- **Phê bình (Criticism — trang 56–58):** Nếu phân bố lớp toàn cục $P_n$ mất cân bằng (ví dụ lớp 1 chiếm 90% kho văn bản), một từ vô thưởng vô phạt vẫn có $p_1(w) \approx 0.9$, làm $G(w)$ cao giả tạo! Để khắc phục, chuẩn hóa theo xác suất tiên nghiệm $P_n$ của mỗi lớp:
$$q_n(w) = \frac{p_n(w) / P_n}{\sum_{m=1}^{k} p_m(w) / P_m}, \qquad G_{\text{new}}(w) = \sum_{n=1}^{k} q_n(w)^2 \in \left[\frac{1}{k},\, 1\right]$$

### 3. Information Gain (Slide trang 59–61)

Đo mức giảm độ bất thuần (entropy) của tập văn bản khi biết sự xuất hiện của từ $w$.
- Độ bất thuần tiên nghiệm (Prior inhomogeneity):
$$E = -\sum_{n=1}^{k} P_n \log P_n$$
- Gọi $F(w)$ là tỉ lệ văn bản chứa từ $w$. Độ bất thuần sau khi chia theo từ $w$ (theo slide trang 60–61):
$$E(w) = -F(w) \sum_{n=1}^{k} p_n(w)\log p_n(w) - (1 - F(w)) \sum_{n=1}^{k} (1 - p_n(w))\log(1 - p_n(w))$$
*(Ghi chú học thuật: trong lý thuyết thông tin chuẩn, nhánh "không chứa $w$" dùng xác suất điều kiện $P(\text{lớp } n \mid \neg w)$ chứ không phải $1 - p_n(w)$; khi làm bài tập theo slide của trường thì nhớ công thức slide trên).*
- **Information Gain:** $I(w) = E - E(w)$ (càng lớn, từ $w$ càng giàu thông tin phân lớp).

### 4. Mutual Information (Slide trang 62–66)

Đo mức độ tương quan giữa từ $w$ và riêng từng lớp $n$:
- Đồng xuất hiện kỳ vọng nếu độc lập: $P_n \cdot F(w)$.
- Đồng xuất hiện thực tế quan sát được: $p_n(w) \cdot F(w)$.
- **Pointwise Mutual Information của từ $w$ và lớp $n$:**
$$M_n(w) = \log\!\left(\frac{p_n(w) \cdot F(w)}{P_n \cdot F(w)}\right) = \log\!\left(\frac{p_n(w)}{P_n}\right)$$
- Diễn giải dấu: $M_n(w) = 0$ (độc lập/không liên quan lớp $n$), $M_n(w) > 0$ (tương quan thuận), $M_n(w) < 0$ (tương quan nghịch).
- Tổng hợp điểm cho từ $w$ trên cả $k$ lớp bằng giá trị trung bình hoặc cực đại:
$$M_{\text{avg}}(w) = \sum_{n=1}^{k} P_n M_n(w), \qquad M_{\max}(w) = \max_{n} \{ M_n(w) \}$$`,
      formulas: [
        {
          label: 'Gini Index chuẩn hóa (khắc phục lệch lớp)',
          latex: String.raw`q_n(w) = \frac{p_n(w)/P_n}{\sum_{m=1}^k p_m(w)/P_m}, \qquad G(w) = \sum_{n=1}^{k} q_n(w)^2 \in \left[\frac{1}{k}, 1\right]`,
          meaning: String.raw`Loại bỏ thiên lệch khi phân bố lớp toàn cục $P_n$ không đồng đều; $G(w)$ càng cao từ $w$ càng tốt.`,
        },
        {
          label: 'Information Gain của từ w',
          latex: String.raw`I(w) = E - E(w), \qquad E = -\sum_{n=1}^{k} P_n \log P_n`,
          meaning: String.raw`Lượng thông tin thu được (entropy giảm đi) khi biết văn bản có chứa từ $w$ hay không.`,
        },
        {
          label: 'Mutual Information giữa từ w và lớp n',
          latex: String.raw`M_n(w) = \log\!\left(\frac{p_n(w)}{P_n}\right)`,
          meaning: String.raw`So sánh tỉ lệ lớp $n$ trong các văn bản chứa $w$ với tỉ lệ lớp $n$ trong toàn bộ kho văn bản.`,
        },
      ],
      keyTakeaways: [
        String.raw`Trong slide môn học, Gini Index cho từ văn bản $G(w) = \sum p_n(w)^2$ đạt cực đại $1$ khi thuần nhất và cực tiểu $1/k$ khi hỗn tạp đều (ngược dấu với $1 - \sum p^2$ ở Cây quyết định).`,
        String.raw`Khi các lớp mất cân bằng, bắt buộc chuẩn hóa $p_n(w)/P_n$ thành $q_n(w)$ để tránh chọn nhầm các từ phổ biến ở lớp đa số.`,
        String.raw`Mutual Information đo độ gắn kết theo từng cặp (từ, lớp), rất hữu ích khi gộp bằng $M_{\max}(w)$ để giữ lại từ khóa đặc trưng cho lớp thiểu số.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm lẫn chiều của Gini Index trong Feature Selection văn bản ($G = \sum p_n^2$, càng LỚN càng tốt) với Gini impurity ở Decision Tree ($1 - \sum p_n^2$, càng NHỎ càng tốt).`,
        String.raw`Quên rằng $M_n(w)$ có thể âm ($p_n(w) < P_n$), nghĩa là từ $w$ giúp loại trừ lớp $n$ (tương quan nghịch).`,
      ],
    },
    {
      id: 'sec-tsne',
      title: 't-SNE & So sánh Tổng hợp (PCA vs LDA vs t-SNE)',
      englishTerms: [
        't-SNE',
        'Kullback-Leibler Divergence',
        'Crowding Problem',
        'Student-t Distribution',
        'Non-linear Manifold',
      ],
      slidePages: '67–74',
      whyItMatters: String.raw`PCA và LDA đều là phép chiếu **tuyến tính** — chúng chỉ xoay và nén phẳng không gian. Nhưng dữ liệu thực tế (như ảnh chữ số viết tay MNIST hay biểu hiện gen) thường nằm trên các bề mặt cong **phi tuyến** (như hình xoắn ốc Swiss Roll). Khi chiếu tuyến tính, các vòng xoắn bị ép chồng lên nhau. **t-SNE** (t-Distributed Stochastic Neighbor Embedding) là chuẩn vàng để mở cuộn cấu trúc phi tuyến cục bộ và trực quan hóa dữ liệu cao chiều về 2D/3D.`,
      intuition: String.raw`Hãy tưởng tượng bạn cần vẽ bản đồ 2D sao cho hai người bạn thân ở không gian 100 chiều vẫn ngồi cạnh nhau trên trang giấy 2D. Trong không gian 100D có rất nhiều "chỗ trống" xung quanh một điểm; nhưng ép xuống mặt phẳng 2D chật hẹp, các điểm ở xa trung bình có xu hướng bị dồn ép đè vào giữa (**Crowding Problem**). Để giải quyết, ở không gian 2D đích, t-SNE dùng phân phối **Student-t đuôi nặng** (1 bậc tự do) thay cho Gaussian đuôi mỏng: nó cho phép các điểm vốn chỉ hơi xa nhau ở 100D được đẩy ra xa hẳn trên mặt phẳng 2D để nhường chỗ thoáng cho các cụm hàng xóm thật sự.`,
      mathContent: String.raw`### 1. Ý tưởng cốt lõi của t-SNE (Slide trang 68–73)

t-SNE (van der Maaten & Hinton, 2008) là kỹ thuật **không giám sát, phi tuyến**, chủ yếu dùng cho khám phá và trực quan hóa dữ liệu:

1. **Không gian cao chiều ($x_i$):** Tính xác suất tương đồng có điều kiện dựa trên phân phối **Gaussian** (độ rộng $\sigma_i$ điều chỉnh theo tham số *perplexity*):
$$p_{j|i} = \frac{\exp(-\|x_i - x_j\|^2 / 2\sigma_i^2)}{\sum_{k \neq i} \exp(-\|x_i - x_k\|^2 / 2\sigma_i^2)}, \qquad p_{ij} = \frac{p_{j|i} + p_{i|j}}{2N}$$
2. **Không gian thấp chiều ($y_i \in \mathbb{R}^2$ hoặc $\mathbb{R}^3$):** Tính xác suất tương đồng $q_{ij}$ dựa trên phân phối **Student-t với 1 bậc tự do** (tức phân phối Cauchy, có phần đuôi nặng hơn Gaussian rất nhiều):
$$q_{ij} = \frac{(1 + \|y_i - y_j\|^2)^{-1}}{\sum_{k \neq l} (1 + \|y_k - y_l\|^2)^{-1}}$$
3. **Hàm mất mát:** Tối thiểu hóa tổng phân kỳ **Kullback-Leibler (KL Divergence)** giữa $P$ và $Q$ bằng Gradient Descent:
$$C = \text{KL}(P \,\|\, Q) = \sum_{i \neq j} p_{ij} \log \frac{p_{ij}}{q_{ij}}$$
Vì $\text{KL}(P \| Q)$ bất đối xứng: nếu hai điểm gần nhau ở cao chiều ($p_{ij}$ lớn) mà đặt xa nhau ở thấp chiều ($q_{ij}$ nhỏ), hàm phạt tăng vọt — buộc t-SNE **bảo toàn cực tốt cấu trúc lân cận cục bộ**.

### 2. So sánh tổng hợp PCA vs LDA vs t-SNE (Slide trang 74)

| Tiêu chí | PCA | LDA | t-SNE |
| :--- | :--- | :--- | :--- |
| **Bản chất ánh xạ** | Tuyến tính ($z = \hat{U}^T(x-\mu)$) | Tuyến tính ($y = W^T x$) | Phi tuyến (tối ưu trực tiếp tọa độ $y_i$) |
| **Giám sát (Nhãn)** | Không giám sát (Unsupervised) | Có giám sát (Supervised) | Không giám sát (Unsupervised) |
| **Mục tiêu toán học** | Tối đa phương sai toàn cục ($\max u^T S u$) | Tối đa phân tách giữa các lớp ($\max \frac{w^T S_B w}{w^T S_W w}$) | Bảo toàn phân phối lân cận cục bộ ($\min \text{KL}(P \| Q)$) |
| **Số chiều đích $M$** | Bất kỳ $1 \le M \le D$ | Tối đa $M \le \min(D, C - 1)$ | Thường chỉ $2$ hoặc $3$ để vẽ biểu đồ |
| **Áp dụng cho dữ liệu mới** | Có (nhân ma trận $\hat{U}^T(x_{\text{new}}-\mu)$) | Có (nhân ma trận $W^T x_{\text{new}}$) | Không trực tiếp (phải chạy lại tối ưu hoặc học thêm bộ ánh xạ) |
| **Ứng dụng chính** | Nén dữ liệu, khử nhiễu, tiền xử lý cho ML | Giảm chiều trước phân lớp, trực quan tách lớp | Khám phá cụm dữ liệu phức tạp (EDA) trên 2D/3D |`,
      formulas: [
        {
          label: 'Tương đồng thấp chiều Student-t (1 DoF)',
          latex: String.raw`q_{ij} = \frac{(1 + \|y_i - y_j\|^2)^{-1}}{\sum_{k \neq l} (1 + \|y_k - y_l\|^2)^{-1}}`,
          meaning: String.raw`Đuôi nặng (heavy-tailed) giúp giảm vấn đề chen chúc (crowding problem) khi ép không gian nhiều chiều xuống 2D/3D.`,
        },
        {
          label: 'Hàm mục tiêu KL Divergence của t-SNE',
          latex: String.raw`\min_{\{y_i\}} \text{KL}(P \,\|\, Q) = \sum_{i \neq j} p_{ij} \log \frac{p_{ij}}{q_{ij}}`,
          meaning: String.raw`Ép xác suất lân cận ở 2D ($q_{ij}$) khớp với xác suất lân cận ở không gian gốc ($p_{ij}$) bằng Gradient Descent.`,
        },
      ],
      keyTakeaways: [
        String.raw`t-SNE dùng Gaussian ở không gian gốc và Student-t (1 bậc tự do) ở không gian đích để chống hiện tượng dồn cụm (crowding problem).`,
        String.raw`t-SNE bảo toàn khoảng cách cục bộ rất tốt nhưng **không bảo toàn khoảng cách toàn cục** hay kích thước cụm (không dùng để đo khoảng cách tuyệt đối giữa hai cụm xa nhau).`,
        String.raw`Dùng PCA/LDA để tạo đặc trưng đầu vào cho mô hình học máy; dùng t-SNE để trực quan hóa 2D/3D.`,
      ],
      commonPitfalls: [
        String.raw`Dùng tọa độ t-SNE làm đầu vào huấn luyện mô hình cho tập test mới (t-SNE không học một hàm chiếu tường minh cho điểm mới).`,
        String.raw`Diễn giải kích thước cụm hoặc khoảng cách giữa hai cụm xa nhau trên đồ thị t-SNE như khoảng cách Euclid thực tế (chúng phụ thuộc mạnh vào tham số perplexity và số vòng lặp).`,
      ],
    },
  ],
  homework: [
    {
      id: 'hw6-q1',
      title: 'Câu 1: Eigenvectors và Eigenvalues trong PCA',
      sourcePdf: 'PCA_LDA_HW.pdf',
      statement: String.raw`Cho ma trận hiệp phương sai $S$ được tính từ dữ liệu:
$$S = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}$$`,
      subQuestions: [
        {
          id: 'hw6-q1-a',
          label: 'a)',
          prompt: String.raw`Tìm các eigenvalues ($\lambda_1 \ge \lambda_2$) của ma trận $S$. Nhập giá trị eigenvalue lớn hơn ($\lambda_1$):`,
          checkType: 'number',
          expectedValue: 6,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số nguyên hoặc số thập phân',
          formulaHint: String.raw`Giải phương trình đặc trưng $\det(S - \lambda I) = 0$.`,
          stepByStepSolution: String.raw`Ta lập phương trình đặc trưng:
$$\det(S - \lambda I) = \det \begin{pmatrix} 5 - \lambda & 2 \\ 2 & 2 - \lambda \end{pmatrix} = (5 - \lambda)(2 - \lambda) - 2 \cdot 2 = 0$$
Khai triển:
$$\lambda^2 - 7\lambda + 10 - 4 = 0 \iff \lambda^2 - 7\lambda + 6 = 0 \iff (\lambda - 6)(\lambda - 1) = 0$$
Vậy hai eigenvalues của $S$ là $\lambda_1 = 6$ và $\lambda_2 = 1$.`,
        },
        {
          id: 'hw6-q1-b',
          label: 'b)',
          prompt: String.raw`Tìm các eigenvectors chuẩn hóa tương ứng với mỗi eigenvalue $\lambda_1 = 6$ và $\lambda_2 = 1$ tìm được ở câu a).`,
          checkType: 'self_check',
          formulaHint: String.raw`Giải hệ $(S - \lambda_i I) v_i = 0$ rồi chia cho $\|v_i\|_2$ để thu được vector đơn vị.`,
          stepByStepSolution: String.raw`- **Với $\lambda_1 = 6$:** Giải $(S - 6I)v_1 = 0$:
$$\begin{pmatrix} -1 & 2 \\ 2 & -4 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \implies -x + 2y = 0 \implies x = 2y$$
Chọn $v_1 = (2, 1)^T$, chuẩn hóa theo norm L2 ($\sqrt{2^2+1^2}=\sqrt{5}$):
$$u_1 = \frac{1}{\sqrt{5}} \begin{pmatrix} 2 \\ 1 \end{pmatrix} \approx \begin{pmatrix} 0.8944 \\ 0.4472 \end{pmatrix} \quad \text{(hoặc } -\begin{pmatrix} 0.8944 \\ 0.4472 \end{pmatrix}\text{)}$$
- **Với $\lambda_2 = 1$:** Giải $(S - I)v_2 = 0$:
$$\begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \implies 2x + y = 0 \implies y = -2x$$
Chọn $v_2 = (1, -2)^T$, chuẩn hóa:
$$u_2 = \frac{1}{\sqrt{5}} \begin{pmatrix} 1 \\ -2 \end{pmatrix} \approx \begin{pmatrix} 0.4472 \\ -0.8944 \end{pmatrix}$$
Kiểm tra: $u_1^T u_2 = 0$ (trực giao đúng như tính chất ma trận đối xứng).`,
        },
        {
          id: 'hw6-q1-c',
          label: 'c)',
          prompt: String.raw`Eigenvector nào tương ứng với phương chiếu có phương sai lớn nhất? Giá trị phương sai đó bằng bao nhiêu? (Nhập giá trị phương sai lớn nhất):`,
          checkType: 'number',
          expectedValue: 6,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập giá trị phương sai cực đại',
          formulaHint: String.raw`Trong PCA, phương sai sau chiếu dọc theo eigenvector đơn vị $u_i$ đúng bằng $\text{Var} = u_i^T S u_i = \lambda_i$.`,
          stepByStepSolution: String.raw`Do $\text{Var}(u_i^T x) = u_i^T S u_i = \lambda_i$, eigenvector ứng với phương sai lớn nhất chính là $u_1 = \frac{1}{\sqrt{5}}(2, 1)^T \approx (0.8944, 0.4472)^T$ (ứng với eigenvalue lớn nhất $\lambda_1 = 6$).
Giá trị phương sai cực đại sau chiếu là **$\lambda_1 = 6$** (chiếm $\frac{6}{6+1} \approx 85.7\%$ tổng phương sai).`,
        },
      ],
    },
    {
      id: 'hw6-q2',
      title: 'Câu 2: Phép chiếu và Phương sai trong PCA',
      sourcePdf: 'PCA_LDA_HW.pdf',
      statement: String.raw`Cho tập dữ liệu $X$ gồm $N = 5$ điểm (đề bài cho đã được dịch về gốc tọa độ):
$$X = \begin{bmatrix} -2 & -1 \\ -1 & -1 \\ -0.5 & 0.5 \\ 1 & 1 \\ 2 & 1 \end{bmatrix}$$
Ma trận hiệp phương sai của $X$ là $S = \begin{pmatrix} 2.1 & 1.5 \\ 1.5 & 1.3 \end{pmatrix}$ và eigenvector chính là $u_1 = (0.81,\, 0.59)^T$.`,
      subQuestions: [
        {
          id: 'hw6-q2-a',
          label: 'a)',
          prompt: String.raw`Chiếu toàn bộ tập dữ liệu $X$ lên eigenvector $u_1$ để thu được dữ liệu mới một chiều $z = X u_1 = (z_1, z_2, z_3, z_4, z_5)^T$. Nhập giá trị của điểm đầu tiên $z_1$:`,
          checkType: 'number',
          expectedValue: -2.21,
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập số thập phân (vd: -2.21)',
          formulaHint: String.raw`Mỗi tọa độ chiếu tính bằng tích vô hướng $z_n = x_n^T u_1 = 0.81 x_{n1} + 0.59 x_{n2}$.`,
          stepByStepSolution: String.raw`Ta tính tích vô hướng $z_n = x_n^T u_1 = 0.81 x_{n1} + 0.59 x_{n2}$ cho từng điểm:
1. $z_1 = (-2)(0.81) + (-1)(0.59) = -1.62 - 0.59 = -2.21$
2. $z_2 = (-1)(0.81) + (-1)(0.59) = -0.81 - 0.59 = -1.40$
3. $z_3 = (-0.5)(0.81) + (0.5)(0.59) = -0.405 + 0.295 = -0.11$
4. $z_4 = (1)(0.81) + (1)(0.59) = 0.81 + 0.59 = 1.40$
5. $z_5 = (2)(0.81) + (1)(0.59) = 1.62 + 0.59 = 2.21$

Vậy vector dữ liệu sau chiếu là $z = [-2.21,\; -1.40,\; -0.11,\; 1.40,\; 2.21]^T$.`,
        },
        {
          id: 'hw6-q2-b',
          label: 'b)',
          prompt: String.raw`Tính phương sai (variance) của dữ liệu đã chiếu $z$. So sánh kết quả với eigenvalue tương ứng $\lambda_1 \approx 3.06$. (Hệ thống chấp nhận cả chuẩn $1/N$ lẫn mẫu $1/(N-1)$):`,
          checkType: 'number',
          expectedValue: 2.74,
          alternateValues: [3.42, 2.7396, 3.4245],
          tolerance: 0.03,
          unitOrFormatHint: 'Nhập phương sai (vd: 2.74 theo 1/N hoặc 3.42 theo 1/(N-1))',
          formulaHint: String.raw`Tính trung bình $\bar{z} = \frac{1}{5}\sum z_i$, rồi tính $\text{Var}(z) = \frac{1}{N}\sum(z_i - \bar{z})^2$ (hoặc chia $N-1$).`,
          stepByStepSolution: String.raw`**Bước 1:** Tính trung bình của $z$:
$$\bar{z} = \frac{-2.21 - 1.40 - 0.11 + 1.40 + 2.21}{5} = \frac{-0.11}{5} = -0.022$$
*(Lưu ý thú vị: dù đề ghi $X$ zero-mean, thực tế trung bình của $X$ là $\mu = (-0.1, 0.1)^T$ nên $\bar{z} = -0.022$ hơi khác $0$).*

**Bước 2:** Tính phương sai của $z$:
$$\sum_{i=1}^5 (z_i - \bar{z})^2 = (-2.188)^2 + (-1.378)^2 + (-0.088)^2 + (1.422)^2 + (2.232)^2 \approx 13.69788$$
- Theo công thức slide PCA (chia $N = 5$):
$$\text{Var}_{\text{pop}}(z) = \frac{13.69788}{5} \approx 2.7396 \approx \mathbf{2.74}$$
- Theo phương sai mẫu không chệch (chia $N - 1 = 4$):
$$\text{Var}_{\text{sample}}(z) = \frac{13.69788}{4} \approx 3.4245 \approx \mathbf{3.42}$$

**Bước 3 — Giải thích so sánh với $\lambda_1 \approx 3.06$:**
Về lý thuyết, $\text{Var}_{\text{pop}}(z) = u_1^T S_{\text{chính xác}} u_1 = \lambda_1$. Giá trị $\lambda_1 \approx 3.06$ (hoặc tính trực tiếp $u_1^T S u_1 \approx 3.26$ từ $S$ trong đề) có chênh lệch nhỏ với $2.74$ / $3.42$ vì ma trận $S$ trong đề bài đã được **làm tròn đến 1 chữ số thập phân** (và $u_1 = (0.81, 0.59)^T$ làm tròn 2 chữ số, đồng thời $\mu$ của $X$ hơi lệch gốc $0$). Hai giá trị này hoàn toàn nhất quán về mặt bản chất.`,
        },
      ],
    },
    {
      id: 'hw6-q3',
      title: 'Câu 3: Thu giảm số chiều và Phục hồi trong PCA',
      sourcePdf: 'PCA_LDA_HW.pdf',
      statement: String.raw`Cho vector gốc 3 chiều $x = [1, 2, 3]^T$, vector trung bình $\mu = [1, 1, 1]^T$, và ma trận eigenvectors đã sắp xếp:
$$U = \begin{bmatrix} 0.58 & 0.58 & 0.58 \\ 0.58 & -0.79 & 0.21 \\ 0.58 & 0.21 & -0.79 \end{bmatrix}$$
Ta giữ lại $M = 2$ thành phần chính đầu tiên ($\hat{U}$ là 2 cột đầu của $U$).`,
      subQuestions: [
        {
          id: 'hw6-q3-a',
          label: 'a)',
          prompt: String.raw`Biểu diễn vector $x$ trong không gian 2 chiều các principal components, tức tính $x_u = \hat{U}^T (x - \mu) = (x_{u,1},\, x_{u,2})^T$. Nhập giá trị thành phần đầu tiên $x_{u,1}$:`,
          checkType: 'number',
          expectedValue: 1.74,
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập giá trị x_{u,1} (vd: 1.74)',
          formulaHint: String.raw`Nhớ trừ trung bình $\mu$ trước khi nhân $\hat{U}^T$: $x_u = \hat{U}^T(x - \mu)$.`,
          stepByStepSolution: String.raw`Trước hết, quy tâm vector $x$:
$$x - \mu = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} - \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \\ 2 \end{bmatrix}$$
Lấy $\hat{U}$ là 2 cột đầu của $U$, ta tính $x_u = \hat{U}^T (x - \mu)$:
$$x_u = \begin{bmatrix} 0.58 & 0.58 & 0.58 \\ 0.58 & -0.79 & 0.21 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 0.58(0) + 0.58(1) + 0.58(2) \\ 0.58(0) - 0.79(1) + 0.21(2) \end{bmatrix} = \begin{bmatrix} 1.74 \\ -0.37 \end{bmatrix}$$`,
        },
        {
          id: 'hw6-q3-b',
          label: 'b)',
          prompt: String.raw`Phục hồi vector $x$ từ biểu diễn 2 chiều ở câu a), tức tính $\hat{x} = \mu + \hat{U} x_u$. Nhập giá trị thành phần đầu tiên $\hat{x}_1$:`,
          checkType: 'number',
          expectedValue: 1.7946,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số thập phân chính xác 3-4 chữ số (vd: 1.7946)',
          formulaHint: String.raw`Nhân $\hat{U} x_u$ rồi cộng lại vector trung bình $\mu$: $\hat{x} = \mu + \hat{U} x_u$.`,
          stepByStepSolution: String.raw`Áp dụng công thức phục hồi $\hat{x} = \mu + \hat{U} x_u$:
$$\hat{x} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} + \begin{bmatrix} 0.58 & 0.58 \\ 0.58 & -0.79 \\ 0.58 & 0.21 \end{bmatrix} \begin{bmatrix} 1.74 \\ -0.37 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} + \begin{bmatrix} 0.58(1.74) + 0.58(-0.37) \\ 0.58(1.74) - 0.79(-0.37) \\ 0.58(1.74) + 0.21(-0.37) \end{bmatrix}$$
$$= \begin{bmatrix} 1 + 1.0092 - 0.2146 \\ 1 + 1.0092 + 0.2923 \\ 1 + 1.0092 - 0.0777 \end{bmatrix} = \begin{bmatrix} 1.7946 \\ 2.3015 \\ 1.9315 \end{bmatrix}$$`,
        },
        {
          id: 'hw6-q3-c',
          label: 'c)',
          prompt: String.raw`Tính sai số khôi phục (reconstruction error) $\|x - \hat{x}\|^2$:`,
          checkType: 'number',
          expectedValue: 1.864,
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập bình phương chuẩn Euclid (vd: 1.864)',
          formulaHint: String.raw`$\|x - \hat{x}\|^2 = (x_1 - \hat{x}_1)^2 + (x_2 - \hat{x}_2)^2 + (x_3 - \hat{x}_3)^2$.`,
          stepByStepSolution: String.raw`Tính vector sai lệch:
$$x - \hat{x} = \begin{bmatrix} 1 - 1.7946 \\ 2 - 2.3015 \\ 3 - 1.9315 \end{bmatrix} = \begin{bmatrix} -0.7946 \\ -0.3015 \\ 1.0685 \end{bmatrix}$$
Bình phương chuẩn Euclid:
$$\|x - \hat{x}\|^2 = (-0.7946)^2 + (-0.3015)^2 + (1.0685)^2 \approx 0.6314 + 0.0909 + 1.1417 \approx \mathbf{1.8640}$$
*(Kiểm tra chéo: thành phần thứ 3 bị bỏ đi có tọa độ $u_3^T(x-\mu) = 0.21(1) - 0.79(2) = -1.37$, và $(-1.37)^2 = 1.8769$ gần khớp với $1.8640$, sai khác rất nhỏ là do các số trong ma trận $U$ đã được làm tròn tới 2 chữ số thập phân).*`,
        },
      ],
    },
    {
      id: 'hw6-q4',
      title: 'Câu 4: Phân tích Biệt tuyến Tính Fisher (LDA 2 lớp)',
      sourcePdf: 'PCA_LDA_HW.pdf',
      statement: String.raw`Xét bài toán phân lớp 2 chiều với 2 lớp:
- Lớp 1 ($C_1$): $x_1 = (1, 2)^T,\; x_2 = (2, 3)^T,\; x_3 = (2, 2)^T$
- Lớp 2 ($C_2$): $x_4 = (4, 5)^T,\; x_5 = (5, 6)^T,\; x_6 = (5, 5)^T$`,
      subQuestions: [
        {
          id: 'hw6-q4-a',
          label: 'a)',
          prompt: String.raw`Tính vector trung bình cho từng lớp ($m_1, m_2$) và trung bình chung ($m$). Nhập hoành độ của $m_1$ ($m_{1,x}$):`,
          checkType: 'number',
          expectedValue: 1.6667,
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập phân số 5/3 hoặc 1.67',
          formulaHint: String.raw`$m_k = \frac{1}{N_k}\sum_{x \in C_k} x$, và $m = \frac{N_1 m_1 + N_2 m_2}{N_1 + N_2}$.`,
          stepByStepSolution: String.raw`- $m_1 = \frac{1}{3}\big[(1,2)^T + (2,3)^T + (2,2)^T\big] = \left(\frac{5}{3},\, \frac{7}{3}\right)^T \approx (1.667,\, 2.333)^T$
- $m_2 = \frac{1}{3}\big[(4,5)^T + (5,6)^T + (5,5)^T\big] = \left(\frac{14}{3},\, \frac{16}{3}\right)^T \approx (4.667,\, 5.333)^T$
- $m = \frac{1}{2}(m_1 + m_2) = \left(\frac{19}{6},\, \frac{23}{6}\right)^T \approx (3.167,\, 3.833)^T$`,
        },
        {
          id: 'hw6-q4-b',
          label: 'b)',
          prompt: String.raw`Tính ma trận scatter nội tại trong lớp $S_W$. Nhập phần tử góc trên trái $(S_W)_{11}$:`,
          checkType: 'number',
          expectedValue: 1.3333,
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập phân số 4/3 hoặc 1.33',
          formulaHint: String.raw`$S_W = \sum_{x \in C_1}(x - m_1)(x - m_1)^T + \sum_{x \in C_2}(x - m_2)(x - m_2)^T$.`,
          stepByStepSolution: String.raw`Tính độ lệch của các điểm trong $C_1$ so với $m_1 = (5/3, 7/3)^T$:
- $x_1 - m_1 = (-2/3, -1/3)^T$, $x_2 - m_1 = (1/3, 2/3)^T$, $x_3 - m_1 = (1/3, -1/3)^T$.
$$S_1 = \begin{pmatrix} 4/9+1/9+1/9 & 2/9+2/9-1/9 \\ 2/9+2/9-1/9 & 1/9+4/9+1/9 \end{pmatrix} = \begin{pmatrix} 2/3 & 1/3 \\ 1/3 & 2/3 \end{pmatrix}$$
Vì $C_2$ chỉ là phép tịnh tiến của $C_1$ thêm $(3,3)^T$, độ lệch tương đối của $C_2$ so với $m_2$ hoàn toàn giống $C_1$, nên $S_2 = S_1$:
$$S_W = S_1 + S_2 = \begin{pmatrix} 4/3 & 2/3 \\ 2/3 & 4/3 \end{pmatrix} \approx \begin{pmatrix} 1.333 & 0.667 \\ 0.667 & 1.333 \end{pmatrix}$$`,
        },
        {
          id: 'hw6-q4-c',
          label: 'c)',
          prompt: String.raw`Tính ma trận scatter giữa các lớp $S_B$. Nhập phần tử góc trên trái $(S_B)_{11}$ (chấp nhận cả công thức 2 lớp $(m_2-m_1)(m_2-m_1)^T$ lẫn công thức tổng quát $\sum N_k(m_k-m)(m_k-m)^T$):`,
          checkType: 'number',
          expectedValue: 9,
          alternateValues: [13.5],
          tolerance: 0.05,
          unitOrFormatHint: 'Nhập 9 (công thức 2 lớp) hoặc 13.5 (công thức tổng quát)',
          formulaHint: String.raw`Theo slide 2 lớp (tr.35): $S_B = (m_2-m_1)(m_2-m_1)^T$. Theo công thức đa lớp: $S_B = \sum N_k(m_k-m)(m_k-m)^T$.`,
          stepByStepSolution: String.raw`- **Cách 1 (Công thức 2 lớp trên slide trang 35):**
$$m_2 - m_1 = \begin{pmatrix} 14/3 - 5/3 \\ 16/3 - 7/3 \end{pmatrix} = \begin{pmatrix} 3 \\ 3 \end{pmatrix} \implies S_B = \begin{pmatrix} 3 \\ 3 \end{pmatrix}\begin{pmatrix} 3 & 3 \end{pmatrix} = \begin{pmatrix} 9 & 9 \\ 9 & 9 \end{pmatrix}$$
- **Cách 2 (Công thức tổng quát $C$ lớp):** $m_1 - m = (-1.5, -1.5)^T$, $m_2 - m = (1.5, 1.5)^T$ với $N_1 = N_2 = 3$:
$$S_B = 3\begin{pmatrix} 2.25 & 2.25 \\ 2.25 & 2.25 \end{pmatrix} + 3\begin{pmatrix} 2.25 & 2.25 \\ 2.25 & 2.25 \end{pmatrix} = \begin{pmatrix} 13.5 & 13.5 \\ 13.5 & 13.5 \end{pmatrix}$$
Hai ma trận chỉ khác nhau hệ số vô hướng $3/2$ nên cho cùng phương $w$ tối ưu.`,
        },
        {
          id: 'hw6-q4-d',
          label: 'd)',
          prompt: String.raw`Tính vector trọng số tối ưu $w = S_W^{-1}(m_2 - m_1)$ (chuẩn hóa về vector đơn vị $\|w\|_2 = 1$). Nhập thành phần đầu tiên $w_1$ sau chuẩn hóa:`,
          checkType: 'number',
          expectedValue: 0.7071,
          alternateValues: [1.5],
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.7071)',
          formulaHint: String.raw`Nghịch đảo ma trận $2\times 2$: $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.`,
          stepByStepSolution: String.raw`Tính nghịch đảo $S_W$:
$$\det(S_W) = \frac{4}{3}\cdot\frac{4}{3} - \frac{2}{3}\cdot\frac{2}{3} = \frac{12}{9} = \frac{4}{3}$$
$$S_W^{-1} = \frac{3}{4} \begin{pmatrix} 4/3 & -2/3 \\ -2/3 & 4/3 \end{pmatrix} = \begin{pmatrix} 1 & -0.5 \\ -0.5 & 1 \end{pmatrix}$$
Nhân với $(m_2 - m_1) = (3, 3)^T$:
$$w_{\text{raw}} = \begin{pmatrix} 1 & -0.5 \\ -0.5 & 1 \end{pmatrix} \begin{pmatrix} 3 \\ 3 \end{pmatrix} = \begin{pmatrix} 1.5 \\ 1.5 \end{pmatrix}$$
Chuẩn hóa về độ dài đơn vị ($\|w_{\text{raw}}\|_2 = \sqrt{1.5^2+1.5^2} = 1.5\sqrt{2}$):
$$w = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 1 \end{pmatrix} \approx \begin{pmatrix} 0.7071 \\ 0.7071 \end{pmatrix}$$`,
        },
      ],
    },
    {
      id: 'hw6-q5',
      title: 'Câu 5: LDA cho nhiều lớp (Multi-class LDA)',
      sourcePdf: 'PCA_LDA_HW.pdf',
      statement: String.raw`Xét bài toán với $C = 3$ lớp trong không gian $D = 2$ chiều. Các vector trung bình lớp và trung bình chung là:
$$m_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix},\quad m_2 = \begin{pmatrix} 4 \\ 3 \end{pmatrix},\quad m_3 = \begin{pmatrix} 2 \\ 5 \end{pmatrix},\quad m = \begin{pmatrix} 2.5 \\ 3 \end{pmatrix}$$
Số điểm dữ liệu trong mỗi lớp là $N_1 = 10,\; N_2 = 15,\; N_3 = 5$.`,
      subQuestions: [
        {
          id: 'hw6-q5-a',
          label: 'a)',
          prompt: String.raw`Tính ma trận scatter giữa các lớp $S_B = \sum_{k=1}^3 N_k (m_k - m)(m_k - m)^T$. Nhập phần tử góc trên trái $(S_B)_{11}$:`,
          checkType: 'number',
          expectedValue: 57.5,
          tolerance: 0.05,
          unitOrFormatHint: 'Nhập giá trị (S_B)_{11}',
          formulaHint: String.raw`Tính từng thành phần $N_k(m_k - m)(m_k - m)^T$ cho $k = 1, 2, 3$ rồi cộng lại.`,
          stepByStepSolution: String.raw`- Lớp 1 ($N_1 = 10$): $m_1 - m = \begin{pmatrix} -1.5 \\ -2 \end{pmatrix} \implies 10 \begin{pmatrix} 2.25 & 3 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 22.5 & 30 \\ 30 & 40 \end{pmatrix}$
- Lớp 2 ($N_2 = 15$): $m_2 - m = \begin{pmatrix} 1.5 \\ 0 \end{pmatrix} \implies 15 \begin{pmatrix} 2.25 & 0 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 33.75 & 0 \\ 0 & 0 \end{pmatrix}$
- Lớp 3 ($N_3 = 5$): $m_3 - m = \begin{pmatrix} -0.5 \\ 2 \end{pmatrix} \implies 5 \begin{pmatrix} 0.25 & -1 \\ -1 & 4 \end{pmatrix} = \begin{pmatrix} 1.25 & -5 \\ -5 & 20 \end{pmatrix}$

Cộng cả 3 ma trận:
$$S_B = \begin{pmatrix} 22.5 + 33.75 + 1.25 & 30 + 0 - 5 \\ 30 + 0 - 5 & 40 + 0 + 20 \end{pmatrix} = \begin{pmatrix} 57.5 & 25 \\ 25 & 60 \end{pmatrix}$$`,
        },
        {
          id: 'hw6-q5-b',
          label: 'b)',
          prompt: String.raw`Dựa vào hạng (rank) của ma trận $S_B$, số chiều tối đa $M$ mà LDA có thể giảm xuống cho bài toán này là bao nhiêu?`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số nguyên',
          formulaHint: String.raw`$\text{rank}(S_B) \le \min(D, \, C - 1)$, đồng thời kiểm tra $\det(S_B) \neq 0$.`,
          stepByStepSolution: String.raw`Ta có $\det(S_B) = 57.5 \times 60 - 25^2 = 3450 - 625 = 2825 \neq 0$, nên $\text{rank}(S_B) = 2$.
Tổng quát, vì 3 vector $(m_k - m)$ ràng buộc bởi $\sum_{k=1}^3 N_k(m_k - m) = 0$ nên $\text{rank}(S_B) \le C - 1 = 3 - 1 = 2$, và đồng thời không vượt quá số chiều gốc $D = 2$. Do đó số chiều tối đa LDA giảm xuống là **$M = 2$**.`,
        },
        {
          id: 'hw6-q5-c',
          label: 'c)',
          prompt: String.raw`Giả sử $S_W = I$ (ma trận đơn vị), hãy viết phương trình tìm eigenvalues và eigenvectors cho bài toán LDA tổng quát ($S_W^{-1} S_B w = \lambda w$) trong trường hợp này.`,
          checkType: 'self_check',
          formulaHint: String.raw`Thay $S_W^{-1} = I$ vào $S_W^{-1} S_B w = \lambda w$ và lập phương trình đặc trưng $\det(S_B - \lambda I) = 0$.`,
          stepByStepSolution: String.raw`Khi $S_W = I$, phương trình trị riêng tổng quát trở thành bài toán trị riêng chuẩn của $S_B$:
$$S_B w = \lambda w \iff \begin{pmatrix} 57.5 & 25 \\ 25 & 60 \end{pmatrix} \begin{pmatrix} w_1 \\ w_2 \end{pmatrix} = \lambda \begin{pmatrix} w_1 \\ w_2 \end{pmatrix}$$
Phương trình đặc trưng tìm $\lambda$:
$$\det(S_B - \lambda I) = (57.5 - \lambda)(60 - \lambda) - 25^2 = 0 \iff \lambda^2 - 117.5\lambda + 2825 = 0$$
*(Giải thêm tham khảo: $\lambda_1 \approx 83.78,\; \lambda_2 \approx 33.72$; hai hướng eigenvector ứng với $\lambda_1, \lambda_2$ là các trục LDA).*`,
        },
      ],
    },
  ],
};
