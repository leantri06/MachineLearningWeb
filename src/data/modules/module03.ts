import { CourseModule } from '../../types/course';

export const module03: CourseModule = {
  id: 'm03',
  number: 3,
  part: 'classical',
  title: 'Học Kết Hợp (Ensemble Learning: Bagging & AdaBoost)',
  englishTitle: 'Ensemble Learning (Bagging & AdaBoost)',
  subtitle:
    'Bài giảng từ đầu đến chuyên sâu về Trí tuệ đám đông & phân phối Nhị thức, lấy mẫu Bootstrap & Out-of-Bag, Bagging & Random Forest giảm phương sai, và thuật toán AdaBoost.',
  estimatedMinutes: 85,
  prerequisites: ['m02'],
  pdfResources: [
    {
      title: 'Bài Tập: Ensemble Learning (HW)',
      filename: 'Ensemble_HW.pdf',
      type: 'homework',
      pageCount: 2,
    },
    {
      title: 'Slide Bổ Trợ: Ch04 - Regularization (Bagging tr. 28–29)',
      filename: 'Ch04-Regularization.pdf',
      type: 'slide',
      pageCount: 37,
    },
  ],
  sections: [
    {
      id: 'sec-wisdom-binomial',
      title: 'Trí Tuệ Đám Đông, Tính Đa Dạng & Phân Phối Nhị Thức',
      englishTerms: ['Wisdom of the Crowd', 'Majority Voting', 'Binomial Distribution', 'Condorcet Jury Theorem'],
      whyItMatters:
        'Một cây quyết định đơn lẻ rất nhạy cảm với dữ liệu huấn luyện: chỉ cần đổi vài mẫu, cấu trúc cây có thể thay đổi hoàn toàn (variance cao). Học kết hợp (Ensemble Learning) giải quyết vấn đề này bằng cách huấn luyện nhiều mô hình cơ sở (base learners / committee) rồi tổng hợp ý kiến, giúp tạo ra mô hình mạnh vượt trội cả về độ chính xác lẫn độ ổn định.',
      intuition:
        'Hãy nghĩ đến chương trình "Ai là triệu phú" với quyền trợ giúp **Hỏi ý kiến khán giả trường quay**: từng khán giả có thể chỉ đúng khoảng 60% số câu khó, nhưng khi hàng trăm người cùng bình chọn độc lập, đáp án đa số gần như luôn chính xác! Tuy nhiên, điều này chỉ đúng nếu đám đông vừa **tốt hơn đoán mò** ($p > 0.5$) vừa **độc lập/đa dạng** — nếu cả khán phòng cùng chép bài của một người, bình chọn tập thể chẳng hơn gì một người.',
      mathContent: String.raw`### 1. Bầu chọn đa số (Majority Voting) & Mô hình Nhị thức
Giả sử ta có một hệ thống gồm $T$ bộ phân loại nhị phân cơ sở (thường chọn $T$ lẻ để tránh hòa phiếu), mỗi bộ phân loại có xác suất đoán đúng độc lập là $p$.

Gọi $K$ là số bộ phân loại đoán đúng trên một mẫu kiểm tra. Khi các bộ phân loại mắc lỗi **độc lập nhau**, $K$ tuân theo phân phối Nhị thức $K \sim \text{Binomial}(T, p)$:

$$P(K = k) = \binom{T}{k} p^k (1 - p)^{T - k}$$

Hệ thống **Ensemble đoán đúng** khi có nhiều hơn một nửa số bộ đồng ý đúng, tức $K \ge m$ với $m = \lfloor T/2 \rfloor + 1 = \frac{T + 1}{2}$ (khi $T$ lẻ):

$$P_{\text{ensemble}} = \sum_{k = \frac{T+1}{2}}^{T} \binom{T}{k} p^k (1 - p)^{T - k}$$

### 2. Hai điều kiện sống còn: $p > 0.5$ và Tính Đa Dạng (Diversity)
Theo **Định lý Bồi thẩm đoàn Condorcet (Condorcet's Jury Theorem)** và Luật số lớn:
- **Nếu $p > 0.5$** (mỗi bộ tốt hơn tung đồng xu ngẫu nhiên) và lỗi đủ độc lập: khi $T \to \infty$, $P_{\text{ensemble}} \to \mathbf{1}$. Ví dụ với $p = 0.6$: $T=1 \implies 60\%$, $T=7 \implies 71.02\%$, $T=15 \implies 78.69\%$, $T=101 \implies 97.9\%$.
- **Nếu $p < 0.5$:** bầu chọn đa số sẽ khuếch đại sai lầm, khi $T \to \infty$, $P_{\text{ensemble}} \to \mathbf{0}$!
- **Nếu các bộ giống hệt nhau (không có diversity):** dù $T$ lớn đến mấy, xác suất đúng vẫn chỉ bằng đúng $p$.`,
      formulas: [
        {
          label: 'Xác suất đúng của Ensemble bầu chọn đa số',
          latex: String.raw`P_{\text{ens}}(T, p) = \sum_{k = \lceil T/2 \rceil}^{T} \binom{T}{k} p^k (1 - p)^{T - k}`,
          meaning: 'Áp dụng cho $T$ lẻ bộ phân loại độc lập có cùng độ chính xác cơ sở $p$.',
        },
        {
          label: 'Giới hạn tiệm cận (p > 0.5)',
          latex: String.raw`\lim_{T \to \infty} P_{\text{ens}}(T, p) = \begin{cases} 1 & \text{nếu } p > 0.5 \\ 0.5 & \text{nếu } p = 0.5 \\ 0 & \text{nếu } p < 0.5 \end{cases}`,
          meaning: 'Hiệu ứng khuếch đại trí tuệ đám đông chỉ hoạt động khi mô hình cơ sở vượt ngưỡng đoán ngẫu nhiên $0.5$.',
        },
      ],
      keyTakeaways: [
        String.raw`Bầu chọn đa số trên $T$ mô hình độc lập tuân theo phân phối Nhị thức $\text{Binomial}(T, p)$.`,
        'Hai trụ cột của mọi hệ thống Ensemble là: mô hình cơ sở phải tốt hơn ngẫu nhiên ($p > 0.5$) và các mô hình phải có tính đa dạng (diversity).',
        'Khi $p > 0.5$ và các mô hình độc lập, tăng $T$ sẽ đẩy xác suất đúng của Ensemble tiến dần về $1$.',
      ],
      commonPitfalls: [
        String.raw`Nhầm $k$ bắt đầu từ $\lfloor T/2 \rfloor$ thay vì $\lceil T/2 \rceil$: với $T=7$, đa số là từ $k=4$ đến $7$ (không phải từ $3$).`,
        'Nghĩ rằng cứ gộp 1000 mô hình giống hệt nhau (chỉ copy lại cùng một cây) là độ chính xác sẽ tăng: không có tính đa dạng thì sai số vẫn giữ nguyên.',
      ],
    },
    {
      id: 'sec-bootstrap-oob',
      title: 'Lấy Mẫu Bootstrap & Chứng Minh Out-Of-Bag (OOB)',
      englishTerms: ['Bootstrap Sampling', 'Sampling with Replacement', 'Out-of-Bag (OOB)'],
      slidePages: 'Ch04 tr. 28–29',
      whyItMatters:
        'Để tạo ra nhiều mô hình đa dạng từ chỉ một tập dữ liệu huấn luyện gốc $D$ kích thước $N$, ta không thể đưa nguyên vẹn $D$ cho tất cả các cây giống hệt nhau. Lấy mẫu Bootstrap là kỹ thuật tạo ra $M$ tập dữ liệu con khác nhau có cùng kích thước $N$, đồng thời tặng miễn phí một tập kiểm định tự nhiên gọi là Out-of-Bag (OOB).',
      intuition:
        String.raw`Hãy tưởng tượng một túi có $N$ viên bi đánh số. Bạn bốc ngẫu nhiên 1 viên, **ghi lại số rồi bỏ lại vào túi**, lặp lại đúng $N$ lần. Vì có bỏ lại (hoàn lại), một số viên bi sẽ được bốc 2–3 lần, trong khi một số viên bi khác không hề được bốc lần nào! Nhóm viên bi bị bỏ quên đó chính là tập **Out-of-Bag (OOB)**, chiếm xấp xỉ $36.8\%$ khi $N$ lớn.`,
      mathContent: String.raw`### 1. Quy trình Bootstrap Sampling
Từ tập dữ liệu gốc $X = \{x_1, x_2, \dots, x_N\}$ gồm $N$ mẫu:
- Mỗi lần tạo một tập bootstrap $X_{B_m}$ (với $m = 1, \dots, M$), ta rút ngẫu nhiên **có hoàn lại (with replacement)** đúng $N$ mẫu từ $X$.
- Do lấy mẫu có hoàn lại, các tập $X_{B_m}$ có cùng kích thước $N$ nhưng chứa các mẫu trùng lặp khác nhau, tạo ra sự đa dạng dữ liệu cho từng mô hình.

### 2. Chứng minh xác suất Out-Of-Bag (OOB)
Xét một mẫu cố định $x_i \in X$:
- Trong **1 lần rút** ngẫu nhiên từ $N$ mẫu, xác suất chọn đúng $x_i$ là $\frac{1}{N}$, nên xác suất **không** chọn $x_i$ là:

$$P(\text{không chọn } x_i \text{ trong 1 lần}) = 1 - \frac{1}{N}$$

- Vì thực hiện $N$ lần rút **độc lập** có hoàn lại, xác suất để $x_i$ **hoàn toàn không xuất hiện** trong tập bootstrap $X_{B_m}$ (tức rơi vào OOB) là:

$$P(x_i \notin X_{B_m}) = \left(1 - \frac{1}{N}\right)^N$$

- Khi $N \to \infty$, sử dụng giới hạn kinh điển $\lim_{N\to\infty}(1 - \frac{1}{N})^N = e^{-1}$:

$$\lim_{N \to \infty} \left(1 - \frac{1}{N}\right)^N = e^{-1} \approx \mathbf{0.3679} \approx 36.8\%$$

Như vậy, trung bình mỗi tập bootstrap chứa khoảng $1 - 36.8\% = \mathbf{63.2\%}$ số mẫu riêng biệt của tập gốc, và **$36.8\%$ mẫu còn lại là OOB** có thể dùng trực tiếp để ước lượng lỗi tổng quát hóa (OOB error) mà không cần tách thêm tập validation!`,
      formulas: [
        {
          label: 'Xác suất Out-of-Bag với N hữu hạn',
          latex: String.raw`P(\text{OOB}) = \left(1 - \frac{1}{N}\right)^N`,
          meaning: 'Ví dụ với $N=5$: $(1 - 1/5)^5 = 0.8^5 = 0.32768$.',
        },
        {
          label: 'Giới hạn Out-of-Bag khi N lớn',
          latex: String.raw`\lim_{N \to \infty} \left(1 - \frac{1}{N}\right)^N = e^{-1} \approx 0.3679`,
          meaning: String.raw`Khoảng $36.8\%$ dữ liệu nằm ngoài mỗi tập bootstrap và đóng vai trò tập kiểm định OOB.`,
        },
      ],
      keyTakeaways: [
        'Bootstrap sampling lấy mẫu có hoàn lại đúng $N$ lần từ tập gốc $N$ phần tử.',
        String.raw`Xác suất một mẫu không nằm trong tập bootstrap là $(1 - 1/N)^N$, tiệm cận $e^{-1} \approx 36.8\%$ khi $N \to \infty$.`,
        String.raw`Khoảng $63.2\%$ mẫu riêng biệt được dùng để huấn luyện mô hình $m$; $36.8\%$ mẫu OOB dùng để đánh giá chéo miễn phí.`,
      ],
      commonPitfalls: [
        'Thay thẳng $0.368$ vào bài toán có $N$ nhỏ (ví dụ $N=5$): cần tính chính xác $(1 - 1/5)^5 = 0.32768$, không dùng xấp xỉ $e^{-1}$.',
        'Nhầm rằng kích thước tập bootstrap nhỏ hơn $N$: mỗi tập bootstrap luôn có tổng số phần tử bằng đúng $N$ (tính cả các mẫu trùng lặp).',
      ],
    },
    {
      id: 'sec-bagging-rf',
      title: 'Bagging, Random Forest & Chứng Minh Giảm Phương Sai',
      englishTerms: ['Bagging (Bootstrap Aggregating)', 'Committee Prediction', 'Variance Reduction', 'Random Forest', 'Dropout'],
      slidePages: 'Ch04 tr. 28–34',
      whyItMatters:
        'Các cây quyết định sâu thường có Bias rất thấp (khớp được quy luật phức tạp) nhưng Variance rất cao (nhạy cảm với nhiễu). Bagging và Random Forest là kỹ thuật chính quy hóa (regularization) cực kỳ hiệu quả nhằm giữ nguyên Bias thấp trong khi triệt tiêu Variance bằng phép lấy trung bình.',
      intuition:
        'Nếu 5 kỹ sư độc lập cùng đo chiều dài một cây cầu, mỗi người có thể sai lệch ngẫu nhiên vài centimet (lúc thừa lúc thiếu), nhưng trung bình cộng 5 kết quả đo sẽ chính xác hơn từng người rất nhiều vì sai số ngẫu nhiên triệt tiêu lẫn nhau! Bagging làm điều tương tự với các mô hình học máy song song.',
      mathContent: String.raw`### 1. Cơ chế Bagging (Breiman, 1994)
Bagging (**B**ootstrap **Agg**regat**ing**) hoạt động theo 2 bước song song:
1. Tạo $M$ tập bootstrap $X_{B_1}, \dots, X_{B_M}$ và huấn luyện **độc lập, song song** $M$ mô hình $y_1(x), \dots, y_M(x)$ đến hội tụ.
2. Tổng hợp (Aggregate) kết quả trên mẫu mới $x$:
   - **Hồi quy (Regression):** lấy trung bình cộng (committee prediction):
     $$y_{\text{COM}}(x) = \frac{1}{M}\sum_{m=1}^{M} y_m(x)$$
   - **Phân lớp (Classification):** bầu chọn đa số hoặc lấy trung bình phân phối xác suất $\frac{1}{M}\sum_{m=1}^{M} p^{(m)}(y \mid x)$ (Slide Ch04 tr. 34).

### 2. Chứng minh Toán học Giảm Sai Số ($E_{\text{COM}} = \frac{1}{M}E_{\text{AV}}$)
Giả sử giá trị thực là $h(x)$ và mỗi mô hình $m$ có sai số $\epsilon_m(x) = y_m(x) - h(x)$.

- **Sai số bình phương trung bình của từng mô hình riêng lẻ ($E_{\text{AV}}$):**

$$E_{\text{AV}} = \frac{1}{M}\sum_{m=1}^{M} \mathbb{E}\left[\epsilon_m^2\right]$$

- **Sai số của mô hình hợp nhất (Committee):**
Vì $y_{\text{COM}}(x) - h(x) = \frac{1}{M}\sum_{m=1}^{M} \epsilon_m(x)$, bình phương kỳ vọng sai số hợp nhất là:

$$E_{\text{COM}} = \mathbb{E}\left[\left(\frac{1}{M}\sum_{m=1}^{M} \epsilon_m\right)^2\right] = \frac{1}{M^2}\sum_{m=1}^{M} \mathbb{E}\left[\epsilon_m^2\right] + \frac{1}{M^2}\sum_{m \neq l} \mathbb{E}\left[\epsilon_m \epsilon_l\right]$$

Nếu các sai số **có trung bình bằng 0** ($\mathbb{E}[\epsilon_m] = 0$) và **không tương quan** ($\mathbb{E}[\epsilon_m \epsilon_l] = 0$ với $m \neq l$), số hạng chéo triệt tiêu hoàn toàn:

$$E_{\text{COM}} = \frac{1}{M^2}\sum_{m=1}^{M} \mathbb{E}\left[\epsilon_m^2\right] = \frac{1}{M}\left(\frac{1}{M}\sum_{m=1}^{M} \mathbb{E}\left[\epsilon_m^2\right]\right) = \mathbf{\frac{1}{M} E_{\text{AV}}}$$

### 3. Từ Bagging đến Random Forest & Liên hệ Dropout
- Trong thực tế, các cây Bagging vẫn có độ tương quan $\rho > 0$ nếu có một thuộc tính quá mạnh khiến cây nào cũng tách gốc giống nhau. Khi đó phương sai hợp nhất bị chặn dưới bởi $\rho \sigma^2 + \frac{1-\rho}{M}\sigma^2$.
- **Random Forest** giải quyết bằng cách thêm **ngẫu nhiên hóa đặc trưng (feature subsampling)**: tại mỗi nút tách, chỉ xét ngẫu nhiên $m \approx \sqrt{d}$ thuộc tính (cho phân lớp) thay vì toàn bộ $d$ thuộc tính, giúp giảm mạnh $\rho$ và làm các cây đa dạng hơn nữa.
- *(Slide Ch04 tr. 30–34)* Trong Deep Learning, **Dropout** chính là cách xấp xỉ Bagging chi phí thấp cho mạng nơ-ron khổng lồ bằng cách chia sẻ trọng số qua một số mũ các mạng con (sub-networks) định nghĩa bởi mặt nạ $\mu$.`,
      formulas: [
        {
          label: 'Dự đoán hợp nhất (Hồi quy)',
          latex: String.raw`y_{\text{COM}}(x) = \frac{1}{M} \sum_{m=1}^{M} y_m(x)`,
          meaning: 'Trung bình cộng đầu ra của $M$ mô hình huấn luyện trên $M$ tập bootstrap.',
        },
        {
          label: 'Sai số trung bình các mô hình đơn lẻ',
          latex: String.raw`E_{\text{AV}} = \frac{1}{M} \sum_{m=1}^{M} \mathbb{E}\left[\epsilon_m^2\right]`,
          meaning: 'Trung bình phương sai sai số của $M$ mô hình khi hoạt động riêng lẻ.',
        },
        {
          label: 'Sai số hợp nhất (sai số không tương quan)',
          latex: String.raw`E_{\text{COM}} = \frac{1}{M^2}\sum_{m=1}^{M} \mathbb{E}\left[\epsilon_m^2\right] = \frac{1}{M} E_{\text{AV}}`,
          meaning: 'Khi sai số có trung bình $0$ và không tương quan, lỗi kỳ vọng giảm đúng $M$ lần!',
        },
      ],
      keyTakeaways: [
        'Bagging huấn luyện các mô hình song song trên các tập bootstrap để **giảm Variance** mà hầu như không làm tăng Bias.',
        String.raw`Với $M$ mô hình có sai số trung bình $0$ và không tương quan: $E_{\text{COM}} = \frac{1}{M}E_{\text{AV}}$.`,
        String.raw`Random Forest = Bagging + chọn ngẫu nhiên tập con thuộc tính ($\approx \sqrt{d}$) tại mỗi nút tách để phá vỡ sự tương quan giữa các cây.`,
      ],
      commonPitfalls: [
        String.raw`Quên chia thêm cho $M$ (tức dùng nhầm $E_{\text{COM}} = E_{\text{AV}}$ hoặc $\frac{1}{M}\sum \mathbb{E}[\epsilon_m^2]$ thay vì $\frac{1}{M^2}\sum \mathbb{E}[\epsilon_m^2]$): luôn nhớ hệ số bình phương $\left(\frac{1}{M}\right)^2 = \frac{1}{M^2}$ khi tính phương sai của trung bình cộng!`,
        'Nhầm Bagging dùng để giảm Bias: Bagging chủ yếu giảm **Variance** (phù hợp với mô hình mạnh nhưng dễ overfit như cây sâu); **Boosting** mới chủ yếu giảm **Bias**.',
      ],
    },
    {
      id: 'sec-boosting-adaboost',
      title: 'Từ Bagging Sang Boosting & Thuật Toán AdaBoost Từng Bước',
      englishTerms: ['Boosting', 'AdaBoost', 'Weak Learner', 'Weighted Error', 'Sample Weights'],
      whyItMatters:
        'Khác với Bagging dùng các mô hình phức tạp (cây sâu) chạy song song để giảm variance, **Boosting** xuất phát từ câu hỏi: liệu có thể kết hợp nhiều bộ phân loại cực kỳ yếu (weak learners — ví dụ gốc cây 1 tầng *decision stump* chỉ hơn đoán mò một chút) theo chuỗi tuần tự để tạo thành một bộ phân loại cực mạnh (strong learner) với bias rất thấp?',
      intuition:
        'Hãy tưởng tượng cách một sinh viên ôn thi hiệu quả: làm đề lần 1 xong, thay vì học lại toàn bộ giáo trình đều nhau, bạn **khoanh đỏ thật đậm những câu mình vừa làm sai** để ở lượt ôn thứ 2 tập trung giải quyết dứt điểm những câu khó đó! **AdaBoost (Adaptive Boosting)** làm chính xác như vậy: tăng trọng số cho các mẫu bị phân loại sai ở vòng trước để bộ học yếu tiếp theo buộc phải chú ý sửa lỗi.',
      mathContent: String.raw`### 1. So sánh Bagging vs Boosting
| Đặc điểm | Bagging (Random Forest) | Boosting (AdaBoost) |
| :--- | :--- | :--- |
| Cách huấn luyện | **Song song**, độc lập | **Tuần tự**, vòng sau sửa lỗi vòng trước |
| Mô hình cơ sở | Phức tạp, variance cao (cây sâu) | Đơn giản, bias cao (weak learner / stump) |
| Mục tiêu chính | Giảm **Variance** (chống overfitting) | Giảm **Bias** (tăng sức biểu đạt) |
| Trọng số khi bỏ phiếu | Ngang nhau ($\frac{1}{M}$) | Có trọng số $\alpha_m$ theo độ chính xác |

### 2. Thuật toán AdaBoost (Phân lớp nhị phân $t_n \in \{-1, +1\}$)
Cho $N$ mẫu huấn luyện $\{(x_n, t_n)\}_{n=1}^N$:

**Bước 0 — Khởi tạo trọng số mẫu đồng đều:**

$$w_n^{(1)} = \frac{1}{N}, \quad n = 1, \dots, N$$

**Với mỗi vòng lặp $m = 1, \dots, M$:**
1. Huấn luyện bộ phân loại yếu $y_m(x) \in \{-1, +1\}$ bằng cách tối thiểu hóa lỗi có trọng số theo $w_n^{(m)}$.
2. Tính **tổng trọng số sai số $\epsilon_m$** (weighted error rate):

$$\epsilon_m = \frac{\sum_{n=1}^{N} w_n^{(m)} I(y_m(x_n) \neq t_n)}{\sum_{n=1}^{N} w_n^{(m)}} = \sum_{n=1}^{N} w_n^{(m)} I(y_m(x_n) \neq t_n) \quad \text{(khi } \sum w_n^{(m)} = 1\text{)}$$

*(Trong đó hàm chỉ thị $I(\text{đúng}) = 1$, $I(\text{sai}) = 0$).*

3. Tính **trọng số phiếu bầu $\alpha_m$** của bộ phân loại $y_m$ (theo giáo trình Bishop PRML & đề bài tập *Ensemble_HW.pdf*):

$$\alpha_m = \ln\left(\frac{1 - \epsilon_m}{\epsilon_m}\right)$$

*(Lưu ý học thuật: sách Freund & Schapire gốc hoặc scikit-learn dùng $\alpha_m = \frac{1}{2}\ln\frac{1-\epsilon_m}{\epsilon_m}$ kèm cập nhật đối xứng $e^{\pm \alpha_m}$; khi dùng công thức không có $\frac{1}{2}$ của Bishop, phép cập nhật bất đối xứng dưới đây giữ nguyên kết quả chuẩn hóa tương đương!)*

4. **Cập nhật và chuẩn hóa trọng số mẫu** cho vòng $m + 1$:

$$\tilde{w}_n^{(m+1)} = w_n^{(m)} \exp\left(\alpha_m I(y_m(x_n) \neq t_n)\right)$$

$$w_n^{(m+1)} = \frac{\tilde{w}_n^{(m+1)}}{\sum_{j=1}^{N} \tilde{w}_j^{(m+1)}}$$

- Mẫu đoán **đúng** ($I = 0$): nhân với $e^0 = 1$ (giữ nguyên trước khi chuẩn hóa, giảm tương đối sau khi chuẩn hóa).
- Mẫu đoán **sai** ($I = 1$): nhân với $e^{\alpha_m} = \frac{1 - \epsilon_m}{\epsilon_m}$ (tăng vọt trọng số nếu $\epsilon_m < 0.5$).
- **Trường hợp biên $\epsilon_m = 0.5$:** mô hình $y_m$ chỉ tốt ngang tung đồng xu ngẫu nhiên! Khi đó $\alpha_m = \ln(1) = 0$: tiếng nói của mô hình bị triệt tiêu về $0$ và trọng số các mẫu không thay đổi ($e^0 = 1$).

5. **Dự đoán cuối cùng sau $M$ vòng:**

$$H(x) = \sum_{m=1}^{M} \alpha_m y_m(x), \qquad Y_M(x) = \text{sign}(H(x))$$`,
      formulas: [
        {
          label: 'Lỗi có trọng số tại vòng m',
          latex: String.raw`\epsilon_m = \sum_{n=1}^{N} w_n^{(m)} I(y_m(x_n) \neq t_n)`,
          meaning: String.raw`Tổng trọng số của các mẫu bị $y_m$ phân loại sai (giả sử $\sum w_n^{(m)} = 1$).`,
        },
        {
          label: 'Trọng số mô hình (Bishop / Ensemble_HW)',
          latex: String.raw`\alpha_m = \ln\left(\frac{1 - \epsilon_m}{\epsilon_m}\right)`,
          meaning: String.raw`Càng chính xác ($\epsilon_m$ nhỏ) thì $\alpha_m$ càng lớn; $\epsilon_m = 0.5 \implies \alpha_m = 0$.`,
        },
        {
          label: 'Cập nhật trọng số mẫu',
          latex: String.raw`w_n^{(m+1)} \propto w_n^{(m)} \exp\left(\alpha_m I(y_m(x_n) \neq t_n)\right)`,
          meaning: String.raw`Các mẫu bị sai được khuếch đại trọng số rồi chuẩn hóa sao cho $\sum_n w_n^{(m+1)} = 1$.`,
        },
        {
          label: 'Dự đoán tổng hợp cuối cùng',
          latex: String.raw`Y_M(x) = \text{sign}\left(\sum_{m=1}^{M} \alpha_m y_m(x)\right)`,
          meaning: 'Tổ hợp tuyến tính có trọng số của $M$ bộ phân loại yếu, lấy dấu $+1$ hoặc $-1$.',
        },
      ],
      keyTakeaways: [
        'AdaBoost huấn luyện tuần tự: tăng trọng số các mẫu sai ở vòng $m$ để vòng $m+1$ tập trung sửa sai.',
        String.raw`Bộ phân loại càng chính xác ($\epsilon_m$ nhỏ) nhận trọng số $\alpha_m$ càng lớn; bộ phân loại ngang đoán mò ($\epsilon_m = 0.5$) nhận $\alpha_m = 0$.`,
        String.raw`Dự đoán cuối cùng là dấu của tổng có trọng số $H(x) = \sum_{m=1}^M \alpha_m y_m(x)$.`,
      ],
      commonPitfalls: [
        String.raw`Quên bước **chuẩn hóa** $\sum_n w_n^{(m+1)} = 1$ sau khi nhân $\exp(\alpha_m)$: nếu quên chuẩn hóa, $\epsilon_{m+1}$ ở vòng sau sẽ vượt quá $1$ hoặc tính sai hoàn toàn.`,
        String.raw`Nhầm lẫn hai công thức $\alpha_m = \ln\frac{1-\epsilon_m}{\epsilon_m}$ (kèm cập nhật $\exp(\alpha_m I(\text{sai}))$ trong Bishop & bài tập trên lớp) với công thức $\frac{1}{2}\ln\frac{1-\epsilon_m}{\epsilon_m}$ (kèm cập nhật $\exp(-\alpha_m t_n y_m(x_n))$). Luôn kiểm tra công thức đề bài cho!`,
      ],
    },
  ],
  homework: [
    {
      id: 'ens-hw1',
      title: 'Câu 1: Bootstrap sampling (Bagging)',
      sourcePdf: 'Ensemble_HW.pdf',
      statement: String.raw`Cho tập dữ liệu gốc gồm 5 mẫu:
$$X = \{x_1, x_2, x_3, x_4, x_5\}$$

Thực hiện bootstrap sampling 3 lần (mỗi lần lấy 5 mẫu có hoàn lại) và thu được 3 tập bootstrap:
- $X_{B_1} = \{x_1, x_2, x_2, x_4, x_5\}$
- $X_{B_2} = \{x_1, x_3, x_3, x_4, x_5\}$
- $X_{B_3} = \{x_2, x_3, x_4, x_5, x_5\}$`,
      subQuestions: [
        {
          id: 'ens-hw1-a',
          label: 'a)',
          prompt: String.raw`Tính xác suất để một mẫu bất kỳ từ tập gốc **không xuất hiện** trong một tập bootstrap bất kỳ.`,
          checkType: 'number',
          expectedValue: 0.3276800000000001,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.3277)',
          formulaHint: String.raw`$P(\text{not in bootstrap}) = \left(1 - \frac{1}{N}\right)^N$ với $N = 5$.`,
          stepByStepSolution: String.raw`Tập gốc có $N = 5$ mẫu. Trong mỗi lần rút ngẫu nhiên có hoàn lại:
- Xác suất chọn đúng một mẫu $x_i$ cho trước là $\frac{1}{5} = 0.2$.
- Xác suất **không** chọn $x_i$ trong 1 lần rút là $1 - \frac{1}{5} = 0.8$.

Vì thực hiện $N = 5$ lần rút độc lập có hoàn lại, xác suất để $x_i$ không xuất hiện lần nào trong một tập bootstrap là:

$$P(x_i \notin X_{B}) = \left(1 - \frac{1}{5}\right)^5 = 0.8^5 = \mathbf{0.32768}$$

*(Nhận xét: mẫu $x_3$ vắng mặt ở $X_{B_1}$, $x_2$ vắng mặt ở $X_{B_2}$, $x_1$ vắng mặt ở $X_{B_3}$ — đó chính là các mẫu Out-of-Bag. Khi $N \to \infty$, xác suất này tiến về $e^{-1} \approx 0.3679$).*`,
        },
        {
          id: 'ens-hw1-b',
          label: 'b)',
          prompt: String.raw`Giả sử mỗi mô hình học trên từng tập bootstrap dự đoán cho mẫu $x_1$ lần lượt là: $y_1(x_1) = 3.2,\; y_2(x_1) = 3.5,\; y_3(x_1) = 3.0$. Tính dự đoán hợp nhất (committee prediction) của mô hình bagging.`,
          checkType: 'number',
          expectedValue: 3.233333333333333,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân hoặc phân số (vd: 3.2333 hoặc 9.7/3)',
          formulaHint: String.raw`Trong bài toán hồi quy, dự đoán Bagging là trung bình cộng: $y_{\text{COM}}(x_1) = \frac{1}{3}(y_1 + y_2 + y_3)$.`,
          stepByStepSolution: String.raw`Dự đoán hợp nhất (committee prediction) của mô hình Bagging với $M = 3$ mô hình:

$$y_{\text{COM}}(x_1) = \frac{y_1(x_1) + y_2(x_1) + y_3(x_1)}{3} = \frac{3.2 + 3.5 + 3.0}{3} = \frac{9.7}{3} \approx \mathbf{3.2333}$$`,
        },
      ],
    },
    {
      id: 'ens-hw2',
      title: 'Câu 2: Tính giảm sai số trong Bagging',
      sourcePdf: 'Ensemble_HW.pdf',
      statement: String.raw`Giả sử có $M = 5$ mô hình độc lập với sai số không tương quan, có trung bình bằng $0$ và phương sai sai số như sau:
$$\mathbb{E}[\epsilon_1^2] = 4,\quad \mathbb{E}[\epsilon_2^2] = 9,\quad \mathbb{E}[\epsilon_3^2] = 1,\quad \mathbb{E}[\epsilon_4^2] = 16,\quad \mathbb{E}[\epsilon_5^2] = 4$$`,
      subQuestions: [
        {
          id: 'ens-hw2-a',
          label: 'a)',
          prompt: String.raw`Tính sai số trung bình $E_{\text{AV}}$.`,
          checkType: 'number',
          expectedValue: 6.8,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd: 6.8)',
          formulaHint: String.raw`$E_{\text{AV}} = \frac{1}{M}\sum_{m=1}^{M}\mathbb{E}[\epsilon_m^2]$.`,
          stepByStepSolution: String.raw`Sai số bình phương trung bình của từng mô hình đơn lẻ:

$$E_{\text{AV}} = \frac{1}{5}(4 + 9 + 1 + 16 + 4) = \frac{34}{5} = \mathbf{6.8}$$`,
        },
        {
          id: 'ens-hw2-b',
          label: 'b)',
          prompt: String.raw`Tính sai số của hợp nhất (committee error) $E_{\text{COM}}$ giả sử các sai số không tương quan và có trung bình bằng $0$.`,
          checkType: 'number',
          expectedValue: 1.3599999999999999,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd: 1.36)',
          formulaHint: String.raw`Với sai số trung bình $0$ và không tương quan: $E_{\text{COM}} = \frac{1}{M}E_{\text{AV}} = \frac{1}{M^2}\sum_{m=1}^M \mathbb{E}[\epsilon_m^2]$.`,
          stepByStepSolution: String.raw`Sai số của mô hình hợp nhất là $\epsilon_{\text{COM}} = \frac{1}{5}\sum_{m=1}^{5}\epsilon_m$. Do $\mathbb{E}[\epsilon_m \epsilon_l] = 0$ với mọi $m \neq l$:

$$E_{\text{COM}} = \mathbb{E}[\epsilon_{\text{COM}}^2] = \frac{1}{5^2}\sum_{m=1}^{5}\mathbb{E}[\epsilon_m^2] = \frac{34}{25} = \frac{1}{5} E_{\text{AV}} = \mathbf{1.36}$$

*(Hợp nhất 5 mô hình không tương quan đã giúp giảm sai số kỳ vọng đi đúng $5$ lần!)*`,
        },
      ],
    },
    {
      id: 'ens-hw3',
      title: 'Câu 3: Cập nhật trọng số trong AdaBoost',
      sourcePdf: 'Ensemble_HW.pdf',
      statement: String.raw`Cho bài toán phân lớp nhị phân với $4$ mẫu huấn luyện, trọng số ban đầu là:
$$w_n^{(1)} = 0.25, \quad n = 1, 2, 3, 4$$

Ở vòng lặp đầu tiên ($m = 1$), mô hình phân lớp sai $2$ mẫu: **mẫu 1** và **mẫu 3**.`,
      subQuestions: [
        {
          id: 'ens-hw3-a',
          label: 'a)',
          prompt: String.raw`Tính trọng số sai số $\epsilon_1$ của mô hình ở vòng này.`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.5)',
          formulaHint: String.raw`$\epsilon_1 = \sum_{n=1}^{4} w_n^{(1)} I(y_1(x_n) \neq t_n)$.`,
          stepByStepSolution: String.raw`Chỉ có mẫu 1 và mẫu 3 bị phân lớp sai ($I = 1$), hai mẫu còn lại đúng ($I = 0$):

$$\epsilon_1 = w_1^{(1)} + w_3^{(1)} = 0.25 + 0.25 = \mathbf{0.5}$$`,
        },
        {
          id: 'ens-hw3-b',
          label: 'b)',
          prompt: String.raw`Tính $\alpha_1$ theo công thức $\alpha_1 = \ln\left(\frac{1 - \epsilon_1}{\epsilon_1}\right)$.`,
          checkType: 'number',
          expectedValue: 0.0,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thực (vd: 0)',
          formulaHint: String.raw`Thay $\epsilon_1 = 0.5$ vào $\alpha_1 = \ln\frac{1-\epsilon_1}{\epsilon_1}$.`,
          stepByStepSolution: String.raw`Thay $\epsilon_1 = 0.5$:

$$\alpha_1 = \ln\left(\frac{1 - 0.5}{0.5}\right) = \ln(1) = \mathbf{0}$$

**Giải thích ý nghĩa:** trong bài toán phân lớp nhị phân cân bằng, tỉ lệ lỗi $\epsilon_1 = 0.5$ tương đương hoàn toàn với **đoán ngẫu nhiên (tung đồng xu)**. Vì bộ phân loại yếu này không mang lại thông tin hữu ích nào hơn xác suất may rủi, AdaBoost gán cho nó tiếng nói bằng $\mathbf{0}$ ($\alpha_1 = 0$).`,
        },
        {
          id: 'ens-hw3-c',
          label: 'c)',
          prompt: String.raw`Cập nhật trọng số cho vòng tiếp theo $w_n^{(2)}$ với $n = 1, 2, 3, 4$ theo công thức $w_n^{(m+1)} \propto w_n^{(m)} \exp\left(\alpha_m I(y_m(x_n) \neq t_n)\right)$ và chuẩn hóa sao cho tổng trọng số bằng $1$. Nhập giá trị của mỗi trọng số $w_n^{(2)}$ sau chuẩn hóa.`,
          checkType: 'number',
          expectedValue: 0.25,
          tolerance: 0.005,
          unitOrFormatHint: 'Giá trị của mỗi trọng số w_n^(2) (vd: 0.25)',
          formulaHint: String.raw`Vì $\alpha_1 = 0 \implies \exp(\alpha_1 \cdot I) = e^0 = 1$ cho cả mẫu đúng lẫn mẫu sai!`,
          stepByStepSolution: String.raw`Vì $\alpha_1 = 0$, ta có $\exp(\alpha_1 \cdot 1) = e^0 = 1$ (cho mẫu sai 1, 3) và $\exp(\alpha_1 \cdot 0) = e^0 = 1$ (cho mẫu đúng 2, 4).

Trọng số trước chuẩn hóa:
$$\tilde{w}_1^{(2)} = \tilde{w}_2^{(2)} = \tilde{w}_3^{(2)} = \tilde{w}_4^{(2)} = 0.25 \times 1 = 0.25$$

Tổng trọng số là $0.25 \times 4 = 1.0$, do đó sau chuẩn hóa:
$$w_1^{(2)} = w_2^{(2)} = w_3^{(2)} = w_4^{(2)} = \mathbf{0.25}$$

*(Nhận xét quan trọng: đây là lý do trong lý thuyết Boosting, mỗi bộ học yếu bắt buộc phải đạt lỗi $\epsilon_m < 0.5$; nếu $\epsilon_m = 0.5$, vòng lặp bị kẹt không cập nhật được trọng số).*`,
        },
      ],
    },
    {
      id: 'ens-hw4',
      title: 'Câu 4: Dự đoán cuối cùng trong AdaBoost',
      sourcePdf: 'Ensemble_HW.pdf',
      statement: String.raw`Sau 3 vòng lặp AdaBoost, ta có các giá trị $\alpha_m$ và dự đoán $y_m(x)$ cho một mẫu kiểm tra $x$ như sau:
- $\alpha_1 = 0.8,\quad y_1(x) = +1$
- $\alpha_2 = 0.5,\quad y_2(x) = -1$
- $\alpha_3 = 0.3,\quad y_3(x) = +1$`,
      subQuestions: [
        {
          id: 'ens-hw4-a',
          label: 'a)',
          prompt: String.raw`Tính tổng có trọng số $H(x) = \sum_{m=1}^{3} \alpha_m y_m(x)$.`,
          checkType: 'number',
          expectedValue: 0.6,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.6)',
          formulaHint: String.raw`$H(x) = \alpha_1 y_1(x) + \alpha_2 y_2(x) + \alpha_3 y_3(x)$.`,
          stepByStepSolution: String.raw`$$H(x) = (0.8)(+1) + (0.5)(-1) + (0.3)(+1) = 0.8 - 0.5 + 0.3 = \mathbf{0.6}$$`,
        },
        {
          id: 'ens-hw4-b',
          label: 'b)',
          prompt: String.raw`Dự đoán lớp cuối cùng $Y_M(x)$ bằng quy tắc $Y_M(x) = \text{sign}(H(x))$.`,
          checkType: 'number',
          expectedValue: 1,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập 1 (cho +1) hoặc -1',
          formulaHint: String.raw`Nếu $H(x) > 0$ thì $\text{sign}(H(x)) = +1$; nếu $H(x) < 0$ thì $-1$.`,
          stepByStepSolution: String.raw`Vì $H(x) = 0.6 > 0$:

$$Y_M(x) = \text{sign}(0.6) = \mathbf{+1}$$`,
        },
      ],
    },
    {
      id: 'ens-hw5',
      title: 'Câu 5: Xác suất đúng của hợp nhất theo phân phối nhị thức',
      sourcePdf: 'Ensemble_HW.pdf',
      statement: String.raw`Cho một hệ thống ensemble gồm $T = 7$ bộ phân loại cơ sở độc lập, mỗi bộ có xác suất phân lớp đúng là $p = 0.6$.`,
      subQuestions: [
        {
          id: 'ens-hw5-a',
          label: 'a)',
          prompt: String.raw`Tính xác suất để hợp nhất phân lớp đúng nếu quyết định theo đa số (hơn nửa số bộ đồng ý).`,
          checkType: 'number',
          expectedValue: 0.7102080000000001,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.7102)',
          formulaHint: String.raw`Với $T = 7$, hơn một nửa tức là ít nhất $4$ bộ đoán đúng: $\sum_{k=4}^{7} \binom{7}{k} 0.6^k 0.4^{7-k}$.`,
          stepByStepSolution: String.raw`Với $T = 7$, quyết định đa số đúng khi số bộ đoán đúng $k \in \{4, 5, 6, 7\}$:
- $k = 4$: $\binom{7}{4} (0.6)^4 (0.4)^3 = 35 \times 0.1296 \times 0.064 = 0.290304$
- $k = 5$: $\binom{7}{5} (0.6)^5 (0.4)^2 = 21 \times 0.07776 \times 0.16 = 0.2612736$
- $k = 6$: $\binom{7}{6} (0.6)^6 (0.4)^1 = 7 \times 0.046656 \times 0.4 = 0.1306368$
- $k = 7$: $\binom{7}{7} (0.6)^7 (0.4)^0 = 1 \times 0.0279936 = 0.0279936$

Tổng xác suất đúng của hợp nhất:
$$P(K \ge 4) = 0.290304 + 0.2612736 + 0.1306368 + 0.0279936 = \mathbf{0.710208} \approx 71.02\%$$`,
        },
        {
          id: 'ens-hw5-b',
          label: 'b)',
          prompt: String.raw`Nếu tăng số bộ lên $T = 15$ (vẫn giữ $p = 0.6$), xác suất đúng của hợp nhất là bao nhiêu? Giải thích xu hướng khi $T \to \infty$.`,
          checkType: 'number',
          expectedValue: 0.786896817389568,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.7869)',
          formulaHint: String.raw`Với $T = 15$, cần ít nhất $8$ bộ đoán đúng: $\sum_{k=8}^{15} \binom{15}{k} 0.6^k 0.4^{15-k}$.`,
          stepByStepSolution: String.raw`Với $T = 15$, hơn một nửa tức $k \ge 8$:

$$P(K \ge 8) = \sum_{k=8}^{15} \binom{15}{k} (0.6)^k (0.4)^{15-k} \approx \mathbf{0.7869} \quad (78.69\%)$$

**Xu hướng khi $T \to \infty$:**
- Vì $p = 0.6 > 0.5$ và các bộ phân loại độc lập nhau, theo **Luật số lớn (Law of Large Numbers)** / **Định lý Condorcet**, tỉ lệ số bộ đoán đúng $K/T$ hội tụ theo xác suất về kỳ vọng $p = 0.6 > 0.5$.
- Do đó, khi $T \to \infty$, xác suất hợp nhất đoán đúng $P(K/T > 0.5) \to \mathbf{1}$ ($100\%$). *(Ngược lại, nếu $p < 0.5$ thì xác suất này sẽ tiến về $0$)*.`,
        },
      ],
    },
  ],
};
