import { CourseModule } from '../../types/course';

export const module09: CourseModule = {
  id: 'm09',
  number: 10,
  part: 'deeplearning',
  title: 'Mạng Nơ-ron Sâu & Lan Truyền Ngược',
  englishTitle: 'Deep Feedforward Networks (MLP)',
  subtitle:
    'Từ mô hình tuyến tính, kiến trúc Feature Transformer [FC+A] + Output Head (C3-MLP) và bài toán XOR đến hàm mất mát MLE, các hàm kích hoạt ẩn (ReLU, Leaky/PReLU, Maxout, SiLU/Swish, Tanh), Định lý Xấp xỉ Vạn năng và thuật toán Backpropagation dạng ma trận.',
  estimatedMinutes: 135,
  prerequisites: ['m00', 'm01', 'm13'],
  pdfResources: [
    {
      title: 'Slide 2026: Multilayer Perceptron (C3-MLP)',
      filename: 'C3-MLP.pdf',
      type: 'slide',
      pageCount: 24,
    },
    {
      title: 'Slide gốc: Ch03 - Deep Feedforward Networks',
      filename: 'Ch03-Deep Learning Network (1).pdf',
      type: 'slide',
      pageCount: 36,
    },
    {
      title: 'Bài tập Mạng nơ-ron nhân tạo — Phần 1',
      filename: 'ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf',
      type: 'homework',
      pageCount: 2,
    },
    {
      title: 'Bài tập Mạng nơ-ron nhân tạo — Phần 2 (Câu 6: Backprop)',
      filename: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'm09-s1',
      title: '1. Mô hình Tuyến tính, Giới hạn XOR & Biến đổi Không gian Đặc trưng',
      englishTerms: [
        'Deep Feedforward Networks (MLP)',
        'Linear Models & Normal Equation',
        'Logistic Regression',
        'XOR Problem',
        'Feature Space Warping',
      ],
      slidePages: 'C3-MLP.pdf p.3–18 & Ch03-Deep Learning Network p.3–6',
      whyItMatters: String.raw`Mạng truyền thẳng sâu (Deep Feedforward Networks / Multilayer Perceptrons — MLP) là mô hình nền tảng của toàn bộ Học sâu. Để hiểu tại sao ta cần xếp chồng nhiều lớp phi tuyến thay vì dùng mãi Hồi quy Tuyến tính hay Logistic Regression, ta phải nhìn tận mắt điểm gãy của mô hình tuyến tính trên bài toán XOR và cách một lớp ẩn nhỏ "bẻ cong" không gian dữ liệu để bài toán trở nên tách được tuyến tính.`,
      intuition: String.raw`Hãy tưởng tượng 4 điểm của phép toán XOR trên mặt phẳng: $(0,0)$ và $(1,1)$ mang nhãn $0$ nằm ở hai góc chéo nhau; $(0,1)$ và $(1,0)$ mang nhãn $1$ nằm ở hai góc chéo còn lại. Bạn không thể vẽ **một đường thẳng duy nhất** để tách hai nhóm chéo nhau này. Nhưng nếu bạn gấp tờ giấy dọc theo đường chéo phụ (đó chính là phép biến đổi phi tuyến của lớp ẩn ReLU!), hai điểm nhãn $1$ sẽ chập vào cùng một chỗ ở tọa độ mới $(1, 0)$, tách biệt hẳn khỏi $(0,0)$ và $(2,1)$ — lúc này chỉ cần một đường thẳng ở lớp đầu ra là cắt đôi hoàn hảo!`,
      mathContent: String.raw`### 1.1 Mạng Truyền Thẳng Sâu (Deep Feedforward Networks — Slide trang 4–5)

- Mục tiêu của mạng nơ-ron truyền thẳng là xấp xỉ một hàm mục tiêu chưa biết $f^*(x)$ thông qua ánh xạ có tham số $\hat{y} = f(x; \theta)$ và tìm giá trị $\theta$ khớp dữ liệu nhất.
- Tên gọi **feedforward (truyền thẳng)** nhấn mạnh thông tin chỉ đi một chiều từ đầu vào $x$, qua các tầng tính toán trung gian (lớp ẩn — hidden layers), tới đầu ra $\hat{y}$ — **không có kết nối hồi tiếp (no feedback connection)** ngược lại như RNN.
- Một mạng nhiều lớp thường tổ chức thành chuỗi hợp hàm:

$$f(x) = f^{(L)}\Big(\dots f^{(2)}\big(f^{(1)}(x)\big)\Big)$$

### 1.1b Góc nhìn Kiến trúc Tính toán (C3-MLP.pdf p.8–17)

Slide **C3-MLP.pdf** phân tách MLP cực kỳ trực quan thành **2 khối**:
1. **Feature Transformer:** Chồng $L$ cặp tầng [Fully Connected (FC) + Activation (A)] để học biểu diễn đặc trưng phi tuyến $\mathbf{h}^{(l)} = \phi(W^{(l)}\mathbf{h}^{(l-1)} + \mathbf{b}^{(l)})$. Khi $L = 0$ (không có lớp ẩn), MLP suy biến về đúng **Linear Regression** hoặc **Logistic/Softmax Regression**!
2. **Output Head:** Lớp tuyến tính cuối $\hat{\mathbf{y}} = W^{(L+1)}\mathbf{h}^{(L)} + \mathbf{b}^{(L+1)}$ (cho hồi quy) hoặc Softmax (cho phân lớp $K$ lớp).

**Quy ước chiều Mini-batch trong PyTorch / Keras (C3-MLP.pdf p.15–17):** Với mini-batch $X \in \mathbb{R}^{B \times N}$, trọng số nn.Linear(N, M) lưu dạng $W \in \mathbb{R}^{M \times N}$ và $\mathbf{b} \in \mathbb{R}^M$ (tổng $MN + M$ tham số):
$$Y = X W^\top + \mathbf{1}\mathbf{b}^\top \in \mathbb{R}^{B \times M}$$

### 1.2 Mô hình Tuyến tính & Công thức Nghiệm Đóng (Slide trang 6)

- **Hồi quy tuyến tính (Linear Regression):** $\hat{y} = Xw$. Khi tối thiểu hóa tổng bình phương sai số $\|t - Xw\|_2^2$ và ma trận $X^T X$ khả nghịch, ta thu được nghiệm đóng (Normal Equation):

$$w = (X^T X)^{-1} X^T t$$

- **Hồi quy Logistic (Logistic Regression):** $\hat{y} = \sigma(w^T x + b)$ dùng cho phân loại nhị phân.
- **Ưu điểm:** Tối ưu hóa lồi (convex optimization) hoặc giải tích trực tiếp, hội tụ nhanh và ổn định.
- **Hạn chế cốt lõi:** Sức chứa bị khóa chặt trong lớp hàm tuyến tính — **không thể biểu diễn tương tác phi tuyến giữa hai biến đầu vào** (ví dụ tích $x_1 x_2$ hoặc hàm XOR).

### 1.3 Bài toán XOR & Cách Lớp Ẩn Bẻ Cong Không Gian Đặc Trưng

Xét bảng chân trị XOR: $(0,0)\to 0$, $(0,1)\to 1$, $(1,0)\to 1$, $(1,1)\to 0$.

1. **Chứng minh không tách được tuyến tính:** Giả sử tồn tại đường thẳng $w_1 x_1 + w_2 x_2 + b = 0$ sao cho nhãn $1$ cho giá trị $> 0$ và nhãn $0$ cho giá trị $< 0$:
   - $(0,0) \to 0 \implies b < 0$
   - $(0,1) \to 1 \implies w_2 + b > 0$
   - $(1,0) \to 1 \implies w_1 + b > 0$
   - $(1,1) \to 0 \implies w_1 + w_2 + b < 0$
   Cộng (2) và (3) được $w_1 + w_2 + 2b > 0$, nhưng cộng (1) và (4) lại được $w_1 + w_2 + 2b < 0$ — **mâu thuẫn tuyệt đối**!

2. **Giải pháp bằng MLP 1 lớp ẩn ReLU (2 nơ-ron ẩn):**
   Đặt $h = \operatorname{ReLU}(W^{(1)} x + b^{(1)})$ và $\hat{y} = W^{(2)} h + b^{(2)}$ với:

$$W^{(1)} = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \quad b^{(1)} = \begin{bmatrix} 0 \\ -1 \end{bmatrix}, \quad W^{(2)} = \begin{bmatrix} 1 & -2 \end{bmatrix}, \quad b^{(2)} = 0$$

| Đầu vào $(x_1, x_2)$ | $z_1 = x_1 + x_2$ | $z_2 = x_1 + x_2 - 1$ | $h_1 = \operatorname{ReLU}(z_1)$ | $h_2 = \operatorname{ReLU}(z_2)$ | $\hat{y} = h_1 - 2h_2$ |
|---|---|---|---|---|---|
| $(0, 0)$ | $0$ | $-1$ | $0$ | $0$ | $0$ |
| $(0, 1)$ | $1$ | $0$ | $1$ | $0$ | $1$ |
| $(1, 0)$ | $1$ | $0$ | $1$ | $0$ | $1$ |
| $(1, 1)$ | $2$ | $1$ | $2$ | $1$ | $0$ |

Nhờ ReLU kẹp $z_2 = -1$ về $0$, hai điểm $(0,1)$ và $(1,0)$ gộp thành cùng điểm $(1,0)$ trong không gian $h$, còn $(0,0)\mapsto(0,0)$ và $(1,1)\mapsto(2,1)$ — hoàn toàn tách được bằng siêu phẳng tuyến tính $h_1 - 2h_2 = 0.5$!`,
      formulas: [
        {
          label: 'Nghiệm đóng Hồi quy Tuyến tính',
          latex: String.raw`w = (X^T X)^{-1} X^T t`,
          meaning: String.raw`Nghiệm chính xác cực tiểu hóa $\|t - Xw\|_2^2$ khi các cột của $X$ độc lập tuyến tính ($\det(X^T X) \neq 0$).`,
        },
        {
          label: 'Ánh xạ lớp ẩn phi tuyến (MLP)',
          latex: String.raw`h = g(W^{(1)} x + b^{(1)}), \qquad \hat{y} = W^{(2)} h + b^{(2)}`,
          meaning: String.raw`Hàm kích hoạt phi tuyến $g$ bẻ cong không gian đặc trưng $x \mapsto h$ để lớp đầu ra tuyến tính có thể phân tách.`,
        },
      ],
      keyTakeaways: [
        String.raw`Mô hình tuyến tính chỉ học được siêu phẳng $w^T x + b = 0$, bất lực trước các bài toán không tách tuyến tính như XOR.`,
        String.raw`Nếu không có hàm kích hoạt phi tuyến $g$ ở lớp ẩn, tích nhiều ma trận tuyến tính $W^{(2)}(W^{(1)}x)$ vẫn chỉ là một phép biến đổi tuyến tính duy nhất.`,
        String.raw`Lớp ẩn đóng vai trò học biểu diễn đặc trưng mới $h = \phi(x)$ (feature warping) biến đổi bài toán thành tách được tuyến tính ở lớp cuối.`,
      ],
      commonPitfalls: [
        String.raw`Nghĩ rằng thêm nhiều lớp ẩn tuyến tính (không có activation phi tuyến) sẽ giúp giải được XOR — thực tế hợp của các hàm affine vẫn là affine!`,
        String.raw`Quên kiểm tra điều kiện khả nghịch của $X^T X$: nếu hai đặc trưng cộng tuyến (collinear) hoặc $N < d$, $\det(X^T X) = 0$ khiến công thức nghiệm đóng sụp đổ.`,
      ],
    },
    {
      id: 'm09-s2',
      title: '2. Học dựa trên Gradient, Hàm Mất mát MLE & Đơn vị Đầu ra',
      englishTerms: [
        'Maximum Likelihood Estimation (MLE)',
        'Negative Log-Likelihood / Cross-Entropy',
        'Gaussian Output & MSE',
        'Bernoulli Output & Binary Cross-Entropy',
        'Softmax & Multinoulli Cross-Entropy',
        'Log-Sum-Exp Trick',
      ],
      slidePages: '7–17 (Ch03-Deep Learning Network (1).pdf)',
      whyItMatters: String.raw`Tại sao hồi quy dùng MSE, phân loại nhị phân lại dùng Sigmoid + Binary Cross-Entropy (BCE) chứ không dùng Sigmoid + MSE, và phân loại đa lớp dùng Softmax + Cross-Entropy? Toàn bộ sự lựa chọn này không hề ngẫu nhiên mà xuất phát thống nhất từ nguyên lý Maximum Likelihood Estimation (MLE) và nhu cầu giữ gradient không bị bão hòa.`,
      intuition: String.raw`Hàm Sigmoid $\sigma(z)$ và Softmax đều chứa hàm mũ $\exp(z)$, vốn rất dẹt (đạo hàm gần $0$) khi đầu vào $|z|$ quá lớn. Nếu dùng MSE trên Sigmoid, khi mạng đoán **càng sai** ở vùng bão hòa (ví dụ $y=1$ nhưng $\hat{y} \approx 0.0001$), đạo hàm $\sigma'(z) = \hat{y}(1-\hat{y}) \approx 0$ khiến mạng "tê liệt" không học sửa sai được. Hàm log-likelihood $-\log(\hat{y})$ đóng vai trò "liều thuốc giải" khử mất $\exp$, biến gradient theo logit $z$ thành đúng $\hat{y} - y$: đoán càng sai, lực sửa gradient càng mạnh!`,
      mathContent: String.raw`### 2.1 Nguyên lý Hợp lý Cực đại (MLE — Slide trang 10–11)

Hầu hết mạng nơ-ron hiện đại được huấn luyện bằng MLE: tối thiểu hóa **Negative Log-Likelihood**, tương đương Cross-Entropy giữa phân bố dữ liệu thực nghiệm $\hat{p}_{\text{data}}$ và phân bố mô hình $p_{\text{model}}(y|x; \theta)$:

$$J(\theta) = -\mathbb{E}_{x, y \sim \hat{p}_{\text{data}}} \big[\log p_{\text{model}}(y|x)\big]$$

Việc chọn dạng phân bố $p_{\text{model}}(y|x)$ tự động quyết định cặp **(Output Unit + Loss Function)** tối ưu:

### 2.2 Ba loại Đơn vị Đầu ra Chuẩn (Slide trang 12–17)

1. **Linear Units cho phân bố Gaussian (Hồi quy):**
   - Lớp đầu ra tuyến tính: $\hat{y} = W^T h + b$, tham số hóa trung bình của phân bố chuẩn $p(y|x) = \mathcal{N}(y; \hat{y}, I)$.
   - Lấy $-\log p(y|x)$ thu được **Mean Squared Error (MSE)** (cộng hằng số $C$ không phụ thuộc $\theta$):

   $$J(\theta) = \frac{1}{2} \mathbb{E}_{x, y \sim \hat{p}_{\text{data}}} \|y - f(x; \theta)\|_2^2 + C$$

2. **Sigmoid Units cho phân bố Bernoulli (Phân loại nhị phân $y \in \{0, 1\}$):**
   - Ta không dùng hàm cắt cứng $\max\{0, \min\{1, w^T h + b\}\}$ vì đạo hàm bằng $0$ ngoài đoạn $[0, 1]$, không học được bằng gradient khi đoán sai.
   - Dùng Sigmoid trên logit $z = w^T h + b$: $\hat{y} = P(y=1|x) = \sigma(z) = \frac{1}{1 + e^{-z}}$.
   - Binary Cross-Entropy (BCE) cho một mẫu:

   $$L_{\text{BCE}}(y, \hat{y}) = -\big[y \log \hat{y} + (1 - y)\log(1 - \hat{y})\big]$$

   - **Tại sao $\log$ khử bão hòa của $\exp$?** Viết $z$ dưới dạng $\tilde{y} = 2y - 1 \in \{-1, +1\}$, ta có $-\log \sigma(\tilde{y} z) = \zeta(-\tilde{y} z)$ với $\zeta(u) = \log(1 + e^u)$ (hàm softplus). Khi mô hình đoán sai nặng ($-\tilde{y} z \gg 0$), $\zeta(u) \approx u$ nên độ dốc gradient tiến tới $1$ thay vì $0$! Cụ thể:

   $$\frac{\partial L_{\text{BCE}}}{\partial z} = \hat{y} - y \quad \text{(luôn mạnh khi } |\hat{y} - y| \text{ lớn!)}$$

   Ngược lại, nếu dùng MSE trên Sigmoid thì $\frac{\partial L_{\text{MSE}}}{\partial z} = (\hat{y} - y)\hat{y}(1-\hat{y}) \to 0$ khi $\hat{y} \to 0$ hoặc $1$.

3. **Softmax Units cho phân bố Multinoulli (Phân loại $C$ lớp):**
   - Lớp tuyến tính sinh vector logit (xác suất chưa chuẩn hóa): $z = W^T h + b \in \mathbb{R}^C$.
   - Hàm Softmax chuẩn hóa về phân bố xác suất $\sum_{i=1}^C \hat{y}_i = 1$:

   $$\operatorname{softmax}(z)_i = \frac{\exp(z_i)}{\sum_{j=1}^C \exp(z_j)}$$

   - Lấy $-\log$ của Softmax giúp khử hàm $\exp$ ở tử số, tránh triệt tiêu gradient:

   $$\log \operatorname{softmax}(z)_i = z_i - \log \sum_{j=1}^C \exp(z_j)$$

   - **Tính bất biến tịnh tiến & Ổn định số học:** Cộng thêm bất kỳ hằng số $c$ nào vào mọi phần tử của $z$ không làm đổi kết quả Softmax. Để tránh tràn số (overflow) khi $\exp(z_i)$ quá lớn hoặc underflow thành $0/0$, ta luôn trừ đi $\max_k z_k$:

   $$\operatorname{softmax}(z) = \operatorname{softmax}(z + c) = \operatorname{softmax}\big(z - \max_k z_k\big)`,
      formulas: [
        {
          label: 'Binary Cross-Entropy (Bernoulli NLL)',
          latex: String.raw`L_{\mathrm{BCE}}(y, \hat{y}) = -\big[y\log \hat{y} + (1 - y)\log(1 - \hat{y})\big], \qquad \frac{\partial L_{\mathrm{BCE}}}{\partial z} = \hat{y} - y`,
          meaning: String.raw`Log khử hàm mũ trong Sigmoid, giúp gradient theo logit $z$ tỷ lệ thẳng với sai số $\hat{y} - y$ và không bị bão hòa.`,
        },
        {
          label: 'Log-Softmax & Ổn định số học',
          latex: String.raw`\log \operatorname{softmax}(z)_i = z_i - \log \sum_j \exp(z_j), \qquad \operatorname{softmax}(z) = \operatorname{softmax}(z - \max_k z_k)`,
          meaning: String.raw`Số hạng $z_i$ đóng góp gradient tuyến tính trực tiếp; trừ $\max_k z_k$ giúp tránh tràn số mũ khi lập trình.`,
        },
      ],
      keyTakeaways: [
        String.raw`MLE thống nhất toàn bộ thiết kế đầu ra: Gaussian $\leftrightarrow$ Linear + MSE; Bernoulli $\leftrightarrow$ Sigmoid + BCE; Multinoulli $\leftrightarrow$ Softmax + Categorical CE.`,
        String.raw`Không dùng MSE với đầu ra Sigmoid hay Softmax vì đạo hàm $\sigma'(z)$ bão hòa về $0$ khiến quá trình học bị đình trệ khi đoán sai nặng.`,
        String.raw`Softmax bất biến với phép cộng hằng số $z + c$, là cơ sở cho kỹ thuật ổn định số $z - \max_k z_k$.`,
      ],
      commonPitfalls: [
        String.raw`Tính $\exp(z_i)$ trực tiếp với $z_i = 1000$ trong code dẫn đến $\mathrm{NaN}$ do tràn số thực dấu phẩy động — luôn trừ $\max_k z_k$ trước khi lấy $\exp$.`,
        String.raw`Nhầm lẫn rằng Cross-Entropy chỉ áp dụng cho nhãn cứng $0/1$: thực chất MLE định nghĩa BCE và CE mượt mà ngay cả với nhãn xác suất mềm.`,
      ],
    },
    {
      id: 'm09-s3',
      title: '3. Các Đơn vị Ẩn (Hidden Units): ReLU, Biến thể, Maxout, Sigmoid & Tanh',
      englishTerms: [
        'Rectified Linear Unit (ReLU)',
        'Dying ReLU',
        'Leaky ReLU & PReLU',
        'Maxout Units',
        'Logistic Sigmoid vs Hyperbolic Tangent (tanh)',
      ],
      slidePages: 'C3-MLP.pdf p.19–23 & Ch03-Deep Learning Network p.18–23',
      whyItMatters: String.raw`Chọn hàm kích hoạt cho các lớp ẩn là quyết định mang tính sống còn đối với tốc độ hội tụ và khả năng truyền gradient qua mạng sâu. Trước năm 2012, Sigmoid ở lớp ẩn khiến mạng sâu gần như không thể huấn luyện vì triệt tiêu gradient; sự lên ngôi của ReLU và các họ mở rộng (Leaky ReLU, PReLU, Maxout) đã mở khóa kỷ nguyên Deep Learning hiện đại.`,
      intuition: String.raw`Hãy xem nơ-ron ẩn như một "van dẫn tín hiệu gradient" lúc đi ngược:
- **Sigmoid** giống cái van bị kẹt gần như đóng kín hai đầu: tín hiệu qua nhiều lớp bị nhân liên tiếp với tối đa $0.25$ nên tắt ngấm rất nhanh.
- **ReLU** giống công tắc thẳng: mở hoàn toàn (hệ số dẫn $1$) với mọi giá trị dương, giúp gradient chảy xuyên nhiều lớp mà không bị suy giảm! Nhưng nếu một nơ-ron lỡ rơi hẳn sang vùng âm, công tắc đóng vĩnh viễn (**Dying ReLU**) — đó là lý do **Leaky ReLU** hé nhẹ một khe rò nhỏ $\alpha$ ở phần âm để nơ-ron luôn có cơ hội hồi sinh.`,
      mathContent: String.raw`### 3.1 ReLU (Rectified Linear Unit — Slide trang 20)

- Công thức: $g(z) = \max\{0, z\}$, thường đặt ngay sau biến đổi affine:

$$\tilde{h} = g(W^T x + b)$$

- **Vì sao ReLU vượt trội?**
  - Dù phi tuyến, nó vẫn giữ hành vi rất gần tuyến tính khi hoạt động ($z > 0$): đạo hàm hằng số $g'(z) = 1$, lớn và ổn định, không chịu hiệu ứng bậc hai phức tạp hay bão hòa ở vùng dương.
  - Tính toán cực nhanh (chỉ cần phép so sánh $\max(0, z)$).
- **Khởi tạo rất quan trọng:** Khuyến nghị khởi tạo bias $b_i$ bằng giá trị dương nhỏ (vd $0.1$) để phần lớn đơn vị ReLU ở trạng thái kích hoạt ngay đầu quá trình học.

### 3.2 Nhược điểm Dying ReLU & Các tổng quát hóa (Slide trang 21)

- **Vấn đề Dying ReLU:** Với các mẫu làm $z_i \le 0$, $g(z_i) = 0$ và đạo hàm $g'(z_i) = 0$. Nếu một nơ-ron rơi vào trạng thái $z_i \le 0$ trên toàn bộ tập huấn luyện (thường do learning rate quá lớn), gradient qua nó luôn bằng $0$ và trọng số không bao giờ cập nhật được nữa.
- **Dạng tổng quát cho phần âm:**

$$h_i = g(z, \alpha)_i = \max(0, z_i) + \alpha_i \min(0, z_i)$$

  - **Absolute value rectification ($\alpha_i = -1$):** $g(z_i) = |z_i|$ (hữu ích trong nhận diện đặc trưng bất biến đổi dấu cực tính).
  - **Leaky ReLU (Maas et al., 2013):** cố định $\alpha_i$ là hằng số dương nhỏ (vd $\alpha_i = 0.01$), đảm bảo gradient vùng âm $\alpha_i \neq 0$.
  - **Parametric ReLU — PReLU (He et al., 2015):** coi $\alpha_i$ là tham số học được cùng mạng bằng backpropagation.

### 3.3 Maxout Units (Goodfellow et al., 2013 — Slide trang 22)

- Tổng quát hóa ReLU bằng cách chia vector $z$ thành các nhóm gồm $k$ phần tử $\mathbb{G}(i)$; mỗi đơn vị Maxout xuất ra giá trị lớn nhất trong nhóm của nó:

$$g(z)_i = \max_{j \in \mathbb{G}(i)} z_j$$

- Với mỗi đơn vị là cực đại của $k$ hàm affine, **Maxout tự học được chính hàm kích hoạt** dưới dạng hàm lồi tuyến tính từng phần (piecewise-linear convex) gồm tối đa $k$ đoạn (thậm chí xấp xỉ được $|z|$, Leaky ReLU, hay hàm bậc hai!). Đổi lại, số tham số tăng gấp $k$ lần.

### 3.4 Logistic Sigmoid & Hyperbolic Tangent ($\tanh$ — Slide trang 23)

- Công thức liên hệ:

$$g(z) = \tanh(z) = 2\sigma(2z) - 1, \qquad \tanh(z) \in (-1, 1), \quad \sigma(z) \in (0, 1)$$

- **Vì sao hạn chế dùng ở lớp ẩn?** Cả hai đều bão hòa rộng khi $|z|$ lớn ($\sigma(z) \to 0$ hoặc $1$, $\tanh(z) \to \pm 1$), làm gradient triệt tiêu.
- **Khi buộc phải dùng, $\tanh$ thường tốt hơn $\sigma$:** Tại lân cận $0$, $\tanh(0) = 0$ và $\tanh'(0) = 1$, giống hàm đồng nhất $g(z) \approx z$ hơn hẳn ($\sigma(0) = 0.5$, không cân bằng quanh 0 và đạo hàm cực đại chỉ bằng $0.25$), giúp tối ưu dễ hơn.

### 3.5 Hàm kích hoạt SiLU / Swish (C3-MLP.pdf p.23)

$$\operatorname{SiLU}(z) = z\,\sigma(z) = \frac{z}{1 + e^{-z}}, \qquad \frac{d}{dz}\operatorname{SiLU}(z) = \sigma(z) + z\,\sigma(z)\big(1 - \sigma(z)\big)$$

- **Ưu điểm:** Trơn và khả vi mọi nơi (không gãy khúc tại $0$ như ReLU), hơi không đơn điệu ở miền âm nhỏ giúp gradient chảy mượt hơn qua các khối sâu — được dùng rộng rãi trong các kiến trúc hiện đại như EfficientNet và các biến thể Transformer/LLaMA (SwiGLU).`,
      formulas: [
        {
          label: 'Họ hàm kích hoạt ReLU tổng quát',
          latex: String.raw`g(z, \alpha)_i = \max(0, z_i) + \alpha_i \min(0, z_i)`,
          meaning: String.raw`$\alpha_i=0$: ReLU chuẩn; $\alpha_i=0.01$: Leaky ReLU; $\alpha_i$ học được: PReLU; $\alpha_i=-1$: $|z_i|$.`,
        },
        {
          label: 'Maxout & SiLU (Swish)',
          latex: String.raw`g_{\mathrm{maxout}}(z)_i = \max_{j \in \mathbb{G}(i)} z_j, \qquad \operatorname{SiLU}(z) = z\sigma(z)`,
          meaning: String.raw`Maxout học hàm lồi $k$-đoạn tuyến tính từng phần; SiLU trơn mượt và phổ biến trong ConvNets/Transformers hiện đại.`,
        },
      ],
      keyTakeaways: [
        String.raw`ReLU ($g(z)=\max\{0,z\}$) là lựa chọn mặc định cho lớp ẩn nhờ gradient bằng $1$ ở vùng dương và tính toán đơn giản.`,
        String.raw`Leaky ReLU, PReLU và Maxout khắc phục hiện tượng Dying ReLU bằng cách duy trì độ dốc khác $0$ khi $z < 0$.`,
        String.raw`Sigmoid và $\tanh$ dễ bão hòa ở lớp ẩn; nếu dùng, $\tanh$ vượt trội hơn $\sigma$ nhờ tính zero-centered và $\tanh'(0) = 1$.`,
      ],
      commonPitfalls: [
        String.raw`Khởi tạo learning rate quá lớn với ReLU làm hàng loạt trọng số nhảy vào vùng âm vĩnh viễn (Dying ReLU), khiến độ chính xác kẹt ở mức đoán ngẫu nhiên.`,
        String.raw`Dùng Sigmoid làm hàm kích hoạt cho mọi lớp ẩn trong mạng 10 lớp: đạo hàm tối đa mỗi lớp là $0.25$, qua 10 lớp suy giảm tối đa còn $0.25^{10} < 10^{-6}$!`,
      ],
    },
    {
      id: 'm09-s4',
      title: '4. Thiết kế Kiến trúc & Định lý Xấp xỉ Vạn năng (Width vs Depth)',
      englishTerms: [
        'Architecture Design',
        'Universal Approximation Theorem',
        'Width vs Depth',
        'Optimization Failure vs Overfitting',
      ],
      slidePages: '24–30 (Ch03-Deep Learning Network (1).pdf)',
      whyItMatters: String.raw`Định lý Xấp xỉ Vạn năng khẳng định chỉ cần một mạng 1 lớp ẩn đủ rộng là đủ biểu diễn mọi hàm liên tục. Vậy tại sao thế giới lại xây dựng ResNet 152 lớp hay Transformer hàng trăm tầng thay vì dùng đúng 1 lớp ẩn cực rộng? Hiểu rõ ranh giới giữa "khả năng biểu diễn lý thuyết" (representation) và "khả năng học + tổng quát hóa thực tế" (optimization & generalization) là chìa khóa thiết kế kiến trúc.`,
      intuition: String.raw`Một mạng 1 lớp ẩn cực rộng giống như một quyển từ điển khổng lồ ghi nhớ từng chấm nhỏ rời rạc trên đường cong — về lý thuyết có thể chép lại mọi bức tranh, nhưng tốn hàng tỷ trang giấy và chỉ cần dịch chuyển một điểm ảnh là đoán sai ngay (overfitting). Ngược lại, mạng **sâu** giống như cách gấp giấy origami hoặc lập trình hàm lồng nhau: mỗi lớp gấp đôi không gian một lần, chỉ với vài lớp gấp đơn giản đã tạo ra hàng triệu nếp gấp đối xứng có cấu trúc, vừa tiết kiệm nơ-ron vừa tổng quát hóa vượt trội!`,
      mathContent: String.raw`### 4.1 Kiến trúc Mạng & Chuỗi Lớp (Slide trang 25)

Thiết kế kiến trúc (Architecture Design) trả lời hai câu hỏi: mạng có bao nhiêu đơn vị (độ rộng — **width**, độ sâu — **depth**) và chúng kết nối với nhau ra sao (chuỗi tuần tự, kết nối tắt skip-connections...).

### 4.2 Định lý Xấp xỉ Vạn năng (Universal Approximation Theorem — Slide trang 26–27)

- **Phát biểu (Hornik et al., 1989; Cybenko, 1989):** Một mạng truyền thẳng chỉ cần **1 lớp ẩn** với hữu hạn nơ-ron sử dụng hàm kích hoạt phù hợp (như Sigmoid hoặc ReLU) có thể xấp xỉ **bất kỳ hàm liên tục nào** trên tập đóng bị chặn của $\mathbb{R}^n$ với sai số nhỏ tùy ý $\varepsilon > 0$.
- **Cảnh báo quan trọng của định lý:** Định lý chỉ đảm bảo **tồn tại** bộ tham số biểu diễn được $f^*$, hoàn toàn **KHÔNG đảm bảo** thuật toán huấn luyện học được hàm đó! Việc học vẫn có thể thất bại vì hai lý do:
  1. **Thất bại tối ưu hóa (Optimization failure):** Thuật toán (SGD/Adam) không tìm nổi bộ trọng số tương ứng với hàm mục tiêu (mắc kẹt ở cực tiểu địa phương, điểm yên ngựa hoặc gradient xấu).
  2. **Quá khớp (Overfitting):** Thuật toán học ra một hàm khớp hoàn hảo dữ liệu huấn luyện nhưng sai lầm trên dữ liệu mới vì lớp quá rộng chứa quá nhiều bậc tự do.

### 4.3 Chiều sâu vs Chiều rộng (Depth vs Width — Slide trang 28)

- Để xấp xỉ một hàm phức tạp chỉ bằng **1 lớp ẩn duy nhất**, số đơn vị ẩn cần thiết có thể lớn đến mức **bất khả thi theo cấp số mũ** (exponentially large) và tổng quát hóa kém.
- **Lợi ích của độ sâu (Depth):**
  - Mạng sâu giảm mạnh (theo cấp số mũ) tổng số đơn vị cần thiết để biểu diễn các hàm phân cấp hoặc có cấu trúc lặp (nhiều vùng tuyến tính từng phần tăng theo lũy thừa của độ sâu $L$).
  - Độ sâu đóng vai trò như một **Inductive Bias** ưu tiên các hàm hợp thành từ các đặc trưng cấp thấp đến cấp cao (cạnh $\to$ bộ phận $\to$ vật thể), nhờ đó **giảm lỗi tổng quát hóa** trên dữ liệu mới.`,
      formulas: [
        {
          label: 'Số vùng tuyến tính tối đa của mạng ReLU sâu',
          latex: String.raw`\text{Regions} \sim \Omega\!\left(\left(\frac{n}{d}\right)^{(L-1)d}\right) \quad \text{vs.} \quad \mathcal{O}(n^d) \text{ (1 lớp ẩn)}`,
          meaning: String.raw`Tăng độ sâu $L$ giúp số vùng tuyến tính từng phần tăng theo hàm mũ của $L$, tiết kiệm tham số hơn hẳn tăng độ rộng $n$ ở 1 lớp.`,
        },
      ],
      keyTakeaways: [
        String.raw`Universal Approximation Theorem đảm bảo MLP 1 lớp ẩn có sức mạnh biểu diễn vạn năng, nhưng không đảm bảo tối ưu được hay tổng quát hóa tốt.`,
        String.raw`Hai nguyên nhân thất bại khi huấn luyện: thuật toán tối ưu không tìm ra trọng số tốt, hoặc mô hình bị overfitting.`,
        String.raw`Mạng sâu hơn (Deeper models) thường cần ít tổng số nơ-ron hơn rất nhiều so với mạng nông cực rộng và cho lỗi kiểm thử thấp hơn.`,
      ],
      commonPitfalls: [
        String.raw`Hiểu nhầm Định lý Xấp xỉ Vạn năng là "chỉ cần dùng 1 lớp ẩn cho mọi bài toán" — thực tế mạng 1 lớp ẩn thường phải rộng đến mức không đủ RAM và không đủ dữ liệu để tránh overfitting.`,
      ],
    },
    {
      id: 'm09-s5',
      title: '5. Lan truyền Ngược (Backpropagation) & Quy tắc Chuỗi Ma trận',
      englishTerms: [
        'Forward Propagation',
        'Back-Propagation',
        'Computational Graph',
        'Chain Rule of Calculus',
        'Jacobian Matrix',
      ],
      slidePages: '31–36 (Ch03-Deep Learning Network (1).pdf)',
      whyItMatters: String.raw`Một mạng nơ-ron có thể chứa hàng triệu đến hàng tỷ tham số. Nếu tính đạo hàm từng trọng số bằng sai phân hữu hạn $\frac{L(\theta + \epsilon e_i) - L(\theta)}{\epsilon}$, mỗi bước cập nhật sẽ đòi hỏi hàng tỷ lượt chạy xuôi! Thuật toán Backpropagation dùng Quy tắc Chuỗi trên đồ thị tính toán để tính đồng thời gradient của **tất cả** tham số chỉ trong đúng **1 lượt truyền xuôi + 1 lượt truyền ngược**.`,
      intuition: String.raw`Hãy hình dung một dây chuyền lắp ráp dài: $x \to z^{(1)} \to a^{(1)} \to \hat{y} \to L$. Thay vì chạy lại cả nhà máy từ đầu để kiểm tra xem việc vặn lệch con ốc đầu tiên làm hỏng sản phẩm cuối bao nhiêu, ta đo độ nhạy từ cuối dây chuyền đi lùi về trước: lỗi $L$ nhạy cảm với $\hat{y}$ bao nhiêu, $\hat{y}$ nhạy cảm với $a^{(1)}$ bao nhiêu, rồi nhân dồn (chain rule) về từng trạm! Mọi trạm trung gian đều được lưu kết quả lúc đi xuôi nên khi đi ngược không hề tính lại.`,
      mathContent: String.raw`### 5.1 Lan truyền Thuận vs Lan truyền Ngược (Slide trang 32–33)

- **Forward propagation:** Đầu vào $x$ cung cấp thông tin ban đầu lan truyền qua các lớp ẩn để tạo ra dự đoán $\hat{y}$ và cuối cùng là hàm mất mát vô hướng $L(\theta)$ trên đồ thị tính toán (Computational Graph).
- **Back-propagation:** Cho thông tin gradient từ hàm chi phí $L$ chảy ngược từ đầu ra về đầu vào để tính $\nabla_\theta L$ một cách hiệu quả (quy hoạch động trên đồ thị có hướng không chu trình DAG, tránh tính trùng lặp biểu thức con).

### 5.2 Quy tắc Chuỗi Vô hướng & Đa biến (Slide trang 34–35)

1. **Quy tắc chuỗi vô hướng (Scalar Chain Rule):** Nếu $y = g(x)$ và $z = f(y)$ với $x, y, z \in \mathbb{R}$:

$$\frac{dz}{dx} = \frac{dz}{dy} \cdot \frac{dy}{dx}$$

2. **Mở rộng đa biến ($x \in \mathbb{R}^m, y \in \mathbb{R}^n, g: \mathbb{R}^m \to \mathbb{R}^n, f: \mathbb{R}^n \to \mathbb{R}$):**

$$\frac{\partial z}{\partial x_i} = \sum_{j=1}^n \frac{\partial z}{\partial y_j} \frac{\partial y_j}{\partial x_i}$$

3. **Dạng Vector với Ma trận Jacobian (Vector Notation):**

$$\nabla_x z = \left(\frac{\partial y}{\partial x}\right)^T \nabla_y z$$

   **Kiểm tra chiều (Dimension check):** Ma trận Jacobian $\frac{\partial y}{\partial x}$ có kích thước $n \times m$ (hàng $j$, cột $i$ là $\frac{\partial y_j}{\partial x_i}$). Khi chuyển vị thành $(m \times n)$ nhân với $\nabla_y z \in \mathbb{R}^{n \times 1}$, kết quả đúng chuẩn $\nabla_x z \in \mathbb{R}^{m \times 1}$!

### 5.3 Công thức Backprop cho 1 lớp MLP (Áp dụng giải tay & lập trình)

Xét một lớp ẩn thứ $l$ với đầu vào $a^{(l-1)} \in \mathbb{R}^{d_{\text{in}} \times 1}$ (với $a^{(0)} = x$), trọng số $W^{(l)} \in \mathbb{R}^{d_{\text{out}} \times d_{\text{in}}}$, bias $b^{(l)} \in \mathbb{R}^{d_{\text{out}} \times 1}$, hàm kích hoạt $g$:

$$z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}, \qquad a^{(l)} = g(z^{(l)})$$

Giả sử đã có tín hiệu lỗi truyền ngược $\delta^{(l)} = \frac{\partial L}{\partial z^{(l)}} \in \mathbb{R}^{d_{\text{out}} \times 1}$. Bằng quy tắc chuỗi và đối chiếu kích thước ma trận:

1. **Gradient theo $W^{(l)}$:** $\frac{\partial L}{\partial W^{(l)}} = \delta^{(l)} \big(a^{(l-1)}\big)^T$ — kích thước $(d_{\text{out}} \times 1) \cdot (1 \times d_{\text{in}}) = d_{\text{out}} \times d_{\text{in}}$ (khớp $W^{(l)}$!).
2. **Gradient theo $b^{(l)}$:** $\frac{\partial L}{\partial b^{(l)}} = \delta^{(l)}$ — kích thước $d_{\text{out}} \times 1$ (khớp $b^{(l)}$!).
3. **Truyền lỗi về đầu ra lớp trước:** $\frac{\partial L}{\partial a^{(l-1)}} = \big(W^{(l)}\big)^T \delta^{(l)}$ — kích thước $(d_{\text{in}} \times d_{\text{out}}) \cdot (d_{\text{out}} \times 1) = d_{\text{in}} \times 1$.
4. **Qua hàm kích hoạt lớp trước (tích từng phần tử Hadamard $\odot$):**

$$\delta^{(l-1)} = \frac{\partial L}{\partial z^{(l-1)}} = \Big[\big(W^{(l)}\big)^T \delta^{(l)}\Big] \odot g'\big(z^{(l-1)}\big)$$

Với ReLU, $g'(z_i) = 1$ nếu $z_i > 0$ và $0$ nếu $z_i \le 0$.`,
      formulas: [
        {
          label: 'Quy tắc chuỗi Vector–Jacobian',
          latex: String.raw`\nabla_x z = \left(\frac{\partial y}{\partial x}\right)^T \nabla_y z, \qquad \frac{\partial y}{\partial x} \in \mathbb{R}^{n \times m}`,
          meaning: String.raw`Chuyển vị Jacobian ($m \times n$) nhân gradient $\nabla_y z$ ($n \times 1$) cho $\nabla_x z$ ($m \times 1$).`,
        },
        {
          label: 'Bộ 4 phương trình Backprop cho lớp MLP',
          latex: String.raw`\frac{\partial L}{\partial W^{(l)}} = \delta^{(l)} (a^{(l-1)})^T, \quad \frac{\partial L}{\partial b^{(l)}} = \delta^{(l)}, \quad \delta^{(l-1)} = \big((W^{(l)})^T \delta^{(l)}\big) \odot g'(z^{(l-1)})`,
          meaning: String.raw`Cơ sở để tính tay mọi bài tập MLP và kiểm tra chiều ma trận không bao giờ sai dấu hay sai trục.`,
        },
      ],
      keyTakeaways: [
        String.raw`Backpropagation KHÔNG phải thuật toán tối ưu (như SGD/Adam), mà là thuật toán tính gradient hiệu quả bằng quy tắc chuỗi trên đồ thị tính toán.`,
        String.raw`Luôn kiểm tra chiều ma trận: $\nabla_W L$ phải có đúng kích thước của $W$, vì vậy buộc phải là $\delta^{(l)} (a^{(l-1)})^T$ chứ không thể đảo ngược.`,
        String.raw`Truyền ngược qua ReLU chỉ giữ nguyên gradient ở các nơ-ron có $z_i > 0$ và triệt tiêu ($= 0$) ở các nơ-ron có $z_i \le 0$.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm lẫn đặt sai chiều chuyển vị: lấy $a^{(l-1)} (\delta^{(l)})^T$ thay vì $\delta^{(l)} (a^{(l-1)})^T$ — kiểm tra dimension ngay lập tức phát hiện lỗi!`,
        String.raw`Quên nhân thêm đạo hàm $g'(z^{(l-1)})$ khi truyền $\frac{\partial L}{\partial a^{(l-1)}}$ lùi thành $\delta^{(l-1)} = \frac{\partial L}{\partial z^{(l-1)}}$.`,
      ],
    },
  ],
  homework: [
    {
      id: 'm09-hw1',
      title: 'Câu 1: Hiểu về công thức nghiệm hồi quy tuyến tính',
      sourcePdf: 'ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf',
      statement: String.raw`Cho tập dữ liệu nhỏ với 3 mẫu và ma trận thiết kế $X$ (gồm cột hệ số chệch $1$ ở cột đầu và 2 đặc trưng ở hai cột sau) cùng vector mục tiêu $t$:

$$X = \begin{bmatrix} 1 & 2 & 1 \\ 1 & 3 & 2 \\ 1 & 1 & 1 \end{bmatrix}, \qquad t = \begin{bmatrix} 4 \\ 6 \\ 2 \end{bmatrix}$$

a) Tính ma trận $X^T X$ và giải thích ý nghĩa của từng phần tử trong ma trận này.
b) Tính định thức của $X^T X$ và giải thích tại sao ma trận này phải khả nghịch.
c) Tìm vector trọng số $w$ sử dụng công thức nghiệm $w = (X^T X)^{-1} X^T t$.`,
      subQuestions: [
        {
          id: 'm09-hw1-a',
          label: 'Câu 1a — Ma trận X^T X',
          prompt: String.raw`Tính ma trận $X^T X$ và giải thích ý nghĩa các phần tử (trên đường chéo và ngoài đường chéo).`,
          checkType: 'self_check',
          expectedText: String.raw`X^T X = [[3, 6, 4], [6, 14, 9], [4, 9, 6]]`,
          formulaHint: String.raw`$(X^T X)_{ij} = \sum_{n=1}^{3} X_{ni} X_{nj}$ (tích vô hướng giữa cột $i$ và cột $j$ của $X$).`,
          stepByStepSolution: String.raw`Ta có:
$$X^T = \begin{bmatrix} 1 & 1 & 1 \\ 2 & 3 & 1 \\ 1 & 2 & 1 \end{bmatrix}$$

Nhân $X^T X$:
$$X^T X = \begin{bmatrix} 1 & 1 & 1 \\ 2 & 3 & 1 \\ 1 & 2 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 & 1 \\ 1 & 3 & 2 \\ 1 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 3 & 6 & 4 \\ 6 & 14 & 9 \\ 4 & 9 & 6 \end{bmatrix}$$

**Ý nghĩa các phần tử:**
- Phần tử $(1,1) = 3$: tổng bình phương cột $1$ (bằng số lượng mẫu $N = 3$).
- Các phần tử trên đường chéo chính $(j,j)$: tổng bình phương của đặc trưng thứ $j$ trên toàn tập dữ liệu ($\sum_n x_{nj}^2$), đo quy mô/năng lượng của từng đặc trưng ($14 = 2^2+3^2+1^2$, $6 = 1^2+2^2+1^2$).
- Các phần tử ngoài đường chéo $(i,j)$: tích vô hướng $\sum_n x_{ni} x_{nj}$, phản ánh mức độ tương quan tuyến tính chưa chuẩn hóa giữa đặc trưng $i$ và đặc trưng $j$ (ma trận đối xứng: $(X^T X)_{ij} = (X^T X)_{ji}$).`,
        },
        {
          id: 'm09-hw1-b',
          label: 'Câu 1b — Định thức det(X^T X)',
          prompt: String.raw`Tính định thức $\det(X^T X)$.`,
          checkType: 'number',
          expectedValue: 1,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 1)',
          formulaHint: String.raw`Khai triển định thức cấp 3 theo hàng đầu: $a_{11}(a_{22}a_{33}-a_{23}a_{32}) - a_{12}(\dots) + a_{13}(\dots)$`,
          stepByStepSolution: String.raw`Khai triển theo hàng 1 của $X^T X = \begin{bmatrix} 3 & 6 & 4 \\ 6 & 14 & 9 \\ 4 & 9 & 6 \end{bmatrix}$:
$$\det(X^T X) = 3(14 \cdot 6 - 9 \cdot 9) - 6(6 \cdot 6 - 9 \cdot 4) + 4(6 \cdot 9 - 14 \cdot 4)$$
$$= 3(84 - 81) - 6(36 - 36) + 4(54 - 56) = 3(3) - 0 + 4(-2) = 9 - 8 = 1$$

**Tại sao $X^T X$ phải khả nghịch ($\det \neq 0$)?**
- Công thức nghiệm đóng $w = (X^T X)^{-1} X^T t$ đòi hỏi tồn tại ma trận nghịch đảo $(X^T X)^{-1}$, tức $\det(X^T X) \neq 0$.
- Điều này tương đương các cột của $X$ phải **độc lập tuyến tính** (không có đặc trưng nào là tổ hợp tuyến tính của các đặc trưng khác). Nếu phụ thuộc tuyến tính (đa cộng tuyến hoàn hảo), sẽ có vô số vector $w$ cho cùng một giá trị mất mát nên không xác định được nghiệm duy nhất.`,
        },
        {
          id: 'm09-hw1-c1',
          label: 'Câu 1c — Trọng số w₁',
          prompt: String.raw`Thành phần đầu tiên $w_1$ (ứng với cột 1 của $X$) trong $w = [w_1, w_2, w_3]^T$`,
          checkType: 'number',
          expectedValue: 0,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 0)',
          formulaHint: String.raw`Tính $X^T t$ rồi giải hệ $(X^T X) w = X^T t$`,
          stepByStepSolution: String.raw`Tính $X^T t$:
$$X^T t = \begin{bmatrix} 1 & 1 & 1 \\ 2 & 3 & 1 \\ 1 & 2 & 1 \end{bmatrix} \begin{bmatrix} 4 \\ 6 \\ 2 \end{bmatrix} = \begin{bmatrix} 4 + 6 + 2 \\ 8 + 18 + 2 \\ 4 + 12 + 2 \end{bmatrix} = \begin{bmatrix} 12 \\ 28 \\ 18 \end{bmatrix}$$

Giải $(X^T X) w = X^T t$ (hoặc nhận xét trực tiếp cột 2 của $X$ là $[2, 3, 1]^T$ và $2 \cdot [2, 3, 1]^T = [4, 6, 2]^T = t$!):
$$(X^T X)^{-1} = \begin{bmatrix} 3 & 0 & -2 \\ 0 & 2 & -3 \\ -2 & -3 & 6 \end{bmatrix} \implies w = (X^T X)^{-1} X^T t = \begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix}$$

Do đó $w_1 = 0$.`,
        },
        {
          id: 'm09-hw1-c2',
          label: 'Câu 1c — Trọng số w₂',
          prompt: String.raw`Thành phần thứ hai $w_2$ (ứng với cột 2 của $X$)`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 2)',
          formulaHint: String.raw`Từ $w = (X^T X)^{-1} X^T t = [0, 2, 0]^T$`,
          stepByStepSolution: String.raw`Từ phép nhân $w = (X^T X)^{-1} X^T t$:
$$w_2 = 0(12) + 2(28) - 3(18) = 56 - 54 = 2$$
Kiểm tra lại: $X w = 2 \cdot [2, 3, 1]^T = [4, 6, 2]^T = t$ (sai số bằng $0$ tuyệt đối!).`,
        },
        {
          id: 'm09-hw1-c3',
          label: 'Câu 1c — Trọng số w₃',
          prompt: String.raw`Thành phần thứ ba $w_3$ (ứng với cột 3 của $X$)`,
          checkType: 'number',
          expectedValue: 0,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 0)',
          formulaHint: String.raw`Từ $w = (X^T X)^{-1} X^T t = [0, 2, 0]^T$`,
          stepByStepSolution: String.raw`$$w_3 = -2(12) - 3(28) + 6(18) = -24 - 84 + 108 = 0$$
Vậy vector trọng số tối ưu là $w = [0, 2, 0]^T$.`,
        },
      ],
    },
    {
      id: 'm09-hw2',
      title: 'Câu 2: Phân tích hàm mất mát trong hồi quy logistic',
      sourcePdf: 'ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf',
      statement: String.raw`Cho 2 điểm dữ liệu với nhãn nhị phân:

$$x_1 = [1, 2]^T, \; y_1 = 1; \qquad x_2 = [1, 1]^T, \; y_2 = 0$$

Vector trọng số hiện tại: $w = [0.5, -0.5]^T$ (mô hình $\hat{y} = \sigma(w^T x)$).

a) Tính xác suất dự đoán $\hat{y}_1$ và $\hat{y}_2$ cho cả hai điểm.
b) Tính hàm cross-entropy loss cho từng điểm dữ liệu.
c) Giải thích tại sao hàm cross-entropy phù hợp cho bài toán phân loại nhị phân.`,
      subQuestions: [
        {
          id: 'm09-hw2-a1',
          label: 'Câu 2a — Dự đoán ŷ₁',
          prompt: String.raw`Tính xác suất dự đoán $\hat{y}_1 = \sigma(w^T x_1)$`,
          checkType: 'number',
          expectedValue: 0.3775,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.3775)',
          formulaHint: String.raw`$\sigma(z) = \frac{1}{1 + e^{-z}}$ với $z_1 = w^T x_1$`,
          stepByStepSolution: String.raw`Tính logit $z_1$:
$$z_1 = w^T x_1 = 0.5(1) + (-0.5)(2) = 0.5 - 1.0 = -0.5$$

Đưa qua hàm Sigmoid:
$$\hat{y}_1 = \sigma(-0.5) = \frac{1}{1 + e^{0.5}} \approx \frac{1}{1 + 1.64872} \approx 0.37754$$`,
        },
        {
          id: 'm09-hw2-a2',
          label: 'Câu 2a — Dự đoán ŷ₂',
          prompt: String.raw`Tính xác suất dự đoán $\hat{y}_2 = \sigma(w^T x_2)$`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.5)',
          formulaHint: String.raw`Tính $z_2 = w^T x_2$ rồi lấy $\sigma(z_2)$`,
          stepByStepSolution: String.raw`Tính logit $z_2$:
$$z_2 = w^T x_2 = 0.5(1) + (-0.5)(1) = 0$$

Do đó:
$$\hat{y}_2 = \sigma(0) = \frac{1}{1 + e^0} = \frac{1}{2} = 0.5$$`,
        },
        {
          id: 'm09-hw2-b1',
          label: 'Câu 2b — Loss L₁',
          prompt: String.raw`Tính Binary Cross-Entropy loss $L_1$ cho điểm thứ nhất ($y_1 = 1$, dùng logarit tự nhiên $\ln$)`,
          checkType: 'number',
          expectedValue: 0.9741,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.9741)',
          formulaHint: String.raw`$L(y, \hat{y}) = -[y \ln \hat{y} + (1 - y)\ln(1 - \hat{y})]$`,
          stepByStepSolution: String.raw`Vì $y_1 = 1$:
$$L_1 = -\ln(\hat{y}_1) = -\ln(0.37754) = \ln(1 + e^{0.5}) \approx 0.97408$$`,
        },
        {
          id: 'm09-hw2-b2',
          label: 'Câu 2b — Loss L₂',
          prompt: String.raw`Tính Binary Cross-Entropy loss $L_2$ cho điểm thứ hai ($y_2 = 0$, dùng $\ln$)`,
          checkType: 'number',
          expectedValue: 0.6931,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.6931)',
          formulaHint: String.raw`Với $y_2 = 0$, $L_2 = -\ln(1 - \hat{y}_2)$`,
          stepByStepSolution: String.raw`Vì $y_2 = 0$ và $\hat{y}_2 = 0.5$:
$$L_2 = -\ln(1 - 0.5) = -\ln(0.5) = \ln(2) \approx 0.69315$$`,
        },
        {
          id: 'm09-hw2-c',
          label: 'Câu 2c — Lý do dùng Cross-Entropy',
          prompt: String.raw`Giải thích tại sao hàm Cross-Entropy phù hợp cho bài toán phân loại nhị phân (so với MSE).`,
          checkType: 'self_check',
          expectedText: String.raw`MLE của Bernoulli, hàm lồi theo w trong Logistic Regression, và khử bão hòa gradient của Sigmoid.`,
          formulaHint: String.raw`Xét $\frac{\partial L_{\text{BCE}}}{\partial w} = (\hat{y} - y)x$ so với MSE trên Sigmoid.`,
          stepByStepSolution: String.raw`1. **Xuất phát từ MLE phân bố Bernoulli:** $\max_w \sum_i \log p(y_i | x_i; w)$ tương đương $\min_w \sum_i L_{\text{BCE}}(y_i, \hat{y}_i)$.
2. **Hàm lồi theo tham số $w$ (trong Logistic Regression):** Đảm bảo tối ưu gradient descent tìm được cực tiểu toàn cục duy nhất (trong khi MSE kết hợp Sigmoid lại tạo hàm mất mát không lồi, nhiều vùng phẳng).
3. **Không bị bão hòa gradient:** Logarit khử hàm mũ $\exp$ của Sigmoid, giúp đạo hàm $\frac{\partial L_{\text{BCE}}}{\partial z} = \hat{y} - y$ tỷ lệ thẳng với sai số. Khi mô hình đoán sai hoàn toàn (vd $y=1, \hat{y}\to 0$), lực phạt và gradient đều cực lớn để sửa sai nhanh, trái ngược với MSE bị nhân thêm $\sigma'(z) = \hat{y}(1-\hat{y}) \to 0$.`,
        },
      ],
    },
    {
      id: 'm09-hw3',
      title: 'Câu 3: So sánh Ridge và LASSO regularization',
      sourcePdf: 'ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf',
      statement: String.raw`Cho hàm mất mát hồi quy tuyến tính với regularization:

$$L(w) = \frac{1}{2} \sum_{n=1}^N (t_n - w^T x_n)^2 + \lambda R(w)$$

Với $R(w) = \frac{1}{2} w^T w$ (Ridge) hoặc $R(w) = \sum_i |w_i|$ (LASSO).

a) Tính đạo hàm của $R(w)$ cho cả hai trường hợp.
b) Giải thích tại sao LASSO có xu hướng tạo ra các trọng số bằng $0$.
c) Cho $\lambda = 0.1$, so sánh mức độ penalty $\lambda R(w)$ của hai phương pháp khi $w = [0.1, 0.5, -0.3]^T$.`,
      subQuestions: [
        {
          id: 'm09-hw3-a',
          label: 'Câu 3a — Đạo hàm của R(w)',
          prompt: String.raw`Tính đạo hàm (hoặc subgradient) $\nabla_w R(w)$ cho cả Ridge ($L_2$) và LASSO ($L_1$).`,
          checkType: 'self_check',
          expectedText: String.raw`Ridge: w; LASSO: sign(w)`,
          formulaHint: String.raw`Xét từng thành phần $w_i$ của $\frac{1}{2}\sum_i w_i^2$ và $\sum_i |w_i|$.`,
          stepByStepSolution: String.raw`- **Ridge ($L_2$):**
$$\nabla_w R_{\text{Ridge}}(w) = \nabla_w \left(\frac{1}{2} w^T w\right) = w \quad \left(\text{tức } \frac{\partial R}{\partial w_i} = w_i\right)$$

- **LASSO ($L_1$):** Vì $|w_i|$ không khả vi tại $w_i = 0$, ta dùng dưới vi phân (subgradient):
$$\frac{\partial R_{\text{LASSO}}}{\partial w_i} = \operatorname{sign}(w_i) = \begin{cases} +1 & \text{nếu } w_i > 0 \\ -1 & \text{nếu } w_i < 0 \\ [-1, 1] & \text{nếu } w_i = 0 \end{cases}$$`,
        },
        {
          id: 'm09-hw3-b',
          label: 'Câu 3b — Cơ chế tạo độ thưa của LASSO',
          prompt: String.raw`Giải thích tại sao LASSO ($L_1$) có xu hướng tạo ra các trọng số bằng $0$ còn Ridge ($L_2$) thì không.`,
          checkType: 'self_check',
          expectedText: String.raw`Độ lớn đạo hàm hằng số lambda và đỉnh nhọn của miền hình thoi L1 nằm trên các trục tọa độ.`,
          formulaHint: String.raw`So sánh lực kéo về $0$ khi $|w_i|$ rất nhỏ và hình dạng miền ràng buộc $L_1$ (hình thoi) vs $L_2$ (hình tròn).`,
          stepByStepSolution: String.raw`1. **Góc nhìn Gradient:** Ở Ridge, lực kéo về $0$ là $\lambda w_i$ — khi $w_i$ nhỏ dần về $0$, lực kéo yếu dần về $0$ nên $w_i$ chỉ tiệm cận chứ khó chạm đúng $0$. Ngược lại ở LASSO, lực kéo là hằng số $\pm \lambda$ bất kể $|w_i|$ nhỏ đến đâu, đủ sức đẩy $w_i$ chạm và dừng hẳn tại $0$ (nếu đạo hàm mất mát dữ liệu nhỏ hơn $\lambda$).
2. **Góc nhìn Hình học:** Ràng buộc $L_1$ ($\sum |w_i| \le t$) là hình thoi / đa diện có các đỉnh nhọn nằm ngay trên các trục tọa độ (nơi một hoặc nhiều $w_i = 0$). Các đường đồng mức hình elip của hàm mất mát rất dễ tiếp xúc với miền ràng buộc đúng tại các đỉnh nhọn này, tạo nghiệm thưa (feature selection tự động).`,
        },
        {
          id: 'm09-hw3-c1',
          label: 'Câu 3c — Mức penalty của Ridge',
          prompt: String.raw`Tính giá trị penalty $\lambda R_{\text{Ridge}}(w) = \lambda \cdot \frac{1}{2} w^T w$ với $\lambda = 0.1$, $w = [0.1, 0.5, -0.3]^T$.`,
          checkType: 'number',
          expectedValue: 0.0175,
          tolerance: 0.0005,
          unitOrFormatHint: 'Số thập phân (vd: 0.0175)',
          formulaHint: String.raw`$\lambda R_{\text{Ridge}}(w) = 0.1 \times \frac{1}{2}(0.1^2 + 0.5^2 + (-0.3)^2)$`,
          stepByStepSolution: String.raw`Tính chuẩn bình phương $\|w\|_2^2$:
$$w^T w = 0.1^2 + 0.5^2 + (-0.3)^2 = 0.01 + 0.25 + 0.09 = 0.35$$

Mức penalty của Ridge:
$$\lambda R_{\text{Ridge}}(w) = 0.1 \times \frac{1}{2} \times 0.35 = 0.0175$$`,
        },
        {
          id: 'm09-hw3-c2',
          label: 'Câu 3c — Mức penalty của LASSO',
          prompt: String.raw`Tính giá trị penalty $\lambda R_{\text{LASSO}}(w) = \lambda \sum_i |w_i|$ với $\lambda = 0.1$, $w = [0.1, 0.5, -0.3]^T$.`,
          checkType: 'number',
          expectedValue: 0.09,
          tolerance: 0.001,
          unitOrFormatHint: 'Số thập phân (vd: 0.09)',
          formulaHint: String.raw`$\lambda R_{\text{LASSO}}(w) = 0.1 \times (|0.1| + |0.5| + |-0.3|)$`,
          stepByStepSolution: String.raw`Tính chuẩn $L_1$:
$$\|w\|_1 = |0.1| + |0.5| + |-0.3| = 0.9$$

Mức penalty của LASSO:
$$\lambda R_{\text{LASSO}}(w) = 0.1 \times 0.9 = 0.09$$

(Nhận xét: với các trọng số nhỏ hơn $1$, bình phương $|w_i|^2 < |w_i|$ nên Ridge phạt nhẹ hơn LASSO đáng kể: $0.0175 < 0.09$, gần $5.14$ lần.)`,
        },
      ],
    },
    {
      id: 'm09-hw4',
      title: 'Câu 4: Phân tích lan truyền thuận trong MLP',
      sourcePdf: 'ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf',
      statement: String.raw`Xét MLP 2 lớp với các tham số:

$$W^{(1)} = \begin{bmatrix} 0.5 & -0.2 \\ 0.3 & 0.1 \end{bmatrix}, \quad b^{(1)} = \begin{bmatrix} 0.1 \\ -0.1 \end{bmatrix}, \quad W^{(2)} = \begin{bmatrix} 0.4 & -0.3 \end{bmatrix}, \quad b^{(2)} = 0.2$$

Đầu vào: $x = [1.0, 0.5]^T$, sử dụng hàm kích hoạt ReLU ở lớp ẩn và tuyến tính ở lớp đầu ra.

a) Tính đầu ra của lớp ẩn đầu tiên $a^{(1)}$.
b) Tính đầu ra cuối cùng $\hat{y}$ của mạng.
c) Giải thích vai trò của hàm kích hoạt ReLU trong việc tạo tính phi tuyến.`,
      subQuestions: [
        {
          id: 'm09-hw4-a1',
          label: 'Câu 4a — Đầu ra ẩn a₁⁽¹⁾',
          prompt: String.raw`Tính thành phần thứ nhất $a_1^{(1)} = \operatorname{ReLU}(z_1^{(1)})$ của lớp ẩn`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.5)',
          formulaHint: String.raw`$z^{(1)} = W^{(1)} x + b^{(1)}$, sau đó $a^{(1)} = \max(0, z^{(1)})$`,
          stepByStepSolution: String.raw`Tính tiền kích hoạt $z_1^{(1)}$:
$$z_1^{(1)} = 0.5(1.0) + (-0.2)(0.5) + 0.1 = 0.5 - 0.1 + 0.1 = 0.5$$

Vì $0.5 > 0$:
$$a_1^{(1)} = \operatorname{ReLU}(0.5) = 0.5$$`,
        },
        {
          id: 'm09-hw4-a2',
          label: 'Câu 4a — Đầu ra ẩn a₂⁽¹⁾',
          prompt: String.raw`Tính thành phần thứ hai $a_2^{(1)} = \operatorname{ReLU}(z_2^{(1)})$ của lớp ẩn`,
          checkType: 'number',
          expectedValue: 0.25,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.25)',
          formulaHint: String.raw`$z_2^{(1)} = 0.3(1.0) + 0.1(0.5) - 0.1$`,
          stepByStepSolution: String.raw`Tính tiền kích hoạt $z_2^{(1)}$:
$$z_2^{(1)} = 0.3(1.0) + 0.1(0.5) - 0.1 = 0.3 + 0.05 - 0.1 = 0.25$$

Vì $0.25 > 0$:
$$a_2^{(1)} = \operatorname{ReLU}(0.25) = 0.25$$
Vậy $a^{(1)} = [0.5, 0.25]^T$.`,
        },
        {
          id: 'm09-hw4-b',
          label: 'Câu 4b — Đầu ra cuối cùng ŷ',
          prompt: String.raw`Tính đầu ra cuối cùng $\hat{y} = W^{(2)} a^{(1)} + b^{(2)}$`,
          checkType: 'number',
          expectedValue: 0.325,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.325)',
          formulaHint: String.raw`$\hat{y} = 0.4 \cdot a_1^{(1)} + (-0.3) \cdot a_2^{(1)} + 0.2$`,
          stepByStepSolution: String.raw`Thay $a^{(1)} = [0.5, 0.25]^T$ vào lớp đầu ra:
$$\hat{y} = 0.4(0.5) + (-0.3)(0.25) + 0.2 = 0.20 - 0.075 + 0.20 = 0.325$$`,
        },
        {
          id: 'm09-hw4-c',
          label: 'Câu 4c — Vai trò phi tuyến của ReLU',
          prompt: String.raw`Giải thích vai trò của hàm kích hoạt ReLU trong việc tạo tính phi tuyến cho MLP.`,
          checkType: 'self_check',
          expectedText: String.raw`Nếu không có ReLU, tích các ma trận trọng số sụp đổ thành 1 biến đổi tuyến tính duy nhất; ReLU tạo điểm gãy giúp ghép các mảnh tuyến tính thành hàm phi tuyến bất kỳ.`,
          formulaHint: String.raw`Thử viết $W^{(2)}(W^{(1)} x + b^{(1)}) + b^{(2)}$ khi bỏ ReLU.`,
          stepByStepSolution: String.raw`1. **Tránh sụp đổ tuyến tính:** Nếu không có hàm kích hoạt phi tuyến, phép hợp hai lớp chỉ là:
$$\hat{y} = W^{(2)}(W^{(1)}x + b^{(1)}) + b^{(2)} = (W^{(2)}W^{(1)})x + (W^{(2)}b^{(1)} + b^{(2)}) = W_{\text{eq}} x + b_{\text{eq}}$$
   Mạng 2 lớp (hay 100 lớp) lập tức tương đương một mô hình tuyến tính 1 lớp!
2. **Tạo hàm tuyến tính từng phần (piecewise-linear):** ReLU $\max(0, z)$ giữ tính tuyến tính khi $z > 0$ (thuận lợi cho truyền gradient không bị bão hòa) nhưng bẻ gãy thành $0$ khi $z \le 0$. Mỗi nơ-ron ReLU tạo một siêu phẳng phân chia không gian thành hai nửa (bật/tắt), nhờ đó sự kết hợp nhiều nơ-ron ReLU xấp xỉ được các ranh giới và đường cong phi tuyến phức tạp.`,
        },
      ],
    },
    {
      id: 'm09-hw5',
      title: 'Câu 5: Universal Approximation Theorem trong thực tế (Bài toán XOR)',
      sourcePdf: 'ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf',
      statement: String.raw`Xét bài toán XOR — bài toán không thể giải được bằng mô hình tuyến tính:

| $x_1$ | $x_2$ | $y$ |
|---|---|---|
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $1$ |
| $1$ | $0$ | $1$ |
| $1$ | $1$ | $0$ |

a) Chứng minh tại sao không tồn tại đường thẳng phân tách hoàn hảo cho bài toán này.
b) Thiết kế MLP đơn giản nhất (ít nơ-ron nhất) có thể giải bài toán XOR.
c) Tính đầu ra của MLP bạn thiết kế cho cả 4 trường hợp đầu vào.`,
      subQuestions: [
        {
          id: 'm09-hw5-a',
          label: 'Câu 5a — Chứng minh phản chứng XOR',
          prompt: String.raw`Chứng minh bằng đại số tại sao không tồn tại đường thẳng $w_1 x_1 + w_2 x_2 + b = 0$ phân tách hoàn hảo 4 điểm XOR.`,
          checkType: 'self_check',
          expectedText: String.raw`Cộng hai bất đẳng thức lớp 1 cho w1 + w2 + 2b > 0, mâu thuẫn với tổng hai bất đẳng thức lớp 0 cho w1 + w2 + 2b < 0.`,
          formulaHint: String.raw`Viết 4 bất đẳng thức cho $(0,0), (0,1), (1,0), (1,1)$ với ngưỡng $0$ (hoặc $\theta$).`,
          stepByStepSolution: String.raw`Giả sử tồn tại đường thẳng $f(x_1, x_2) = w_1 x_1 + w_2 x_2 + b$ sao cho $f > 0$ khi $y = 1$ và $f < 0$ khi $y = 0$ (nếu đảo dấu bất đẳng thức ta đổi dấu $w, b$ tương tự):
1. Tại $(0, 0), y = 0 \implies b < 0$
2. Tại $(0, 1), y = 1 \implies w_2 + b > 0$
3. Tại $(1, 0), y = 1 \implies w_1 + b > 0$
4. Tại $(1, 1), y = 0 \implies w_1 + w_2 + b < 0$

Cộng (2) và (3): $w_1 + w_2 + 2b > 0$.
Cộng (1) và (4): $w_1 + w_2 + 2b < 0$.
Hai bất đẳng thức trái ngược nhau hoàn toàn! Vậy không tồn tại bộ phân loại tuyến tính nào giải được XOR.`,
        },
        {
          id: 'm09-hw5-b',
          label: 'Câu 5b — Thiết kế MLP tối giản',
          prompt: String.raw`Thiết kế MLP ít nơ-ron nhất (1 lớp ẩn gồm 2 nơ-ron ReLU hoặc Step, 1 nơ-ron đầu ra) giải được XOR.`,
          checkType: 'self_check',
          expectedText: String.raw`2 nơ-ron ẩn ReLU: h1 = ReLU(x1 + x2), h2 = ReLU(x1 + x2 - 1), đầu ra y_hat = h1 - 2*h2.`,
          formulaHint: String.raw`Thử $h_1 = \operatorname{ReLU}(x_1 + x_2)$ (tương ứng OR mềm) và $h_2 = \operatorname{ReLU}(x_1 + x_2 - 1)$ (tương ứng AND mềm).`,
          stepByStepSolution: String.raw`Ta cần tối thiểu **2 nơ-ron ẩn** và **1 nơ-ron đầu ra** (tổng 3 đơn vị tính toán). Với hàm kích hoạt ReLU ở lớp ẩn và tuyến tính ở đầu ra (theo giáo trình Goodfellow et al.):
$$W^{(1)} = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \quad b^{(1)} = \begin{bmatrix} 0 \\ -1 \end{bmatrix}, \quad W^{(2)} = \begin{bmatrix} 1 & -2 \end{bmatrix}, \quad b^{(2)} = 0$$

Nghĩa là:
- $h_1 = \operatorname{ReLU}(x_1 + x_2)$
- $h_2 = \operatorname{ReLU}(x_1 + x_2 - 1)$
- $\hat{y} = h_1 - 2h_2$

*(Lưu ý: Bạn cũng có thể dùng hàm ngưỡng bước Step $u(z) = \mathbb{I}[z \ge 0]$: $h_1 = u(x_1 + x_2 - 0.5)$ [OR], $h_2 = u(x_1 + x_2 - 1.5)$ [AND], $\hat{y} = u(h_1 - h_2 - 0.5)$ — vẫn gồm đúng 2 nơ-ron ẩn và 1 nơ-ron đầu ra.)*`,
        },
        {
          id: 'm09-hw5-c',
          label: 'Câu 5c — Kiểm tra 4 đầu vào XOR',
          prompt: String.raw`Tính giá trị $h_1, h_2$ và đầu ra $\hat{y}$ của MLP trên cho cả 4 trường hợp $(0,0), (0,1), (1,0), (1,1)$.`,
          checkType: 'self_check',
          expectedText: String.raw`(0,0)->0, (0,1)->1, (1,0)->1, (1,1)->0`,
          formulaHint: String.raw`Thay lần lượt từng cặp $(x_1, x_2)$ vào $h_1 = \operatorname{ReLU}(x_1+x_2)$, $h_2 = \operatorname{ReLU}(x_1+x_2-1)$ và $\hat{y} = h_1 - 2h_2$.`,
          stepByStepSolution: String.raw`Thay từng cặp đầu vào vào mạng ReLU thiết kế ở câu b:
- **Trường hợp $(0, 0)$:** $h_1 = \operatorname{ReLU}(0) = 0$, $h_2 = \operatorname{ReLU}(-1) = 0 \implies \hat{y} = 0 - 2(0) = 0$ (khớp $y = 0$).
- **Trường hợp $(0, 1)$:** $h_1 = \operatorname{ReLU}(1) = 1$, $h_2 = \operatorname{ReLU}(0) = 0 \implies \hat{y} = 1 - 2(0) = 1$ (khớp $y = 1$).
- **Trường hợp $(1, 0)$:** $h_1 = \operatorname{ReLU}(1) = 1$, $h_2 = \operatorname{ReLU}(0) = 0 \implies \hat{y} = 1 - 2(0) = 1$ (khớp $y = 1$).
- **Trường hợp $(1, 1)$:** $h_1 = \operatorname{ReLU}(2) = 2$, $h_2 = \operatorname{ReLU}(1) = 1 \implies \hat{y} = 2 - 2(1) = 0$ (khớp $y = 0$).

Mạng dự đoán chính xác $100\%$ cả 4 trường hợp!`,
        },
      ],
    },
    {
      id: 'm09-hw6',
      title: 'Câu 6 (ANN Phần 2): Backpropagation trong MLP đơn giản',
      sourcePdf: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      statement: String.raw`Xét mạng MLP 1 lớp ẩn với các tham số sau:

$$W^{(1)} = \begin{bmatrix} 0.5 & -0.2 \\ 0.3 & 0.1 \end{bmatrix}, \quad b^{(1)} = \begin{bmatrix} 0.1 \\ -0.1 \end{bmatrix}, \quad W^{(2)} = \begin{bmatrix} 0.4 & -0.3 \end{bmatrix}, \quad b^{(2)} = 0.2$$

Hàm kích hoạt lớp ẩn: ReLU (đầu ra tuyến tính). Đầu vào: $x = [1.0, 0.5]^T$, nhãn thực: $y = 1$, sử dụng MSE loss.

*Lưu ý quy ước MSE:* Trong bài tập tay, hai quy ước phổ biến là $L = \frac{1}{2}(\hat{y} - y)^2$ (giúp đạo hàm $\frac{\partial L}{\partial \hat{y}} = \hat{y} - y$ gọn hơn) và $L = (\hat{y} - y)^2$. Hệ thống dùng $L = \frac{1}{2}(\hat{y} - y)^2$ làm đáp án chính và **chấp nhận cả đáp án theo quy ước $L = (\hat{y} - y)^2$**.

a) Thực hiện forward pass để tính đầu ra dự đoán $\hat{y}$.
b) Tính loss $L$ giữa $\hat{y}$ và $y$.
c) Thực hiện backward pass để tính gradient cho $W^{(2)}, b^{(2)}, W^{(1)}, b^{(1)}$.
d) Cập nhật các tham số với learning rate $\eta = 0.1$.`,
      subQuestions: [
        {
          id: 'm09-hw6-a',
          label: 'Câu 6a — Forward pass ŷ',
          prompt: String.raw`Tính đầu ra dự đoán $\hat{y}$ sau lượt truyền thuận.`,
          checkType: 'number',
          expectedValue: 0.325,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.325)',
          formulaHint: String.raw`$z^{(1)} = W^{(1)}x + b^{(1)}$, $a^{(1)} = \operatorname{ReLU}(z^{(1)})$, $\hat{y} = W^{(2)} a^{(1)} + b^{(2)}$`,
          stepByStepSolution: String.raw`Đây chính là mạng ở Câu 4 Phần 1 với $x = [1.0, 0.5]^T$:
- $z_1^{(1)} = 0.5(1.0) - 0.2(0.5) + 0.1 = 0.5 \implies a_1^{(1)} = \operatorname{ReLU}(0.5) = 0.5$
- $z_2^{(1)} = 0.3(1.0) + 0.1(0.5) - 0.1 = 0.25 \implies a_2^{(1)} = \operatorname{ReLU}(0.25) = 0.25$
- $\hat{y} = 0.4(0.5) - 0.3(0.25) + 0.2 = 0.2 - 0.075 + 0.2 = 0.325$`,
        },
        {
          id: 'm09-hw6-b',
          label: 'Câu 6b — Loss L',
          prompt: String.raw`Tính giá trị loss $L$ với $y = 1$ (nhập theo $L = \frac{1}{2}(\hat{y}-y)^2$ hoặc $(\hat{y}-y)^2$).`,
          checkType: 'number',
          expectedValue: 0.2278125,
          alternateValues: [0.455625],
          tolerance: 0.002,
          unitOrFormatHint: '0.22781 (cho 1/2 MSE) hoặc 0.45563 (cho MSE thường)',
          formulaHint: String.raw`$L_{\text{half}} = \frac{1}{2}(\hat{y}-y)^2$ hoặc $L_{\text{plain}} = (\hat{y}-y)^2$`,
          stepByStepSolution: String.raw`Sai số dự đoán: $\hat{y} - y = 0.325 - 1 = -0.675$.
- **Theo $L = \frac{1}{2}(\hat{y} - y)^2$:**
$$L = \frac{1}{2}(-0.675)^2 = \frac{0.455625}{2} = 0.2278125$$
- **Theo $L = (\hat{y} - y)^2$:**
$$L = (-0.675)^2 = 0.455625$$`,
        },
        {
          id: 'm09-hw6-c-db2',
          label: 'Câu 6c — Gradient ∂L/∂b⁽²⁾',
          prompt: String.raw`Tính gradient $\frac{\partial L}{\partial b^{(2)}}$ (bằng $\delta^{(2)} = \frac{\partial L}{\partial \hat{y}}$).`,
          checkType: 'number',
          expectedValue: -0.675,
          alternateValues: [-1.35],
          tolerance: 0.005,
          unitOrFormatHint: '-0.675 (nếu 1/2 MSE) hoặc -1.35 (nếu MSE thường)',
          formulaHint: String.raw`$\delta^{(2)} = \frac{\partial L}{\partial \hat{y}} = \hat{y} - y$ (với $L = \frac{1}{2}(\hat{y}-y)^2$) hoặc $2(\hat{y}-y)$`,
          stepByStepSolution: String.raw`Vì $\hat{y} = W^{(2)} a^{(1)} + b^{(2)}$:
- Với $L = \frac{1}{2}(\hat{y} - y)^2$: $\frac{\partial L}{\partial b^{(2)}} = \delta^{(2)} = \hat{y} - y = 0.325 - 1 = -0.675$.
- Với $L = (\hat{y} - y)^2$: $\frac{\partial L}{\partial b^{(2)}} = 2(\hat{y} - y) = -1.35$.`,
        },
        {
          id: 'm09-hw6-c-dw21',
          label: 'Câu 6c — Gradient ∂L/∂W⁽²⁾₁',
          prompt: String.raw`Tính phần tử thứ nhất $\frac{\partial L}{\partial W^{(2)}_{1}}$ (ứng với $a_1^{(1)}$).`,
          checkType: 'number',
          expectedValue: -0.3375,
          alternateValues: [-0.675],
          tolerance: 0.005,
          unitOrFormatHint: '-0.3375 (1/2 MSE) hoặc -0.675 (MSE thường)',
          formulaHint: String.raw`$\frac{\partial L}{\partial W^{(2)}} = \delta^{(2)} (a^{(1)})^T$`,
          stepByStepSolution: String.raw`Ta có $a^{(1)} = [0.5, 0.25]^T$.
- **Với $L = \frac{1}{2}(\hat{y}-y)^2$:**
$$\frac{\partial L}{\partial W^{(2)}} = -0.675 \begin{bmatrix} 0.5 & 0.25 \end{bmatrix} = \begin{bmatrix} -0.3375 & -0.16875 \end{bmatrix}$$
- **Với $L = (\hat{y}-y)^2$:**
$$\frac{\partial L}{\partial W^{(2)}} = -1.35 \begin{bmatrix} 0.5 & 0.25 \end{bmatrix} = \begin{bmatrix} -0.675 & -0.3375 \end{bmatrix}$$`,
        },
        {
          id: 'm09-hw6-c-dw22',
          label: 'Câu 6c — Gradient ∂L/∂W⁽²⁾₂',
          prompt: String.raw`Tính phần tử thứ hai $\frac{\partial L}{\partial W^{(2)}_{2}}$ (ứng với $a_2^{(1)}$).`,
          checkType: 'number',
          expectedValue: -0.16875,
          alternateValues: [-0.3375],
          tolerance: 0.005,
          unitOrFormatHint: '-0.16875 (1/2 MSE) hoặc -0.3375 (MSE thường)',
          formulaHint: String.raw`$\frac{\partial L}{\partial W^{(2)}_2} = \delta^{(2)} a_2^{(1)}$`,
          stepByStepSolution: String.raw`- **Với $L = \frac{1}{2}(\hat{y}-y)^2$:** $-0.675 \times 0.25 = -0.16875$.
- **Với $L = (\hat{y}-y)^2$:** $-1.35 \times 0.25 = -0.3375$.`,
        },
        {
          id: 'm09-hw6-c-dw1-11',
          label: 'Câu 6c — Gradient ∂L/∂W⁽¹⁾₁₁',
          prompt: String.raw`Tính phần tử $\frac{\partial L}{\partial W^{(1)}_{11}}$ (hàng 1, cột 1 của $W^{(1)}$).`,
          checkType: 'number',
          expectedValue: -0.27,
          alternateValues: [-0.54],
          tolerance: 0.005,
          unitOrFormatHint: '-0.27 (1/2 MSE) hoặc -0.54 (MSE thường)',
          formulaHint: String.raw`$\delta^{(1)} = \big((W^{(2)})^T \delta^{(2)}\big) \odot \operatorname{ReLU}'(z^{(1)})$, rồi $\frac{\partial L}{\partial W^{(1)}} = \delta^{(1)} x^T$`,
          stepByStepSolution: String.raw`Truyền ngược về lớp ẩn ($z_1^{(1)} = 0.5 > 0, z_2^{(1)} = 0.25 > 0 \implies \operatorname{ReLU}'(z^{(1)}) = [1, 1]^T$):

**Với $L = \frac{1}{2}(\hat{y}-y)^2$ ($\delta^{(2)} = -0.675$):**
$$\frac{\partial L}{\partial a^{(1)}} = (W^{(2)})^T \delta^{(2)} = \begin{bmatrix} 0.4 \\ -0.3 \end{bmatrix} (-0.675) = \begin{bmatrix} -0.27 \\ 0.2025 \end{bmatrix}$$
$$\delta^{(1)} = \frac{\partial L}{\partial b^{(1)}} = \begin{bmatrix} -0.27 \\ 0.2025 \end{bmatrix} \odot \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} -0.27 \\ 0.2025 \end{bmatrix}$$
$$\frac{\partial L}{\partial W^{(1)}} = \delta^{(1)} x^T = \begin{bmatrix} -0.27 \\ 0.2025 \end{bmatrix} \begin{bmatrix} 1.0 & 0.5 \end{bmatrix} = \begin{bmatrix} -0.27 & -0.135 \\ 0.2025 & 0.10125 \end{bmatrix}$$

**Với $L = (\hat{y}-y)^2$ ($\delta^{(2)} = -1.35$):** nhân đôi tất cả giá trị trên:
$$\frac{\partial L}{\partial b^{(1)}} = \begin{bmatrix} -0.54 \\ 0.405 \end{bmatrix}, \qquad \frac{\partial L}{\partial W^{(1)}} = \begin{bmatrix} -0.54 & -0.27 \\ 0.405 & 0.2025 \end{bmatrix}$$`,
        },
        {
          id: 'm09-hw6-c-dw1-22',
          label: 'Câu 6c — Gradient ∂L/∂W⁽¹⁾₂₂',
          prompt: String.raw`Tính phần tử $\frac{\partial L}{\partial W^{(1)}_{22}}$ (hàng 2, cột 2 của $W^{(1)}$).`,
          checkType: 'number',
          expectedValue: 0.10125,
          alternateValues: [0.2025],
          tolerance: 0.005,
          unitOrFormatHint: '0.10125 (1/2 MSE) hoặc 0.2025 (MSE thường)',
          formulaHint: String.raw`$\frac{\partial L}{\partial W^{(1)}_{22}} = \delta_2^{(1)} x_2$`,
          stepByStepSolution: String.raw`- **Với $L = \frac{1}{2}(\hat{y}-y)^2$:** $\delta_2^{(1)} x_2 = 0.2025 \times 0.5 = 0.10125$.
- **Với $L = (\hat{y}-y)^2$:** $0.405 \times 0.5 = 0.2025$.`,
        },
        {
          id: 'm09-hw6-d-w21',
          label: 'Câu 6d — Cập nhật W⁽²⁾₁ mới',
          prompt: String.raw`Với $\eta = 0.1$, tính giá trị mới của $W^{(2)}_1$.`,
          checkType: 'number',
          expectedValue: 0.43375,
          alternateValues: [0.4675],
          tolerance: 0.002,
          unitOrFormatHint: '0.43375 (1/2 MSE) hoặc 0.4675 (MSE thường)',
          formulaHint: String.raw`$\theta_{\text{new}} = \theta_{\text{old}} - \eta \nabla_\theta L$`,
          stepByStepSolution: String.raw`Áp dụng $\theta_{\text{new}} = \theta - 0.1 \nabla_\theta L$:

**Theo $L = \frac{1}{2}(\hat{y}-y)^2$:**
- $W^{(2)}_{\text{new}} = [0.4, -0.3] - 0.1[-0.3375, -0.16875] = [0.43375, -0.283125]$
- $b^{(2)}_{\text{new}} = 0.2 - 0.1(-0.675) = 0.2675$
- $W^{(1)}_{\text{new}} = \begin{bmatrix} 0.5 - 0.1(-0.27) & -0.2 - 0.1(-0.135) \\ 0.3 - 0.1(0.2025) & 0.1 - 0.1(0.10125) \end{bmatrix} = \begin{bmatrix} 0.527 & -0.1865 \\ 0.27975 & 0.089875 \end{bmatrix}$
- $b^{(1)}_{\text{new}} = \begin{bmatrix} 0.1 - 0.1(-0.27) \\ -0.1 - 0.1(0.2025) \end{bmatrix} = \begin{bmatrix} 0.127 \\ -0.12025 \end{bmatrix}$

**Theo $L = (\hat{y}-y)^2$:**
- $W^{(2)}_{\text{new}} = [0.4675, -0.26625]$, $b^{(2)}_{\text{new}} = 0.335$
- $W^{(1)}_{\text{new}} = \begin{bmatrix} 0.554 & -0.173 \\ 0.2595 & 0.07975 \end{bmatrix}$, $b^{(1)}_{\text{new}} = \begin{bmatrix} 0.154 \\ -0.1405 \end{bmatrix}$`,
        },
        {
          id: 'm09-hw6-d-b2',
          label: 'Câu 6d — Cập nhật b⁽²⁾ mới',
          prompt: String.raw`Với $\eta = 0.1$, tính giá trị mới của $b^{(2)}$.`,
          checkType: 'number',
          expectedValue: 0.2675,
          alternateValues: [0.335],
          tolerance: 0.002,
          unitOrFormatHint: '0.2675 (1/2 MSE) hoặc 0.335 (MSE thường)',
          formulaHint: String.raw`$b^{(2)}_{\text{new}} = b^{(2)} - \eta \frac{\partial L}{\partial b^{(2)}}$`,
          stepByStepSolution: String.raw`- **Theo $L = \frac{1}{2}(\hat{y}-y)^2$:** $b^{(2)}_{\text{new}} = 0.2 - 0.1(-0.675) = 0.2675$.
- **Theo $L = (\hat{y}-y)^2$:** $b^{(2)}_{\text{new}} = 0.2 - 0.1(-1.35) = 0.335$.`,
        },
        {
          id: 'm09-hw6-d-w111',
          label: 'Câu 6d — Cập nhật W⁽¹⁾₁₁ mới',
          prompt: String.raw`Với $\eta = 0.1$, tính giá trị mới của $W^{(1)}_{11}$.`,
          checkType: 'number',
          expectedValue: 0.527,
          alternateValues: [0.554],
          tolerance: 0.002,
          unitOrFormatHint: '0.527 (1/2 MSE) hoặc 0.554 (MSE thường)',
          formulaHint: String.raw`$W^{(1)}_{11,\text{new}} = W^{(1)}_{11} - \eta \frac{\partial L}{\partial W^{(1)}_{11}}$`,
          stepByStepSolution: String.raw`- **Theo $L = \frac{1}{2}(\hat{y}-y)^2$:** $W^{(1)}_{11,\text{new}} = 0.5 - 0.1(-0.27) = 0.527$.
- **Theo $L = (\hat{y}-y)^2$:** $W^{(1)}_{11,\text{new}} = 0.5 - 0.1(-0.54) = 0.554$.
*(Kiểm tra nhanh: nếu chạy lại forward pass với bộ trọng số mới, $\hat{y}$ tăng từ $0.325$ lên gần $y = 1$ hơn, chứng tỏ loss đã giảm!)*`,
        },
      ],
    },
  ],
};
