import { CourseModule } from '../../types/course';

export const module04: CourseModule = {
  id: 'm04',
  number: 5,
  part: 'classical',
  title: 'Học Bayes & Mô Hình Phân Lớp Naive Bayes',
  englishTitle: 'Bayesian Learning & Naïve Bayes',
  subtitle:
    'Suy luận xác suất Bayes, MLE vs MAP, Beta–Bernoulli, Gaussian Naive Bayes cho biến liên tục, chứng minh Ridge = Gaussian Prior & Lý thuyết Quyết định Bayes.',
  estimatedMinutes: 95,
  prerequisites: ['m00', 'm01', 'm13'],
  pdfResources: [
    {
      title: 'Slide 2026: Bayesian Learning',
      filename: 'BayesianLearning.pdf',
      type: 'slide',
      pageCount: 30,
    },
    {
      title: 'Slide 2026: Naïve Bayes Model',
      filename: 'NaiveBayes.pdf',
      type: 'slide',
      pageCount: 38,
    },
    {
      title: 'Slide gốc: Chapter 3 - Bayesian Learning',
      filename: 'Chapter 3 - Bayesian Learning.pdf',
      type: 'slide',
      pageCount: 40,
    },
    {
      title: 'Bài tập: Bayesian Learning',
      filename: 'BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'linear-prediction',
      title: 'Dự Đoán Tuyến Tính & Hai Góc Nhìn Tối Ưu',
      englishTerms: ['Linear Prediction', 'Least Squares', 'Optimization Approach', 'Probabilistic Approach'],
      slidePages: '3–10',
      whyItMatters:
        'Nhiều hiện tượng thực tế (dự báo nhu cầu điện năng, tỉ lệ sinh theo mức độ nghèo, chức năng phổi trẻ em) có thể xấp xỉ tốt bằng mô hình tuyến tính. Hồi quy tuyến tính vừa giải được bằng đại số giải tích, vừa là viên gạch nền tảng để hiểu cầu nối giữa tối ưu hóa hàm mất mát và suy luận xác suất Bayes.',
      intuition:
        'Hãy hình dung bạn dự đoán lượng điện tiêu thụ của một tòa nhà dựa vào tốc độ gió và số người bên trong: mỗi yếu tố được gắn một trọng số biểu thị mức đóng góp, rồi cộng lại thành dự đoán tổng. Để tìm bộ trọng số tốt nhất, ta có thể nhìn theo hai cách: (1) tối thiểu hóa tổng bình phương sai số hình học, hoặc (2) giả sử nhiễu tuân theo phân phối chuẩn và cực đại hóa xác suất xảy ra dữ liệu.',
      mathContent: String.raw`Với mẫu dữ liệu thứ $i$ có vector đặc trưng $\mathbf{x}_i = (x_{i1}, x_{i2}, \dots, x_{id})^\top$ và vector tham số $\boldsymbol{\theta} = (\theta_1, \dots, \theta_d)^\top$, mô hình tuyến tính dự đoán:

$$\hat{y}_i = \sum_{j=1}^{d} x_{ij}\theta_j$$

Viết gọn dưới dạng ma trận cho toàn bộ $N$ mẫu ($X \in \mathbb{R}^{N \times d}$, $\mathbf{y} \in \mathbb{R}^N$):

$$\hat{\mathbf{y}} = X\boldsymbol{\theta}$$

**Ví dụ trong bài giảng (Nhu cầu năng lượng tòa nhà):**
| Tốc độ gió ($x_1$) | Số người ($x_2$) | Nhu cầu năng lượng ($y$) |
| :--- | :--- | :--- |
| 100 | 2 | 5 |
| 50 | 42 | 25 |
| 45 | 31 | 22 |
| 60 | 35 | 18 |

**Hai hướng tiếp cận tìm $\boldsymbol{\theta}$:**
- **Hướng tối ưu hóa (Least Squares):** Cực tiểu hóa tổng bình phương phần dư $J(\boldsymbol{\theta}) = (\mathbf{y} - \hat{\mathbf{y}})^\top(\mathbf{y} - \hat{\mathbf{y}}) = \|\mathbf{y} - X\boldsymbol{\theta}\|_2^2$, cho nghiệm giải tích $\hat{\boldsymbol{\theta}}_{\text{OLS}} = (X^\top X)^{-1}X^\top \mathbf{y}$ (khi $X^\top X$ khả nghịch).
- **Hướng xác suất (Probabilistic Approach):** Mô hình hóa nhiễu $\epsilon_i \sim \mathcal{N}(0, \sigma^2)$ sao cho $y_i = \mathbf{x}_i^\top\boldsymbol{\theta} + \epsilon_i$, từ đó dẫn tự nhiên tới ước lượng MLE (tương đương OLS) và MAP (tương đương Ridge Regression).`,
      formulas: [
        {
          label: 'Mô hình tuyến tính (dạng ma trận)',
          latex: String.raw`\hat{\mathbf{y}} = X\boldsymbol{\theta}, \quad \hat{y}_i = \sum_{j=1}^d x_{ij}\theta_j`,
          meaning: String.raw`Tổ hợp tuyến tính các đặc trưng đầu vào qua vector trọng số $\boldsymbol{\theta}$.`,
        },
        {
          label: 'Hàm mục tiêu Bình phương tối thiểu',
          latex: String.raw`J(\boldsymbol{\theta}) = (\mathbf{y} - \hat{\mathbf{y}})^\top(\mathbf{y} - \hat{\mathbf{y}})`,
          meaning: 'Tổng bình phương sai lệch giữa nhãn thực tế và giá trị dự đoán.',
        },
      ],
      keyTakeaways: [
        'Hồi quy tuyến tính vừa đóng vai trò mô hình độc lập vừa là khối thành phần trong các hệ thống lớn hơn (như tầng tuyến tính của mạng nơ-ron).',
        'Bài toán bình phương tối thiểu tuyến tính là hàm lồi và có thể giải chính xác bằng giải tích.',
        'Cách tiếp cận tối ưu hóa (OLS) và cách tiếp cận xác suất (MLE với nhiễu Gauss) cho cùng một nghiệm khi không có prior.',
      ],
      commonPitfalls: [
        String.raw`Quên thêm cột toàn số $1$ (bias / hệ số tự do $\theta_0$) vào ma trận $X$ khiến đường hồi quy bị ép đi qua gốc tọa độ.`,
        String.raw`Nhầm lẫn $X^\top X$ luôn khả nghịch: khi các cột đa cộng tuyến hoặc $d > N$, ma trận suy biến và cần regularization (Ridge) tương ứng với Gaussian prior.`,
      ],
    },
    {
      id: 'bayes-theorem',
      title: 'Định Lý Bayes & Nghịch Lý Tỉ Lệ Nền (Base-Rate Fallacy)',
      englishTerms: ['Bayes Theorem', 'Prior', 'Likelihood', 'Posterior', 'Base-Rate Fallacy'],
      slidePages: '11–28',
      whyItMatters: String.raw`Học Bayes thao tác trực tiếp trên xác suất để cập nhật niềm tin mỗi khi có dữ liệu mới, kết hợp tri thức tiên nghiệm (prior) với bằng chứng thực nghiệm. Trong y khoa, bảo mật hay phát hiện gian lận, bỏ qua xác suất nền $P(h)$ sẽ dẫn tới kết luận sai lầm nghiêm trọng dù bộ kiểm tra có độ nhạy rất cao.`,
      intuition: String.raw`Giả sử một căn bệnh hiếm chỉ ảnh hưởng 0.8% dân số, và xét nghiệm có độ nhạy 98%, độ đặc hiệu 97%. Nghe 98% tưởng như hễ dương tính là chắc chắn mắc bệnh, nhưng hãy tưởng tượng 1,000 người: chỉ 8 người bệnh thật (gần như cả 8 đều dương tính), còn trong 992 người khỏe mạnh có tới 3% ($\approx 30$ người) bị dương tính giả! Số ca dương tính giả áp đảo số ca dương tính thật, nên xác suất mắc bệnh thật khi dương tính vẫn thấp.`,
      mathContent: String.raw`Định lý Bayes cho xác suất hậu nghiệm của giả thuyết $h \in H$ khi quan sát tập dữ liệu $D$:

$$P(h|D) = \frac{P(D|h)P(h)}{P(D)}$$

- **$P(h)$ (Prior):** Xác suất tiên nghiệm của giả thuyết $h$ trước khi thấy dữ liệu.
- **$P(D|h)$ (Likelihood):** Khả năng quan sát được dữ liệu $D$ nếu giả thuyết $h$ đúng.
- **$P(D)$ (Evidence / Marginal Likelihood):** Xác suất biên của dữ liệu $D$, đóng vai trò hằng số chuẩn hóa $P(D) = \sum_{h' \in H} P(D|h')P(h')$.
- **$P(h|D)$ (Posterior):** Xác suất hậu nghiệm của $h$ sau khi đã cập nhật theo dữ liệu $D$.

**Bốn đặc trưng cốt lõi của Học Bayes:**
1. Mỗi ví dụ huấn luyện có thể tăng hoặc giảm dần xác suất của một giả thuyết.
2. Cho phép kết hợp tri thức tiên nghiệm với dữ liệu quan sát được.
3. Chấp nhận các giả thuyết mang tính xác suất thay vì chỉ Đúng/Sai tuyệt đối.
4. Có thể phân loại mẫu mới bằng cách kết hợp nhiều giả thuyết theo trọng số xác suất hậu nghiệm.

**Ví dụ Chẩn đoán Ung thư trong Slide (trang 18–28):**
- Tỉ lệ bệnh nền: $P(\text{cancer}) = 0.008 \implies P(\neg\text{cancer}) = 0.992$.
- Độ nhạy: $P(\oplus|\text{cancer}) = 0.98$.
- Độ đặc hiệu: $P(\ominus|\neg\text{cancer}) = 0.97 \implies P(\oplus|\neg\text{cancer}) = 1 - 0.97 = 0.03$.
- So sánh tử số chưa chuẩn hóa:
  - $P(\oplus|\text{cancer})P(\text{cancer}) = 0.98 \times 0.008 = 0.00784 \approx 0.0078$
  - $P(\oplus|\neg\text{cancer})P(\neg\text{cancer}) = 0.03 \times 0.992 = 0.02976 \approx 0.0298$
- Kết luận MAP: Vì $0.0298 > 0.0078$, $h_{\text{MAP}} = \neg\text{cancer}$ (và xác suất hậu nghiệm chính xác $P(\text{cancer}|\oplus) = \frac{0.00784}{0.00784 + 0.02976} \approx 20.85\%$).`,
      formulas: [
        {
          label: 'Định lý Bayes',
          latex: String.raw`P(h|D) = \frac{P(D|h)P(h)}{P(D)}`,
          meaning: String.raw`Hậu nghiệm tỉ lệ thuận với tích của Likelihood và Prior.`,
        },
        {
          label: 'Công thức Xác suất Toàn phần cho Bằng chứng',
          latex: String.raw`P(T^+) = P(T^+|D)P(D) + P(T^+|D^c)P(D^c)`,
          meaning: String.raw`Tổng xác suất dương tính thật và dương tính giả trong quần thể.`,
        },
      ],
      keyTakeaways: [
        'Bất kỳ bài toán cập nhật xác suất nào cũng quy về tính tích Likelihood × Prior rồi chuẩn hóa theo P(D).',
        'Khi bệnh hiếm (P(D) rất nhỏ), nhóm không bệnh P(D^c) rất lớn nên chỉ một tỉ lệ dương tính giả nhỏ cũng tạo ra nhiều báo động giả.',
        'Độ nhạy cao P(T^+|D) không đồng nghĩa với xác suất mắc bệnh sau xét nghiệm P(D|T^+) cao.',
      ],
      commonPitfalls: [
        String.raw`Đánh đồng $P(T^+|D)$ (độ nhạy) với $P(D|T^+)$ (giá trị tiên đoán dương): đây là lỗi đảo ngược xác suất có điều kiện (Prosecutor's Fallacy).`,
        String.raw`Quên tính $P(T^+|D^c) = 1 - \text{Độ đặc hiệu}$ khi lấy nhầm trực tiếp độ đặc hiệu $P(T^-|D^c)$ thay vào công thức $P(T^+)$.`,
      ],
    },
    {
      id: 'mle-vs-map',
      title: 'MLE vs MAP & Mô Hình Liên Hợp Beta–Bernoulli',
      englishTerms: ['Maximum Likelihood (MLE)', 'Maximum A Posteriori (MAP)', 'Beta Distribution', 'Conjugate Prior'],
      slidePages: 'BayesianLearning.pdf p.11–26 & Chapter 3 p.16–17',
      whyItMatters:
        'Khi cỡ mẫu còn ít (ví dụ tung đồng xu 10 lần được 7 ngửa), MLE dễ bị thái quá theo biến động ngẫu nhiên của dữ liệu. MAP dùng prior để điều tiết ước lượng, và họ phân phối Beta–Bernoulli giúp việc cập nhật hậu nghiệm chỉ là phép cộng đếm cực kỳ gọn nhẹ.',
      intuition:
        'Nếu một đồng xu mới tinh bạn chỉ tung 3 lần và ra cả 3 mặt ngửa, MLE khẳng định xác suất ra ngửa là 100% — điều rất phi lý. MAP giống như người thận trọng mang sẵn kinh nghiệm "đồng xu thường gần 50/50" (prior Beta) dưới dạng các lần tung ảo: prior đóng góp thêm số lần ngửa và sấp ảo để làm dịu kết luận khi dữ liệu thật còn ít, nhưng khi bạn tung tới 10,000 lần thì tiếng nói của dữ liệu thật sẽ áp đảo hoàn toàn prior.',
      mathContent: String.raw`Hai nguyên lý ước lượng điểm phổ biến nhất trong học Bayes:
- **Maximum A Posteriori (MAP):** Chọn giả thuyết cực đại hóa xác suất hậu nghiệm:

$$h_{\text{MAP}} = \arg\max_{h \in H} P(h|D) = \arg\max_{h \in H} \frac{P(D|h)P(h)}{P(D)} = \arg\max_{h \in H} P(D|h)P(h)$$

  (bỏ $P(D)$ ở mẫu số vì $P(D)$ không phụ thuộc vào $h$).
- **Maximum Likelihood (MLE / ML):** Khi prior $P(h)$ phân bố **đều (uniform)** trên không gian $H$, mọi $P(h)$ bằng nhau nên ta chỉ cần cực đại hóa likelihood:

$$h_{\text{ML}} = \arg\max_{h \in H} P(D|h)$$

**Trường hợp Beta–Bernoulli (Tung đồng xu $N$ lần, thu được $k$ Ngửa, $N-k$ Sấp):**
- Likelihood Bernoulli: $P(D|p) \propto p^k (1-p)^{N-k}$.
- Prior liên hợp $\text{Beta}(\alpha, \beta)$: $P(p) \propto p^{\alpha - 1}(1-p)^{\beta - 1}$ với $\alpha, \beta > 0$.
- Nhân lại ta thu được hậu nghiệm vẫn là phân phối Beta:

$$p|D \sim \text{Beta}(k + \alpha,\ N - k + \beta)$$

Từ phân phối hậu nghiệm này, ba đại lượng đặc trưng cho kết quả khác nhau:
- **$\hat{p}_{\text{MLE}}$:** $\dfrac{k}{N}$ (cực đại hóa likelihood, tương đương $\text{Beta}(1, 1)$ đều).
- **$\hat{p}_{\text{MAP}}$ (mode của hậu nghiệm, với $\alpha,\beta > 1$):** $\dfrac{k + \alpha - 1}{N + \alpha + \beta - 2}$ (lấy đạo hàm $\log P(p|D)$ theo $p$ bằng $0$; kiểm tra đạo hàm cấp hai $\frac{d^2 l}{dp^2} = -\frac{k}{p^2} - \frac{N-k}{(1-p)^2} < 0$ khẳng định cực đại — BayesianLearning.pdf p.17–21).
- **Kỳ vọng hậu nghiệm $E[p|D]$ (Posterior Mean):** $\dfrac{k + \alpha}{N + \alpha + \beta}$.

**Ví dụ tung đồng xu trên Slide (BayesianLearning.pdf p.18–22):**
Với $h = 7$ Ngửa, $t = 3$ Sấp ($N = 10$) và Prior liên hợp $\text{Beta}(2, 2)$: hậu nghiệm là $\text{Beta}(9, 5) \implies \hat{p}_{\text{MLE}} = 0.70$, $\hat{p}_{\text{MAP}} = \frac{9-1}{9+5-2} = \frac{8}{12} \approx 0.67$, còn $E[p|D] = \frac{9}{14} \approx 0.643$. Prior đóng vai trò như regularization (Non-informative/Uniform $\to$ MLE; Conjugate prior $\to$ hậu nghiệm cùng họ; Informative prior $\to$ mã hóa tri thức miền).`,
      formulas: [
        {
          label: 'Tiêu chuẩn MAP & MLE',
          latex: String.raw`h_{\text{MAP}} = \arg\max_{h} P(D|h)P(h), \quad h_{\text{ML}} = \arg\max_{h} P(D|h)`,
          meaning: 'MLE là trường hợp đặc biệt của MAP khi prior phân bố đều trên H.',
        },
        {
          label: 'Ước lượng Beta–Bernoulli',
          latex: String.raw`\hat{p}_{\text{MLE}} = \frac{k}{N}, \quad \hat{p}_{\text{MAP}} = \frac{k+\alpha-1}{N+\alpha+\beta-2}, \quad E[p|D] = \frac{k+\alpha}{N+\alpha+\beta}`,
          meaning: String.raw`Prior $\text{Beta}(\alpha,\beta)$ tương đương thêm $\alpha-1$ lần ngửa ảo cho mode MAP, hoặc $\alpha$ lần ngửa ảo cho kỳ vọng hậu nghiệm.`,
        },
      ],
      keyTakeaways: [
        'Bỏ P(D) khi tìm argmax không làm sai nghiệm MAP vì P(D) là hằng số đối với h.',
        'Beta là prior liên hợp (conjugate prior) của Bernoulli/Binomial: posterior cùng họ Beta với tham số cộng thêm k và N-k.',
        'Đừng nhầm công thức p_MAP (trừ 1 và trừ 2) với công thức kỳ vọng E[p|D] (không trừ).',
        'Khi N tiến ra vô cùng, ảnh hưởng của α và β trở nên không đáng kể nên MAP và E[p|D] đều hội tụ về MLE.',
      ],
      commonPitfalls: [
        String.raw`Nhầm $\hat{p}_{\text{MAP}} = \frac{k+\alpha}{N+\alpha+\beta}$: đây là kỳ vọng hậu nghiệm $E[p|D]$, không phải mode $\hat{p}_{\text{MAP}}$!`,
        String.raw`Quên điều kiện $\alpha + k > 1$ và $\beta + N - k > 1$ cho công thức mode nội miền $\frac{k+\alpha-1}{N+\alpha+\beta-2}$.`,
      ],
    },
    {
      id: 'ridge-as-map',
      title: 'Hồi Quy Ridge Như Ước Lượng MAP với Gaussian Prior',
      englishTerms: ['Ridge Regression', 'L2 Regularization', 'Gaussian Prior', 'Log-Posterior'],
      slidePages: '10 (kết hợp Bài tập Câu 5)',
      whyItMatters: String.raw`Tại sao thêm thành phần phạt bình phương trọng số $\lambda\|\mathbf{w}\|_2^2$ lại chống overfitting hiệu quả? Góc nhìn Bayes giải mã hoàn toàn bí ẩn này: Ridge Regression không phải mẹo tùy hứng, mà chính xác là ước lượng MAP khi ta tin rằng các trọng số nhỏ quanh $0$ hợp lý hơn các trọng số khổng lồ.`,
      intuition: String.raw`Trong hồi quy, một trọng số lớn bất thường đồng nghĩa mô hình đang cố bẻ cong mặt phẳng để bám sát từng điểm nhiễu. Đặt Gaussian prior $\mathcal{N}(0, \tau^2)$ lên trọng số giống như buộc một sợi dây thun kéo nhẹ các trọng số về $0$: nếu dữ liệu nhiễu nhiều ($\sigma^2$ lớn) hoặc niềm tin tiên nghiệm chặt ($\tau^2$ nhỏ), lực kéo $\lambda = \sigma^2/\tau^2$ càng mạnh.`,
      mathContent: String.raw`Xét bài toán hồi quy tuyến tính trên tập $D = \{(\mathbf{x}_i, y_i)\}_{i=1}^N$ với mô hình $y_i = \mathbf{w}^\top \mathbf{x}_i + \epsilon_i$, nhiễu i.i.d. $\epsilon_i \sim \mathcal{N}(0, \sigma^2)$ và prior trên trọng số $\mathbf{w} \sim \mathcal{N}(\mathbf{0}, \tau^2 I)$ (hay trường hợp 1 chiều $w \sim \mathcal{N}(0, \tau^2)$).

**Bước 1 — Viết Likelihood và Prior:**
$$P(D|\mathbf{w}) = \prod_{i=1}^N \frac{1}{\sqrt{2\pi\sigma^2}} \exp\!\left(-\frac{(y_i - \mathbf{w}^\top \mathbf{x}_i)^2}{2\sigma^2}\right)$$
$$P(\mathbf{w}) = \frac{1}{(2\pi\tau^2)^{d/2}} \exp\!\left(-\frac{\|\mathbf{w}\|_2^2}{2\tau^2}\right)$$

**Bước 2 — Lấy logarit hậu nghiệm $\log P(\mathbf{w}|D)$ (bỏ qua hằng số không chứa $\mathbf{w}$):**
$$\log P(\mathbf{w}|D) = \log P(D|\mathbf{w}) + \log P(\mathbf{w}) + \text{const} = -\frac{1}{2\sigma^2}\sum_{i=1}^N (y_i - \mathbf{w}^\top \mathbf{x}_i)^2 - \frac{1}{2\tau^2}\|\mathbf{w}\|_2^2 + \text{const}$$

**Bước 3 — Chuyển bài toán $\max_{\mathbf{w}} \log P(\mathbf{w}|D)$ thành $\min_{\mathbf{w}} L(\mathbf{w})$:**
Nhân biểu thức cần cực tiểu hóa $-\log P(\mathbf{w}|D)$ với $2\sigma^2 > 0$ (không làm thay đổi điểm cực trị $\arg\min$):

$$L(\mathbf{w}) = \sum_{i=1}^N (y_i - \mathbf{w}^\top \mathbf{x}_i)^2 + \frac{\sigma^2}{\tau^2}\|\mathbf{w}\|_2^2 = \sum_{i=1}^N (y_i - \mathbf{w}^\top \mathbf{x}_i)^2 + \lambda\|\mathbf{w}\|_2^2, \quad \lambda = \frac{\sigma^2}{\tau^2}$$

**Hệ quả khi $\tau^2 \to \infty$ (prior rất rộng / gần như không thông tin):**
Khi $\tau^2$ rất lớn, $\lambda = \frac{\sigma^2}{\tau^2} \to 0$, thành phần chính quy hóa L2 biến mất và nghiệm MAP hội tụ về nghiệm **MLE / OLS** thông thường.`,
      formulas: [
        {
          label: 'Log-posterior hồi quy tuyến tính Gaussian',
          latex: String.raw`\log P(\mathbf{w}|D) = -\frac{1}{2\sigma^2}\sum_{i=1}^N (y_i - \mathbf{w}^\top\mathbf{x}_i)^2 - \frac{1}{2\tau^2}\|\mathbf{w}\|^2 + \text{const}`,
          meaning: 'Tổng hai số hạng âm: sai số bình phương có trọng số 1/(2σ²) và độ lớn trọng số có trọng số 1/(2τ²).',
        },
        {
          label: 'Hệ số phạt Ridge từ Bayes',
          latex: String.raw`\lambda = \frac{\sigma^2}{\tau^2}`,
          meaning: String.raw`Tỉ số giữa phương sai nhiễu $\sigma^2$ và phương sai prior $\tau^2$.`,
        },
      ],
      keyTakeaways: [
        'Gaussian prior trên trọng số biến bài toán MAP thành Ridge Regression (chính quy hóa L2).',
        'Hệ số phạt λ = σ² / τ² tăng khi nhiễu dữ liệu σ² lớn hoặc khi prior ép chặt quanh 0 (τ² nhỏ).',
        'Laplace prior (thay vì Gaussian prior) sẽ dẫn tới Lasso Regression (L1) với cơ chế tương tự.',
      ],
      commonPitfalls: [
        String.raw`Nhầm dấu khi chuyển từ $\arg\max \log P(\mathbf{w}|D)$ sang $\arg\min L(\mathbf{w})$ hoặc quên nhân $2\sigma^2$ dẫn tới viết nhầm $\lambda = \frac{1}{2\tau^2}$.`,
        String.raw`Nghĩ $\tau^2 \to \infty$ làm $\lambda \to \infty$: thực tế $\tau^2$ nằm ở mẫu số của $\lambda = \sigma^2/\tau^2$, nên $\tau^2 \to \infty$ khiến $\lambda \to 0$.`,
      ],
    },
    {
      id: 'bayes-decision-optimal',
      title: 'Lý Thuyết Quyết Định Bayes & Bộ Phân Loại Tối Ưu Bayes',
      englishTerms: ['Bayesian Decision Theory', 'Expected Utility', 'Bayes Optimal Classifier'],
      slidePages: 'BayesianLearning.pdf p.6–7 & Chapter 3 p.29–31',
      whyItMatters: String.raw`Biết xác suất thôi chưa đủ: một hệ thống thông minh phải chọn được hành động mang lại lợi ích cao nhất (hoặc rủi ro thấp nhất). Hơn nữa, trong phân loại, việc chỉ tin vào một giả thuyết duy nhất $h_{\text{MAP}}$ có thể thua kém việc lấy ý kiến tập thể của toàn bộ các giả thuyết.`,
      intuition: String.raw`Hai bài học cốt lõi: (1) Nếu mang ô lúc trời nắng chỉ phiền nhẹ (-2 điểm), nhưng quên ô lúc trời mưa bị ướt sũng (-10 điểm), thì ngay cả khi xác suất mưa chỉ khoảng 50% bạn vẫn nên mang ô vì kỳ vọng lợi ích cao hơn. (2) Nếu chuyên gia giỏi nhất $h_1$ (độ tin cậy 40%) nói "Nên mua", còn hai chuyên gia $h_2, h_3$ (mỗi người 30%) cùng nói "Không mua", thì xác suất tập thể ủng hộ "Không mua" là $30\% + 30\% = 60\%$ — đánh bại 40% của $h_1$!`,
      mathContent: String.raw`**1. Lý thuyết Quyết định Bayes (Expected Utility):**
Khi hành động $a \in \mathcal{A}$ có hàm lợi ích $U(a, c)$ phụ thuộc vào trạng thái ẩn $c \in \mathcal{C}$ với phân phối hậu nghiệm $P(c|D)$:

$$EU(a|D) = \sum_{c \in \mathcal{C}} U(a, c)\, P(c|D), \qquad a^* = \arg\max_{a \in \mathcal{A}} EU(a|D)$$

**2. Bộ phân loại Tối ưu Bayes (Bayes Optimal Classifier):**
Thay vì hỏi "Giả thuyết $h$ nào tốt nhất?" ($h_{\text{MAP}}$), ta hỏi **"Nhãn lớp $c$ nào có xác suất đúng cao nhất cho mẫu mới $x$?"** bằng cách kết hợp mọi giả thuyết $h \in H$ theo trọng số hậu nghiệm $P(h|D)$:

$$c_{\text{opt}} = \arg\max_{c \in C} P(c|D) = \arg\max_{c \in C} \sum_{h \in H} P(c|h)\, P(h|D)$$

**Ví dụ kinh điển trong Slide (trang 30):**
- Không gian giả thuyết $H = \{h_1, h_2, h_3\}$ với $P(h_1|D) = 0.4$, $P(h_2|D) = 0.3$, $P(h_3|D) = 0.3$.
- Rõ ràng $h_{\text{MAP}} = h_1$ (có hậu nghiệm lớn nhất).
- Với mẫu mới $x$: $h_1$ phân loại là **$+$**, còn $h_2$ và $h_3$ đều phân loại là **$-$**.
- Xác suất kết hợp theo Bayes Optimal:
  - $P(+|D) = 1\cdot 0.4 + 0\cdot 0.3 + 0\cdot 0.3 = 0.4$
  - $P(-|D) = 0\cdot 0.4 + 1\cdot 0.3 + 1\cdot 0.3 = 0.6$
- Vậy Bayes Optimal Classifier chọn **$-$**, khác với dự đoán của $h_{\text{MAP}}$! Không có phương pháp phân loại nào sử dụng cùng tập giả thuyết và tri thức tiên nghiệm có thể đạt kỳ vọng sai số thấp hơn Bayes Optimal Classifier.`,
      formulas: [
        {
          label: 'Kỳ vọng Lợi ích (Expected Utility)',
          latex: String.raw`EU(a|D) = \sum_{c \in \mathcal{C}} U(a, c) P(c|D)`,
          meaning: 'Trung bình có trọng số hậu nghiệm của lợi ích cho hành động a.',
        },
        {
          label: 'Bayes Optimal Classifier',
          latex: String.raw`\arg\max_{c \in C} \sum_{h \in H} P(c|h)\, P(h|D)`,
          meaning: 'Tổng hợp dự đoán của mọi giả thuyết theo trọng số P(h|D).',
        },
      ],
      keyTakeaways: [
        'Hành động tối ưu tối đa hóa Expected Utility, không chỉ nhìn vào xác suất trạng thái lớn nhất mà bỏ qua bảng lợi ích/thiệt hại.',
        'Bayes Optimal Classifier có thể cho nhãn khác với h_MAP vì nó cộng xác suất của nhiều giả thuyết cùng đồng thuận.',
        'Về mặt lý thuyết, Bayes Optimal Classifier tối ưu hóa xác suất phân loại đúng trung bình trên mọi phân phối dữ liệu khớp prior.',
      ],
      commonPitfalls: [
        'Nhầm lẫn giữa tìm giả thuyết tốt nhất (h_MAP) và tìm nhãn lớp tốt nhất (Bayes Optimal Classifier).',
        'Quên rằng một sự kiện hiếm nhưng thiệt hại cực lớn (U âm sâu) có thể đảo ngược quyết định tối ưu.',
      ],
    },
    {
      id: 'naive-bayes',
      title: 'Bộ Phân Loại Naive Bayes & Làm Mượt Xác Suất',
      englishTerms: ['Naive Bayes Classifier', 'Conditional Independence', 'm-estimate', 'Laplace Smoothing'],
      slidePages: '32–40',
      whyItMatters: String.raw`Ước lượng trực tiếp phân phối đồng thời $P(a_1, a_2, \dots, a_n | c)$ đòi hỏi số mẫu tăng theo hàm mũ với số chiều $n$. Giả định "ngây thơ" (naive) giúp giảm độ phức tạp xuống tuyến tính, biến Naive Bayes thành thuật toán cực nhanh và hiệu quả đáng kinh ngạc cho lọc thư rác và phân loại văn bản.`,
      intuition:
        'Để nhận diện email rác, thay vì phải học xác suất xuất hiện đồng thời của mọi tổ hợp hàng nghìn từ vựng, Naive Bayes coi mỗi từ như một "nhân chứng độc lập" bỏ phiếu cho Spam hay Not Spam sau khi đã biết loại email. Dù giả định độc lập này không đúng hoàn toàn (như hai từ "FREE" và "WIN" hay đi cùng nhau), cuộc bỏ phiếu tổng hợp thường vẫn tìm ra đúng nhãn lớp chiến thắng.',
      mathContent: String.raw`Mỗi mẫu $x = \langle a_1, a_2, \dots, a_n \rangle$ cần gán nhãn $c \in C$. Theo quy tắc MAP:

$$c_{\text{MAP}} = \arg\max_{c \in C} P(c|a_1, \dots, a_n) = \arg\max_{c \in C} P(a_1, \dots, a_n|c)\, P(c)$$

**Giả định độc lập có điều kiện (Conditional Independence):** Khi biết lớp $c$, các thuộc tính $a_1, \dots, a_n$ độc lập nhau:

$$P(a_1, \dots, a_n|c) = \prod_{i=1}^n P(a_i|c) \implies c_{\text{NB}} = \arg\max_{c \in C} P(c)\prod_{i=1}^n P(a_i|c)$$

**Ước lượng xác suất và bẫy xác suất $0$ (Slide trang 37–38):**
Nếu đếm thuần túy $\hat{P}(a_i|c) = \frac{n_c}{n}$, chỉ cần một thuộc tính chưa từng xuất hiện cùng lớp $c$ ($n_c = 0$) sẽ làm cả tích xác suất bằng $0$! Giải pháp là dùng **ước lượng $m$-estimate**:

$$\hat{P}(a_i|c) = \frac{n_c + m p}{n + m}$$

- $n$: tổng số mẫu huấn luyện thuộc lớp $c$.
- $n_c$: số mẫu lớp $c$ mang giá trị thuộc tính $a_i$.
- $m$: kích thước mẫu tương đương (equivalent sample size).
- $p$: ước lượng tiên nghiệm, thường chọn $p = \frac{1}{k}$ với $k$ là số giá trị có thể của thuộc tính. Khi $m = k$ và $p = 1/k$, công thức trở thành **Laplace smoothing (add-1)**: $\frac{n_c + 1}{n + k}$.

**Phân loại văn bản (Slide trang 39–40):**
Giả sử mỗi từ có xác suất xuất hiện như nhau tại mọi vị trí trong văn bản:

$$c_{\text{NB}} = \arg\max_{c \in C} P(c) \prod_{i=1}^n P(w_i|c)$$

Trong lập trình thực tế, ta tối đa hóa $\log P(c) + \sum_{i=1}^n \log P(w_i|c)$ để tránh tràn số dưới (underflow) khi nhân nhiều xác suất nhỏ.`,
      formulas: [
        {
          label: 'Bộ phân loại Naive Bayes',
          latex: String.raw`c_{\text{NB}} = \arg\max_{c \in C} P(c) \prod_{i=1}^{n} P(a_i|c)`,
          meaning: 'Tích prior của lớp và các likelihood độc lập từng thuộc tính.',
        },
        {
          label: 'Ước lượng làm mượt m-estimate',
          latex: String.raw`\hat{P}(a_i|c) = \frac{n_c + m p}{n + m}, \quad p = \frac{1}{k}`,
          meaning: 'Tránh xác suất 0 khi thuộc tính chưa từng xuất hiện trong lớp c.',
        },
      ],
      keyTakeaways: [
        'Giả định độc lập có điều kiện cắt giảm số tham số cần học từ cấp số mũ O(k^n) xuống tuyến tính O(n·k·|C|).',
        'Luôn kiểm tra nguy cơ n_c = 0 và áp dụng m-estimate hoặc Laplace smoothing.',
        'Dù xác suất hậu nghiệm từ Naive Bayes có thể bị cực đoan hóa do bỏ qua tương quan giữa các đặc trưng, quyết định chọn lớp MAP vẫn thường rất chính xác.',
      ],
      commonPitfalls: [
        'Quên nhân thêm prior P(c) khi tính tử số cho mỗi lớp.',
        'Không tách mẫu số chuẩn hóa P(a_1, ..., a_n) = tổng các joint của tất cả các lớp khi đề yêu cầu tính chính xác xác suất hậu nghiệm P(c|x) thay vì chỉ chọn nhãn.',
      ],
    },
    {
      id: 'gaussian-naive-bayes',
      title: 'Naive Bayes Dưới Góc Nhìn Đồ Thị, Chẩn Đoán Tuần Tự & Gaussian Naive Bayes',
      englishTerms: [
        'Naive Bayes DAG',
        'Gaussian Naive Bayes',
        'Sample Mean & Unbiased Variance',
        'Sequential Evidence Update',
      ],
      slidePages: 'NaiveBayes.pdf p.3–38 & BayesianLearning.pdf p.27–30',
      whyItMatters: String.raw`Slide mới **NaiveBayes.pdf** mở rộng mô hình Naive Bayes từ biến rời rạc (đếm tần suất trên Play Tennis) sang **biến liên tục bằng phân phối chuẩn (Gaussian Naive Bayes)** và minh họa cách thêm bằng chứng mới (như chụp X-quang) có thể đảo ngược kết luận chẩn đoán y khoa.`,
      intuition: String.raw`Khi thuộc tính là giá trị đo liên tục như chiều cao, cân nặng hay nồng độ đường huyết, ta không thể lập bảng đếm từng con số lẻ! Gaussian Naive Bayes giải quyết bằng cách với mỗi lớp $c_k$, ta vẽ một đường cong hình chuông $\mathcal{N}(\mu_{c_k, d}, \sigma_{c_k, d}^2)$ đại diện cho phân bố đặc trưng $X_d$ trong lớp đó rồi đánh giá mật độ xác suất tại điểm cần kiểm tra.`,
      mathContent: String.raw`### 1. Biểu diễn Đồ thị & Logarit Cơ số 2 (NaiveBayes.pdf p.3–11)

Naive Bayes là trường hợp đặc biệt hình sao của Mạng Bayes với giả định $X_i \perp X_{-i} \mid C$:
$$P(C, X_1, \dots, X_D) = P(C)\prod_{i=1}^D P(X_i \mid C), \qquad \hat{c} = \arg\max_C \left[\log_2 P(C) + \sum_{i=1}^D \log_2 P(X_i \mid C)\right]$$

### 2. Chẩn đoán Y khoa Tuần tự (NaiveBayes.pdf p.12–16)

Với tiên nghiệm Ung thư phổi rất thấp $P(K=+) = 0.001, P(K=-) = 0.999$:
- **Lần 1 (chỉ có triệu chứng $\mathbf{x} = [B=+, P=+, C=-]$):**
  - $P(K=+ \mid \mathbf{x}) \propto 0.001 \times 0.8 \times 0.95 \times 0.3 = 0.000228$
  - $P(K=- \mid \mathbf{x}) \propto 0.999 \times 0.3 \times 0.2 \times 0.6 = 0.035964 \implies$ **Kết luận: Không ung thư.**
- **Lần 2 (bổ sung xét nghiệm X-Quang dương tính $X=+$ với $P(X=+|+)=0.999, P(X=+|-)=0.002$):**
  - $P(K=+ \mid \mathbf{x}) \propto 0.000228 \times 0.999 \approx 0.000228$
  - $P(K=- \mid \mathbf{x}) \propto 0.035964 \times 0.002 \approx 0.000072 \implies$ **Đảo ngược thành Có Ung thư!**

### 3. Gaussian Naive Bayes cho Đặc trưng Liên tục (NaiveBayes.pdf p.22–24)

Phân hoạch dữ liệu theo từng lớp $c_k$ ($N_k$ mẫu). Với mỗi đặc trưng liên tục $X_d$, giả sử $X_d \mid (C = c_k) \sim \mathcal{N}(\mu_{c_k, d}, \sigma_{c_k, d}^2)$:
$$p(x; \mu_{c_k, d}, \sigma_{c_k, d}^2) = \frac{1}{\sqrt{2\pi \sigma_{c_k, d}^2}} \exp\left(-\frac{(x - \mu_{c_k, d})^2}{2\sigma_{c_k, d}^2}\right)$$

Trong slide HCMUT, trung bình và **phương sai mẫu không chệch (chia $N_k - 1$)** được ước lượng trực tiếp cho từng cặp $(c_k, d)$:
$$\mu_{c_k, d} = \frac{1}{N_k}\sum_{i=1}^{N_k} x_d^{(i)}, \qquad \sigma_{c_k, d}^2 = \frac{1}{N_k - 1}\sum_{i=1}^{N_k} \left(x_d^{(i)} - \mu_{c_k, d}\right)^2$$

*(Lưu ý thực tế với dữ liệu rời rạc PlayTennis p.25–38: bảng No có Outlook=Overcast bằng $0/5 = 0.0$, nếu không làm mượt Laplace thì mọi mẫu Overcast đều bị nhân với $0$ ở lớp No!)*`,
      formulas: [
        {
          label: 'Mật độ Gaussian Naive Bayes',
          latex: String.raw`p(x; \mu_{c_k, d}, \sigma_{c_k, d}^2) = \frac{1}{\sqrt{2\pi\sigma_{c_k, d}^2}}\exp\!\left(-\frac{(x - \mu_{c_k, d})^2}{2\sigma_{c_k, d}^2}\right)`,
          meaning: String.raw`Đánh giá likelihood cho biến liên tục $X_d$ theo phân phối chuẩn riêng của lớp $c_k$.`,
        },
        {
          label: 'Ước lượng Tham số Gaussian NB (Slide p.24)',
          latex: String.raw`\mu_{c_k, d} = \frac{1}{N_k}\sum_{i=1}^{N_k} x_d^{(i)}, \qquad \sigma_{c_k, d}^2 = \frac{1}{N_k - 1}\sum_{i=1}^{N_k} (x_d^{(i)} - \mu_{c_k, d})^2`,
          meaning: String.raw`Dùng phương sai mẫu không chệch chia cho $N_k - 1$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Mỗi bằng chứng mới có độ đặc hiệu rất cao (như X-Ray) có thể đảo ngược hoàn toàn kết luận hậu nghiệm trước đó.`,
        String.raw`Gaussian Naive Bayes ước lượng cặp $(\mu_{c_k, d}, \sigma_{c_k, d}^2)$ độc lập cho từng lớp $c_k$ và từng chiều $d$, dùng mẫu số $N_k - 1$ theo quy ước slide HCMUT.`,
        String.raw`Bảng tần suất PlayTennis minh họa trực tiếp bẫy xác suất $0$ (Overcast | No = 0/5) và sự cần thiết của làm mượt.`,
      ],
      commonPitfalls: [
        String.raw`Quên lấy căn $\sqrt{2\pi\sigma^2}$ ở mẫu số (nhầm $\sigma^2$ với $\sigma$) khi thay số vào công thức mật độ Gauss.`,
        String.raw`Chia cho $N_k$ thay vì $N_k - 1$ khi làm bài tính tay theo đúng công thức phương sai mẫu trên slide NaiveBayes.pdf p.24.`,
      ],
    },
  ],
  homework: [
    {
      id: 'm04-hw1',
      title: 'Câu 1: Tính toán Bayes’ Rule cơ bản',
      sourcePdf: 'BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf',
      statement: String.raw`Giả sử một bác sĩ sử dụng một xét nghiệm để phát hiện bệnh hiếm gặp. Tỉ lệ mắc bệnh trong cộng đồng là $P(D) = 0.01$. Xét nghiệm có:
- Độ nhạy: $P(T^+|D) = 0.95$
- Độ đặc hiệu: $P(T^-|D^c) = 0.90$`,
      subQuestions: [
        {
          id: 'm04-hw1-a',
          label: 'a) Tính xác suất P(T+) (xác suất xét nghiệm dương tính)',
          prompt: String.raw`Tính $P(T^+)$ cho một người ngẫu nhiên trong cộng đồng.`,
          checkType: 'number',
          expectedValue: 0.1085,
          tolerance: 0.001,
          unitOrFormatHint: 'Số thập phân (ví dụ 0.1085)',
          formulaHint: String.raw`Áp dụng quy tắc xác suất toàn phần: $P(T^+) = P(T^+|D)P(D) + P(T^+|D^c)P(D^c)$, với $P(T^+|D^c) = 1 - P(T^-|D^c)$.`,
          stepByStepSolution: String.raw`Ta có:
- $P(D) = 0.01 \implies P(D^c) = 1 - 0.01 = 0.99$
- $P(T^+|D) = 0.95$
- $P(T^+|D^c) = 1 - P(T^-|D^c) = 1 - 0.90 = 0.10$

Áp dụng công thức xác suất toàn phần:
$$P(T^+) = 0.95 \times 0.01 + 0.10 \times 0.99 = 0.0095 + 0.099 = 0.1085$$`,
        },
        {
          id: 'm04-hw1-b',
          label: 'b) Tính P(D|T+) (xác suất mắc bệnh khi xét nghiệm dương tính)',
          prompt: String.raw`Một bệnh nhân có kết quả xét nghiệm dương tính. Tính $P(D|T^+)$.`,
          checkType: 'number',
          expectedValue: 0.08755760368663594,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (làm tròn 4 chữ số, ví dụ 0.0876)',
          formulaHint: String.raw`Định lý Bayes: $P(D|T^+) = \frac{P(T^+|D)P(D)}{P(T^+)}$.`,
          stepByStepSolution: String.raw`Áp dụng định lý Bayes:
$$P(D|T^+) = \frac{P(T^+|D)P(D)}{P(T^+)} = \frac{0.95 \times 0.01}{0.1085} = \frac{0.0095}{0.1085} \approx 0.0876 \ (8.76\%)$$`,
        },
        {
          id: 'm04-hw1-c',
          label: 'c) Giải thích vì sao P(D|T+) thấp dù độ nhạy cao',
          prompt: String.raw`Giải thích ngắn gọn tại sao $P(D|T^+) \approx 8.76\%$ lại rất thấp dù độ nhạy của xét nghiệm lên tới $95\%$.`,
          checkType: 'self_check',
          formulaHint: 'So sánh số lượng người không bệnh (99%) và số người có bệnh (1%) trong quần thể (nghịch lý tỉ lệ nền - Base-Rate Fallacy).',
          stepByStepSolution: String.raw`Đây là **nghịch lý tỉ lệ nền (Base-Rate Fallacy)**:
1. Tỉ lệ mắc bệnh trong cộng đồng rất hiếm ($P(D) = 1\%$), trong khi nhóm khỏe mạnh chiếm tới $99\%$.
2. Dù tỉ lệ dương tính giả là $10\%$ nghe có vẻ nhỏ, nhưng khi nhân với $99\%$ dân số không bệnh, nó tạo ra $0.10 \times 0.99 = 0.099$ ca dương tính giả — lớn gấp hơn $10$ lần lượng dương tính thật ($0.95 \times 0.01 = 0.0095$).
3. Vì vậy, phần lớn kết quả $T^+$ đến từ người khỏe mạnh bị báo động nhầm, kéo $P(D|T^+)$ xuống dưới $9\%$.`,
        },
      ],
    },
    {
      id: 'm04-hw2',
      title: 'Câu 2: So sánh MLE và MAP cho Bernoulli',
      sourcePdf: 'BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf',
      statement: String.raw`Một đồng xu được tung $N = 10$ lần, thu được $k = 7$ mặt ngửa ($H$) và $3$ mặt sấp ($T$). Xét tham số $p$ (xác suất ra mặt ngửa).`,
      subQuestions: [
        {
          id: 'm04-hw2-a',
          label: 'a) Tính ước lượng p̂_MLE',
          prompt: String.raw`Tính ước lượng hợp lý cực đại $\hat{p}_{\text{MLE}}$.`,
          checkType: 'number',
          expectedValue: 0.7,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân hoặc phân số',
          formulaHint: String.raw`$\hat{p}_{\text{MLE}} = \frac{k}{N}$.`,
          stepByStepSolution: String.raw`Hàm likelihood của $N=10$ phép thử Bernoulli độc lập với $k=7$ mặt ngửa là $L(p) = p^7(1-p)^3$. Đạo hàm $\log L(p)$ theo $p$ và cho bằng $0$:
$$\hat{p}_{\text{MLE}} = \frac{k}{N} = \frac{7}{10} = 0.7$$`,
        },
        {
          id: 'm04-hw2-b',
          label: 'b) Tính ước lượng p̂_MAP với prior Beta(2, 2)',
          prompt: String.raw`Giả sử sử dụng prior $\text{Beta}(\alpha = 2, \beta = 2)$. Tính ước lượng $\hat{p}_{\text{MAP}}$.`,
          checkType: 'number',
          expectedValue: 0.6666666666666666,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd 0.6667) hoặc phân số (2/3)',
          formulaHint: String.raw`Mode của hậu nghiệm $\text{Beta}(k+\alpha, N-k+\beta)$ là $\hat{p}_{\text{MAP}} = \frac{k+\alpha-1}{N+\alpha+\beta-2}$.`,
          stepByStepSolution: String.raw`Hậu nghiệm là $\text{Beta}(\alpha' = 7+2 = 9,\ \beta' = 3+2 = 5)$, nên $P(p|D) \propto p^{9-1}(1-p)^{5-1} = p^8(1-p)^4$.
Cực đại hóa biểu thức này cho mode (ước lượng MAP):
$$\hat{p}_{\text{MAP}} = \frac{k + \alpha - 1}{N + \alpha + \beta - 2} = \frac{7 + 2 - 1}{10 + 2 + 2 - 2} = \frac{8}{12} = \frac{2}{3} \approx 0.6667$$`,
        },
        {
          id: 'm04-hw2-c',
          label: 'c) Tính kỳ vọng hậu nghiệm E[p|D]',
          prompt: String.raw`Tính kỳ vọng hậu nghiệm $E[p|D]$ với prior $\text{Beta}(2, 2)$.`,
          checkType: 'number',
          expectedValue: 0.6428571428571429,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd 0.6429) hoặc phân số (9/14)',
          formulaHint: String.raw`Kỳ vọng của phân phối $\text{Beta}(\alpha', \beta')$ là $\frac{\alpha'}{\alpha' + \beta'} = \frac{k+\alpha}{N+\alpha+\beta}$.`,
          stepByStepSolution: String.raw`Vì hậu nghiệm là $p|D \sim \text{Beta}(9, 5)$, kỳ vọng hậu nghiệm bằng:
$$E[p|D] = \frac{\alpha'}{\alpha' + \beta'} = \frac{7 + 2}{10 + 2 + 2} = \frac{9}{14} \approx 0.6429$$`,
        },
        {
          id: 'm04-hw2-d',
          label: 'd) So sánh và giải thích sự khác biệt giữa MLE và MAP',
          prompt: String.raw`So sánh $\hat{p}_{\text{MLE}} = 0.7$ với $\hat{p}_{\text{MAP}} = 0.6667$ và giải thích nguyên nhân.`,
          checkType: 'self_check',
          formulaHint: 'Xem xét vị trí đỉnh của prior Beta(2,2) tại p = 0.5 và tác dụng kéo về trung tâm (regularization) khi cỡ mẫu nhỏ.',
          stepByStepSolution: String.raw`- **MLE ($\hat{p}_{\text{MLE}} = 0.7$)** chỉ tin hoàn toàn vào $10$ lần tung quan sát được, tương đương một prior đều không thiên vị.
- **MAP ($\hat{p}_{\text{MAP}} = 0.6667$)** kết hợp thêm prior $\text{Beta}(2,2)$ — phân phối có đỉnh đối xứng tại $0.5$ (tương đương cộng thêm $1$ lần ngửa ảo và $1$ lần sấp ảo vào công thức mode).
- Do đó, MAP kéo ước lượng từ $0.7$ lùi nhẹ về phía $0.5$ (còn $0.6667$), giúp tránh thái quá khi cỡ mẫu $N$ nhỏ. Khi $N \to \infty$, đóng góp của $(\alpha, \beta)$ không đáng kể nên $\hat{p}_{\text{MAP}} \to \hat{p}_{\text{MLE}}$.`,
        },
      ],
    },
    {
      id: 'm04-hw3',
      title: 'Câu 3: Dự đoán Bayes và Quyết định tối ưu',
      sourcePdf: 'BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf',
      statement: String.raw`Một hệ thống dự báo thời tiết có:
- $P(\text{Mưa}) = 0.3$, $P(\text{Nắng}) = 0.7$
- Dự báo "Mưa" có $P(\text{Dự báo mưa}|\text{Mưa}) = 0.8$, $P(\text{Dự báo mưa}|\text{Nắng}) = 0.1$

Bảng lợi ích (utility):
| Hành động | Mưa | Nắng |
| :--- | :--- | :--- |
| Mang ô | $+10$ | $-2$ |
| Không mang ô | $-10$ | $+5$ |`,
      subQuestions: [
        {
          id: 'm04-hw3-a',
          label: 'a) Tính P(Mưa | Dự báo mưa)',
          prompt: String.raw`Tính xác suất hậu nghiệm trời thực sự mưa khi hệ thống báo "Dự báo mưa".`,
          checkType: 'number',
          expectedValue: 0.7741935483870968,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.7742) hoặc phân số (24/31)',
          formulaHint: String.raw`Tính $P(\text{Dự báo mưa}) = 0.8 \times 0.3 + 0.1 \times 0.7$, sau đó áp dụng định lý Bayes.`,
          stepByStepSolution: String.raw`Tính xác suất nhận được tin "Dự báo mưa":
$$P(\text{Dự báo mưa}) = 0.8 \times 0.3 + 0.1 \times 0.7 = 0.24 + 0.07 = 0.31$$

Xác suất hậu nghiệm trời mưa:
$$P(\text{Mưa}|\text{Dự báo mưa}) = \frac{0.24}{0.31} = \frac{24}{31} \approx 0.7742$$
(Suy ra $P(\text{Nắng}|\text{Dự báo mưa}) = 1 - \frac{24}{31} = \frac{7}{31} \approx 0.2258$.)`,
        },
        {
          id: 'm04-hw3-b1',
          label: 'b1) Tính kỳ vọng lợi ích khi "Mang ô"',
          prompt: String.raw`Tính $EU(\text{Mang ô} \mid \text{Dự báo mưa})$.`,
          checkType: 'number',
          expectedValue: 7.290322580645162,
          tolerance: 0.02,
          unitOrFormatHint: 'Số thập phân (vd 7.2903) hoặc phân số (226/31)',
          formulaHint: String.raw`$EU(\text{Mang ô}) = 10 \cdot P(\text{Mưa}|\text{Dự báo mưa}) + (-2) \cdot P(\text{Nắng}|\text{Dự báo mưa})$.`,
          stepByStepSolution: String.raw`$$EU(\text{Mang ô}) = 10 \times \frac{24}{31} + (-2) \times \frac{7}{31} = \frac{240 - 14}{31} = \frac{226}{31} \approx 7.2903$$`,
        },
        {
          id: 'm04-hw3-b2',
          label: 'b2) Tính kỳ vọng lợi ích khi "Không mang ô"',
          prompt: String.raw`Tính $EU(\text{Không mang ô} \mid \text{Dự báo mưa})$.`,
          checkType: 'number',
          expectedValue: -6.612903225806452,
          tolerance: 0.02,
          unitOrFormatHint: 'Số âm thập phân (vd -6.6129) hoặc phân số (-205/31)',
          formulaHint: String.raw`$EU(\text{Không mang ô}) = (-10) \cdot P(\text{Mưa}|\text{Dự báo mưa}) + 5 \cdot P(\text{Nắng}|\text{Dự báo mưa})$.`,
          stepByStepSolution: String.raw`$$EU(\text{Không mang ô}) = (-10) \times \frac{24}{31} + 5 \times \frac{7}{31} = \frac{-240 + 35}{31} = -\frac{205}{31} \approx -6.6129$$`,
        },
        {
          id: 'm04-hw3-c',
          label: 'c) Quyết định tối ưu là gì?',
          prompt: 'Dựa trên kỳ vọng lợi ích vừa tính, quyết định tối ưu theo lý thuyết quyết định Bayes là gì?',
          checkType: 'self_check',
          formulaHint: 'So sánh EU(Mang ô) và EU(Không mang ô).',
          stepByStepSolution: String.raw`Quyết định tối ưu là **"Mang ô"** vì kỳ vọng lợi ích của việc mang ô ($+7.2903$) lớn hơn hẳn so với không mang ô ($-6.6129$).`,
        },
      ],
    },
    {
      id: 'm04-hw4',
      title: 'Câu 4: Naive Bayes Classifier',
      sourcePdf: 'BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf',
      statement: String.raw`Xét bài toán phân loại email Spam / Not Spam với hai từ khóa **"FREE"** và **"WIN"**:
- Prior: $P(\text{Spam}) = 0.4$, $P(\text{Not Spam}) = 0.6$
- Likelihood:
  - $P(\text{FREE}=1|\text{Spam}) = 0.7$, $P(\text{FREE}=1|\text{Not Spam}) = 0.1$
  - $P(\text{WIN}=1|\text{Spam}) = 0.6$, $P(\text{WIN}=1|\text{Not Spam}) = 0.05$`,
      subQuestions: [
        {
          id: 'm04-hw4-a',
          label: 'a) Tính P(Spam | FREE = 1, WIN = 1)',
          prompt: String.raw`Một email có cả hai từ **"FREE"** và **"WIN"**. Tính xác suất hậu nghiệm $P(\text{Spam}|\text{FREE}=1, \text{WIN}=1)$.`,
          checkType: 'number',
          expectedValue: 0.9824561403508771,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd 0.9825) hoặc phân số (56/57)',
          formulaHint: String.raw`Tính xác suất đồng thời $P(c, F=1, W=1) = P(c)P(F=1|c)P(W=1|c)$ cho cả hai lớp rồi chuẩn hóa.`,
          stepByStepSolution: String.raw`Theo giả định Naive Bayes, tính tử số chưa chuẩn hóa cho từng lớp:
- $P(\text{Spam}, \text{FREE}=1, \text{WIN}=1) = 0.4 \times 0.7 \times 0.6 = 0.168$
- $P(\text{Not Spam}, \text{FREE}=1, \text{WIN}=1) = 0.6 \times 0.1 \times 0.05 = 0.003$

Tổng bằng chứng $P(\text{FREE}=1, \text{WIN}=1) = 0.168 + 0.003 = 0.171$. Vậy:
$$P(\text{Spam}|\text{FREE}=1, \text{WIN}=1) = \frac{0.168}{0.171} = \frac{56}{57} \approx 0.9825 \ (98.25\%)$$`,
        },
        {
          id: 'm04-hw4-b',
          label: 'b) Phân loại email dựa trên quy tắc MAP',
          prompt: 'Dựa vào xác suất hậu nghiệm vừa tính, email này được gán nhãn nào (Spam hay Not Spam)?',
          checkType: 'text',
          expectedText: 'Spam',
          unitOrFormatHint: 'Nhập Spam hoặc Not Spam',
          formulaHint: String.raw`So sánh $P(\text{Spam}|x) \approx 0.9825$ với $P(\text{Not Spam}|x) \approx 0.0175$.`,
          stepByStepSolution: String.raw`Vì $P(\text{Spam}|\text{FREE}=1, \text{WIN}=1) = 0.9825 > P(\text{Not Spam}|\text{FREE}=1, \text{WIN}=1) = 0.0175$ (tương đương $0.168 > 0.003$), quy tắc MAP phân loại email này là **Spam**.`,
        },
        {
          id: 'm04-hw4-c',
          label: 'c) Giải thích giả định "naive" và ảnh hưởng của nó',
          prompt: 'Giải thích giả định "naive" (ngây thơ) trong bài toán này và ảnh hưởng thực tế của nó.',
          checkType: 'self_check',
          formulaHint: 'Xét sự độc lập có điều kiện giữa từ FREE và từ WIN khi đã biết nhãn lớp.',
          stepByStepSolution: String.raw`- **Giả định "naive":** Mô hình giả sử hai đặc trưng **"FREE"** và **"WIN"** độc lập có điều kiện với nhau khi đã biết nhãn lớp ($P(\text{FREE}, \text{WIN}|C) = P(\text{FREE}|C)P(\text{WIN}|C)$).
- **Ảnh hưởng tích cực:** Giảm mạnh số tham số cần ước lượng (chỉ cần ước lượng từng từ riêng lẻ thay vì mọi cặp/tổ hợp từ), giúp mô hình học nhanh và ít overfit khi ít dữ liệu.
- **Ảnh hưởng hạn chế:** Trong thực tế, các email quảng cáo/spam chứa **"FREE"** rất hay đi kèm **"WIN"** (tương quan dương). Việc nhân trực tiếp hai xác suất như thể chúng là hai bằng chứng độc lập khiến mô hình **đánh giá quá tự tin** (xác suất bị đẩy sát về $0$ hoặc $1$), tuy nhiên thứ hạng tương đối để ra quyết định phân loại MAP thường vẫn rất chính xác.`,
        },
      ],
    },
    {
      id: 'm04-hw5',
      title: 'Câu 5: Ridge Regression như MAP với Gaussian Prior',
      sourcePdf: 'BayesianLearning_HW_4fc87e4b7c045c945b8a0f2ad22012f4.pdf',
      statement: String.raw`Cho bài toán hồi quy tuyến tính với dữ liệu $(x_i, y_i)_{i=1}^N$, nhiễu Gauss $\epsilon \sim \mathcal{N}(0, \sigma^2)$, và prior trên trọng số: $w \sim \mathcal{N}(0, \tau^2)$.`,
      subQuestions: [
        {
          id: 'm04-hw5-a',
          label: 'a) Viết công thức log-posterior log P(w|D) (bỏ qua hằng số)',
          prompt: String.raw`Viết biểu thức $\log P(w|D)$ theo $x_i, y_i, w, \sigma^2, \tau^2$ (bỏ qua các hằng số không phụ thuộc vào $w$).`,
          checkType: 'self_check',
          formulaHint: String.raw`$\log P(w|D) = \sum_{i=1}^N \log P(y_i|x_i, w) + \log P(w) + \text{const}$, dùng mật độ phân phối chuẩn $\mathcal{N}(\mu, s^2)$.`,
          stepByStepSolution: String.raw`Ta có $y_i|x_i, w \sim \mathcal{N}(wx_i, \sigma^2)$ và $w \sim \mathcal{N}(0, \tau^2)$:
$$\log P(D|w) = \sum_{i=1}^N \log \left(\frac{1}{\sqrt{2\pi\sigma^2}}\exp\!\left(-\frac{(y_i - wx_i)^2}{2\sigma^2}\right)\right) = -\frac{1}{2\sigma^2}\sum_{i=1}^N (y_i - wx_i)^2 + \text{const}_1$$
$$\log P(w) = -\frac{1}{2\tau^2}\|w\|^2 + \text{const}_2$$

Cộng lại và bỏ qua hằng số:
$$\log P(w|D) = -\frac{1}{2\sigma^2}\sum_{i=1}^N (y_i - wx_i)^2 - \frac{1}{2\tau^2}\|w\|^2 + \text{const}$$`,
        },
        {
          id: 'm04-hw5-b',
          label: 'b) Chứng minh MAP tương đương cực tiểu hóa hàm mất mát Ridge',
          prompt: String.raw`Chứng minh rằng tìm $\hat{w}_{\text{MAP}} = \arg\max_w \log P(w|D)$ tương đương cực tiểu hóa $L(w) = \sum_{i=1}^N (y_i - wx_i)^2 + \lambda\|w\|^2$ với $\lambda = \frac{\sigma^2}{\tau^2}$.`,
          checkType: 'self_check',
          formulaHint: String.raw`Đổi dấu thành bài toán cực tiểu hóa rồi nhân hai vế với hằng số dương $2\sigma^2$.`,
          stepByStepSolution: String.raw`Cực đại hóa $\log P(w|D)$ tương đương với cực tiểu hóa $-\log P(w|D)$ (bỏ hằng số):
$$\hat{w}_{\text{MAP}} = \arg\min_w \left[\frac{1}{2\sigma^2}\sum_{i=1}^N (y_i - wx_i)^2 + \frac{1}{2\tau^2}\|w\|^2\right]$$

Nhân hàm mục tiêu với $2\sigma^2 > 0$ (không làm thay đổi nghiệm $\arg\min_w$):
$$L(w) = \sum_{i=1}^N (y_i - wx_i)^2 + \frac{\sigma^2}{\tau^2}\|w\|^2 = \sum_{i=1}^N (y_i - wx_i)^2 + \lambda\|w\|^2$$

Suy ra $\hat{w}_{\text{MAP}}$ chính là nghiệm của Ridge Regression với hệ số chính quy hóa $\lambda = \dfrac{\sigma^2}{\tau^2}$.`,
        },
        {
          id: 'm04-hw5-c',
          label: 'c) Điều gì xảy ra khi τ² rất lớn (prior rất rộng)?',
          prompt: String.raw`Nếu $\tau^2 \to \infty$ (prior rất rộng / phẳng), điều gì xảy ra với ước lượng MAP?`,
          checkType: 'self_check',
          formulaHint: String.raw`Khảo sát giới hạn của $\lambda = \frac{\sigma^2}{\tau^2}$ khi $\tau^2 \to \infty$.`,
          stepByStepSolution: String.raw`Khi $\tau^2$ rất lớn ($\tau^2 \to \infty$), ta có:
$$\lambda = \frac{\sigma^2}{\tau^2} \to 0$$
Lúc này, thành phần phạt $\lambda\|w\|^2$ tiến về $0$, prior phẳng dần (không còn ràng buộc trọng số về gần $0$), và ước lượng $\hat{w}_{\text{MAP}}$ tiến dần về nghiệm **MLE** (tức hồi quy bình phương tối thiểu thông thường OLS).`,
        },
      ],
    },
    {
      id: 'm04-hw6',
      title: 'Câu 6 (Bổ sung theo NaiveBayes.pdf): Tính Tay Gaussian Naive Bayes',
      isSupplemental: true,
      statement: String.raw`Cho bài toán phân loại nhị phân $C \in \{0, 1\}$ với 1 thuộc tính liên tục $X$ gồm $N = 6$ mẫu huấn luyện ($N_0 = 3, N_1 = 3 \implies P(C=0) = P(C=1) = 0.5$):
- Lớp $C = 0$: $X \in \{1, 2, 3\}$
- Lớp $C = 1$: $X \in \{4, 6, 8\}$

Áp dụng mô hình **Gaussian Naive Bayes** theo công thức trên slide **NaiveBayes.pdf** trang 23–24 để phân loại điểm mới $x = 4$.`,
      subQuestions: [
        {
          id: 'm04-hw6-a',
          label: 'a) Tính phương sai mẫu σ₁² của lớp C = 1',
          prompt: String.raw`Tính trung bình mẫu $\mu_1$ và phương sai mẫu không chệch $\sigma_1^2 = \frac{1}{N_1 - 1}\sum_{i=1}^{3}(x^{(i)} - \mu_1)^2$ của lớp $C = 1$. Nhập giá trị $\sigma_1^2$.`,
          checkType: 'number',
          expectedValue: 4,
          tolerance: 0.01,
          formulaHint: String.raw`$\mu_1 = \frac{4+6+8}{3} = 6$, sau đó chia tổng bình phương độ lệch cho $N_1 - 1 = 2$.`,
          stepByStepSolution: String.raw`- Trung bình mẫu lớp $C = 1$: $\mu_1 = \frac{4 + 6 + 8}{3} = 6$.
- Phương sai mẫu không chệch (chia $N_1 - 1 = 2$):
$$\sigma_1^2 = \frac{(4 - 6)^2 + (6 - 6)^2 + (8 - 6)^2}{3 - 1} = \frac{4 + 0 + 4}{2} = 4$$
(Tương tự cho lớp $C = 0$: $\mu_0 = 2$, $\sigma_0^2 = \frac{(1-2)^2 + 0 + (3-2)^2}{2} = 1$.)`,
        },
        {
          id: 'm04-hw6-b',
          label: 'b) Tính mật độ khả năng p(x = 4 | C = 1)',
          prompt: String.raw`Tính giá trị hàm mật độ Gauss $p(x = 4 \mid C = 1) = \frac{1}{\sqrt{2\pi\sigma_1^2}}\exp\left(-\frac{(4 - \mu_1)^2}{2\sigma_1^2}\right)$ (làm tròn 4 chữ số thập phân).`,
          checkType: 'number',
          expectedValue: 0.121,
          tolerance: 0.005,
          formulaHint: String.raw`Thay $\mu_1 = 6, \sigma_1^2 = 4 \implies \frac{1}{2\sqrt{2\pi}} e^{-0.5}$.`,
          stepByStepSolution: String.raw`Thay $\mu_1 = 6$ và $\sigma_1^2 = 4$ tại $x = 4$:
$$p(x=4 \mid C=1) = \frac{1}{\sqrt{2\pi \cdot 4}} \exp\left(-\frac{(4 - 6)^2}{2 \cdot 4}\right) = \frac{1}{2\sqrt{2\pi}} e^{-0.5} \approx 0.19947 \times 0.60653 \approx 0.1210$$`,
        },
        {
          id: 'm04-hw6-c',
          label: 'c) Tính xác suất hậu nghiệm P(C = 1 | x = 4)',
          prompt: String.raw`Biết $p(x = 4 \mid C = 0) = \frac{1}{\sqrt{2\pi}}e^{-2} \approx 0.0540$, hãy tính xác suất hậu nghiệm chuẩn hóa $P(C = 1 \mid x = 4)$ (làm tròn 4 chữ số thập phân).`,
          checkType: 'number',
          expectedValue: 0.6914,
          tolerance: 0.005,
          formulaHint: String.raw`Do $P(C=0) = P(C=1) = 0.5$, nên $P(C=1 \mid x=4) = \frac{p(x=4|C=1)}{p(x=4|C=1) + p(x=4|C=0)}$.`,
          stepByStepSolution: String.raw`Áp dụng định lý Bayes với $P(C=0) = P(C=1) = 0.5$:
$$P(C=1 \mid x=4) = \frac{0.5 \times 0.1210}{0.5 \times 0.1210 + 0.5 \times 0.0540} = \frac{0.1210}{0.1210 + 0.0540} \approx \frac{0.1210}{0.1750} \approx 0.6914$$
Vì $0.6914 > 0.5$, Gaussian Naive Bayes xếp điểm $x = 4$ vào lớp **$C = 1$**.`,
        },
      ],
    },
  ],
};
