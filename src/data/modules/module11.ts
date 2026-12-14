import { CourseModule } from '../../types/course';

export const module11: CourseModule = {
  id: 'm11',
  number: 12,
  part: 'deeplearning',
  title: 'Tối Ưu Hóa Huấn Luyện Mô Hình Sâu',
  englishTitle: 'Optimization for Training Deep Models',
  subtitle:
    'Phân biệt Học máy và Tối ưu thuần túy, thách thức bề mặt hàm mất mát, SGD, Momentum, Nesterov, AdaGrad, RMSProp, Adam, các optimizer hiện đại (AdamW, Nadam, Adafactor, LAMB, SAM, Lion), Huber/Focal Loss, BCE-Logits & Cosine Annealing.',
  estimatedMinutes: 145,
  prerequisites: ['m09', 'm10'],
  pdfResources: [
    {
      title: 'Slide 2026: Training Algorithms (C3-TrainingANN)',
      filename: 'C3-TrainingANN.pdf',
      type: 'slide',
      pageCount: 64,
    },
    {
      title: 'Slide gốc: Ch05 - Optimization for Training Deep Models',
      filename: 'Ch05-Optimization for Training Deep Models.pdf',
      type: 'slide',
      pageCount: 52,
    },
    {
      title: 'Bài tập Mạng nơ-ron nhân tạo - Phần 2 (Thuật toán Huấn luyện)',
      filename: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'm11-s1',
      title: '1. Học Máy vs. Tối Ưu Hóa Thuần Túy (Learning vs. Pure Optimization)',
      englishTerms: [
        'Empirical Risk Minimization (ERM)',
        'True Risk vs Empirical Risk',
        'Surrogate Loss Function',
        'Early Stopping',
        'Batch & Minibatch Gradient Descent',
      ],
      slidePages: '3–10 (Ch05-Optimization for Training Deep Models.pdf)',
      whyItMatters: String.raw`Mục tiêu tối thượng của Học Sâu không phải là ép hàm mất mát trên tập huấn luyện về đúng bằng $0$, mà là **tổng quát hóa tốt** trên dữ liệu chưa từng thấy. Nếu nhầm lẫn bài toán Học máy với bài toán Tối ưu thuần túy, bạn có thể tối ưu quá mức vào tập train (overfitting) hoặc tối ưu sai hàm mục tiêu không khả vi (như lỗi phân loại 0–1).`,
      intuition: String.raw`Hãy tưởng tượng bạn ôn thi đại học: mục tiêu thật sự là đạt điểm cao trong **kỳ thi thật** (True Risk), nhưng trong tay bạn chỉ có **bộ đề thi thử** (Empirical Risk trên tập Train). Tối ưu thuần túy giống như học thuộc lòng mọi câu hỏi trong đề thi thử để đạt 10/10 trên tập đề đó; còn Học máy khôn ngoan sẽ dùng **hàm mất mát thay thế** mượt mà (Surrogate Loss như Cross-Entropy) và dừng đúng lúc (**Early Stopping**) khi điểm trên tập kiểm định bắt đầu ngừng cải thiện.`,
      mathContent: String.raw`### 1.1 Tối thiểu hóa rủi ro thực nghiệm (ERM — Slide trang 4–6)

Trong tối ưu thông thường, ta tối ưu trực tiếp một hàm $J(\theta)$. Trong Học máy, ta muốn tối thiểu hóa **sai số tổng quát hóa kỳ vọng (True Risk)** theo phân phối thật $p_{\text{data}}(x, y)$:

$$J^*(\theta) = \mathbb{E}_{(x, y) \sim p_{\text{data}}} \left[ L(f(x; \theta), y) \right]$$

Vì không biết $p_{\text{data}}$, ta thay bằng phân phối thực nghiệm $\hat{p}_{\text{data}}$ trên $m$ mẫu huấn luyện, thu được bài toán **Empirical Risk Minimization (ERM)**:

$$J(\theta) = \mathbb{E}_{(x, y) \sim \hat{p}_{\text{data}}} \left[ L(f(x; \theta), y) \right] = \frac{1}{m} \sum_{i=1}^{m} L\left(f(x^{(i)}; \theta), y^{(i)}\right)$$

**Lưu ý quan trọng (Slide trang 6):** Deep Learning **hiếm khi** giải ERM thuần túy cho tới cực tiểu tuyệt đối vì:
1. Dễ dẫn tới **Overfitting** nếu mô hình quá giàu năng lực.
2. Nhiều hàm mất mát mong muốn (như lỗi 0–1) **không khả vi**, không thể dùng trực tiếp Gradient Descent.

### 1.2 Hàm mất mát thay thế & Dừng sớm (Surrogate Loss & Early Stopping — Slide trang 7)

Thay vì tối ưu trực tiếp lỗi 0–1 (có đạo hàm bằng $0$ hầu khắp nơi), ta tối ưu **Surrogate Loss** (hàm thay thế khả vi và có ích về mặt xác suất), điển hình là **Negative Log-Likelihood (Cross-Entropy)** làm proxy cho sai số phân loại. Ngoài ra, vòng lặp tối ưu thường **dừng sớm (Early Stopping)** dựa trên tiêu chí hội tụ ở tập Validation thay vì chờ $\nabla_\theta J(\theta) = 0$ trên tập Train.

### 1.3 Batch, Stochastic và Minibatch Algorithms (Slide trang 8–10)

Hàm mục tiêu tách thành tổng trên từng mẫu, cho phép ước lượng gradient trên một tập con dữ liệu kích thước $m$:
- **Batch (Deterministic) Gradient Methods:** Dùng toàn bộ tập huấn luyện ($m = N$) cho mỗi bước cập nhật — gradient chính xác nhưng quá tốn bộ nhớ và chậm với dữ liệu lớn.
- **Stochastic (Online) Methods:** Dùng đúng $1$ mẫu ($m = 1$) mỗi bước — nhanh nhưng phương sai nhiễu gradient rất lớn.
- **Minibatch Algorithms:** Dung hòa với $1 < m \ll N$ (thường $m \in \{32, 64, 128, 256\}$).

**Các yếu tố ảnh hưởng đến kích thước Minibatch (Slide trang 9–10):**
- Batch lớn cho ước lượng gradient chính xác hơn, nhưng hiệu quả thu lại **tăng chậm hơn tuyến tính** (tăng $4\times$ batch size chỉ giảm độ lệch chuẩn gradient $2\times$, vì $\sigma_{\bar{g}} \propto 1/\sqrt{m}$).
- Batch quá nhỏ làm lãng phí năng lực tính toán song song của GPU/multicore.
- Minibatch nhỏ mang lại **nhiễu ngẫu nhiên có tác dụng chính quy hóa (regularizing effect)** giúp thoát các cực tiểu sắc (sharp minima).
- **Quy tắc bắt buộc:** Các mẫu trong minibatch phải được **xáo trộn ngẫu nhiên (shuffled randomly)** ở mỗi epoch để tránh gradient bị lệch theo thứ tự dữ liệu.`,
      formulas: [
        {
          label: 'Empirical Risk (Hàm mục tiêu trên tập huấn luyện)',
          latex: String.raw`J(\theta) = \frac{1}{m} \sum_{i=1}^{m} L\left(f(x^{(i)}; \theta), y^{(i)}\right)`,
          meaning: String.raw`Trung bình hàm mất mát trên $m$ mẫu huấn luyện theo phân phối thực nghiệm $\hat{p}_{\text{data}}$.`,
        },
        {
          label: 'Ước lượng Gradient Minibatch',
          latex: String.raw`\hat{g} = \frac{1}{m} \nabla_\theta \sum_{i=1}^{m} L\left(f(x^{(i)}; \theta), y^{(i)}\right)`,
          meaning: String.raw`Ước lượng không chệch của gradient toàn cục với chi phí $O(m)$ thay vì $O(N)$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Học máy tối ưu gián tiếp: ta tối thiểu hóa Surrogate Loss trên tập Train nhưng đánh giá thành công bằng tổng quát hóa trên tập Test.`,
        String.raw`Minibatch SGD là chuẩn mực của Deep Learning nhờ cân bằng giữa tận dụng phần cứng song song (GPU) và nhiễu chính quy hóa.`,
        String.raw`Luôn xáo trộn ngẫu nhiên dữ liệu trước khi chia minibatch để đảm bảo ước lượng gradient không chệch.`,
      ],
      commonPitfalls: [
        String.raw`Tăng batch size lên quá lớn (ví dụ vài nghìn) mà không điều chỉnh learning rate thường làm mô hình hội tụ kém tổng quát hóa hơn.`,
        String.raw`Quên xáo trộn dữ liệu khi dữ liệu được sắp xếp theo nhãn (ví dụ toàn bộ lớp 0 đứng trước lớp 1) khiến minibatch đầu toàn lớp 0 và gradient dao động cực đoan.`,
      ],
    },
    {
      id: 'm11-s2',
      title: '2. Các Thách Thức Trong Tối Ưu Mạng Nơ-ron Sâu',
      englishTerms: [
        'Ill-Conditioning',
        'Local Minima & Model Identifiability',
        'Weight Space Symmetry',
        'Saddle Points & Plateaus',
        'Cliffs & Exploding Gradients',
        'Gradient Clipping',
      ],
      slidePages: '11–22 (Ch05-Optimization for Training Deep Models.pdf)',
      whyItMatters: String.raw`Trong tối ưu lồi cổ điển, kẻ thù lớn nhất là cực tiểu địa phương. Nhưng trong mạng nơ-ron sâu với hàng triệu tham số, kẻ thù thực sự lại là **điều kiện xấu (ill-conditioning)** của ma trận Hessian, **điểm yên ngựa (saddle points)** dày đặc ở không gian nhiều chiều, và **vách đá dốc đứng (cliffs)** gây bùng nổ gradient trong mạng sâu/RNN.`,
      intuition: String.raw`Hãy hình dung bạn đang bịt mắt dò đường xuống thung lũng trong sương mù:
- **Ill-conditioning** giống như một hẻm núi hẹp dài: hai vách rất dốc nhưng đáy hẻm thoai thoải. Bước đi theo hướng dốc nhất khiến bạn đập qua đập lại giữa hai vách đá mà hầu như không tiến dọc theo đáy hẻm.
- **Saddle point** giống như yên ngựa: đi dọc trước–sau thì lên dốc, đi ngang trái–phải thì xuống dốc; tại tâm yên mặt đất phẳng lì ($\nabla J = 0$) làm thuật toán chậm lại.
- **Cliff** giống như vách đá dựng đứng: vừa bước qua mép vách với bước chân bình thường là bạn bị "ném" bay đi rất xa khỏi vùng tối ưu!`,
      mathContent: String.raw`### 2.1 Điều kiện xấu (Ill-Conditioning — Slide trang 12)

Xét khai triển Taylor bậc hai quanh điểm hiện tại $x^{(0)}$ khi thực hiện một bước Gradient Descent $x = x^{(0)} - \epsilon g$ (với $g = \nabla f(x^{(0)})$ và $H$ là ma trận Hessian):

$$f(x^{(0)} - \epsilon g) \approx f(x^{(0)}) - \epsilon g^\top g + \frac{1}{2} \epsilon^2 g^\top H g$$

Độ thay đổi giá trị hàm mục tiêu sau bước cập nhật là $\frac{1}{2}\epsilon^2 g^\top H g - \epsilon g^\top g$.
- Nếu số hạng bậc hai dương $\frac{1}{2}\epsilon^2 g^\top H g > \epsilon g^\top g$, **bước Gradient Descent thậm chí làm hàm mất mát TĂNG lên!**
- Khi tỷ số giá trị riêng của Hessian (chỉ số điều kiện $\kappa = \lambda_{\max} / \lambda_{\min}$) rất lớn, learning rate $\epsilon$ phải thu nhỏ đến mức tiến triển theo phương có độ cong nhỏ trở nên cực kỳ chậm chạp — SGD gần như bị "kẹt".

### 2.2 Cực tiểu địa phương & Tính định danh mô hình (Local Minima & Model Identifiability — Slide trang 13–16)

- **Bài toán lồi:** mọi cực tiểu địa phương đều là cực tiểu toàn cục.
- **Mạng nơ-ron (phi lồi):** có vô số cực tiểu địa phương do **tính không định danh (non-identifiability)** và **đối xứng không gian trọng số (weight space symmetry)**. Ví dụ: hoán vị hai nơ-ron ẩn hoặc nhân trọng số vào với $c$ và chia trọng số ra cho $c$ (với ReLU) tạo ra hàm số y hệt nhưng điểm tham số khác nhau!
- Tuy nhiên, phần lớn các cực tiểu địa phương tương đương này có chi phí gần bằng nhau; cực tiểu địa phương chỉ thực sự nguy hiểm nếu nó có **giá trị loss cao hơn hẳn** cực tiểu toàn cục.

### 2.3 Điểm yên ngựa & Vùng phẳng (Saddle Points & Plateaus — Slide trang 17–19)

Tại một điểm dừng (critical point, $\nabla J(\theta) = 0$) trong không gian $n$ chiều, Hessian $H$ có $n$ giá trị riêng:
- Để là **cực tiểu địa phương**, **tất cả** $n$ giá trị riêng phải dương (xác suất ngẫu nhiên thu nhỏ theo $2^{-n}$).
- Khi $n$ rất lớn (hàng triệu tham số), **điểm yên ngựa** (có cả giá trị riêng âm lẫn dương) **phổ biến hơn cực tiểu địa phương gấp bội**.
- Đặc tính thực nghiệm quan trọng: các điểm dừng có loss cao gần như chắc chắn là điểm yên ngựa; các vùng loss thấp mới có xác suất cao là cực tiểu địa phương. May mắn thay, SGD với nhiễu minibatch thường **tự thoát được điểm yên ngựa**.

### 2.4 Vách đá & Bùng nổ Gradient (Cliffs & Exploding Gradients — Slide trang 20–22)

Trong mạng sâu nhiều tầng hoặc đặc biệt là **RNN** qua chuỗi dài, tích của nhiều ma trận trọng số liên tiếp ($W^T$) tạo ra những vùng hàm mất mát dốc dựng đứng như **vách đá (cliffs)**. Khi tham số chạm vùng này, gradient $\|g\|$ bùng nổ cực lớn khiến bước cập nhật $-\eta g$ hất văng tham số ra rất xa, phá hỏng toàn bộ quá trình học trước đó.

**Giải pháp kinh điển: Gradient Clipping (Cắt ngọn Gradient):**
Nếu chuẩn gradient vượt ngưỡng $c$, ta chuẩn hóa lại độ dài mà vẫn giữ nguyên hướng:

$$\text{Nếu } \|g\| > c \implies g \leftarrow \frac{c}{\|g\|} g$$`,
      formulas: [
        {
          label: 'Khai triển Taylor bậc hai cho bước Gradient Descent',
          latex: String.raw`f(x^{(0)} - \epsilon g) \approx f(x^{(0)}) - \epsilon g^\top g + \frac{1}{2}\epsilon^2 g^\top H g`,
          meaning: String.raw`Nếu độ cong theo hướng gradient ($g^\top H g$) quá lớn, ngay cả bước nhỏ cũng có thể làm tăng loss nếu $\epsilon > \frac{2 g^\top g}{g^\top H g}$.`,
        },
        {
          label: 'Gradient Clipping theo chuẩn (Norm Clipping)',
          latex: String.raw`g \leftarrow \min\left(1, \frac{c}{\|g\|_2}\right) g`,
          meaning: String.raw`Giữ nguyên hướng đi dốc nhất của gradient nhưng giới hạn độ dài bước tối đa để không bị văng khỏi vách đá.`,
        },
      ],
      keyTakeaways: [
        String.raw`Ill-conditioning khiến SGD dao động theo hướng độ cong lớn ($g^\top H g$ lớn) và tiến rất chậm theo hướng đáy thung lũng.`,
        String.raw`Trong không gian nhiều chiều của Deep Learning, Saddle Points phổ biến hơn Local Minima rất nhiều.`,
        String.raw`Cliffs xuất hiện phổ biến nhất ở RNN do nhân lặp trọng số qua nhiều bước thời gian; Gradient Clipping là lá chắn tiêu chuẩn để chống Exploding Gradients.`,
      ],
      commonPitfalls: [
        String.raw`Nghĩ rằng bất cứ khi nào loss chững lại là mô hình đã rơi vào cực tiểu địa phương tồi — thực tế thường do đang trượt chậm qua vùng phẳng gần điểm yên ngựa hoặc do ill-conditioning.`,
        String.raw`Áp dụng Gradient Clipping theo từng phần tử thay vì theo toàn bộ vector chuẩn $L_2$ có thể làm đổi hướng gradient (tuy vẫn dùng được, norm clipping giữ đúng hướng).`,
      ],
    },
    {
      id: 'm11-s3',
      title: '3. Các Thuật Toán Cơ Bản: SGD, Momentum & Nesterov Momentum',
      englishTerms: [
        'Stochastic Gradient Descent (SGD)',
        'Robbins-Monro Conditions',
        'Classical Momentum',
        'Velocity Vector',
        'Nesterov Accelerated Gradient (NAG)',
      ],
      slidePages: '23–30 (Ch05-Optimization for Training Deep Models.pdf)',
      whyItMatters: String.raw`Dù có nhiều bộ tối ưu thích nghi hiện đại, **SGD kết hợp Momentum** vẫn là xương sống huấn luyện nhiều mô hình thị giác máy tính (CNN/ResNet) đạt khả năng tổng quát hóa tốt nhất. Hiểu đúng cơ chế tích lũy vận tốc và nhìn trước (lookahead) của Nesterov là nền tảng để hiểu Adam và các bài tập tính tay.`,
      intuition: String.raw`- **SGD thuần:** Như người say đi xuống dốc chỉ nhìn đúng độ dốc dưới chân ở mỗi bước — dễ bị nhiễu minibatch làm loạng choạng và đập qua lại hai vách hẻm núi.
- **Momentum:** Giống một **quả cầu nặng lăn xuống dốc**. Quán tính (velocity $v_t$) giúp triệt tiêu các dao động trái–phải triệt tiêu nhau theo phương dốc đứng, đồng thời cộng dồn gia tốc theo hướng ổn định dọc đáy thung lũng.
- **Nesterov Momentum:** Quả cầu thông minh biết **nhìn trước điểm mình sắp lao tới** theo quán tính ($\theta_{t-1} - \eta \mu v_{t-1}$), đo độ dốc ở đó rồi mới điều chỉnh hướng — nhờ vậy hãm phanh kịp thời trước khi vượt quá đáy thung lũng!`,
      mathContent: String.raw`### 3.1 Stochastic Gradient Descent (SGD — Slide trang 24–26)

Tại bước $k$, ta lấy ngẫu nhiên một minibatch $m$ mẫu, tính ước lượng gradient $\hat{g}_k$ và cập nhật:

$$\theta_{k} = \theta_{k-1} - \epsilon_k \hat{g}_k$$

Vì nhiễu lấy mẫu ngẫu nhiên không tự biến mất kể cả khi gần cực tiểu, tốc độ học $\epsilon_k$ **bắt buộc phải giảm dần theo thời gian**. Điều kiện đủ Robbins–Monro để SGD đảm bảo hội tụ là:

$$\sum_{k=1}^{\infty} \epsilon_k = \infty \qquad \text{và} \qquad \sum_{k=1}^{\infty} \epsilon_k^2 < \infty$$

Trong thực tế (Slide trang 26), người ta thường giảm tuyến tính learning rate tới bước $\tau$, sau đó giữ cố định $\epsilon_\tau$:

$$\epsilon_k = (1 - \alpha)\epsilon_0 + \alpha \epsilon_\tau, \qquad \alpha = \frac{k}{\tau} \quad (k \le \tau)$$

### 3.2 Momentum (Quán tính — Slide trang 27–29)

Momentum tích lũy trung bình trượt lũy thừa của các gradient quá khứ vào vector vận tốc $v_t$.

**Hai dạng ký hiệu tương đương cần phân biệt rõ:**
1. **Quy ước dùng trong Bài tập HCMUT (ANN_Part2_Homework):** Tách riêng hệ số quán tính $\mu \in [0, 1)$ (thường $\mu = 0.9$) và tốc độ học $\eta$:
   $$v_t = \mu v_{t-1} + g_t$$
   $$\theta_t = \theta_{t-1} - \eta v_t$$
2. **Quy ước trong sách Goodfellow (Slide Ch05):** Nhân $-\epsilon$ trực tiếp vào vận tốc:
   $$v \leftarrow \alpha v - \epsilon \hat{g}, \qquad \theta \leftarrow \theta + v$$

Nếu gradient luôn hướng về một phía với độ lớn $g$ không đổi, vận tốc hội tụ về giá trị tới hạn $v_\infty = \frac{g}{1 - \mu}$ (ví dụ $\mu = 0.9 \implies$ bước đi được khuếch đại gấp $\frac{1}{1-0.9} = 10$ lần dọc phương ổn định!).

### 3.3 Nesterov Accelerated Gradient (Nesterov Momentum — Slide trang 30)

Khác với Momentum cổ điển tính gradient tại vị trí hiện tại $\theta_{t-1}$, **Nesterov Momentum** tạm dịch chuyển tham số theo quán tính tới vị trí nhìn trước (lookahead) $\tilde{\theta}_{t-1} = \theta_{t-1} - \eta \mu v_{t-1}$, tính gradient tại $\tilde{\theta}_{t-1}$ rồi mới cập nhật:

$$v_t = \mu v_{t-1} + \nabla_\theta J(\theta_{t-1} - \eta \mu v_{t-1})$$
$$\theta_t = \theta_{t-1} - \eta v_t$$

Nhờ yếu tố hiệu chỉnh tiên đoán này, Nesterov giảm hiện tượng vọt lố (overshooting) và cải thiện tốc độ hội tụ trên các bài toán lồi từ $O(1/T)$ lên $O(1/T^2)$.`,
      formulas: [
        {
          label: 'Điều kiện hội tụ SGD (Robbins–Monro)',
          latex: String.raw`\sum_{k=1}^{\infty} \epsilon_k = \infty, \qquad \sum_{k=1}^{\infty} \epsilon_k^2 < \infty`,
          meaning: String.raw`Tổng bước đi phải đủ vô hạn để tới được đích từ mọi điểm xuất phát, nhưng tổng bình phương phải hữu hạn để nhiễu tắt dần.`,
        },
        {
          label: 'Cập nhật Momentum (Quy ước bài tập)',
          latex: String.raw`v_t = \mu v_{t-1} + g_t, \qquad \theta_t = \theta_{t-1} - \eta v_t`,
          meaning: String.raw`Vận tốc $v_t$ nhớ hướng đi trước với trọng số $\mu$ (thường $0.9$) giúp tăng tốc dọc thung lũng phẳng và triệt tiêu dao động.`,
        },
        {
          label: 'Nesterov Momentum (Lookahead Gradient)',
          latex: String.raw`v_t = \mu v_{t-1} + \nabla_\theta J(\theta_{t-1} - \eta \mu v_{t-1}), \qquad \theta_t = \theta_{t-1} - \eta v_t`,
          meaning: String.raw`Tính gradient tại điểm nhìn trước $\theta_{t-1} - \eta\mu v_{t-1}$ để hãm phanh kịp thời khi chuẩn bị đi qua đáy thung lũng.`,
        },
      ],
      keyTakeaways: [
        String.raw`SGD có chi phí mỗi bước $O(m)$ không phụ thuộc kích thước tập dữ liệu $N$, nhưng cần lịch trình giảm learning rate.`,
        String.raw`Momentum giúp vượt qua các vùng có độ cong cao, gradient nhỏ nhưng nhất quán, hoặc gradient nhiều nhiễu.`,
        String.raw`Nesterov Momentum cải tiến Momentum bằng cách đánh giá gradient ở vị trí nhìn trước theo quán tính.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm dấu giữa hai quy ước Momentum: nếu $v_t = \mu v_{t-1} + g_t$ thì cập nhật tham số là DẤU TRỪ ($\theta_t = \theta_{t-1} - \eta v_t$); còn nếu $v_t = \mu v_{t-1} - \eta g_t$ thì cập nhật là DẤU CỘNG ($\theta_t = \theta_{t-1} + v_t$).`,
      ],
    },
    {
      id: 'm11-s4',
      title: '4. Chiến Lược Khởi Tạo Tham Số (Parameter Initialization)',
      englishTerms: [
        'Symmetry Breaking',
        'Gaussian & Uniform Initialization',
        'Xavier / Glorot Initialization',
        'He / Kaiming Initialization',
        'Bias Initialization',
      ],
      slidePages: '31–35 (Ch05-Optimization for Training Deep Models.pdf)',
      whyItMatters: String.raw`Mạng nơ-ron sâu rất nhạy cảm với điểm xuất phát $\theta_0$. Khởi tạo toàn số $0$ khiến toàn bộ mạng tê liệt vì tính đối xứng; khởi tạo quá nhỏ làm tín hiệu tắt lịm qua vài tầng; khởi tạo quá lớn làm bão hòa hàm kích hoạt hoặc bùng nổ giá trị ngay từ lượt lan truyền đầu tiên.`,
      intuition: String.raw`Hãy tưởng tượng một đội tiếp sức 20 người truyền tin bằng thì thầm: nếu mỗi người chỉ nói nhỏ bằng $50\%$ người trước, đến người thứ 20 tin nhắn biến mất hoàn toàn ($0.5^{20} \approx 10^{-6}$). Ngược lại, nếu mỗi người hét to gấp đôi người trước, đến cuối hàng âm thanh vỡ òa không thể nghe được ($2^{20} \approx 10^6$). Khởi tạo tốt (Xavier, He) chính là cách chỉnh âm lượng sao cho **phương sai tín hiệu được bảo toàn ổn định** qua từng tầng.`,
      mathContent: String.raw`### 4.1 Phá vỡ tính đối xứng (Symmetry Breaking — Slide trang 32)

Nếu khởi tạo tất cả trọng số $W = 0$ (hoặc bằng cùng một hằng số), mọi nơ-ron trong cùng một tầng ẩn sẽ nhận đầu vào giống hệt nhau, cho đầu ra giống hệt nhau, và nhận **gradient giống hệt nhau** trong suốt quá trình backpropagation. Chúng mãi mãi trở thành các bản sao dư thừa! Do đó trọng số bắt buộc phải được **khởi tạo ngẫu nhiên** (Gaussian hoặc Uniform) để phá vỡ tính đối xứng.

### 4.2 Đánh đổi tỷ lệ khởi tạo (Scale Trade-off — Slide trang 33–34)

- **Trọng số quá lớn:** Phá vỡ đối xứng mạnh hơn, nhưng dễ gây **bùng nổ (exploding)** giá trị khi lan truyền xuôi/ngược hoặc đẩy $\text{sigmoid}/\tanh$ vào vùng bão hòa (đạo hàm $\approx 0$).
- **Trọng số quá nhỏ:** Đóng vai trò giống chính quy hóa, nhưng làm tín hiệu và gradient **tiêu biến (vanishing)** nhanh qua nhiều tầng.

### 4.3 Khởi tạo Xavier (Glorot) và He (Kaiming)

Để giữ phương sai của tín hiệu kích hoạt và gradient ổn định qua các tầng với $n_{\text{in}}$ đầu vào và $n_{\text{out}}$ đầu ra:
- **Xavier / Glorot (phù hợp Tanh, Sigmoid, tuyến tính):**
  $$W_{ij} \sim \mathcal{N}\left(0, \frac{2}{n_{\text{in}} + n_{\text{out}}}\right) \quad \text{hoặc} \quad \mathcal{U}\left(-\sqrt{\frac{6}{n_{\text{in}} + n_{\text{out}}}}, \sqrt{\frac{6}{n_{\text{in}} + n_{\text{out}}}}\right)$$
- **He / Kaiming (phù hợp ReLU — vì ReLU triệt tiêu một nửa giá trị âm nên cần nhân đôi phương sai):**
  $$W_{ij} \sim \mathcal{N}\left(0, \frac{2}{n_{\text{in}}}\right)$$

### 4.4 Chọn Bias khởi tạo (Slide trang 35)

Khác với trọng số $W$, **bias thường được đặt bằng hằng số tất định** (phổ biến là $0$, hoặc giá trị nhỏ như $0.01$–$0.1$ cho ReLU để tránh dead ReLU lúc đầu). Với tầng đầu ra, ta có thể đặt bias bằng hàm nghịch đảo của hàm kích hoạt tác động lên phân phối biên (marginal statistics) của nhãn trong tập huấn luyện để mạng khỏi mất nhiều bước chỉ để học mức trung bình ban đầu.`,
      formulas: [
        {
          label: 'Khởi tạo Xavier / Glorot (Tanh, Sigmoid)',
          latex: String.raw`\mathrm{Var}(W) = \frac{2}{n_{\text{in}} + n_{\text{out}}}`,
          meaning: String.raw`Cân bằng phương sai truyền xuôi ($1/n_{\text{in}}$) và truyền ngược ($1/n_{\text{out}}$) cho hàm kích hoạt đối xứng gần $0$.`,
        },
        {
          label: 'Khởi tạo He / Kaiming (ReLU)',
          latex: String.raw`\mathrm{Var}(W) = \frac{2}{n_{\text{in}}}`,
          meaning: String.raw`Bù đắp phần phương sai bị mất do ReLU đưa toàn bộ nửa âm về $0$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Trọng số $W$ phải khởi tạo ngẫu nhiên để phá vỡ đối xứng giữa các nơ-ron cùng tầng; bias $b$ thường đặt hằng số ($0$).`,
        String.raw`Dùng Xavier cho Tanh/Sigmoid và He initialization cho ReLU/LeakyReLU.`,
      ],
      commonPitfalls: [
        String.raw`Khởi tạo toàn bộ ma trận trọng số $W = 0$ trong mạng MLP/CNN — tất cả các nơ-ron cùng tầng sẽ học cùng một hàm duy nhất.`,
      ],
    },
    {
      id: 'm11-s5',
      title: '5. Thuật Toán Tốc Độ Học Thích Nghi: AdaGrad, RMSProp & Adam',
      englishTerms: [
        'Adaptive Learning Rates',
        'AdaGrad',
        'RMSProp',
        'Adam (Adaptive Moment Estimation)',
        'Bias Correction',
      ],
      slidePages: '36–44 (Ch05-Optimization for Training Deep Models.pdf)',
      whyItMatters: String.raw`Tất cả các hướng trong không gian tham số không hề giống nhau: một số tham số có đặc trưng thưa (gradient hiếm khi khác 0), số khác lại nằm dọc hẻm núi dốc đứng (gradient luôn lớn). Các thuật toán thích nghi tự động cấp **tốc độ học riêng cho từng tham số**, trong đó **Adam** là bộ tối ưu mặc định phổ biến nhất cho Deep Learning hiện đại.`,
      intuition: String.raw`- **AdaGrad:** Chia tốc độ học cho căn bậc hai tổng bình phương mọi gradient từ đầu đến giờ. Hướng nào dốc nhiều $\implies$ giảm tốc độ học mạnh; hướng nào phẳng/thưa $\implies$ giữ bước đi lớn. Nhược điểm: tổng này **chỉ tăng không giảm**, nên cuối quá trình học tốc độ học teo nhỏ về $0$ khiến mạng ngừng học sớm.
- **RMSProp:** Sửa lỗi đó bằng cách thay tổng cộng dồn bằng **trung bình trượt lũy thừa (EMA)** — quên dần các gradient quá cũ để bước đi không bị chết cứng trong bài toán phi lồi.
- **Adam:** Ghép đôi thông minh giữa **Momentum** (momen bậc 1 $m_t$) và **RMSProp** (momen bậc 2 $v_t$), kèm bước **hiệu chỉnh độ lệch (Bias Correction)** ở những vòng lặp đầu tiên khi $m_0 = v_0 = 0$.`,
      mathContent: String.raw`### 5.1 AdaGrad (Slide trang 37–38)

Tích lũy bình phương gradient theo từng phần tử ($\odot$ là nhân từng phần tử):

$$r_t = r_{t-1} + g_t \odot g_t$$
$$\theta_t = \theta_{t-1} - \frac{\epsilon}{\delta + \sqrt{r_t}} \odot g_t$$

Với $\delta \approx 10^{-7}$ tránh chia cho $0$. Tuy rất hiệu quả với dữ liệu thưa hoặc bài toán lồi, trong mạng sâu phi lồi, $r_t$ tăng đơn điệu làm tốc độ học hiệu dụng suy giảm quá sớm trước khi tới được vùng tối ưu.

### 5.2 RMSProp (Slide trang 39–40)

Thay phép cộng dồn vô hạn bằng trung bình trượt lũy thừa (EMA) với hệ số suy giảm $\rho$ (thường $\rho = 0.9$):

$$r_t = \rho r_{t-1} + (1 - \rho)\, g_t \odot g_t$$
$$\theta_t = \theta_{t-1} - \frac{\epsilon}{\sqrt{\delta + r_t}} \odot g_t$$

Nhờ quên đi quá khứ xa, RMSProp hoạt động hiệu quả hơn hẳn AdaGrad trên hàm mục tiêu phi lồi của mạng sâu.

### 5.3 Adam — Adaptive Moment Estimation (Slide trang 41–43)

Adam kết hợp đồng thời ước lượng **moment bậc nhất** (trung bình có hướng giống Momentum) và **moment bậc hai không quy tâm** (phương sai chưa trừ trung bình giống RMSProp), khởi tạo $m_0 = 0, v_0 = 0$:

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) g_t \qquad (\text{mặc định } \beta_1 = 0.9)$$
$$v_t = \beta_2 v_{t-1} + (1 - \beta_2) (g_t \odot g_t) \qquad (\text{mặc định } \beta_2 = 0.999)$$

**Tại sao phải Hiệu chỉnh độ lệch (Bias Correction)?**
Vì $m_0 = 0, v_0 = 0$, ở bước $t = 1$ ta chỉ có $m_1 = (1-\beta_1)g_1 = 0.1 g_1$ và $v_1 = (1-\beta_2)g_1^2 = 0.001 g_1^2$ — bị kéo lệch mạnh về $0$! Ta chia cho $(1 - \beta^t)$ để thu được ước lượng không chệch:

$$\hat{m}_t = \frac{m_t}{1 - \beta_1^t}, \qquad \hat{v}_t = \frac{v_t}{1 - \beta_2^t}$$

Cuối cùng cập nhật tham số:

$$\theta_t = \theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon} \qquad (\text{mặc định } \eta = 0.001, \; \epsilon = 10^{-8})$$

**Vai trò của $\epsilon$:** Đảm bảo ổn định số học (numerical stability), ngăn phép chia cho $0$ khi $\hat{v}_t = 0$ (xảy ra khi gradient bằng $0$ hoặc rất gần $0$). Nếu đặt $\epsilon = 0$ và gặp vùng phẳng $g_t = 0$, phép chia $0/0$ tạo ra **NaN** làm sụp đổ quá trình huấn luyện; ngoài ra khi $\hat{v}_t$ cực nhỏ, không có $\epsilon$ sẽ làm bước nhảy $-\eta \hat{m}_t / \sqrt{\hat{v}_t}$ khuếch đại bất thường gây mất ổn định.`,
      formulas: [
        {
          label: 'AdaGrad & RMSProp',
          latex: String.raw`r_t^{\text{Ada}} = r_{t-1} + g_t^2 \quad\text{vs.}\quad r_t^{\text{RMS}} = \rho r_{t-1} + (1-\rho)g_t^2`,
          meaning: String.raw`RMSProp dùng trung bình trượt EMA để khắc phục tình trạng tốc độ học của AdaGrad bị triệt tiêu quá sớm.`,
        },
        {
          label: 'Adam: Moment & Bias Correction',
          latex: String.raw`\hat{m}_t = \frac{\beta_1 m_{t-1} + (1-\beta_1)g_t}{1 - \beta_1^t}, \qquad \hat{v}_t = \frac{\beta_2 v_{t-1} + (1-\beta_2)g_t^2}{1 - \beta_2^t}`,
          meaning: String.raw`Khử độ lệch về $0$ ở các bước đầu tiên khi $m_0 = v_0 = 0$; khi $t \to \infty$, $(1-\beta^t) \to 1$.`,
        },
        {
          label: 'Adam: Quy tắc cập nhật tham số',
          latex: String.raw`\theta_t = \theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}`,
          meaning: String.raw`$\epsilon \approx 10^{-8}$ ngăn chia cho $0$ và giữ bước cập nhật ổn định khi gradient gần $0$.`,
        },
      ],
      keyTakeaways: [
        String.raw`AdaGrad chia theo tổng bình phương lịch sử (tốt cho bài toán lồi thưa nhưng dừng học sớm trong Deep Learning).`,
        String.raw`RMSProp dùng EMA giải quyết điểm yếu của AdaGrad nhưng thiếu bước hiệu chỉnh độ lệch (bias correction) ở đầu huấn luyện.`,
        String.raw`Adam kết hợp Momentum + RMSProp + Bias Correction, rất bền với lựa chọn siêu tham số và là bộ tối ưu phổ biến nhất.`,
      ],
      commonPitfalls: [
        String.raw`Quên chia hiệu chỉnh độ lệch $(1-\beta_1^t)$ và $(1-\beta_2^t)$ khi tính tay Adam ở $t=1$: không có bước này thì $v_1 = 0.001 g_1^2$ nhỏ hơn giá trị thật 1000 lần!`,
        String.raw`Đặt $\epsilon = 10^{-8}$ trong căn thức thay vì ngoài căn thức: chuẩn công thức Adam là $\sqrt{\hat{v}_t} + \epsilon$ (ngoài căn).`,
      ],
    },
    {
      id: 'm11-s6',
      title: '6. Phương Pháp Bậc Hai Xấp Xỉ: Newton, Conjugate Gradients & BFGS',
      englishTerms: [
        "Newton's Method",
        'Hessian Matrix',
        'Conjugate Gradients (CG)',
        'Fletcher-Reeves & Polak-Ribiere',
        'BFGS & L-BFGS',
      ],
      slidePages: '45–52 (Ch05-Optimization for Training Deep Models.pdf)',
      whyItMatters: String.raw`Các thuật toán bậc một (SGD, Adam) chỉ nhìn độ dốc tại chỗ nên dễ đi đường vòng trong thung lũng hẹp (ill-conditioned). Các phương pháp bậc hai tận dụng thông tin độ cong (ma trận Hessian $H$) để nhảy thẳng về đáy thung lũng, nhưng lại đối mặt rào cản tính toán $O(k^3)$ khi mạng có hàng triệu tham số — đó là lý do **Conjugate Gradients** và **BFGS / L-BFGS** ra đời.`,
      intuition: String.raw`Nếu Gradient Descent chỉ dùng la bàn (độ dốc) để mò mẫm, **Newton** dùng cả bản đồ địa hình 3D (độ cong $H$) nên nhìn phát biết ngay đáy hình parabol nằm đâu và nhảy tới chỉ trong 1 bước! Nhưng vẽ bản đồ địa hình cho không gian 10 triệu chiều thì quá đắt đỏ. **Conjugate Gradients** và **BFGS** khéo léo suy ra độ cong dần dần chỉ qua các lần đo gradient mà không bao giờ phải tính hoặc nghịch đảo ma trận Hessian khổng lồ.`,
      mathContent: String.raw`### 6.1 Phương pháp Newton (Newton's Method — Slide trang 46–47)

Xấp xỉ Taylor bậc hai hàm mất mát quanh điểm $\theta_0$:

$$J(\theta) \approx J(\theta_0) + (\theta - \theta_0)^\top \nabla_\theta J(\theta_0) + \frac{1}{2}(\theta - \theta_0)^\top H (\theta - \theta_0)$$

Cho đạo hàm bằng $0$, ta thu được bước nhảy Newton:

$$\theta^* = \theta_0 - H^{-1} \nabla_\theta J(\theta_0)$$

**Hạn chế trong Deep Learning:** Với $k$ tham số, lưu trữ $H$ tốn $O(k^2)$ bộ nhớ và tính nghịch đảo $H^{-1}$ tốn $O(k^3)$ phép tính (bất khả thi nếu $k = 10^7$). Ngoài ra, gần điểm yên ngựa nơi $H$ có giá trị riêng âm, Newton có thể bị **hút vào điểm yên ngựa** thay vì thoát ra!

### 6.2 Gradient Liên hợp (Conjugate Gradients — Slide trang 48–51)

Tránh tính $H^{-1}$ bằng cách tìm chuỗi hướng tìm kiếm $d_t$ **liên hợp theo $H$** ($H$-conjugate) với hướng trước đó, tức là tiến bước mới không phá hỏng tiến triển dọc hướng cũ:

$$d_t^\top H d_{t-1} = 0$$

Hướng tìm kiếm mới có dạng:

$$d_t = -\nabla_\theta J(\theta_t) + \beta_t d_{t-1}$$

*(Lưu ý: Slide trang 48 viết ký hiệu hướng gradient dương $\nabla_\theta J(\theta) + \beta_t d_{t-1}$ và thực hiện line search theo chiều giảm).* Hai công thức phổ biến tính hệ số $\beta_t$ **mà không cần tới $H$**:
- **Fletcher–Reeves:**
  $$\beta_t = \frac{\nabla_\theta J(\theta_t)^\top \nabla_\theta J(\theta_t)}{\nabla_\theta J(\theta_{t-1})^\top \nabla_\theta J(\theta_{t-1})}$$
- **Polak–Ribière:**
  $$\beta_t = \frac{\left(\nabla_\theta J(\theta_t) - \nabla_\theta J(\theta_{t-1})\right)^\top \nabla_\theta J(\theta_t)}{\nabla_\theta J(\theta_{t-1})^\top \nabla_\theta J(\theta_{t-1})}$$

### 6.3 BFGS và L-BFGS (Slide trang 52)

**BFGS (Broyden–Fletcher–Goldfarb–Shanno)** là phương pháp Quasi-Newton: thay vì tính trực tiếp $H^{-1}$, thuật toán duy trì ma trận xấp xỉ $M_t \approx H^{-1}$ và tinh chỉnh $M_t$ dần qua các phép cập nhật hạng thấp (low-rank updates) chỉ dùng sự thay đổi tham số và gradient.
- **Ưu điểm so với CG:** BFGS **ít phụ thuộc** vào việc tìm kiếm theo đường thẳng (line search) phải chính xác tuyệt đối như Conjugate Gradients.
- **L-BFGS (Limited-memory BFGS):** Chỉ lưu $m$ vector thay đổi gần nhất thay vì ma trận $M_t$ kích thước $k \times k$, giảm bộ nhớ từ $O(k^2)$ xuống $O(mk)$, rất hay dùng trong bài toán quy mô vừa hoặc full-batch.`,
      formulas: [
        {
          label: 'Quy tắc cập nhật Newton',
          latex: String.raw`\theta^* = \theta_0 - H^{-1}\nabla_\theta J(\theta_0)`,
          meaning: String.raw`Tối ưu chính xác trong 1 bước với hàm toàn phương lồi, nhưng tốn $O(k^3)$ để nghịch đảo Hessian $H$.`,
        },
        {
          label: 'Điều kiện liên hợp & Hệ số Fletcher–Reeves',
          latex: String.raw`d_t^\top H d_{t-1} = 0, \qquad \beta_t^{\text{FR}} = \frac{\|\nabla_\theta J(\theta_t)\|_2^2}{\|\nabla_\theta J(\theta_{t-1})\|_2^2}`,
          meaning: String.raw`Tìm các hướng trực giao theo metric $H$ mà không cần tính tường minh ma trận Hessian.`,
        },
      ],
      keyTakeaways: [
        String.raw`Phương pháp Newton hội tụ bậc hai nhưng không mở rộng được cho mạng sâu vì chi phí $O(k^2)$ bộ nhớ và $O(k^3)$ tính $H^{-1}$.`,
        String.raw`Conjugate Gradients và BFGS tránh nghịch đảo trực tiếp Hessian; trong đó BFGS xấp xỉ $H^{-1}$ bằng $M_t$ và ít nhạy với độ chính xác line search hơn CG.`,
      ],
      commonPitfalls: [
        String.raw`Dùng phương pháp Newton thuần cho hàm phi lồi có giá trị riêng âm: $H^{-1}$ đảo chiều bước đi về phía cực đại hoặc điểm yên ngựa nếu không có hiệu chỉnh (như Levenberg–Marquardt).`,
      ],
    },
    {
      id: 'm11-s7',
      title: '7. Hàm Mất Mát Bền Vững & Lịch Trình Learning Rate: Huber, Focal Loss & Cosine Annealing',
      englishTerms: [
        'Huber Loss (Smooth L1)',
        'Robustness to Outliers',
        'Focal Loss',
        'Hard Example Mining',
        'Cosine Annealing LR Schedule',
      ],
      slidePages: 'Bổ trợ chuyên sâu cho ANN_Part2_Homework',
      whyItMatters: String.raw`Bên cạnh thuật toán tối ưu, **hình dạng hàm mất mát** và **lịch trình điều chỉnh tốc độ học** quyết định trực tiếp độ ổn định và độ chính xác của mô hình trong thực tế: Huber Loss chống nhiễu ngoại lai trong hồi quy (Object Detection bounding box), Focal Loss giải quyết mất cân bằng lớp cực đoan (RetinaNet), còn Cosine Annealing là lịch trình mặc định trong huấn luyện CNN/Transformer hiện đại.`,
      intuition: String.raw`- **Huber Loss:** Kết hợp cái hay của cả MSE và MAE — khi sai số nhỏ ($|e| \le \delta$) thì cong mượt như parabol $e^2/2$ để dễ hội tụ ở đáy; khi sai số quá lớn do ngoại lai ($|e| > \delta$) thì duỗi thẳng thành đường tuyến tính, giúp gradient bị chặn không vượt quá $\pm \delta$ thay vì bùng nổ theo $e$ như MSE.
- **Focal Loss:** Nếu bài toán có $99\%$ mẫu dễ ($p_t = 0.9$) và $1\%$ mẫu khó ($p_t = 0.6$), Cross-Entropy thông thường bị ngập lụt bởi tổng của hàng nghìn mẫu dễ. Focal Loss nhân thêm hệ số điều biến $(1 - p_t)^\gamma$: mẫu dễ bị ép nhỏ đi gấp hàng trăm lần để mạng dồn toàn lực học **mẫu khó (hard example mining)**.
- **Cosine Annealing:** Thay vì cắt learning rate đột ngột theo từng bậc thang như Step Decay (gây sốc cho tối ưu), Cosine Annealing uốn lượn trơn tru theo nửa chu kỳ hàm $\cos$: khởi đầu lớn để khám phá nhanh, giảm nhanh ở giai đoạn giữa và hạ chậm rãi tiệm cận $\eta_{\min}$ ở cuối để hạ cánh êm xuống đáy.`,
      mathContent: String.raw`### 7.1 Hàm mất mát Huber (Huber Loss — Phục vụ Bài tập Câu 2)

Cho sai số $e_i = y_i - \hat{y}_i$ (hoặc $\hat{y}_i - y_i$) và ngưỡng chuyển tiếp $\delta > 0$:

$$L_\delta(e_i) = \begin{cases} \frac{1}{2} e_i^2 & \text{nếu } |e_i| \le \delta \\ \delta \left( |e_i| - \frac{1}{2}\delta \right) & \text{nếu } |e_i| > \delta \end{cases}$$

**So sánh với MSE ($L_{\text{MSE}}(e) = e^2$):**
- Đạo hàm của Huber Loss tại $|e| > \delta$ có độ lớn không đổi bằng $\delta$ (bị chặn), trong khi đạo hàm của MSE là $2e$ tăng tuyến tính không giới hạn khi có outlier.
- Vì thế khi xuất hiện điểm ngoại lai (ví dụ $e_3 = 2.1$ với $\delta = 1.0$), Huber cho loss $1.6$ (tuyến tính), nhỏ hơn nhiều so với MSE là $2.1^2 = 4.41$ — nên Huber được gọi là **bền vững trước ngoại lai (robust to outliers)**.

### 7.2 Focal Loss cho Phân loại mất cân bằng (Phục vụ Bài tập Câu 4)

Đặt $p_t$ là xác suất mô hình dự đoán cho **đúng lớp thực tế** ($p_t = p$ nếu $y=1$, $p_t = 1-p$ nếu $y=0$) và $\alpha_t$ là trọng số cân bằng lớp ($\alpha_t = \alpha$ nếu $y=1$, $\alpha_t = 1-\alpha$ nếu $y=0$). Với tham số tập trung $\gamma \ge 0$ (thường $\gamma = 2, \alpha = 0.25$):

$$\mathrm{FL}(p_t) = -\alpha_t (1 - p_t)^\gamma \log(p_t)$$

*(Lưu ý: dùng logarit tự nhiên $\ln$ tương tự Cross-Entropy $\mathrm{CE}(p_t) = -\log(p_t)$).*
- Khi $\gamma = 0$ và $\alpha_t = 1$, Focal Loss quay về đúng Cross-Entropy tiêu chuẩn.
- **Cơ chế Hard Example Mining:** Hệ số điều biến $(1 - p_t)^\gamma$ giảm mạnh đóng góp của các mẫu dễ phân loại đúng ($p_t \to 1$). Chẳng hạn với $\gamma = 2$:
  - Mẫu dễ ($p_t = 0.9$): $(1-0.9)^2 = 0.01$ (giảm 100 lần trước khi nhân $\alpha$).
  - Mẫu khó hơn ($p_t = 0.6$): $(1-0.6)^2 = 0.16$ (chỉ giảm $6.25$ lần).
  Nhờ vậy gradient được tập trung vào các mẫu khó và mẫu bị phân loại sai.

### 7.3 Lịch trình Cosine Annealing (Phục vụ Bài tập Câu 5)

Không có Warm Restarts, tốc độ học tại epoch $t \in [0, T_{\max}]$ biến thiên trơn tru từ $\eta_{\max}$ về $\eta_{\min}$:

$$\eta_t = \eta_{\min} + \frac{1}{2}(\eta_{\max} - \eta_{\min})\left(1 + \cos\left(\frac{\pi t}{T_{\max}}\right)\right)$$

- Tại $t = 0$: $\cos(0) = 1 \implies \eta_0 = \eta_{\max}$.
- Tại $t = T_{\max}/2$: $\cos(\pi/2) = 0 \implies \eta_{T_{\max}/2} = \frac{\eta_{\max} + \eta_{\min}}{2}$.
- Tại $t = T_{\max}$: $\cos(\pi) = -1 \implies \eta_{T_{\max}} = \eta_{\min}$.

**Lợi ích so với Step Decay:** Không cần chọn thủ công các mốc nhảy bậc (milestones), tránh sụt giảm đột ngột làm xáo trộn quỹ đạo tối ưu, và giữ tốc độ học lớn ở giai đoạn đầu giúp thoát các cực tiểu nông trước khi tinh chỉnh mịn ở cuối chu kỳ. Ngoài ra, **Warm Restarts (C3-TrainingANN.pdf p.55)** định kỳ đặt lại $\eta$ lên cao để thoát cực tiểu sắc, và **BCE-with-Logits (C3-TrainingANN.pdf p.9)** tính ổn định số học trực tiếp từ logit $z_i$ tránh tràn số $e^{-z_i}$:
$$L_{\text{BCE-Logits}} = \frac{1}{n}\sum_{i=1}^n \Big(\max(0, z_i) - y_i z_i + \log\big(1 + e^{-|z_i|}\big)\Big)$$`,
      formulas: [
        {
          label: 'Huber Loss',
          latex: String.raw`L_\delta(e) = \begin{cases} \frac{1}{2}e^2 & |e| \le \delta \\ \delta(|e| - \frac{1}{2}\delta) & |e| > \delta \end{cases}`,
          meaning: String.raw`Bậc hai mượt quanh $0$, tuyến tính khi $|e| > \delta$ giúp chống nhiễu ngoại lai (outliers).`,
        },
        {
          label: 'Focal Loss',
          latex: String.raw`\mathrm{FL}(p_t) = -\alpha_t (1 - p_t)^\gamma \log(p_t)`,
          meaning: String.raw`Hệ số $(1-p_t)^\gamma$ ép giảm mạnh loss của mẫu dễ ($p_t \approx 1$) để tập trung vào mẫu khó.`,
        },
        {
          label: 'Cosine Annealing LR Schedule',
          latex: String.raw`\eta_t = \eta_{\min} + \frac{1}{2}(\eta_{\max} - \eta_{\min})\left(1 + \cos\left(\frac{\pi t}{T_{\max}}\right)\right)`,
          meaning: String.raw`Giảm tốc độ học trơn tru theo hình sóng cosine từ $\eta_{\max}$ xuống $\eta_{\min}$ sau $T_{\max}$ epoch.`,
        },
      ],
      keyTakeaways: [
        String.raw`Huber Loss kết hợp ưu điểm hội tụ mượt của MSE ở vùng lỗi nhỏ và tính bền vững với ngoại lai của MAE ở vùng lỗi lớn.`,
        String.raw`Focal Loss dùng hệ số $(1 - p_t)^\gamma$ để tự động giảm trọng số các mẫu dễ và tập trung vào hard examples.`,
        String.raw`Cosine Annealing giúp learning rate biến thiên trơn, liên tục, ít siêu tham số mốc thời gian hơn Step Decay.`,
      ],
      commonPitfalls: [
        String.raw`Dùng $\log_{10}$ thay vì logarit tự nhiên $\ln$ khi tính Cross-Entropy và Focal Loss — trong Deep Learning và PyTorch/TensorFlow, $\log$ mặc định luôn là $\ln$.`,
        String.raw`Quên nhân $1/2$ trong nhánh $|e| > \delta$ của Huber Loss: $\delta(|e| - \frac{1}{2}\delta)$, phần $-\frac{1}{2}\delta^2$ là hằng số ghép nối để hàm liên tục tại $|e| = \delta$.`,
      ],
    },
    {
      id: 'm11-s8',
      title: '8. Thế Hệ Optimizer Hiện Đại: AdamW, Nadam, Adafactor, LAMB, SAM & Lion',
      englishTerms: [
        'AdamW (Decoupled Weight Decay)',
        'Nadam',
        'Adafactor',
        'LAMB',
        'Sharpness-Aware Minimization (SAM)',
        'Lion',
        'Linear Scaling Rule',
      ],
      slidePages: 'C3-TrainingANN.pdf p.43–52, 60–64',
      whyItMatters: String.raw`Slide **C3-TrainingANN.pdf** cập nhật bức tranh tối ưu hiện đại cho Transformer, LLM và Vision Backbone: giải thích tại sao **AdamW** thay thế Adam làm mặc định toàn ngành, cách **Adafactor/Lion** tiết kiệm VRAM cho mô hình tỷ tham số, **LAMB** huấn luyện batch cực lớn $>1\text{k}$, và **SAM** chủ động tìm cực tiểu phẳng (flat minima) để tổng quát hóa vượt trội.`,
      intuition: String.raw`Tại sao cộng $L_2$ trực tiếp vào hàm mất mát của Adam lại bị hỏng? Vì Adam chia gradient cho $\sqrt{\hat{v}_t}$: trọng số có gradient lịch sử lớn bị chia cho số lớn, nên lực phạt $L_2$ tác động lên nó bị teo nhỏ theo! **AdamW** tách rời hoàn toàn bước co trọng số $(1 - \eta\lambda)\theta$ ra khỏi bước chuẩn hóa thích nghi của Adam — giúp mọi trọng số chịu tỷ lệ suy giảm công bằng và chuẩn xác hơn hẳn.`,
      mathContent: String.raw`### 8.1 AdamW — Decoupled Weight Decay (C3-TrainingANN.pdf p.43–46)

- **Vấn đề của Adam + L2 truyền thống:** Cộng $\frac{\lambda}{2}\|\theta\|_2^2$ vào $L(\theta)$ làm $g_t^{\text{total}} = g_t + \lambda\theta_{t-1}$ đi chung qua phép chia $\frac{\hat{m}_t}{\sqrt{\hat{v}_t}+\epsilon}$, khiến tác dụng co trọng số bị méo mó không đồng đều (thậm chí ở bước $t=1$, cả tử và mẫu đều chia chính trị tuyệt đối của $g_1^{\text{total}}$ làm triệt tiêu độ lớn lực phạt!).
- **Công thức cập nhật AdamW (tách rời Weight Decay):**
$$\theta_t = (1 - \eta\lambda)\,\theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}$$
  - Mặc định Transformer: $\eta \in [2\times 10^{-4}, 10^{-3}]$, $\beta_1=0.9, \beta_2=0.999, \epsilon=10^{-8}, \lambda = 0.01$.
  - Thường ghép cặp với **Cosine LR Decay + Warmup**.

### 8.2 So sánh các Optimizer Hiện đại (C3-TrainingANN.pdf p.47–52, 62)

| Optimizer | Cơ chế cốt lõi | Ưu điểm nổi bật | Ngữ cảnh khuyên dùng |
|---|---|---|---|
| **AdamW** | Tách weight decay khỏi $\hat{m}_t / \sqrt{\hat{v}_t}$ | Kiểm soát regularization chuẩn, tổng quát hóa vượt Adam | **Mặc định** cho Transformer (BERT, GPT) & Vision backbones |
| **SGD + Momentum** | Vận tốc tích lũy $v_t = \mu v_{t-1} + g_t$ | Quán tính ổn định, thường tổng quát hóa tốt nhất ở CNN | **CNN thị giác máy tính** huấn luyện từ đầu (kèm cosine + warmup) |
| **Nadam** | Ghép hiệu chỉnh nhìn trước Nesterov vào moment bậc 1 của Adam | Đôi khi hội tụ nhanh hơn Adam vài % | Thử thay thế Adam khi giữ nguyên LR/schedule |
| **Adafactor** | Phân rã moment bậc 2 $v_t$ của ma trận theo thống kê hàng/cột | **Giảm mạnh bộ nhớ VRAM**, bỏ lưu full $v_t$ | Huấn luyện LLM khổng lồ (T5) bị giới hạn GPU RAM |
| **LAMB** | Nhân thêm **Trust Ratio** theo từng lớp (layer-wise scaling) | Ổn định cập nhật khi batch size cực lớn ($B > 1024$) | Pretraining phân tán quy mô lớn (kèm warmup + cosine) |
| **SAM** | Tối ưu 2 bước: leo ngược tìm điểm xấu nhất lân cận rồi mới đi xuống | Ép mô hình rơi vào **cực tiểu phẳng (flat minima)**, tổng quát hóa rất cao | Khi cần độ chính xác/bền vững tối đa (chi phí $\approx 2\times$/bước) |
| **Lion** | Dùng $\operatorname{sign}(m_t)$ để cập nhật, không lưu $v_t$ | Tiết kiệm 50% bộ nhớ trạng thái optimizer so với AdamW, mạnh trên Vision | Thử nghiệm thay AdamW trên bài toán ảnh & diffusion |

### 8.3 Quy tắc Thực chiến về Batch Size & Warmup (C3-TrainingANN.pdf p.52, 62)

- **Batch nhỏ:** Gradient nhiễu hơn, throughput thấp hơn nhưng thường **tổng quát hóa tốt hơn**.
- **Batch lớn:** Throughput GPU cao hơn, gradient mượt hơn nhưng dễ rơi vào sharp minima nếu không điều chỉnh lịch trình.
- **Linear Scaling Rule:** Khi nhân kích thước batch lên $k$ lần, thường tăng tương ứng tốc độ học $\eta$ khoảng $k$ lần kết hợp **Warmup** (tăng dần $\eta$ ở những epoch/step đầu).`,
      formulas: [
        {
          label: 'Cập nhật AdamW (Decoupled Weight Decay)',
          latex: String.raw`\theta_t = (1 - \eta\lambda)\theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}`,
          meaning: String.raw`Weight decay $(-\eta\lambda\theta_{t-1})$ được áp dụng trực tiếp lên $\theta$, tách rời khỏi mẫu số thích nghi $\sqrt{\hat{v}_t}$.`,
        },
        {
          label: 'BCE-with-Logits ổn định số học',
          latex: String.raw`L_{\text{BCE-Logits}} = \frac{1}{n}\sum_{i=1}^n \Big(\max(0, z_i) - y_i z_i + \ln(1 + e^{-|z_i|})\Big)`,
          meaning: String.raw`Tránh tràn số (overflow) khi logit $z_i$ có trị tuyệt đối rất lớn.`,
        },
      ],
      keyTakeaways: [
        String.raw`AdamW là mặc định cho Transformer/Vision hiện đại nhờ tách Weight Decay khỏi bước chia $\sqrt{\hat{v}_t}$; còn CNN từ đầu vẫn rất mạnh với SGD+Momentum.`,
        String.raw`Adafactor và Lion tiết kiệm mạnh bộ nhớ VRAM trạng thái optimizer; LAMB phục vụ batch $>1\text{k}$; SAM đánh đổi $2\times$ compute để tìm cực tiểu phẳng.`,
        String.raw`Luôn kết hợp Warmup + Cosine Annealing và điều chỉnh $\eta$ theo Batch Size (Linear Scaling Rule).`,
      ],
      commonPitfalls: [
        String.raw`Nghĩ tham số weight_decay trong Adam và AdamW cho cùng kết quả toán học — với Adaptive optimizer, coupled $L_2$ (Adam) khác hoàn toàn decoupled weight decay (AdamW)!`,
        String.raw`Tăng batch size lên gấp $8\times$ mà giữ nguyên $\eta$ và không warmup khiến mô hình hội tụ chậm hoặc sụt giảm test accuracy.`,
      ],
    },
  ],
  homework: [
    {
      id: 'm11-hw1',
      title: 'Câu 1: Cập nhật Gradient Descent với Momentum',
      sourcePdf: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      statement: String.raw`Giả sử tại bước thời gian $t$, ta có:
- Gradient của hàm mất mát: $g_t = [0.5, -1.2]$
- Vận tốc (velocity) từ bước trước: $v_{t-1} = [0.1, -0.3]$
- Hệ số momentum: $\mu = 0.9$
- Tốc độ học: $\eta = 0.01$
- Tham số trước bước cập nhật: $\theta_{t-1} = [1.0, -1.0]$

Hãy thực hiện các yêu cầu sau:`,
      subQuestions: [
        {
          id: 'm11-hw1-a1',
          label: '1a (v_t[1])',
          prompt: String.raw`Tính thành phần thứ nhất $v_{t,1}$ của vận tốc mới $v_t = \mu v_{t-1} + g_t$.`,
          checkType: 'number',
          expectedValue: 0.59,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.59)',
          formulaHint: String.raw`$v_{t,1} = \mu v_{t-1,1} + g_{t,1}$`,
          stepByStepSolution: String.raw`Thay $\mu = 0.9$, $v_{t-1,1} = 0.1$, $g_{t,1} = 0.5$:
$$v_{t,1} = 0.9 \times 0.1 + 0.5 = 0.09 + 0.5 = 0.59$$`,
        },
        {
          id: 'm11-hw1-a2',
          label: '1a (v_t[2])',
          prompt: String.raw`Tính thành phần thứ hai $v_{t,2}$ của vận tốc mới $v_t = \mu v_{t-1} + g_t$.`,
          checkType: 'number',
          expectedValue: -1.47,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: -1.47)',
          formulaHint: String.raw`$v_{t,2} = \mu v_{t-1,2} + g_{t,2}$`,
          stepByStepSolution: String.raw`Thay $\mu = 0.9$, $v_{t-1,2} = -0.3$, $g_{t,2} = -1.2$:
$$v_{t,2} = 0.9 \times (-0.3) + (-1.2) = -0.27 - 1.2 = -1.47$$
Vậy $v_t = [0.59, -1.47]$.`,
        },
        {
          id: 'm11-hw1-b1',
          label: '1b (θ_t[1])',
          prompt: String.raw`Cập nhật thành phần tham số thứ nhất $\theta_{t,1}$ theo công thức $\theta_t = \theta_{t-1} - \eta v_t$.`,
          checkType: 'number',
          expectedValue: 0.9941,
          tolerance: 0.0005,
          unitOrFormatHint: 'Số thập phân (vd: 0.9941)',
          formulaHint: String.raw`$\theta_{t,1} = \theta_{t-1,1} - \eta v_{t,1}$`,
          stepByStepSolution: String.raw`$$\theta_{t,1} = 1.0 - 0.01 \times 0.59 = 1.0 - 0.0059 = 0.9941$$`,
        },
        {
          id: 'm11-hw1-b2',
          label: '1b (θ_t[2])',
          prompt: String.raw`Cập nhật thành phần tham số thứ hai $\theta_{t,2}$ theo công thức $\theta_t = \theta_{t-1} - \eta v_t$.`,
          checkType: 'number',
          expectedValue: -0.9853,
          tolerance: 0.0005,
          unitOrFormatHint: 'Số thập phân (vd: -0.9853)',
          formulaHint: String.raw`$\theta_{t,2} = \theta_{t-1,2} - \eta v_{t,2}$`,
          stepByStepSolution: String.raw`$$\theta_{t,2} = -1.0 - 0.01 \times (-1.47) = -1.0 + 0.0147 = -0.9853$$
Vậy $\theta_t = [0.9941, -0.9853]$.`,
        },
        {
          id: 'm11-hw1-c',
          label: '1c (Giải thích)',
          prompt: String.raw`Giải thích ý nghĩa của việc sử dụng Momentum trong việc ổn định quá trình cập nhật tham số.`,
          checkType: 'self_check',
          formulaHint: String.raw`Liên hệ với tích lũy vận tốc theo trung bình trượt lũy thừa, triệt tiêu dao động và vượt vùng phẳng/ill-conditioned.`,
          stepByStepSolution: String.raw`1. **Giảm dao động ở vùng điều kiện xấu (ill-conditioning):** Các thành phần gradient đổi dấu liên tục (dao động ngang qua hai vách thung lũng hẹp) bị triệt tiêu lẫn nhau khi cộng dồn vào $v_t$.
2. **Tăng tốc theo hướng nhất quán:** Các thành phần gradient giữ nguyên dấu dọc theo đáy thung lũng được khuếch đại lên tới $\frac{1}{1-\mu}$ lần (gấp $10\times$ với $\mu = 0.9$).
3. **Làm mượt nhiễu minibatch & vượt vùng phẳng:** Quán tính giúp thuật toán không bị đánh lạc hướng bởi nhiễu của một minibatch đơn lẻ và có đà băng qua các vùng có gradient nhỏ hoặc gần điểm yên ngựa.`,
        },
      ],
    },
    {
      id: 'm11-hw2',
      title: 'Câu 2: Tính toán Hàm mất mát Huber',
      sourcePdf: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      statement: String.raw`Cho sai số dự đoán trên $3$ điểm dữ liệu: $e = [0.3, -1.5, 2.1]$. Sử dụng hàm mất mát Huber với $\delta = 1.0$:

$$L_\delta(e_i) = \begin{cases} \frac{1}{2} e_i^2 & \text{nếu } |e_i| \le \delta \\ \delta\left(|e_i| - \frac{1}{2}\delta\right) & \text{nếu } |e_i| > \delta \end{cases}$$`,
      subQuestions: [
        {
          id: 'm11-hw2-a1',
          label: '2a (L(e₁))',
          prompt: String.raw`Tính giá trị Huber loss tại điểm thứ 1 ($e_1 = 0.3$).`,
          checkType: 'number',
          expectedValue: 0.045,
          tolerance: 0.001,
          unitOrFormatHint: 'Số thập phân (vd: 0.045)',
          formulaHint: String.raw`Kiểm tra $|e_1| = 0.3 \le 1.0 \implies$ dùng nhánh $\frac{1}{2}e_1^2$.`,
          stepByStepSolution: String.raw`Vì $|e_1| = 0.3 \le \delta = 1.0$:
$$L_\delta(0.3) = \frac{1}{2}(0.3)^2 = \frac{1}{2}(0.09) = 0.045$$`,
        },
        {
          id: 'm11-hw2-a2',
          label: '2a (L(e₂))',
          prompt: String.raw`Tính giá trị Huber loss tại điểm thứ 2 ($e_2 = -1.5$).`,
          checkType: 'number',
          expectedValue: 1.0,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.0)',
          formulaHint: String.raw`Kiểm tra $|e_2| = 1.5 > 1.0 \implies$ dùng nhánh $\delta(|e_2| - \frac{1}{2}\delta)$.`,
          stepByStepSolution: String.raw`Vì $|e_2| = 1.5 > \delta = 1.0$:
$$L_\delta(-1.5) = 1.0 \times \left(1.5 - 0.5 \times 1.0\right) = 1.0$$`,
        },
        {
          id: 'm11-hw2-a3',
          label: '2a (L(e₃))',
          prompt: String.raw`Tính giá trị Huber loss tại điểm thứ 3 ($e_3 = 2.1$).`,
          checkType: 'number',
          expectedValue: 1.6,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.6)',
          formulaHint: String.raw`$|e_3| = 2.1 > 1.0 \implies \delta(|e_3| - \frac{1}{2}\delta)$`,
          stepByStepSolution: String.raw`Vì $|e_3| = 2.1 > \delta = 1.0$:
$$L_\delta(2.1) = 1.0 \times \left(2.1 - 0.5 \times 1.0\right) = 1.6$$`,
        },
        {
          id: 'm11-hw2-b-huber',
          label: '2b (Huber TB)',
          prompt: String.raw`Tính tổng loss Huber trung bình trên 3 điểm dữ liệu ($\frac{1}{3}\sum_{i=1}^3 L_\delta(e_i)$). *(Lưu ý: nếu đề hỏi MSE thuần trên 3 điểm, xem ô bên dưới.)*`,
          checkType: 'number',
          expectedValue: 0.8817,
          alternateValues: [2.25],
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.8817)',
          formulaHint: String.raw`$\bar{L}_\delta = \frac{L_\delta(e_1) + L_\delta(e_2) + L_\delta(e_3)}{3}$`,
          stepByStepSolution: String.raw`Huber loss trung bình trên 3 điểm:
$$\bar{L}_\delta = \frac{0.045 + 1.0 + 1.6}{3} = \frac{2.645}{3} \approx 0.8817$$`,
        },
        {
          id: 'm11-hw2-b-mse',
          label: '2b (MSE)',
          prompt: String.raw`Tính tổng loss trung bình theo **MSE** ($\frac{1}{3}\sum_{i=1}^3 e_i^2$) trên 3 điểm để đối chiếu.`,
          checkType: 'number',
          expectedValue: 2.25,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 2.25)',
          formulaHint: String.raw`$\mathrm{MSE} = \frac{e_1^2 + e_2^2 + e_3^2}{3}$`,
          stepByStepSolution: String.raw`Tính bình phương từng sai số:
$$e_1^2 = 0.09, \qquad e_2^2 = 2.25, \qquad e_3^2 = 4.41$$
$$\mathrm{MSE} = \frac{0.09 + 2.25 + 4.41}{3} = \frac{6.75}{3} = 2.25$$`,
        },
        {
          id: 'm11-hw2-c-num',
          label: '2c (MSE tại e₃)',
          prompt: String.raw`Tính giá trị **MSE loss** tại riêng điểm thứ 3 ($e_3^2$ với $e_3 = 2.1$).`,
          checkType: 'number',
          expectedValue: 4.41,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd: 4.41)',
          formulaHint: String.raw`$L_{\text{MSE}}(e_3) = e_3^2$`,
          stepByStepSolution: String.raw`Tại $e_3 = 2.1$:
$$L_{\text{MSE}}(e_3) = 2.1^2 = 4.41$$
Trong khi đó Huber loss tại $e_3$ chỉ là $1.6$ (nhỏ hơn gần $2.76$ lần!).`,
        },
        {
          id: 'm11-hw2-c-text',
          label: '2c (Giải thích)',
          prompt: String.raw`Giải thích sự khác biệt giữa Huber loss ($1.6$) và MSE ($4.41$) tại $e_3 = 2.1$, và tại sao Huber loss được gọi là "robust to outliers".`,
          checkType: 'self_check',
          formulaHint: String.raw`So sánh tốc độ tăng bậc hai ($e^2$) của MSE với tốc độ tăng bậc nhất ($\delta|e|$) và đạo hàm bị chặn ($\pm\delta$) của Huber.`,
          stepByStepSolution: String.raw`- Với sai số lớn ($|e_3| = 2.1 > \delta$), MSE phạt theo bình phương ($2.1^2 = 4.41$) và tạo ra gradient lớn tỉ lệ thuận với sai số ($2e_3 = 4.2$), kéo mô hình lệch mạnh về phía điểm ngoại lai (outlier).
- Ngược lại, Huber loss chuyển sang dạng **tuyến tính** khi $|e| > \delta$ ($L_\delta(2.1) = 1.6$), nên độ lớn gradient bị **chặn cố định ở $\delta = 1.0$** bất kể ngoại lai lớn cỡ nào. Do đó Huber loss vừa hội tụ mượt quanh $0$ như MSE, vừa **bền vững với ngoại lai (robust to outliers)** như MAE.`,
        },
      ],
    },
    {
      id: 'm11-hw3',
      title: 'Câu 3: Cập nhật Adam Optimizer',
      sourcePdf: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      statement: String.raw`Tại bước $t = 1$, cho:
- Gradient: $g_1 = [0.1, -0.4]$
- Tham số khởi tạo: $\theta_0 = [0.0, 0.0]$
- Siêu tham số: $\eta = 0.001, \; \beta_1 = 0.9, \; \beta_2 = 0.999, \; \epsilon = 10^{-8}$
- Khởi tạo moment: $m_0 = [0, 0], \; v_0 = [0, 0]$`,
      subQuestions: [
        {
          id: 'm11-hw3-a1',
          label: '3a (m̂₁[1])',
          prompt: String.raw`Tính thành phần thứ nhất của moment bậc nhất đã hiệu chỉnh độ lệch: $\hat{m}_{1,1}$.`,
          checkType: 'number',
          expectedValue: 0.1,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.1)',
          formulaHint: String.raw`$m_1 = \beta_1 m_0 + (1-\beta_1)g_1$, $\hat{m}_1 = \frac{m_1}{1 - \beta_1^1}$`,
          stepByStepSolution: String.raw`$$m_{1,1} = 0.9(0) + (1 - 0.9)(0.1) = 0.01$$
Hiệu chỉnh độ lệch tại $t = 1$:
$$\hat{m}_{1,1} = \frac{0.01}{1 - 0.9^1} = \frac{0.01}{0.1} = 0.1$$`,
        },
        {
          id: 'm11-hw3-a2',
          label: '3a (m̂₁[2])',
          prompt: String.raw`Tính thành phần thứ hai của moment bậc nhất đã hiệu chỉnh độ lệch: $\hat{m}_{1,2}$.`,
          checkType: 'number',
          expectedValue: -0.4,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: -0.4)',
          formulaHint: String.raw`$m_{1,2} = 0.1 \times (-0.4)$, $\hat{m}_{1,2} = m_{1,2} / 0.1$`,
          stepByStepSolution: String.raw`$$m_{1,2} = 0.9(0) + 0.1(-0.4) = -0.04$$
$$\hat{m}_{1,2} = \frac{-0.04}{1 - 0.9} = -0.4$$
Nhận xét: tại $t=1$ với $m_0 = 0$, $\hat{m}_1$ bằng chính $g_1 = [0.1, -0.4]$!`,
        },
        {
          id: 'm11-hw3-a3',
          label: '3a (v̂₁[1])',
          prompt: String.raw`Tính thành phần thứ nhất của moment bậc hai đã hiệu chỉnh độ lệch: $\hat{v}_{1,1}$.`,
          checkType: 'number',
          expectedValue: 0.01,
          tolerance: 0.0005,
          unitOrFormatHint: 'Số thập phân (vd: 0.01)',
          formulaHint: String.raw`$v_1 = \beta_2 v_0 + (1-\beta_2)g_1^2$, $\hat{v}_1 = \frac{v_1}{1-\beta_2^1}$`,
          stepByStepSolution: String.raw`$$v_{1,1} = 0.999(0) + (1 - 0.999)(0.1)^2 = 0.001 \times 0.01 = 0.00001$$
$$\hat{v}_{1,1} = \frac{0.00001}{1 - 0.999} = 0.01$$`,
        },
        {
          id: 'm11-hw3-a4',
          label: '3a (v̂₁[2])',
          prompt: String.raw`Tính thành phần thứ hai của moment bậc hai đã hiệu chỉnh độ lệch: $\hat{v}_{1,2}$.`,
          checkType: 'number',
          expectedValue: 0.16,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.16)',
          formulaHint: String.raw`$\hat{v}_{1,2} = g_{1,2}^2 = (-0.4)^2$ (do $v_0=0$ ở $t=1$)`,
          stepByStepSolution: String.raw`$$v_{1,2} = 0.999(0) + 0.001(-0.4)^2 = 0.00016$$
$$\hat{v}_{1,2} = \frac{0.00016}{1 - 0.999} = 0.16$$`,
        },
        {
          id: 'm11-hw3-b1',
          label: '3b (θ₁[1])',
          prompt: String.raw`Thực hiện cập nhật tham số thành phần thứ nhất $\theta_{1,1}$.`,
          checkType: 'number',
          expectedValue: -0.001,
          tolerance: 0.00005,
          unitOrFormatHint: 'Số thập phân (vd: -0.001)',
          formulaHint: String.raw`$\theta_{1,1} = \theta_{0,1} - \eta \frac{\hat{m}_{1,1}}{\sqrt{\hat{v}_{1,1}} + \epsilon}$`,
          stepByStepSolution: String.raw`$$\theta_{1,1} = 0 - 0.001 \times \frac{0.1}{\sqrt{0.01} + 10^{-8}} = -0.001 \times \frac{0.1}{0.1 + 10^{-8}} \approx -0.001$$`,
        },
        {
          id: 'm11-hw3-b2',
          label: '3b (θ₁[2])',
          prompt: String.raw`Thực hiện cập nhật tham số thành phần thứ hai $\theta_{1,2}$.`,
          checkType: 'number',
          expectedValue: 0.001,
          tolerance: 0.00005,
          unitOrFormatHint: 'Số thập phân (vd: 0.001)',
          formulaHint: String.raw`$\theta_{1,2} = \theta_{0,2} - \eta \frac{\hat{m}_{1,2}}{\sqrt{\hat{v}_{1,2}} + \epsilon}$`,
          stepByStepSolution: String.raw`$$\theta_{1,2} = 0 - 0.001 \times \frac{-0.4}{\sqrt{0.16} + 10^{-8}} = 0.001 \times \frac{0.4}{0.4 + 10^{-8}} \approx 0.001$$
Vậy $\theta_1 \approx [-0.001, 0.001]$. (Chú ý: dù độ lớn gradient ở hai chiều lệch nhau $4$ lần, Adam tự chuẩn hóa bước đi đầu tiên về cùng độ lớn $\approx \eta = 0.001$!).`,
        },
        {
          id: 'm11-hw3-c',
          label: '3c (Vai trò ε)',
          prompt: String.raw`Giải thích vai trò của $\epsilon$ trong công thức cập nhật Adam. Điều gì xảy ra nếu $\epsilon = 0$?`,
          checkType: 'self_check',
          formulaHint: String.raw`Xét trường hợp mẫu số $\sqrt{\hat{v}_t} = 0$ hoặc rất gần $0$.`,
          stepByStepSolution: String.raw`- **Vai trò của $\epsilon$:** Đảm bảo ổn định số học (numerical stability) ở mẫu số $\sqrt{\hat{v}_t} + \epsilon$.
- **Nếu đặt $\epsilon = 0$:**
  1. Khi gradient bằng $0$ trong thời gian dài (ví dụ nơ-ron ReLU chết hoặc vùng phẳng tuyệt đối), $\hat{v}_t = 0$ và $\hat{m}_t = 0$, gây ra lỗi **chia cho 0 ($0/0 \implies \mathrm{NaN}$)** làm hỏng toàn bộ trọng số.
  2. Khi gradient cực nhỏ ($\hat{v}_t \approx 0$), mẫu số quá nhỏ khiến tỷ số $\frac{\hat{m}_t}{\sqrt{\hat{v}_t}}$ bị phóng đại quá mức gây mất ổn định (step explosion).`,
        },
      ],
    },
    {
      id: 'm11-hw4',
      title: 'Câu 4: Focal Loss cho Phân loại (Classification)',
      sourcePdf: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      statement: String.raw`Xét bài toán phân loại nhị phân (binary classification) với $2$ điểm dữ liệu:
- Điểm 1: Nhãn thực $y_1 = 1$, xác suất dự đoán $p_1 = 0.9$ (Dễ phân loại đúng)
- Điểm 2: Nhãn thực $y_2 = 1$, xác suất dự đoán $p_2 = 0.6$ (Khó phân loại hơn)

Sử dụng **Focal Loss** với tham số $\gamma = 2.0, \; \alpha = 0.25$:
$$\mathrm{FL}(p_t) = -\alpha_t (1 - p_t)^\gamma \ln(p_t)$$
Với $p_t = p$ và $\alpha_t = \alpha$ khi $y = 1$.`,
      subQuestions: [
        {
          id: 'm11-hw4-a1',
          label: '4a (FL₁)',
          prompt: String.raw`Tính giá trị Focal Loss cho điểm dữ liệu 1 ($p_1 = 0.9$). *(Nhập tối thiểu 4–5 chữ số thập phân, vd: 0.00026)*`,
          checkType: 'number',
          expectedValue: 0.0002634,
          tolerance: 0.00002,
          unitOrFormatHint: 'Số thập phân (vd: 0.00026)',
          formulaHint: String.raw`$\mathrm{FL}(0.9) = -0.25 \times (1 - 0.9)^2 \times \ln(0.9)$`,
          stepByStepSolution: String.raw`Với $p_1 = 0.9, \gamma = 2, \alpha = 0.25$:
$$\mathrm{FL}(0.9) = -0.25 \times (1 - 0.9)^2 \times \ln(0.9) = -0.25 \times 0.01 \times (-0.10536) \approx 0.0002634$$`,
        },
        {
          id: 'm11-hw4-a2',
          label: '4a (FL₂)',
          prompt: String.raw`Tính giá trị Focal Loss cho điểm dữ liệu 2 ($p_2 = 0.6$).`,
          checkType: 'number',
          expectedValue: 0.02043,
          tolerance: 0.0005,
          unitOrFormatHint: 'Số thập phân (vd: 0.0204)',
          formulaHint: String.raw`$\mathrm{FL}(0.6) = -0.25 \times (1 - 0.6)^2 \times \ln(0.6)$`,
          stepByStepSolution: String.raw`Với $p_2 = 0.6, \gamma = 2, \alpha = 0.25$:
$$\mathrm{FL}(0.6) = -0.25 \times (0.4)^2 \times \ln(0.6) = -0.25 \times 0.16 \times (-0.51083) \approx 0.02043$$`,
        },
        {
          id: 'm11-hw4-b1',
          label: '4b (CE₁)',
          prompt: String.raw`Tính Cross-Entropy loss tiêu chuẩn $\mathrm{CE}(p_1) = -\ln(p_1)$ cho điểm 1 ($p_1 = 0.9$).`,
          checkType: 'number',
          expectedValue: 0.1054,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.1054)',
          formulaHint: String.raw`$\mathrm{CE}(0.9) = -\ln(0.9)$`,
          stepByStepSolution: String.raw`$$\mathrm{CE}(0.9) = -\ln(0.9) \approx 0.1054$$`,
        },
        {
          id: 'm11-hw4-b2',
          label: '4b (CE₂)',
          prompt: String.raw`Tính Cross-Entropy loss tiêu chuẩn $\mathrm{CE}(p_2) = -\ln(p_2)$ cho điểm 2 ($p_2 = 0.6$).`,
          checkType: 'number',
          expectedValue: 0.5108,
          tolerance: 0.003,
          unitOrFormatHint: 'Số thập phân (vd: 0.5108)',
          formulaHint: String.raw`$\mathrm{CE}(0.6) = -\ln(0.6)$`,
          stepByStepSolution: String.raw`$$\mathrm{CE}(0.6) = -\ln(0.6) \approx 0.5108$$`,
        },
        {
          id: 'm11-hw4-c',
          label: '4c (Hard mining)',
          prompt: String.raw`Dựa trên tỷ lệ loss giữa điểm 2 và điểm 1 ở Cross-Entropy vs Focal Loss, giải thích cơ chế "hard example mining" của Focal Loss.`,
          checkType: 'self_check',
          formulaHint: String.raw`So sánh tỷ số $\mathrm{CE}_2 / \mathrm{CE}_1$ với $\mathrm{FL}_2 / \mathrm{FL}_1$.`,
          stepByStepSolution: String.raw`- Ở **Cross-Entropy tiêu chuẩn:** Tỷ số giữa mẫu khó ($p=0.6$) và mẫu dễ ($p=0.9$) chỉ là $\frac{0.5108}{0.1054} \approx 4.85$ lần. Nếu có $1000$ mẫu dễ nền (background), tổng loss của chúng dễ dàng lấn át hoàn toàn vài mẫu khó!
- Ở **Focal Loss ($\gamma = 2$):** Nhờ hệ số điều biến $(1 - p_t)^2$, mẫu dễ $p=0.9$ bị giảm $(1-0.9)^2 = 0.01$ lần, còn mẫu khó $p=0.6$ chỉ bị giảm $0.16$ lần. Tỷ số lúc này vọt lên $\frac{0.02043}{0.0002634} \approx 77.6$ lần (gấp $16\times$ so với CE!).
- Đây chính là cơ chế **hard example mining mềm**: tự động hạ thấp trọng số các mẫu mô hình đã tự tin phân loại đúng để dồn gradient vào các mẫu khó gần ranh giới quyết định.`,
        },
      ],
    },
    {
      id: 'm11-hw5',
      title: 'Câu 5: Lịch trình Cosine Annealing Learning Rate',
      sourcePdf: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      statement: String.raw`Xét lịch trình học **Cosine Annealing** không có Warm Restarts:
- Learning rate ban đầu: $\eta_{\max} = 0.1$
- Learning rate tối thiểu: $\eta_{\min} = 0.001$
- Tổng số epoch: $T_{\max} = 100$

Công thức:
$$\eta_t = \eta_{\min} + \frac{1}{2}(\eta_{\max} - \eta_{\min})\left(1 + \cos\left(\frac{\pi t}{T_{\max}}\right)\right)$$`,
      subQuestions: [
        {
          id: 'm11-hw5-a1',
          label: '5a (t=0)',
          prompt: String.raw`Tính learning rate $\eta_0$ tại epoch $t = 0$.`,
          checkType: 'number',
          expectedValue: 0.1,
          tolerance: 0.001,
          unitOrFormatHint: 'Số thập phân (vd: 0.1)',
          formulaHint: String.raw`Thay $t = 0 \implies \cos(0) = 1$.`,
          stepByStepSolution: String.raw`$$\eta_0 = 0.001 + \frac{1}{2}(0.1 - 0.001)(1 + \cos(0)) = 0.001 + \frac{1}{2}(0.099)(2) = 0.1$$`,
        },
        {
          id: 'm11-hw5-a2',
          label: '5a (t=50)',
          prompt: String.raw`Tính learning rate $\eta_{50}$ tại epoch $t = 50$.`,
          checkType: 'number',
          expectedValue: 0.0505,
          tolerance: 0.0005,
          unitOrFormatHint: 'Số thập phân (vd: 0.0505)',
          formulaHint: String.raw`Thay $t = 50 \implies \cos(\pi/2) = 0$.`,
          stepByStepSolution: String.raw`$$\eta_{50} = 0.001 + \frac{1}{2}(0.1 - 0.001)\left(1 + \cos\frac{\pi}{2}\right) = 0.001 + 0.5 \times 0.099 \times 1 = 0.0505$$`,
        },
        {
          id: 'm11-hw5-a3',
          label: '5a (t=100)',
          prompt: String.raw`Tính learning rate $\eta_{100}$ tại epoch $t = 100$.`,
          checkType: 'number',
          expectedValue: 0.001,
          tolerance: 0.0001,
          unitOrFormatHint: 'Số thập phân (vd: 0.001)',
          formulaHint: String.raw`Thay $t = 100 \implies \cos(\pi) = -1$.`,
          stepByStepSolution: String.raw`$$\eta_{100} = 0.001 + \frac{1}{2}(0.1 - 0.001)(1 + \cos(\pi)) = 0.001 + \frac{1}{2}(0.099)(0) = 0.001$$`,
        },
        {
          id: 'm11-hw5-bc',
          label: '5b & 5c',
          prompt: String.raw`Mô tả định tính đồ thị $\eta_t$ theo epoch $t$ và giải thích lợi ích của Cosine Annealing so với Step Decay truyền thống.`,
          checkType: 'self_check',
          formulaHint: String.raw`Đồ thị dạng nửa hình chữ S ngược (nửa chu kỳ cosine từ $0$ đến $\pi$), độ dốc bằng $0$ ở hai đầu và lớn nhất ở giữa ($t=50$).`,
          stepByStepSolution: String.raw`- **5b) Hình dáng đồ thị:** Đường cong trơn liên tục giảm đơn điệu từ $0.1$ ($t=0$) xuống $0.001$ ($t=100$). Ở đầu ($t$ gần $0$) và cuối ($t$ gần $100$), độ dốc gần bằng $0$ (giảm chậm); ở khoảng giữa quanh $t = 50$, tốc độ giảm nhanh nhất.
- **5c) Lợi ích so với Step Decay:**
  1. Không cần dò tay các mốc giảm bậc (milestones, vd: giảm $10\times$ ở epoch 30, 60, 90).
  2. Giảm mượt liên tục tránh gây "sốc" đột ngột cho vận tốc Momentum/Adam.
  3. Giữ LR cao đủ lâu ở đầu để khám phá và thoát cực tiểu kém, rồi giảm rất chậm ở cuối gần $\eta_{\min}$ để hội tụ êm vào vùng đáy phẳng (flat minimum) giúp tổng quát hóa tốt hơn.`,
        },
      ],
    },
    {
      id: 'm11-hw6',
      title: 'Câu 6: Backpropagation trong MLP đơn giản',
      sourcePdf: 'ANN_Part2_Homework_152085bc03d34a8451b229629365d6e9.pdf',
      statement: String.raw`Xét mạng MLP $1$ lớp ẩn với hàm kích hoạt **ReLU** ở lớp ẩn và đầu ra tuyến tính:

$$W^{(1)} = \begin{bmatrix} 0.5 & -0.2 \\ 0.3 & 0.1 \end{bmatrix}, \quad b^{(1)} = \begin{bmatrix} 0.1 \\ -0.1 \end{bmatrix}, \qquad W^{(2)} = \begin{bmatrix} 0.4 & -0.3 \end{bmatrix}, \quad b^{(2)} = 0.2$$

Đầu vào $x = [1.0, 0.5]^\top$, nhãn thực $y = 1$. Sử dụng **half-MSE loss**: $L = \frac{1}{2}(\hat{y} - y)^2$ *(hệ thống cũng chấp nhận đáp án theo plain MSE $L = (\hat{y}-y)^2$)*. Tốc độ học $\eta = 0.1$.`,
      subQuestions: [
        {
          id: 'm11-hw6-a',
          label: '6a (ŷ)',
          prompt: String.raw`Thực hiện forward pass để tính đầu ra dự đoán $\hat{y}$.`,
          checkType: 'number',
          expectedValue: 0.325,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.325)',
          formulaHint: String.raw`$z^{(1)} = W^{(1)}x + b^{(1)}$, $a^{(1)} = \mathrm{ReLU}(z^{(1)})$, $\hat{y} = W^{(2)}a^{(1)} + b^{(2)}$`,
          stepByStepSolution: String.raw`1. Tiền kích hoạt lớp ẩn:
$$z^{(1)}_1 = 0.5(1.0) + (-0.2)(0.5) + 0.1 = 0.5 - 0.1 + 0.1 = 0.5$$
$$z^{(1)}_2 = 0.3(1.0) + 0.1(0.5) - 0.1 = 0.3 + 0.05 - 0.1 = 0.25$$
2. Qua ReLU (cả hai đều dương): $a^{(1)} = [0.5, 0.25]^\top$.
3. Đầu ra:
$$\hat{y} = 0.4(0.5) + (-0.3)(0.25) + 0.2 = 0.2 - 0.075 + 0.2 = 0.325$$`,
        },
        {
          id: 'm11-hw6-b',
          label: '6b (Loss L)',
          prompt: String.raw`Tính giá trị hàm mất mát $L = \frac{1}{2}(\hat{y} - y)^2$ (hoặc $(\hat{y}-y)^2$).`,
          checkType: 'number',
          expectedValue: 0.2278125,
          alternateValues: [0.455625],
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (0.2278 cho half-MSE hoặc 0.4556 cho plain MSE)',
          formulaHint: String.raw`$L_{\text{half}} = \frac{1}{2}(0.325 - 1)^2$`,
          stepByStepSolution: String.raw`Sai số $\hat{y} - y = 0.325 - 1 = -0.675$:
- **Theo half-MSE:** $L = \frac{1}{2}(-0.675)^2 = \frac{0.455625}{2} = 0.2278125 \approx 0.2278$.
- **Theo plain MSE:** $L = (-0.675)^2 = 0.455625 \approx 0.4556$.`,
        },
        {
          id: 'm11-hw6-c-db2',
          label: '6c (∂L/∂b⁽²⁾)',
          prompt: String.raw`Tính gradient $\frac{\partial L}{\partial b^{(2)}}$ (cũng bằng $\frac{\partial L}{\partial \hat{y}}$).`,
          checkType: 'number',
          expectedValue: -0.675,
          alternateValues: [-1.35],
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (-0.675 hoặc -1.35)',
          formulaHint: String.raw`$\delta^{(2)} = \hat{y} - y$ (half-MSE) hoặc $2(\hat{y}-y)$ (plain MSE)`,
          stepByStepSolution: String.raw`- Theo half-MSE: $\delta^{(2)} = \frac{\partial L}{\partial \hat{y}} = \hat{y} - y = 0.325 - 1 = -0.675 \implies \frac{\partial L}{\partial b^{(2)}} = -0.675$.
- Theo plain MSE: $\delta^{(2)} = 2(-0.675) = -1.35$.`,
        },
        {
          id: 'm11-hw6-c-dw2-1',
          label: '6c (∂L/∂W⁽²⁾₁)',
          prompt: String.raw`Tính gradient $\frac{\partial L}{\partial W^{(2)}_1}$ (phần tử thứ 1 của $W^{(2)}$).`,
          checkType: 'number',
          expectedValue: -0.3375,
          alternateValues: [-0.675],
          tolerance: 0.003,
          unitOrFormatHint: 'Số thập phân (-0.3375 hoặc -0.675)',
          formulaHint: String.raw`$\frac{\partial L}{\partial W^{(2)}_1} = \delta^{(2)} \cdot a^{(1)}_1$`,
          stepByStepSolution: String.raw`- Theo half-MSE: $\frac{\partial L}{\partial W^{(2)}_1} = (-0.675)(0.5) = -0.3375$ (và $\frac{\partial L}{\partial W^{(2)}_2} = (-0.675)(0.25) = -0.16875$).
- Theo plain MSE: $[-0.675, -0.3375]$.`,
        },
        {
          id: 'm11-hw6-c-dw2-2',
          label: '6c (∂L/∂W⁽²⁾₂)',
          prompt: String.raw`Tính gradient $\frac{\partial L}{\partial W^{(2)}_2}$ (phần tử thứ 2 của $W^{(2)}$).`,
          checkType: 'number',
          expectedValue: -0.16875,
          alternateValues: [-0.3375],
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (-0.16875 hoặc -0.3375)',
          formulaHint: String.raw`$\frac{\partial L}{\partial W^{(2)}_2} = \delta^{(2)} \cdot a^{(1)}_2$`,
          stepByStepSolution: String.raw`- Theo half-MSE: $(-0.675)(0.25) = -0.16875$.
- Theo plain MSE: $(-1.35)(0.25) = -0.3375$.`,
        },
        {
          id: 'm11-hw6-c-db1-1',
          label: '6c (∂L/∂b⁽¹⁾₁)',
          prompt: String.raw`Tính gradient $\frac{\partial L}{\partial b^{(1)}_1}$ (tương ứng $\delta^{(1)}_1$).`,
          checkType: 'number',
          expectedValue: -0.27,
          alternateValues: [-0.54],
          tolerance: 0.003,
          unitOrFormatHint: 'Số thập phân (-0.27 hoặc -0.54)',
          formulaHint: String.raw`$\delta^{(1)} = (W^{(2)})^\top \delta^{(2)} \odot \mathbb{I}(z^{(1)} > 0)$`,
          stepByStepSolution: String.raw`Vì $z^{(1)}_1 = 0.5 > 0$ và $z^{(1)}_2 = 0.25 > 0$, đạo hàm ReLU đều bằng $1$:
- Theo half-MSE:
$$\delta^{(1)}_1 = W^{(2)}_1 \delta^{(2)} \cdot 1 = 0.4 \times (-0.675) = -0.27$$
$$\delta^{(1)}_2 = W^{(2)}_2 \delta^{(2)} \cdot 1 = (-0.3) \times (-0.675) = 0.2025$$
Vậy $\nabla_{b^{(1)}} L = [-0.27, 0.2025]^\top$ (plain MSE: $[-0.54, 0.405]^\top$).`,
        },
        {
          id: 'm11-hw6-c-db1-2',
          label: '6c (∂L/∂b⁽¹⁾₂)',
          prompt: String.raw`Tính gradient $\frac{\partial L}{\partial b^{(1)}_2}$ (tương ứng $\delta^{(1)}_2$).`,
          checkType: 'number',
          expectedValue: 0.2025,
          alternateValues: [0.405],
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (0.2025 hoặc 0.405)',
          formulaHint: String.raw`$\delta^{(1)}_2 = W^{(2)}_2 \delta^{(2)} \cdot \mathbb{I}(z^{(1)}_2 > 0)$`,
          stepByStepSolution: String.raw`- Theo half-MSE: $(-0.3)(-0.675) = 0.2025$.
- Theo plain MSE: $(-0.3)(-1.35) = 0.405$.`,
        },
        {
          id: 'm11-hw6-c-dw1',
          label: '6c (∂L/∂W⁽¹⁾₁₁)',
          prompt: String.raw`Tính gradient $\frac{\partial L}{\partial W^{(1)}_{1,1}}$ (hàng 1, cột 1 của $W^{(1)}$) và kiểm tra toàn bộ ma trận $\nabla_{W^{(1)}} L$ trong lời giải.`,
          checkType: 'number',
          expectedValue: -0.27,
          alternateValues: [-0.54],
          tolerance: 0.003,
          unitOrFormatHint: 'Số thập phân (-0.27 hoặc -0.54)',
          formulaHint: String.raw`$\nabla_{W^{(1)}} L = \delta^{(1)} x^\top$`,
          stepByStepSolution: String.raw`Nhân ngoài $\delta^{(1)} x^\top$ với $x = [1.0, 0.5]^\top$:
- **Theo half-MSE:**
$$\nabla_{W^{(1)}} L = \begin{bmatrix} -0.27 \\ 0.2025 \end{bmatrix} \begin{bmatrix} 1.0 & 0.5 \end{bmatrix} = \begin{bmatrix} -0.27 & -0.135 \\ 0.2025 & 0.10125 \end{bmatrix}$$
- **Theo plain MSE:**
$$\nabla_{W^{(1)}} L = \begin{bmatrix} -0.54 & -0.27 \\ 0.405 & 0.2025 \end{bmatrix}$$`,
        },
        {
          id: 'm11-hw6-d-w2',
          label: '6d (W⁽²⁾ mới)',
          prompt: String.raw`Cập nhật phần tử $W^{(2)}_{1,\text{new}}$ với learning rate $\eta = 0.1$ (và đối chiếu toàn bộ tham số mới ở lời giải).`,
          checkType: 'number',
          expectedValue: 0.43375,
          alternateValues: [0.4675],
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (0.43375 hoặc 0.4675)',
          formulaHint: String.raw`$\theta_{\text{new}} = \theta - \eta \nabla_\theta L$`,
          stepByStepSolution: String.raw`Áp dụng $\theta_{\text{new}} = \theta - 0.1 \nabla_\theta L$:

**Theo half-MSE:**
- $W^{(2)}_{\text{new}} = [0.4 - 0.1(-0.3375),\; -0.3 - 0.1(-0.16875)] = [0.43375,\; -0.283125]$
- $b^{(2)}_{\text{new}} = 0.2 - 0.1(-0.675) = 0.2675$
- $W^{(1)}_{\text{new}} = \begin{bmatrix} 0.5 - 0.1(-0.27) & -0.2 - 0.1(-0.135) \\ 0.3 - 0.1(0.2025) & 0.1 - 0.1(0.10125) \end{bmatrix} = \begin{bmatrix} 0.527 & -0.1865 \\ 0.27975 & 0.089875 \end{bmatrix}$
- $b^{(1)}_{\text{new}} = [0.1 - 0.1(-0.27),\; -0.1 - 0.1(0.2025)] = [0.127,\; -0.12025]$

**Theo plain MSE:**
- $W^{(2)}_{\text{new}} = [0.4675,\; -0.26625]$, $b^{(2)}_{\text{new}} = 0.335$
- $W^{(1)}_{\text{new}} = \begin{bmatrix} 0.554 & -0.173 \\ 0.2595 & 0.07975 \end{bmatrix}$, $b^{(1)}_{\text{new}} = [0.154,\; -0.1405]$`,
        },
        {
          id: 'm11-hw6-d-b2',
          label: '6d (b⁽²⁾ mới)',
          prompt: String.raw`Tính giá trị cập nhật $b^{(2)}_{\text{new}}$ với learning rate $\eta = 0.1$.`,
          checkType: 'number',
          expectedValue: 0.2675,
          alternateValues: [0.335],
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (0.2675 hoặc 0.335)',
          formulaHint: String.raw`$b^{(2)}_{\text{new}} = b^{(2)} - \eta \frac{\partial L}{\partial b^{(2)}}$`,
          stepByStepSolution: String.raw`- Theo half-MSE: $0.2 - 0.1(-0.675) = 0.2675$.
- Theo plain MSE: $0.2 - 0.1(-1.35) = 0.335$.`,
        },
        {
          id: 'm11-hw6-d-w1',
          label: '6d (W⁽¹⁾₁₁ mới)',
          prompt: String.raw`Tính giá trị cập nhật $W^{(1)}_{1,1,\text{new}}$ với learning rate $\eta = 0.1$.`,
          checkType: 'number',
          expectedValue: 0.527,
          alternateValues: [0.554],
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (0.527 hoặc 0.554)',
          formulaHint: String.raw`$W^{(1)}_{1,1,\text{new}} = W^{(1)}_{1,1} - \eta \frac{\partial L}{\partial W^{(1)}_{1,1}}$`,
          stepByStepSolution: String.raw`- Theo half-MSE: $0.5 - 0.1(-0.27) = 0.527$.
- Theo plain MSE: $0.5 - 0.1(-0.54) = 0.554$.`,
        },
      ],
    },
    {
      id: 'm11-hw7',
      title: 'Câu 7 (Bổ sung theo C3-TrainingANN.pdf): AdamW vs Adam+L2 & Label Smoothing',
      isSupplemental: true,
      statement: String.raw`Xét một tham số vô hướng tại bước tối ưu đầu tiên $t = 1$ (với $m_0 = 0, v_0 = 0$):
- Giá trị ban đầu: $\theta_0 = 2.0$
- Gradient của hàm mất mát dữ liệu: $g_1 = 0.5$
- Siêu tham số: $\eta = 0.1$, $\beta_1 = 0.9$, $\beta_2 = 0.999$, hệ số weight decay $\lambda = 0.1$ (bỏ qua $\epsilon = 10^{-8}$ trong tính tay).`,
      subQuestions: [
        {
          id: 'm11-hw7-a',
          label: '7a (Adam + Coupled L2)',
          prompt: String.raw`Nếu dùng **Adam thông thường với L2 regularization cộng vào loss** ($g_1^{\text{total}} = g_1 + \lambda\theta_0$), hãy tính giá trị $\theta_1$ sau bước $t = 1$.`,
          checkType: 'number',
          expectedValue: 1.9,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.9)',
          formulaHint: String.raw`Tại $t = 1$ với $m_0 = v_0 = 0$, $\hat{m}_1 = g_1^{\text{total}}$ và $\sqrt{\hat{v}_1} = |g_1^{\text{total}}|$, nên tỉ số $\hat{m}_1/\sqrt{\hat{v}_1} = \operatorname{sign}(g_1^{\text{total}})$!`,
          stepByStepSolution: String.raw`1. Gradient tổng cộng gồm L2: $g_1^{\text{total}} = 0.5 + 0.1 \times 2.0 = 0.7$.
2. Hiệu chỉnh độ chệch ở $t = 1$:
- $m_1 = (1 - \beta_1) g_1^{\text{total}} \implies \hat{m}_1 = \frac{m_1}{1-\beta_1} = g_1^{\text{total}} = 0.7$.
- $v_1 = (1 - \beta_2) (g_1^{\text{total}})^2 \implies \hat{v}_1 = \frac{v_1}{1-\beta_2} = (0.7)^2 \implies \sqrt{\hat{v}_1} = 0.7$.
3. Do tử và mẫu khử sạch độ lớn của $g_1^{\text{total}}$, bước nhảy thành $\frac{0.7}{0.7} = 1.0$:
$$\theta_1^{\text{Adam+L2}} = 2.0 - 0.1 \times 1.0 = \mathbf{1.9}$$
*(Nhận xét quan trọng: Lực phạt L2 bị chuẩn hóa thích nghi xóa sạch độ lớn tại bước $t = 1$!)*`,
        },
        {
          id: 'm11-hw7-b',
          label: '7b (AdamW Decoupled)',
          prompt: String.raw`Nếu dùng **AdamW** ($\theta_1 = (1 - \eta\lambda)\theta_0 - \eta\frac{\hat{m}_1}{\sqrt{\hat{v}_1}}$ chỉ dùng gradient dữ liệu $g_1 = 0.5$), hãy tính giá trị $\theta_1$.`,
          checkType: 'number',
          expectedValue: 1.88,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.88)',
          formulaHint: String.raw`$(1 - \eta\lambda)\theta_0 = (1 - 0.1 \times 0.1) \times 2.0 = 1.98$, rồi trừ $\eta \cdot \frac{\hat{m}_1}{\sqrt{\hat{v}_1}} = 0.1 \times 1.0$.`,
          stepByStepSolution: String.raw`1. Với $g_1 = 0.5 > 0$, tương tự ta có $\frac{\hat{m}_1}{\sqrt{\hat{v}_1}} = \frac{0.5}{0.5} = 1.0$.
2. Áp dụng công thức **AdamW** (C3-TrainingANN.pdf p.43):
$$\theta_1^{\text{AdamW}} = (1 - 0.1 \times 0.1)(2.0) - 0.1(1.0) = 1.98 - 0.1 = \mathbf{1.88}$$
Weight decay tác động đúng tỷ lệ $(1 - \eta\lambda)$ tách biệt khỏi chuẩn hóa gradient!`,
        },
        {
          id: 'm11-hw7-c',
          label: '7c (Label Smoothing CE)',
          prompt: String.raw`Cho bài toán phân lớp $K = 3$ lớp, mẫu có nhãn thật là lớp $1$, xác suất dự đoán của mô hình là $p = [0.5,\; 0.3,\; 0.2]$. Áp dụng **Label Smoothing** với $\epsilon = 0.2$ theo công thức C3-TrainingANN.pdf p.12 ($y_{y_i}=1-\epsilon$, các lớp khác $\frac{\epsilon}{K-1}$), hãy tính giá trị Loss Cross-Entropy làm tròn 4 chữ số thập phân.`,
          checkType: 'number',
          expectedValue: 0.8359,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân 4 chữ số (vd: 0.8359)',
          formulaHint: String.raw`Vector nhãn làm mượt là $y^{\text{smooth}} = [0.8,\; 0.1,\; 0.1]$, tính $-\sum_{k=1}^3 y_k^{\text{smooth}}\ln p_k$.`,
          stepByStepSolution: String.raw`1. Với $K = 3, \epsilon = 0.2$ và nhãn thật là lớp $1$:
- $y_1^{\text{smooth}} = 1 - 0.2 = 0.8$
- $y_2^{\text{smooth}} = y_3^{\text{smooth}} = \frac{0.2}{3 - 1} = 0.1$
2. Tính Cross-Entropy với $p = [0.5, 0.3, 0.2]$:
$$L = -\big(0.8\ln(0.5) + 0.1\ln(0.3) + 0.1\ln(0.2)\big)$$
$$= -\big(0.8(-0.69315) + 0.1(-1.20397) + 0.1(-1.60944)\big) = 0.55452 + 0.12040 + 0.16094 \approx \mathbf{0.8359}$$`,
        },
      ],
    },
  ],
};
