import { CourseModule } from '../../types/course';

export const module10: CourseModule = {
  id: 'm10',
  number: 11,
  part: 'deeplearning',
  title: 'Chính Quy Hóa Trong Học Sâu (Regularization & Dropout)',
  englishTitle: 'Regularization in Deep Learning',
  subtitle:
    'Kiểm soát overfitting qua đánh đổi Bias–Variance: chuẩn phạt L2 vs L1, tối ưu có ràng buộc KKT, Dataset Augmentation, Noise Injection, Early Stopping, Parameter Sharing, Dropout, BatchNorm/LayerNorm & Label Smoothing.',
  estimatedMinutes: 130,
  prerequisites: ['m09'],
  pdfResources: [
    {
      title: 'Slide gốc: Ch04 - Regularization in Deep Learning',
      filename: 'Ch04-Regularization.pdf',
      type: 'slide',
      pageCount: 37,
    },
    {
      title: 'Slide 2026: Training Algorithms (Norm, Dropout, Label Smoothing)',
      filename: 'C3-TrainingANN.pdf',
      type: 'slide',
      pageCount: 64,
    },
  ],
  sections: [
    {
      id: 'm10-s1',
      title: '1. Bản chất Chính quy hóa & Đánh đổi Bias–Variance',
      englishTerms: [
        'Generalization',
        'Regularization',
        'Bias-Variance Trade-off',
        'Model Capacity',
        'Unregularized Bias',
      ],
      slidePages: '3–6 (Ch04-Regularization.pdf)',
      whyItMatters: String.raw`Mạng nơ-ron sâu thường có hàng triệu tham số — sức chứa (capacity) đủ lớn để ghi nhớ toàn bộ nhiễu của tập huấn luyện. Mục tiêu tối thượng của Học Máy không phải làm training error về 0, mà là giảm tối đa **test error (generalization error)**. Chính quy hóa (Regularization) là tập hợp các chiến lược giúp kiểm soát sức chứa hiệu dụng của mô hình nhằm tổng quát hóa tốt trên dữ liệu chưa từng thấy.`,
      intuition: String.raw`Hãy tưởng tượng một sinh viên giải đề cương có 20 bài toán mẫu. Nếu không bị ràng buộc gì, cậu ta có thể học thuộc lòng 20 đáp số lẻ (Training error = 0%, nhưng Variance cực cao — gặp đề thi thật đổi số là sai sạch). Chính quy hóa giống như việc thầy giáo đặt ra nguyên tắc: *"Cậu chỉ được phép ghi tối đa 1 trang công thức ngắn gọn (ràng buộc/phạt độ phức tạp)"*. Điều này làm điểm luyện tập ở nhà có thể giảm nhẹ từ 10 xuống 9.5 (tăng nhẹ Bias), nhưng bù lại giúp cậu hiểu bản chất và đạt điểm cao ổn định trong phòng thi thật (giảm mạnh Variance và Test error)!`,
      mathContent: String.raw`### 1.1 Định nghĩa Regularization & Đánh đổi Bias–Variance (Slide trang 4–5)

- **Vấn đề trung tâm của ML:** Khả năng tổng quát hóa (Generalization).
- **Regularization:** Bất kỳ sửa đổi nào đối với thuật toán học nhằm **giảm lỗi kiểm thử (test error)**, ngay cả khi việc đó làm **tăng nhẹ lỗi huấn luyện (training error)**.
- Về mặt thống kê, chính quy hóa hoạt động bằng cách đánh đổi **tăng nhẹ độ chệch (Bias)** để **giảm mạnh phương sai (Variance)** của bộ ước lượng. Một bộ chính quy hóa hiệu quả thực hiện một "thương vụ có lời" (profitable trade): giảm Variance vượt trội so với phần Bias tăng thêm.

### 1.2 Cấu trúc Phạt Chuẩn Tham số & Vì sao KHÔNG phạt Bias (Slide trang 6)

Cách tiếp cận phổ biến nhất là cộng thêm hàm phạt chuẩn tham số $\Omega(\theta)$ vào hàm mục tiêu gốc $J(\theta; X, y)$:

$$\tilde{J}(\theta; X, y) = J(\theta; X, y) + \alpha \Omega(\theta), \qquad \alpha \in [0, \infty)$$

- Siêu tham số $\alpha$ (hoặc $\lambda$) cân bằng mức độ ưu tiên giữa việc khớp dữ liệu ($J$) và việc giữ tham số nhỏ/đơn giản ($\Omega$).
- **Quy tắc quan trọng trong Mạng Nơ-ron:** $\Omega$ chỉ phạt **ma trận trọng số $W$** của phép biến đổi affine tại mỗi lớp, còn **vector bias $b$ được giữ nguyên không phạt**.
  - *Lý do:* Mỗi trọng số $w_{ij}$ xác định tương tác giữa hai biến (cần nhiều dữ liệu để ước lượng chính xác), trong khi mỗi bias $b_i$ chỉ dịch chuyển ngưỡng của một biến đơn lẻ — việc không phạt bias không làm tăng đáng kể phương sai mà tránh gây **underfitting** nghiêm trọng.`,
      formulas: [
        {
          label: 'Hàm mục tiêu có chính quy hóa',
          latex: String.raw`\tilde{J}(\theta; X, y) = J(\theta; X, y) + \alpha \Omega(w)`,
          meaning: String.raw`$\alpha = 0$ tương ứng không chính quy hóa; $\alpha$ càng lớn phạt trọng số càng mạnh. Bias $b$ không nằm trong $\Omega(w)$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Regularization nhằm giảm test error, sẵn sàng chấp nhận training error tăng nhẹ.`,
        String.raw`Cơ chế cốt lõi là đánh đổi một lượng nhỏ Bias lấy sự sụt giảm lớn của Variance.`,
        String.raw`Trong NN, chỉ áp dụng parameter norm penalty lên trọng số $W$, không áp dụng lên bias $b$.`,
      ],
      commonPitfalls: [
        String.raw`Áp dụng weight decay lên cả tham số bias $b$ (hoặc tham số scale $\gamma$ của BatchNorm): dễ gây hiện tượng underfitting vì ép đầu ra phải đi qua gốc tọa độ.`,
      ],
    },
    {
      id: 'm10-s2',
      title: '2. Phạt Chuẩn Tham số: L2 (Weight Decay) vs L1 (LASSO)',
      englishTerms: [
        'L2 Regularization (Weight Decay / Ridge)',
        'Tikhonov Regularization',
        'Hessian Eigenvector Scaling',
        'L1 Regularization (LASSO)',
        'Sparsity & Feature Selection',
      ],
      slidePages: '6–9 (Ch04-Regularization.pdf)',
      whyItMatters: String.raw`Hai chuẩn phạt $L_2$ và $L_1$ trông chỉ khác nhau ở lũy thừa bình phương vs trị tuyệt đối, nhưng hành vi tối ưu lại khác nhau một trời một vực: $L_2$ co dãn trọng số thông minh theo độ cong Hessian (hướng ít thông tin bị co mạnh, hướng quan trọng giữ lại), còn $L_1$ cắt nhiều trọng số về đúng $0$ tuyệt đối để chọn đặc trưng.`,
      intuition: String.raw`- **$L_2$ (Weight Decay)** giống lực lò xo Hooke $F = -\alpha w$: trọng số càng lớn bị kéo về $0$ càng mạnh, nhưng khi càng tiến gần $0$ lực kéo càng yếu đi nên không bao giờ tắt hẳn về $0$ — nó chỉ chia tỷ lệ từng hướng theo độ "cứng" (curvature) của thung lũng hàm mất mát.
- **$L_1$ (LASSO)** giống lực ma sát trượt hằng số $F = -\alpha \operatorname{sign}(w)$: dù trọng số còn nhỏ xíu ($0.01$), lực đẩy vẫn giữ nguyên độ lớn $\alpha$, đủ sức quét sạch các trọng số dư thừa về đúng $0$!`,
      mathContent: String.raw`### 2.1 Chính quy hóa L2 / Weight Decay / Ridge (Slide trang 7)

Đặt $\Omega(w) = \frac{1}{2} w^T w = \frac{1}{2}\|w\|_2^2$. Hàm mục tiêu và gradient:

$$\tilde{J}(w; X, y) = J(w; X, y) + \frac{\alpha}{2} w^T w \implies \nabla_w \tilde{J}(w; X, y) = \alpha w + \nabla_w J(w; X, y)$$

**Bước cập nhật Gradient Descent (tốc độ học $\epsilon$):**

$$w \leftarrow w - \epsilon\big(\alpha w + \nabla_w J(w; X, y)\big) = (1 - \epsilon\alpha) w - \epsilon \nabla_w J(w; X, y)$$

Hệ số $(1 - \epsilon\alpha) < 1$ nhân vào $w$ trước mỗi bước gradient giải thích tên gọi **Weight Decay (suy giảm trọng số)**.

#### Phân tích sâu: Tác động theo các vector riêng của ma trận Hessian
Xấp xỉ bậc hai hàm mất mát $J(w)$ quanh điểm cực tiểu không chính quy hóa $w^*$ (với ma trận Hessian $H = \nabla^2 J(w^*)$ đối xứng xác định dương, khai triển riêng $H = Q \Lambda Q^T$):

$$\hat{J}(w) = J(w^*) + \frac{1}{2}(w - w^*)^T H (w - w^*)$$

Khi thêm phạt $\frac{\alpha}{2} w^T w$, nghiệm tối ưu mới $\tilde{w}$ thỏa mãn $(H + \alpha I)\tilde{w} = H w^*$, suy ra trong hệ tọa độ riêng $Q$ của $H$:

$$Q^T \tilde{w} = (\Lambda + \alpha I)^{-1} \Lambda (Q^T w^*) \implies (Q^T \tilde{w})_i = \frac{\lambda_i}{\lambda_i + \alpha} (Q^T w^*)_i$$

- **Nếu $\lambda_i \gg \alpha$** (hướng có độ cong lớn, dữ liệu ràng buộc chặt): $\frac{\lambda_i}{\lambda_i + \alpha} \approx 1 \implies$ thành phần trọng số **hầu như không đổi**.
- **Nếu $\lambda_i \ll \alpha$** (hướng phẳng ít thông tin, dễ khớp nhiễu): $\frac{\lambda_i}{\lambda_i + \alpha} \approx 0 \implies$ thành phần trọng số **bị co mạnh về $0$**!

### 2.2 Chính quy hóa L1 / LASSO (Slide trang 8–9)

Đặt $\Omega(w) = \|w\|_1 = \sum_i |w_i|$. Hàm mục tiêu và subgradient (với $\operatorname{sign}(w_i) = \pm 1$ khi $w_i \neq 0$):

$$\tilde{J}(w; X, y) = J(w; X, y) + \alpha \|w\|_1 \implies \nabla_w \tilde{J}(w; X, y) = \alpha \operatorname{sign}(w) + \nabla_w J(w; X, y)$$

- **Điểm khác biệt then chốt:** Đóng góp của phạt $L_1$ vào gradient là $\pm \alpha$ (**hằng số**, không tỷ lệ tuyến tính với $|w_i|$ như $L_2$).
- Trong xấp xỉ bậc hai đường chéo quanh $w^*$, nghiệm $L_1$ có dạng **Soft-Thresholding**: $\tilde{w}_i = \operatorname{sign}(w_i^*) \max\big(|w_i^*| - \frac{\alpha}{H_{ii}}, 0\big)$. Mọi thành phần thỏa $|w_i^*| \le \frac{\alpha}{H_{ii}}$ bị **triệt tiêu về đúng $0$**.
- Nhờ **tính thưa (sparsity)** này, $L_1$ được sử dụng rộng rãi như một cơ chế **chọn lọc đặc trưng (feature selection)** tự động.`,
      formulas: [
        {
          label: 'Cập nhật Weight Decay (L2) & Co giãn Hessian',
          latex: String.raw`w \leftarrow (1 - \epsilon\alpha)w - \epsilon\nabla_w J, \qquad (Q^T \tilde{w})_i = \frac{\lambda_i}{\lambda_i + \alpha} (Q^T w^*)_i`,
          meaning: String.raw`$L_2$ chỉ co mạnh các phương có trị riêng Hessian $\lambda_i \ll \alpha$ (ít thông tin) và bảo toàn các phương có $\lambda_i \gg \alpha$.`,
        },
        {
          label: 'Gradient L1 (LASSO) & Soft-Thresholding',
          latex: String.raw`\nabla_w \tilde{J}_{L_1} = \alpha\operatorname{sign}(w) + \nabla_w J, \qquad \tilde{w}_i = \operatorname{sign}(w_i^*)\max\!\left(|w_i^*| - \frac{\alpha}{H_{ii}}, 0\right)`,
          meaning: String.raw`Lực đẩy hằng số $\alpha$ cắt sạch các trọng số có đóng góp yếu về đúng $0$, tạo mô hình thưa.`,
        },
      ],
      keyTakeaways: [
        String.raw`$L_2$ (Weight Decay) nhân hệ số $(1 - \epsilon\alpha)$ trước bước gradient và co từng thành phần theo $\frac{\lambda_i}{\lambda_i + \alpha}$ trong không gian riêng của Hessian.`,
        String.raw`$L_1$ (LASSO) dùng subgradient hằng số $\alpha \operatorname{sign}(w)$, tạo ra nhiều trọng số bằng đúng $0$ (sparse solution).`,
        String.raw`Về hình học: quả cầu $L_2$ tròn nhẵn nên tiếp điểm với elip loss hiếm khi rơi đúng lên trục tọa độ; hình thoi $L_1$ có đỉnh nhọn trên trục nên dễ chạm đúng tại $w_i = 0$.`,
      ],
      commonPitfalls: [
        String.raw`Nghĩ rằng $L_2$ tạo trọng số bằng $0$ — thực tế $L_2$ chỉ làm trọng số nhỏ đi đồng đều theo hướng cong nhỏ, hiếm khi đạt đúng $0$.`,
        String.raw`Nhầm lẫn rằng $L_2$ cộng $\alpha w$ luôn tương đương Weight Decay $(1 - \epsilon\alpha)w$ trong mọi optimizer: chúng chỉ tương đương với SGD chuẩn, còn với Adam (adaptive learning rate) thì Weight Decay tách rời (AdamW) mới đúng tinh thần suy giảm trọng số.`,
      ],
    },
    {
      id: 'm10-s3',
      title: '3. Tối ưu có Ràng buộc (Constrained Optimization) & Điều kiện KKT',
      englishTerms: [
        'Constrained Optimization',
        'Feasible Set & Norm Ball',
        'Projected Gradient Descent',
        'Generalized Lagrangian',
        'KKT Multipliers',
      ],
      slidePages: '10–15 (Ch04-Regularization.pdf)',
      whyItMatters: String.raw`Thay vì cộng phạt $\alpha \Omega(\theta)$ vào hàm mục tiêu, ta có thể trực tiếp ép trọng số nằm trong một "vùng an toàn" cố định, chẳng hạn quả cầu chuẩn $\|\theta\| \le k$. Cách tiếp cận tối ưu có ràng buộc (Constrained Optimization) và phương pháp nhân tử Karush–Kuhn–Tucker (KKT) giải thích mối liên hệ chặt chẽ giữa hai góc nhìn này và vì sao ràng buộc tường minh (như max-norm) ổn định hơn trong thực hành.`,
      intuition: String.raw`Hình dung bạn muốn giữ một chú chó không chạy quá xa khỏi cột nhà:
- **Dạng Penalty ($\alpha \Omega(w)$):** buộc một sợi dây cao su vào cổ chó — đi càng xa lực kéo về càng mạnh, nhưng nếu có một cục xương hấp dẫn ngoài kia (gradient dữ liệu cực lớn), sợi dây vẫn có thể giãn quá mức.
- **Dạng Constraint ($\|w\| \le k$):** dựng một hàng rào tròn bán kính $k$ quanh cột — bất cứ khi nào chú chó bước ra ngoài hàng rào sau một bước chạy, ta lập tức kéo thẳng chú về sát mép hàng rào (**Projection**). Trọng số không bao giờ bùng nổ vượt ngưỡng $k$!`,
      mathContent: String.raw`### 3.1 Bài toán Tối ưu có Ràng buộc & Phép Chiếu (Slide trang 11–12)

Ta muốn tìm $\min_{x \in S} f(x)$ trong tập các điểm khả thi (feasible set) $S$, phổ biến nhất là ràng buộc chuẩn:

$$S = \{x : \|x\| \le k\} \quad (\text{ví dụ } \|x\|_2 \le 1)$$

**Cách tiếp cận bằng Projected Gradient Descent:**
- Dùng bước học nhỏ $\epsilon$: thực hiện một bước gradient descent tự do $x_{\text{temp}} = x - \epsilon \nabla_x f(x)$, sau đó **chiếu (project)** kết quả trở lại vào tập $S$:
  - Với quả cầu $L_2$ bán kính $k$: nếu $\|x_{\text{temp}}\|_2 \le k$ thì giữ nguyên; nếu $\|x_{\text{temp}}\|_2 > k$ thì gán $x \leftarrow k \frac{x_{\text{temp}}}{\|x_{\text{temp}}\|_2}$.
- Nếu dùng line search, chỉ tìm bước $\epsilon$ sao cho điểm mới nằm trong $S$, hoặc chiếu từng điểm trên đường tìm kiếm về $S$.

### 3.2 Lagrangian Tổng quát & Nhân tử KKT (Slide trang 13–15)

Xét tập ràng buộc đẳng thức $g^{(i)}(x) = 0$ và bất đẳng thức $h^{(j)}(x) \le 0$. Ta đưa vào các nhân tử KKT $\lambda_i$ và $\alpha_j \ge 0$ để lập hàm **Generalized Lagrangian**:

$$\mathcal{L}(x, \lambda, \alpha) = f(x) + \sum_i \lambda_i g^{(i)}(x) + \sum_j \alpha_j h^{(j)}(x)$$

Bài toán tối ưu có ràng buộc $\min_{x \in S} f(x)$ tương đương với bài toán minimax không ràng buộc:

$$\min_x \max_{\lambda} \max_{\alpha, \alpha \ge 0} \mathcal{L}(x, \lambda, \alpha)$$

- **Vì sao tương đương?**
  - Nếu $x \in S$ (mọi ràng buộc thỏa mãn: $g^{(i)}(x)=0$ và $h^{(j)}(x) \le 0$): để cực đại hóa theo $\alpha \ge 0$, buộc phải chọn $\alpha_j = 0$ khi $h^{(j)}(x) < 0$, nên $\max_{\lambda} \max_{\alpha \ge 0} \mathcal{L}(x, \lambda, \alpha) = f(x)$.
  - Nếu $x \notin S$ (có ít nhất 1 ràng buộc bị vi phạm, vd $h^{(j)}(x) > 0$): đẩy $\alpha_j \to +\infty$ sẽ làm $\mathcal{L} \to +\infty$! Do đó $\min_x$ sẽ không bao giờ chọn điểm bất khả thi.

### 3.3 So sánh Norm Ball Constraint vs Penalty ($\alpha \Omega(w)$)

Theo điều kiện KKT, ràng buộc $\|w\| \le k$ tương ứng với tồn tại một nhân tử $\alpha^* \ge 0$ sao cho tối thiểu hóa $J(w) + \alpha^* (\Omega(w) - k)$ cho cùng nghiệm. Tuy nhiên, dùng **ràng buộc trực tiếp (chiếu lại quả cầu chuẩn)** có 2 ưu điểm lớn:
1. Chỉ định trực tiếp ngưỡng tối đa $k$ của trọng số mà không cần dò tham số $\alpha$ gián tiếp.
2. Tránh được hiện tượng "dead units" khi phạt $L_2$/$L_1$ quá mạnh, và ngăn bùng nổ trọng số hiệu quả hơn khi dùng learning rate lớn.`,
      formulas: [
        {
          label: 'Generalized Lagrangian & Bài toán Minimax KKT',
          latex: String.raw`\mathcal{L}(x, \lambda, \alpha) = f(x) + \sum_i \lambda_i g^{(i)}(x) + \sum_j \alpha_j h^{(j)}(x), \qquad \min_x \max_\lambda \max_{\alpha \ge 0} \mathcal{L}(x, \lambda, \alpha)`,
          meaning: String.raw`Biến bài toán ràng buộc thành bài toán không ràng buộc bằng cách phạt $+\infty$ mọi điểm vi phạm tập khả thi $S$.`,
        },
        {
          label: 'Phép chiếu lên quả cầu L2 bán kính k',
          latex: String.raw`\Pi_{\|w\|_2 \le k}(w) = \begin{cases} w & \text{nếu } \|w\|_2 \le k \\ k \frac{w}{\|w\|_2} & \text{nếu } \|w\|_2 > k \end{cases}`,
          meaning: String.raw`Dùng trong Projected Gradient Descent (ví dụ Max-Norm constraint cho cột ma trận trọng số).`,
        },
      ],
      keyTakeaways: [
        String.raw`Projected Gradient Descent đi một bước gradient tự do rồi chiếu về tập khả thi $S = \{w : \|w\| \le k\}$.`,
        String.raw`KKT cho phép quy bài toán tối ưu có ràng buộc $\min_{x\in S} f(x)$ về minimax của Generalized Lagrangian $\mathcal{L}(x,\lambda,\alpha)$ với $\alpha \ge 0$ cho ràng buộc bất đẳng thức.`,
        String.raw`Ràng buộc chuẩn tường minh (như Max-Norm) ổn định hơn hàm phạt khi kết hợp learning rate cao và tránh các đơn vị bị kéo tụt về $0$.`,
      ],
      commonPitfalls: [
        String.raw`Quên điều kiện dấu $\alpha_j \ge 0$ cho ràng buộc bất đẳng thức $h^{(j)}(x) \le 0$: nếu cho phép $\alpha_j < 0$ khi $h^{(j)}(x) > 0$, hàm $\max_{\alpha}$ không còn phạt $+\infty$ điểm vi phạm nữa.`,
      ],
    },
    {
      id: 'm10-s4',
      title: '4. Tăng cường Dữ liệu (Dataset Augmentation) & Tiêm Nhiễu (Noise Injection)',
      englishTerms: [
        'Dataset Augmentation',
        'Label-Preserving Transformations',
        'Noise Injection',
        'Denoising Autoencoder',
        'Weight Noise & Flat Minima',
      ],
      slidePages: '16–20 (Ch04-Regularization.pdf)',
      whyItMatters: String.raw`Cách hiệu quả nhất để mô hình tổng quát hóa tốt hơn là huấn luyện trên nhiều dữ liệu hơn. Vì thu thập dữ liệu thật rất tốn kém, ta tạo "dữ liệu giả hợp lệ" từ dữ liệu sẵn có (Dataset Augmentation) hoặc chủ động tiêm nhiễu vào đầu vào, lớp ẩn và trọng số để ép mạng trở nên miễn nhiễm trước các nhiễu loạn nhỏ.`,
      intuition: String.raw`Nếu bạn luyện nhận diện con mèo chỉ qua ảnh chụp chính diện, khi gặp con mèo hơi nghiêng đầu hay đổi ánh sáng là mạng bối rối ngay. Dataset Augmentation giống như xoay nhẹ ảnh, dịch chuyển vài pixel, chỉnh độ sáng để dạy mạng rằng: *"Dù ảnh biến dạng chút ít, bản chất vẫn là con mèo!"*. Còn tiêm nhiễu vào lớp ẩn hay trọng số giống như tập đi thăng bằng khi thỉnh thoảng bị đẩy nhẹ: hệ thống buộc phải tìm vùng thung lũng rộng và phẳng (**flat minima**) thay vì đứng chênh vênh trên mũi kim.`,
      mathContent: String.raw`### 4.1 Tăng cường Dữ liệu (Dataset Augmentation — Slide trang 17–18)

- Trong thực tế lượng dữ liệu có nhãn luôn hữu hạn $\implies$ tạo thêm dữ liệu giả (fake data) cho tập huấn luyện mà **không làm thay đổi nhãn đúng $y$**.
- **Nhận diện ảnh (Object Recognition):** Ảnh có số chiều cao và chứa vô số yếu tố biến thiên (góc quay, tỷ lệ, độ sáng...). Các phép biến đổi hiệu quả: tịnh tiến vài pixel, xoay nhẹ, co giãn (scaling), biến đổi affine, thay đổi màu sắc...
- **Nhận dạng tiếng nói (Speech Recognition):** Thêm nhiễu nền, thay đổi tốc độ nói hoặc dịch cao độ nhẹ.
- **Giới hạn cẩn trọng:** Tuyệt đối tránh các phép biến đổi làm thay đổi nhãn lớp (ví dụ trong bài toán nhận diện ký tự OCR, lật ngang biến chữ ` + String.raw`\text{'b'}` + String.raw` thành ` + String.raw`\text{'d'}` + String.raw`, xoay $180^\circ$ biến ` + String.raw`\text{'6'}` + String.raw` thành ` + String.raw`\text{'9'}` + String.raw`!).

### 4.2 Tiêm Nhiễu (Noise Injection — Slide trang 19–20)

Mạng nơ-ron vốn không tự nhiên bền vững trước nhiễu (ví dụ nhiễu đối kháng nhỏ có thể làm sai lệch dự đoán). Chủ động tiêm nhiễu khi huấn luyện mang lại 3 lợi ích lớn:

1. **Tiêm nhiễu vào đầu vào $x + \varepsilon$ ($\varepsilon \sim \mathcal{N}(0, \sigma^2 I)$):**
   - Trong mạng tuyến tính với MSE và nhiễu nhỏ, tối thiểu hóa $\mathbb{E}_\varepsilon[\|y - w^T(x+\varepsilon)\|^2]$ tương đương chính xác với **thêm phạt Tikhonov / $L_2$: $\sigma^2 \|w\|_2^2$**!
   - Trong học không giám sát, ý tưởng làm nhiễu đầu vào và bắt mạng khôi phục bản gốc tạo nên **Denoising Autoencoder**.
2. **Tiêm nhiễu vào các lớp ẩn (Hidden units):** Đóng vai trò như Dataset Augmentation ở nhiều tầng biểu diễn trừu tượng khác nhau (và là nền tảng khái niệm cho nhiễu nhân tính của Dropout).
3. **Tiêm nhiễu vào trọng số (Weight noise):** Xem trọng số như biến ngẫu nhiên có phương sai nhỏ $\implies$ ép quá trình tối ưu tìm tới các vùng cực tiểu phẳng (**flat minima**) nơi sai lệch nhỏ của trọng số không làm hỏng dự đoán (liên hệ trực tiếp với suy luận Bayes và MDL).`,
      formulas: [
        {
          label: 'Tương đương giữa Input Noise và L2 Penalty (hồi quy tuyến tính)',
          latex: String.raw`\mathbb{E}_{\varepsilon \sim \mathcal{N}(0, \sigma^2 I)}\!\left[\big(y - w^T(x + \varepsilon)\big)^2\right] = (y - w^T x)^2 + \sigma^2 \|w\|_2^2`,
          meaning: String.raw`Tiêm nhiễu Gaussian phương sai $\sigma^2$ vào đầu vào tương đương phạt $L_2$ lên trọng số với hệ số $\sigma^2$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Dataset Augmentation mở rộng tập huấn luyện miễn phí bằng các phép biến đổi bảo toàn nhãn.`,
        String.raw`Tiêm nhiễu vào đầu vào (với phương sai nhỏ) tương đương chính quy hóa $L_2$ trên độ nhạy của mô hình.`,
        String.raw`Tiêm nhiễu vào lớp ẩn tăng cường biểu diễn đa tầng; tiêm nhiễu vào trọng số thúc đẩy cực tiểu phẳng (flat minima).`,
      ],
      commonPitfalls: [
        String.raw`Áp dụng Dataset Augmentation cho cả tập Validation hoặc tập Test một cách sai mục đích (Test set phải đánh giá trên dữ liệu gốc nguyên bản), hoặc dùng phép lật/xoay làm sai lệch nhãn thật.`,
      ],
    },
    {
      id: 'm10-s5',
      title: '5. Các Phương pháp Khác: Semi-Supervised, Multitask, Early Stopping & Parameter Sharing',
      englishTerms: [
        'Semi-Supervised Learning',
        'Multitask Learning',
        'Early Stopping',
        'Parameter Tying & Parameter Sharing',
      ],
      slidePages: '21–26 (Ch04-Regularization.pdf)',
      whyItMatters: String.raw`Ngoài chuẩn phạt và tăng cường dữ liệu, Deep Learning còn tận dụng các nguồn tín hiệu cấu trúc rất thông minh: dùng dữ liệu chưa gán nhãn (Semi-Supervised), học chung nhiều nhiệm vụ (Multitask), dừng đúng lúc trước khi học vẹt (Early Stopping — hóa ra tương đương toán học với $L_2$!), và chia sẻ chung một bộ trọng số ở nhiều vị trí (Parameter Sharing — linh hồn của CNN).`,
      intuition: String.raw`- **Early Stopping:** Khi mới bắt đầu học (từ $w_0 = 0$), mô hình đi dần theo các hướng chính của dữ liệu; nếu chạy quá lâu nó bắt đầu len lỏi vào từng ngóc ngách nhiễu. Dừng sớm tại điểm Validation Loss thấp nhất giống hệt việc chỉ cho mô hình đi một quãng đường hữu hạn quanh gốc — tương đương khóa bán kính bằng phạt $L_2$!
- **Parameter Sharing (CNN):** Thay vì gắn một bộ lọc dò cạnh riêng lẻ cho từng tọa độ pixel $(x, y)$, ta dùng **chung một bộ lọc** trượt khắp ảnh — vừa giảm số tham số hàng trăm lần, vừa đạt bất biến tịnh tiến.`,
      mathContent: String.raw`### 5.1 Học Bán Giám Sát (Semi-Supervised Learning — Slide trang 22–23)

- Kết hợp cả dữ liệu không nhãn $P(x)$ và dữ liệu có nhãn $P(y|x)$ để học biểu diễn $h = f(x)$ sao cho các mẫu cùng lớp gom cụm gần nhau trong không gian biểu diễn (khiến bộ phân loại tuyến tính ở lớp cuối tổng quát hóa tốt hơn; ví dụ dùng PCA như bước tiền xử lý).
- Xây dựng mô hình sinh $P(x)$ hoặc $P(x, y)$ **chia sẻ tham số** với mô hình phân biệt $P(y|x)$, tối ưu hàm mục tiêu kết hợp:

$$J_{\text{total}} = -\log P(y|x) + \lambda \big(-\log P(x)\big)$$

### 5.2 Học Đa Nhiệm Vụ (Multitask Learning — Slide trang 24)

- Huấn luyện cùng lúc nhiều tác vụ liên quan (chia sẻ phần thân biểu diễn chung $h_{\text{shared}}$ trước khi rẽ nhánh ra từng đầu ra $y^{(1)}, y^{(2)}, \dots$).
- Khi các tác vụ cùng chia sẻ các yếu tố ẩn chung của dữ liệu, lượng mẫu hiệu dụng dùng để huấn luyện các lớp biểu diễn chung tăng lên nhiều lần $\implies$ ràng buộc mạnh và tổng quát hóa tốt hơn cho từng tác vụ.

### 5.3 Dừng Sớm (Early Stopping — Slide trang 25)

- Quan sát thường gặp: Training error giảm đều theo thời gian, nhưng Validation error giảm đến một đáy rồi **tăng trở lại** do overfitting.
- **Thuật toán:** Lưu bản sao tham số tốt nhất $\theta^*$ mỗi khi Validation error đạt kỷ lục mới; dừng thuật toán sau ` + String.raw`\text{patience}` + String.raw` bước liên tiếp không cải thiện và trả về $\theta^*$ (không phải tham số tại bước cuối!).
- **Tương đương giữa Early Stopping và $L_2$ Regularization:** Xét mô hình bậc hai quanh $w^*$ khởi tạo tại $w^{(0)} = 0$, chạy $\tau$ bước Gradient Descent với tốc độ học $\epsilon$ (đủ nhỏ để $\epsilon\lambda_i \ll 1$). Trong hệ trục riêng của Hessian $H = Q\Lambda Q^T$:

$$(Q^T w^{(\tau)})_i = \big[1 - (1 - \epsilon\lambda_i)^\tau\big](Q^T w^*)_i \approx (1 - e^{-\tau\epsilon\lambda_i})(Q^T w^*)_i$$

So sánh với $L_2$: $\frac{\lambda_i}{\lambda_i + \alpha} = 1 - \frac{\alpha}{\lambda_i + \alpha} \approx 1 - e^{-\lambda_i / \alpha}$, ta thu được hệ thức liên hệ nổi tiếng:

$$\tau \epsilon \approx \frac{1}{\alpha} \iff \alpha_{\text{eff}} \approx \frac{1}{\tau \epsilon}$$

Thời gian huấn luyện $\tau$ càng dài tương ứng $\alpha$ càng nhỏ (chính quy hóa càng yếu); dừng sớm ($\tau$ nhỏ) tương đương $\alpha$ lớn!

### 5.4 Ràng buộc & Chia sẻ Tham số (Parameter Tying & Sharing — Slide trang 26)

- **Parameter Tying:** Hai mô hình A và B làm nhiệm vụ tương tự $\implies$ thêm phạt $L_2$ giữ tham số chúng gần nhau: $\Omega(w^{(A)}, w^{(B)}) = \|w^{(A)} - w^{(B)}\|_2^2$.
- **Parameter Sharing (Chia sẻ tham số):** Mạnh hơn nữa — **ép các tập tham số bằng nhau tuyệt đối** ($w^{(A)} = w^{(B)}$). Chỉ cần lưu trữ đúng một bộ tham số duy nhất (unique set), tiết kiệm bộ nhớ cực lớn và giảm bậc tự do — ví dụ kinh điển là **Mạng Nơ-ron Tích chập (CNN)** chia sẻ trọng số bộ lọc (kernel) trên toàn bộ không gian ảnh (và RNN chia sẻ trọng số qua các bước thời gian).`,
      formulas: [
        {
          label: 'Quy đổi tương đương Early Stopping ↔ L2',
          latex: String.raw`\tau \epsilon \approx \frac{1}{\alpha} \qquad \left(\text{với } \tau: \text{ số bước GD}, \; \epsilon: \text{ learning rate}, \; \alpha: \text{ hệ số } L_2\right)`,
          meaning: String.raw`Dừng sớm sau $\tau$ bước với tốc độ học $\epsilon$ hạn chế quãng đường đi khỏi gốc $0$, tương đương phạt $L_2$ với $\alpha \approx \frac{1}{\tau\epsilon}$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Early Stopping là bộ chính quy hóa "miễn phí" (không sửa hàm loss, không thêm siêu tham số phức tạp) và tương đương $L_2$ với $\tau\epsilon \approx 1/\alpha$.`,
        String.raw`Multitask Learning và Semi-Supervised Learning tăng tín hiệu giám sát lên các lớp biểu diễn ẩn chung.`,
        String.raw`Parameter Sharing ($w^{(A)} = w^{(B)}$) chỉ lưu một bộ tham số duy nhất, là nền tảng giúp CNN giảm hàng nghìn lần số trọng số.`,
      ],
      commonPitfalls: [
        String.raw`Khi áp dụng Early Stopping, dừng ở epoch $t_{\text{stop}}$ nhưng lại quên khôi phục trọng số tại $t^*$ (best validation checkpoint) mà giữ nguyên trọng số đã overfit ở $t_{\text{stop}}$.`,
      ],
    },
    {
      id: 'm10-s6',
      title: '6. Bagging vs Dropout & Quy tắc Suy luận (Inverted Dropout)',
      englishTerms: [
        'Bagging (Bootstrap Aggregating)',
        'Dropout Ensemble (2^n Subnetworks)',
        'Mask Vector',
        'Weight Scaling Inference Rule',
        'Inverted Dropout',
      ],
      slidePages: '27–37 (Ch04-Regularization.pdf)',
      whyItMatters: String.raw`Bagging (lấy trung bình nhiều mô hình độc lập) là một trong những kỹ thuật giảm variance mạnh nhất của Học Máy, nhưng ta không thể huấn luyện độc lập 100 mạng Deep Neural Network khổng lồ vì quá tốn GPU và RAM. Dropout giải quyết bài toán tưởng chừng bất khả thi này một cách thiên tài: huấn luyện đồng thời tập hợp gồm $2^n$ mạng con chia sẻ chung trọng số với chi phí tính toán chỉ $\mathcal{O}(n)$!`,
      intuition: String.raw`Hãy hình dung một công ty có 100 nhân viên luôn ỷ lại vào nhau: chỉ cần 2 người giỏi làm hết, 98 người còn lại ngồi chơi (co-adaptation — các nơ-ron phụ thuộc quá mức vào nhau). **Dropout** mỗi ngày bốc thăm ngẫu nhiên cho 50% nhân viên nghỉ phép ($p=0.5$): không ai biết hôm nay đồng đội nào đi làm cùng mình, nên **mọi nhân viên đều phải tự lực học kỹ năng độc lập**! Đến ngày thi đấu chính thức (pha Test), toàn bộ 100% nhân viên cùng đi làm — nhưng vì lúc tập luyện chỉ có một nửa đi làm (hoặc mỗi người lúc tập đã làm gánh gấp đôi phần việc với Inverted Dropout $\frac{1}{1-p}$), tổng đóng góp ở pha Test được cân chỉnh khớp kỳ vọng tuyệt đối!`,
      mathContent: String.raw`### 6.1 Từ Bagging đến Dropout (Slide trang 28–34)

- **Bagging (Breiman, 1994):** Huấn luyện $k$ mô hình độc lập trên $k$ tập bootstrap và lấy trung bình cộng phân phối đầu ra:

$$p_{\text{bagging}}(y|x) = \frac{1}{k} \sum_{i=1}^k p^{(i)}(y|x)$$

  *Hạn chế:* Với Deep NN lớn, huấn luyện 5–10 mô hình đã cực kỳ tốn kém.

- **Dropout (Srivastava et al., 2014):** Huấn luyện tập hợp gồm **tất cả các mạng con (sub-networks)** tạo thành bằng cách loại bỏ ngẫu nhiên các đơn vị không phải đầu ra (input & hidden units) của một mạng gốc có $n$ đơn vị $\implies$ số lượng mạng con lên tới **$2^n$**!
- **So sánh cốt lõi Bagging vs Dropout:**
  - *Bagging:* Các mô hình độc lập, không chia sẻ tham số, mỗi mô hình được train đến hội tụ.
  - *Dropout:* Các mạng con **chia sẻ chung tham số** (mỗi mạng con thừa hưởng một phần tập trọng số của mạng cha). Phần lớn trong số $2^n$ mạng con chưa từng được lấy mẫu riêng lẻ trong cả vòng đời vũ trụ, nhưng nhờ chia sẻ tham số, các phần còn lại vẫn hội tụ về bộ trọng số tốt.
  - Chi phí mỗi bước huấn luyện cực rẻ: chỉ tốn $\mathcal{O}(n)$ phép nhân nhị phân với vector mặt nạ (mask) $\mu \in \{0, 1\}^n$.

### 6.2 Suy luận ở Pha Test: Weight Scaling Rule & Inverted Dropout (Slide trang 34–35)

Lấy trung bình toàn bộ $2^n$ mặt nạ $\sum_\mu p(\mu) p(y|x, \mu)$ là bất khả thi. Ta xấp xỉ bằng **trung bình hình học (geometric mean)** chuẩn hóa hoặc tích hợp một lần ở pha Test:

1. **Standard Dropout + Weight Scaling Inference Rule:**
   - **Lúc Train:** Giữ mỗi nơ-ron với xác suất $(1 - p)$ (tức tỷ lệ drop là $p$), đặt $\tilde{h} = \mu \odot h$ với $\mu_i \sim \operatorname{Bernoulli}(1-p)$.
   - **Lúc Test:** Kích hoạt tất cả nơ-ron ($\mu = \mathbf{1}$), nhưng nhân các trọng số đi ra khỏi nơ-ron đó với xác suất giữ $(1 - p)$: $W_{\text{test}} = (1 - p) W$. Nhờ vậy kỳ vọng tín hiệu đi vào lớp sau khớp đúng với lúc Train: $\mathbb{E}_{\mu}[\tilde{h}] = (1 - p) h$.

2. **Inverted Dropout (Chuẩn trong mọi framework hiện đại như PyTorch / TensorFlow):**
   - **Lúc Train:** Nhân trực tiếp phần kích hoạt được giữ lại với hệ số $\frac{1}{1 - p}$:

   $$\tilde{h}_{\text{train}} = \frac{1}{1 - p} (\mu \odot h)$$

   Khi đó $\mathbb{E}[\tilde{h}_{\text{train}}] = (1-p)\cdot \frac{h}{1-p} + p \cdot 0 = h$!
   - **Lúc Test:** **Không cần nhân hay sửa đổi bất kỳ trọng số nào** ($h_{\text{test}} = h$, $W_{\text{test}} = W$), giúp pha suy luận (inference) nhanh và sạch tuyệt đối!

### 6.3 Chi phí Thực tế & Khi nào KHÔNG nên lạm dụng Dropout (Slide trang 36–37)

- Dù chi phí mỗi bước rẻ $\mathcal{O}(n)$, chi phí hệ thống hoàn chỉnh tăng đáng kể: Dropout làm giảm sức chứa hiệu dụng nên thường phải **tăng kích thước mô hình** (thêm nhiều nơ-ron hơn) và **huấn luyện nhiều epoch hơn**.
- **Dataset cực lớn:** Overfitting không còn là vấn đề chính; lợi ích giảm lỗi tổng quát hóa ít hơn chi phí tính toán tăng thêm.
- **Dataset cực nhỏ:** Dropout ít hiệu quả vì thiếu dữ liệu gốc; khi có thêm dữ liệu chưa gán nhãn, học đặc trưng không giám sát (unsupervised feature learning) vượt trội hơn Dropout.`,
      formulas: [
        {
          label: 'Bagging vs Dropout Ensemble',
          latex: String.raw`p_{\mathrm{bag}}(y|x) = \frac{1}{k}\sum_{i=1}^k p^{(i)}(y|x) \quad \text{vs.} \quad \sum_{\mu} p(\mu) p(y|x, \mu) \; (2^n \text{ mạng con})`,
          meaning: String.raw`Dropout xấp xỉ ensemble $2^n$ mạng con chia sẻ tham số chỉ bằng việc lấy mẫu mặt nạ $\mu$ ở mỗi mini-batch.`,
        },
        {
          label: 'Inverted Dropout (Train vs Test)',
          latex: String.raw`\tilde{h}_{\mathrm{train}} = \frac{\mu \odot h}{1 - p}, \qquad \mu_i \sim \mathrm{Bernoulli}(1-p); \qquad h_{\mathrm{test}} = h`,
          meaning: String.raw`Chia cho $(1-p)$ ngay ở pha Train để giữ nguyên kỳ vọng $\mathbb{E}[\tilde{h}_{\mathrm{train}}] = h$, pha Test không phải nhân lại trọng số.`,
        },
      ],
      keyTakeaways: [
        String.raw`Dropout biến một mạng $n$ nút thành ensemble chia sẻ trọng số của $2^n$ mạng con với chi phí $\mathcal{O}(n)$ mỗi mẫu.`,
        String.raw`Weight Scaling Rule nhân trọng số lúc Test với $(1-p)$; Inverted Dropout nhân kích hoạt lúc Train với $\frac{1}{1-p}$ để pha Test giữ nguyên mạng.`,
        String.raw`Dùng Dropout thường đòi hỏi mô hình rộng hơn và số vòng lặp huấn luyện nhiều hơn; kém hiệu quả khi dữ liệu cực nhỏ hoặc cực lớn.`,
      ],
      commonPitfalls: [
        String.raw`Quên tắt Dropout khi đánh giá (` + String.raw`\mathrm{model.eval()}` + String.raw` trong PyTorch): khiến dự đoán trên tập Test bị ngẫu nhiên và sai lệch mạnh.`,
        String.raw`Áp dụng cả chia $\frac{1}{1-p}$ lúc Train lẫn nhân $(1-p)$ lúc Test (hoặc quên cả hai!), làm sai biên độ kích hoạt ở pha suy luận.`,
      ],
    },
    {
      id: 'm10-s7',
      title: '7. Chuẩn hóa Kích hoạt (BatchNorm vs LayerNorm) & Làm mượt Nhãn (Label Smoothing)',
      englishTerms: [
        'Batch Normalization',
        'Layer Normalization',
        'Internal Covariate Shift',
        'Label Smoothing',
      ],
      slidePages: 'C3-TrainingANN.pdf p.12, 54–58',
      whyItMatters: String.raw`Trong mạng sâu hiện đại (CNN, Transformer), chỉ dùng L2 hay Dropout thường chưa đủ ổn định quá trình học: phân phối đầu vào của các lớp sâu biến đổi liên tục sau mỗi bước cập nhật, còn nhãn one-hot cứng $(1, 0, \dots, 0)$ đẩy mô hình tới sự tự tin thái quá. **Normalization** làm phẳng bề mặt hàm mất mát để dùng learning rate lớn hơn, còn **Label Smoothing** kìm hãm độ tự tin quá mức của đầu ra Softmax.`,
      intuition: String.raw`- **BatchNorm vs LayerNorm:** Hãy tưởng tượng một bảng điểm gồm $B$ sinh viên (hàng) và $D$ môn học (cột). **BatchNorm** chuẩn hóa điểm theo *từng cột môn học* trên toàn bộ nhóm $B$ sinh viên (nên phụ thuộc cỡ batch $B$); còn **LayerNorm** chuẩn hóa điểm theo *từng hàng sinh viên* trên $D$ môn học (độc lập hoàn toàn với batch size!).
- **Label Smoothing:** Thay vì ép mạng phải chắc chắn $100\%$ ảnh này là "Mèo" ($[1, 0, 0]$) — buộc logit phải chạy tới $+\infty$ — ta bảo mạng rằng "$90\%$ là Mèo, chia nhẹ $10\%$ cho các lớp khác" ($[0.9, 0.05, 0.05]$), giúp biểu diễn lớp gọn và tổng quát hóa tốt hơn.`,
      mathContent: String.raw`### 7.1 Batch Normalization vs Layer Normalization (C3-TrainingANN.pdf p.57)

Cả hai kỹ thuật đều chuẩn hóa kích hoạt về trung bình $0$, phương sai $1$ rồi biến đổi affine bằng cặp tham số học được $(\gamma, \beta)$:
$$\hat{x} = \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}}, \qquad y = \gamma \hat{x} + \beta$$

| Tiêu chí | BatchNorm | LayerNorm |
|---|---|---|
| **Trục chuẩn hóa** | Theo **chiều Batch** (mỗi kênh/đặc trưng trên $B$ mẫu) | Theo **chiều Đặc trưng** (mỗi mẫu đơn lẻ trên $D$ đặc trưng) |
| **Phụ thuộc Batch Size** | **Có** (kém ổn định khi $B$ quá nhỏ; dùng running mean/var lúc Test) | **Không** (Train và Test hành xử giống hệt nhau) |
| **Kiến trúc sở trường** | **CNN** (Thị giác máy tính) | **Transformer (BERT, GPT), RNN** |
| **Tác dụng phụ trợ** | Làm mượt bề mặt loss, cho phép $\eta$ lớn hơn & đóng vai trò nhiễu chính quy nhẹ | Ổn định lan truyền trong chuỗi dài & attention |

### 7.2 Làm mượt Nhãn (Label Smoothing — C3-TrainingANN.pdf p.12)

Với bài toán phân loại $K$ lớp, nhãn cứng one-hot $y_i$ có $y_{i, y_i} = 1$ và $y_{i, k} = 0$ ($k \neq y_i$). Với tham số làm mượt $\epsilon \in (0, 1)$ (thường $\epsilon = 0.1$):
$$y_{i, y_i}^{\text{smooth}} = 1 - \epsilon, \qquad y_{i, k}^{\text{smooth}} = \frac{\epsilon}{K - 1} \quad (\forall k \neq y_i)$$
*(Chú ý tổng $\sum_{k=1}^K y_{i, k}^{\text{smooth}} = (1-\epsilon) + (K-1)\frac{\epsilon}{K-1} = 1$; trong một số thư viện như PyTorch dùng quy ước $(1-\epsilon)y_i + \frac{\epsilon}{K}$, khi làm bài theo slide HCMUT C3-TrainingANN.pdf p.12 nhớ dùng đúng dạng $\frac{\epsilon}{K-1}$ cho các lớp sai!)*

Hàm mất mát Cross-Entropy khi đó trở thành:
$$L_{\text{LS}} = -\frac{1}{n}\sum_{i=1}^n \sum_{k=1}^K y_{i,k}^{\text{smooth}} \ln p_{i,k}$$
Việc này ngăn các trọng số lớp cuối phình to vô hạn để đẩy $\text{softmax}(z)_{y_i} \to 1$, từ đó giảm Overfitting và cải thiện độ hiệu chuẩn xác suất (model calibration).`,
      formulas: [
        {
          label: 'Chuẩn hóa Kích hoạt tổng quát',
          latex: String.raw`\hat{x} = \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}}, \qquad y = \gamma \hat{x} + \beta`,
          meaning: String.raw`BatchNorm tính $(\mu, \sigma^2)$ qua trục batch; LayerNorm tính qua trục đặc trưng của từng mẫu.`,
        },
        {
          label: 'Label Smoothing (Slide C3-TrainingANN p.12)',
          latex: String.raw`y_{i, y_i}^{\text{smooth}} = 1 - \epsilon, \qquad y_{i, k}^{\text{smooth}} = \frac{\epsilon}{K - 1} \; (k \neq y_i)`,
          meaning: String.raw`Chống quá tự tin (overconfidence) và cải thiện khả năng tổng quát hóa.`,
        },
      ],
      keyTakeaways: [
        String.raw`Normalization làm mượt bề mặt tối ưu hóa, giúp tăng tốc độ học $\eta$ an toàn hơn.`,
        String.raw`BatchNorm hợp CNN và phụ thuộc kích thước batch; LayerNorm độc lập batch size và là chuẩn mực trong Transformer.`,
        String.raw`Label Smoothing thay nhãn cứng $1/0$ bằng $1-\epsilon$ và $\frac{\epsilon}{K-1}$, giúp tránh logit bùng nổ và giảm overfit.`,
      ],
      commonPitfalls: [
        String.raw`Quên chuyển BatchNorm sang chế độ eval() lúc Test khiến mô hình dùng thống kê của chính batch test nhỏ thay vì running mean/var đã học.`,
        String.raw`Dùng nhầm công thức phân bổ $\epsilon/K$ thay vì $\epsilon/(K-1)$ cho các lớp khác nhãn đúng khi tính tay theo slide HCMUT C3-TrainingANN.pdf p.12.`,
      ],
    },
  ],
  homework: [
    {
      id: 'm10-hw1',
      title: 'Bài tập bổ sung 1: Cập nhật 1 bước Weight Decay (L2) vs Subgradient (L1)',
      isSupplemental: true,
      statement: String.raw`Xét một lớp tuyến tính với vector trọng số hiện tại $w^{(t)} = [0.8, -0.04]^T$ và hệ số chệch (bias) $b^{(t)} = 0.5$.
Tại bước lặp $t$, gradient của hàm mất mát dữ liệu (chưa có regularization) là:

$$\nabla_w J(w^{(t)}) = [0.2, 0.1]^T, \qquad \nabla_b J = -0.3$$

Cho tốc độ học $\epsilon = 0.1$ và hệ số chính quy hóa $\alpha = 0.5$ (chỉ phạt $w$, **không phạt bias $b$** theo chuẩn mạng nơ-ron).

Hãy tính giá trị mới sau 1 bước cập nhật Gradient Descent:`,
      subQuestions: [
        {
          id: 'm10-hw1-a',
          label: '1a — Weight Decay (L2) w₁',
          prompt: String.raw`Tính $w_{1,\text{new}}$ khi dùng $L_2$ regularization ($\Omega(w) = \frac{1}{2} w^T w$)`,
          checkType: 'number',
          expectedValue: 0.74,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.74)',
          formulaHint: String.raw`$w_{\text{new}} = (1 - \epsilon\alpha) w^{(t)} - \epsilon \nabla_w J(w^{(t)})$`,
          stepByStepSolution: String.raw`Với $L_2$, $\nabla_w \tilde{J} = \alpha w + \nabla_w J$, suy ra:
$$w_{\text{new}} = (1 - \epsilon\alpha) w^{(t)} - \epsilon \nabla_w J(w^{(t)})$$

Thay $\epsilon = 0.1, \alpha = 0.5 \implies 1 - \epsilon\alpha = 1 - 0.05 = 0.95$:
$$w_{1,\text{new}}^{(L_2)} = 0.95(0.8) - 0.1(0.2) = 0.76 - 0.02 = 0.74$$`,
        },
        {
          id: 'm10-hw1-b',
          label: '1b — Weight Decay (L2) w₂',
          prompt: String.raw`Tính $w_{2,\text{new}}$ khi dùng $L_2$ regularization`,
          checkType: 'number',
          expectedValue: -0.048,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: -0.048)',
          formulaHint: String.raw`$w_{2,\text{new}}^{(L_2)} = 0.95(-0.04) - 0.1(0.1)$`,
          stepByStepSolution: String.raw`$$w_{2,\text{new}}^{(L_2)} = 0.95(-0.04) - 0.1(0.1) = -0.038 - 0.01 = -0.048$$
*(Nhận xét: $w_2$ không triệt tiêu về $0$ mà chỉ chịu co nhẹ $0.95$ lần rồi dịch chuyển theo gradient dữ liệu.)*`,
        },
        {
          id: 'm10-hw1-c',
          label: '1c — Bias b_new (không phạt)',
          prompt: String.raw`Tính $b_{\text{new}}$ sau 1 bước cập nhật`,
          checkType: 'number',
          expectedValue: 0.53,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.53)',
          formulaHint: String.raw`Bias không chịu phạt $\Omega$, nên $b_{\text{new}} = b^{(t)} - \epsilon \nabla_b J$`,
          stepByStepSolution: String.raw`Vì bias $b$ không được đưa vào chuẩn phạt $\Omega(w)$:
$$b_{\text{new}} = 0.5 - 0.1(-0.3) = 0.5 + 0.03 = 0.53$$`,
        },
        {
          id: 'm10-hw1-d',
          label: '1d — L1 (LASSO) Subgradient w₁',
          prompt: String.raw`Tính $w_{1,\text{new}}$ khi chuyển sang dùng $L_1$ regularization ($\Omega(w) = \|w\|_1$)`,
          checkType: 'number',
          expectedValue: 0.73,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.73)',
          formulaHint: String.raw`$\nabla_w \tilde{J}_{L_1} = \alpha\operatorname{sign}(w^{(t)}) + \nabla_w J(w^{(t)})$`,
          stepByStepSolution: String.raw`Với $w_1^{(t)} = 0.8 > 0 \implies \operatorname{sign}(w_1^{(t)}) = +1$:
$$\nabla_{w_1}\tilde{J}_{L_1} = 0.5(+1) + 0.2 = 0.7$$
$$w_{1,\text{new}}^{(L_1)} = 0.8 - 0.1(0.7) = 0.73$$`,
        },
        {
          id: 'm10-hw1-e',
          label: '1e — L1 (LASSO) Subgradient w₂',
          prompt: String.raw`Tính $w_{2,\text{new}}$ khi dùng $L_1$ regularization`,
          checkType: 'number',
          expectedValue: 0,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thực (vd: 0)',
          formulaHint: String.raw`Với $w_2^{(t)} = -0.04 < 0$, $\operatorname{sign}(w_2^{(t)}) = -1$`,
          stepByStepSolution: String.raw`Với $w_2^{(t)} = -0.04 < 0 \implies \operatorname{sign}(w_2^{(t)}) = -1$:
$$\nabla_{w_2}\tilde{J}_{L_1} = 0.5(-1) + 0.1 = -0.4$$
$$w_{2,\text{new}}^{(L_1)} = -0.04 - 0.1(-0.4) = -0.04 + 0.04 = 0$$

*Kết luận trực quan:* Nhờ lực đẩy hằng số $\alpha \operatorname{sign}(w_2) = -0.5$ không phụ thuộc vào độ lớn bé xíu $|-0.04|$, $L_1$ kéo $w_2$ chạm **đúng bằng $0$** chỉ sau 1 bước cập nhật, trong khi $L_2$ lại giữ ở $-0.048$!`,
        },
      ],
    },
    {
      id: 'm10-hw2',
      title: 'Bài tập bổ sung 2: Inverted Dropout trong pha Train vs Test',
      isSupplemental: true,
      statement: String.raw`Một lớp ẩn gồm 3 nơ-ron cho vector kích hoạt trước dropout là $h = [1.2, 2.0, 0.8]^T$.
Lớp đầu ra tuyến tính nối ngay sau đó có trọng số $v = [0.5, 0.3, 0.25]^T$ và bias $c = 0.1$ (tức $\hat{y} = v^T \tilde{h} + c$).

Áp dụng **Inverted Dropout** với xác suất hủy (drop probability) $p = 0.5$. Trong một bước huấn luyện, mặt nạ ngẫu nhiên bốc được là $\mu = [1, 0, 1]^T$.

Hãy tính:`,
      subQuestions: [
        {
          id: 'm10-hw2-a',
          label: '2a — Hệ số nhân Inverted Dropout',
          prompt: String.raw`Hệ số phóng đại $\frac{1}{1-p}$ áp dụng cho các nơ-ron giữ lại ở pha Train bằng bao nhiêu?`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 2)',
          formulaHint: String.raw`$\text{scale} = \frac{1}{1 - p}$`,
          stepByStepSolution: String.raw`Với xác suất drop $p = 0.5$, xác suất giữ lại là $1 - p = 0.5$.
Hệ số Inverted Dropout ở pha Train:
$$\text{scale} = \frac{1}{1 - 0.5} = 2$$`,
        },
        {
          id: 'm10-hw2-b',
          label: '2b — Đầu ra ŷ_train với μ = [1, 0, 1]',
          prompt: String.raw`Tính đầu ra dự đoán $\hat{y}_{\text{train}}$ ở pha Train với mặt nạ $\mu = [1, 0, 1]^T$.`,
          checkType: 'number',
          expectedValue: 1.7,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.7)',
          formulaHint: String.raw`$\tilde{h}_{\text{train}} = \frac{1}{1-p}(\mu \odot h)$, sau đó $\hat{y}_{\text{train}} = v^T \tilde{h}_{\text{train}} + c$`,
          stepByStepSolution: String.raw`1. Áp mặt nạ $\mu = [1, 0, 1]^T$ và nhân $\frac{1}{1-p} = 2$:
$$\tilde{h}_{\text{train}} = 2 \cdot \big([1, 0, 1]^T \odot [1.2, 2.0, 0.8]^T\big) = [2.4, 0, 1.6]^T$$
2. Tính đầu ra:
$$\hat{y}_{\text{train}} = 0.5(2.4) + 0.3(0) + 0.25(1.6) + 0.1 = 1.2 + 0 + 0.4 + 0.1 = 1.7$$`,
        },
        {
          id: 'm10-hw2-c',
          label: '2c — Đầu ra ŷ_test (Inference)',
          prompt: String.raw`Tính đầu ra $\hat{y}_{\text{test}}$ ở pha Test (Inference) khi dùng Inverted Dropout.`,
          checkType: 'number',
          expectedValue: 1.5,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.5)',
          formulaHint: String.raw`Với Inverted Dropout, ở pha Test ta giữ nguyên $h_{\text{test}} = h$ và $v_{\text{test}} = v$`,
          stepByStepSolution: String.raw`Ở pha Test, Inverted Dropout bật toàn bộ nơ-ron không nhân thêm hệ số nào:
$$\hat{y}_{\text{test}} = v^T h + c = 0.5(1.2) + 0.3(2.0) + 0.25(0.8) + 0.1 = 0.6 + 0.6 + 0.2 + 0.1 = 1.5$$

*Kiểm chứng kỳ vọng:* Vì mỗi nơ-ron có xác suất $1-p = 0.5$ được giữ lại và nhân $2$:
$$\mathbb{E}[\hat{y}_{\text{train}}] = v^T \mathbb{E}[\tilde{h}_{\text{train}}] + c = v^T h + c = 1.5 = \hat{y}_{\text{test}}$$
Nếu trước đó dùng Standard Dropout (không chia $1-p$ lúc Train), ở pha Test ta sẽ phải nhân $v$ với $(1-p) = 0.5$, cho ra $0.5(1.4) + 0.1 = 0.8$ (bằng đúng $\mathbb{E}[\mu \odot h]$). Inverted Dropout giữ kỳ vọng nguyên vẹn mà không cần sửa code lúc Test!`,
        },
      ],
    },
    {
      id: 'm10-hw3',
      title: 'Bài tập bổ sung 3: Phân tích Early Stopping & Quy đổi tương đương L2',
      isSupplemental: true,
      statement: String.raw`Khi huấn luyện một mạng MLP bằng SGD với learning rate $\epsilon = 0.01$ (mỗi epoch gồm $50$ bước cập nhật mini-batch), ta ghi nhận bảng Training Loss và Validation Loss qua 7 epoch như sau:

| Epoch | Số bước tích lũy $\tau$ | Training Loss | Validation Loss |
|---|---|---|---|
| $1$ | $50$ | $0.82$ | $0.85$ |
| $2$ | $100$ | $0.61$ | $0.66$ |
| $3$ | $150$ | $0.45$ | $0.52$ |
| $4$ | $200$ | $0.31$ | $0.44$ |
| $5$ | $250$ | $0.22$ | $0.47$ |
| $6$ | $300$ | $0.14$ | $0.53$ |
| $7$ | $350$ | $0.09$ | $0.61$ |

Áp dụng thuật toán Early Stopping với tham số kiên nhẫn ` + String.raw`\text{patience} = 2` + String.raw` (dừng ngay khi có 2 epoch liên tiếp Validation Loss không giảm dưới kỷ lục tốt nhất).`,
      subQuestions: [
        {
          id: 'm10-hw3-a',
          label: '3a — Epoch tốt nhất t*',
          prompt: String.raw`Xác định epoch tốt nhất $t^*$ (nơi lấy lại checkpoint trọng số).`,
          checkType: 'number',
          expectedValue: 4,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 4)',
          formulaHint: String.raw`Tìm epoch có Validation Loss nhỏ nhất`,
          stepByStepSolution: String.raw`Validation Loss giảm liên tục từ $0.85 \to 0.66 \to 0.52 \to 0.44$ (Epoch 4), rồi tăng lên $0.47, 0.53, 0.61$.
Do đó $t^* = 4$ với Validation Loss cực tiểu bằng $0.44$.`,
        },
        {
          id: 'm10-hw3-b',
          label: '3b — Epoch kích hoạt dừng',
          prompt: String.raw`Với $\text{patience} = 2$, thuật toán sẽ dừng huấn luyện tại hết epoch thứ mấy?`,
          checkType: 'number',
          expectedValue: 6,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên (vd: 6)',
          formulaHint: String.raw`Đếm số epoch liên tiếp kể từ sau $t^*$ mà Validation Loss $\ge$ kỷ lục $0.44$`,
          stepByStepSolution: String.raw`- Sau Epoch 4 (kỷ lục $0.44$):
  - Epoch 5: Val Loss $= 0.47 > 0.44$ (lần không cải thiện thứ 1).
  - Epoch 6: Val Loss $= 0.53 > 0.44$ (lần không cải thiện thứ 2 $=$ patience!).
Thuật toán dừng ngay cuối **Epoch 6** (tiết kiệm được Epoch 7 trở đi) và khôi phục bộ trọng số lưu ở **Epoch 4**.`,
        },
        {
          id: 'm10-hw3-c',
          label: '3c — Generalization Gap tại t*',
          prompt: String.raw`Tính khoảng cách tổng quát hóa ($\text{Val Loss} - \text{Train Loss}$) tại epoch tốt nhất $t^* = 4$.`,
          checkType: 'number',
          expectedValue: 0.13,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.13)',
          formulaHint: String.raw`$\text{Gap}(t) = \text{Val Loss}(t) - \text{Train Loss}(t)$`,
          stepByStepSolution: String.raw`- Tại $t^* = 4$: $\text{Gap}(4) = 0.44 - 0.31 = 0.13$.
- So sánh nếu không dừng sớm (chạy tới Epoch 7): $\text{Gap}(7) = 0.61 - 0.09 = 0.52$ — mô hình đã rơi vào Overfitting nặng (Train Loss giảm sâu nhưng Val Loss phình to).`,
        },
        {
          id: 'm10-hw3-d',
          label: '3d — Hệ số L2 tương đương α_eff',
          prompt: String.raw`Ước lượng hệ số phạt $L_2$ tương đương $\alpha_{\text{eff}} \approx \frac{1}{\tau^* \epsilon}$ ứng với điểm dừng tối ưu $t^* = 4$.`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd: 0.5)',
          formulaHint: String.raw`Dùng $\tau^* = 200$ bước và $\epsilon = 0.01$ trong hệ thức $\tau^* \epsilon \approx \frac{1}{\alpha}$`,
          stepByStepSolution: String.raw`Tại $t^* = 4$, tổng số bước cập nhật GD là $\tau^* = 200$ và tốc độ học $\epsilon = 0.01$:
$$\alpha_{\text{eff}} \approx \frac{1}{\tau^* \epsilon} = \frac{1}{200 \times 0.01} = \frac{1}{2} = 0.5$$`,
        },
      ],
    },
    {
      id: 'm10-hw4',
      title: 'Bài tập bổ sung 4: Phép chiếu KKT Norm Ball vs Chia sẻ Tham số (Parameter Sharing)',
      isSupplemental: true,
      statement: String.raw`**Phần A (Tối ưu có ràng buộc — Projected Gradient Descent):**
Xét bài toán tối ưu trọng số $w \in \mathbb{R}^2$ với ràng buộc quả cầu chuẩn $L_2$: $S = \{w : \|w\|_2 \le 1\}$.
Sau một bước cập nhật gradient không ràng buộc, ta nhận được điểm tạm $w_{\text{temp}} = [0.9, 1.2]^T$.

**Phần B (Chia sẻ tham số — Parameter Sharing):**
Xét một tầng mạng 1D ánh xạ từ chuỗi đầu vào $100$ phần tử sang $100$ nơ-ron ẩn, trong đó mỗi nơ-ron ẩn chỉ nối vào một cửa sổ cục bộ kích thước $k = 5$ (không tính bias).`,
      subQuestions: [
        {
          id: 'm10-hw4-a',
          label: '4a — Chuẩn ||w_temp||₂',
          prompt: String.raw`Tính chuẩn Euclid $\|w_{\text{temp}}\|_2$ của vector $w_{\text{temp}} = [0.9, 1.2]^T$.`,
          checkType: 'number',
          expectedValue: 1.5,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.5)',
          formulaHint: String.raw`$\|w\|_2 = \sqrt{w_1^2 + w_2^2}$`,
          stepByStepSolution: String.raw`$$\|w_{\text{temp}}\|_2 = \sqrt{0.9^2 + 1.2^2} = \sqrt{0.81 + 1.44} = \sqrt{2.25} = 1.5 > 1$$
Vì $1.5 > 1$, $w_{\text{temp}}$ đã vượt ra ngoài tập khả thi $S$.`,
        },
        {
          id: 'm10-hw4-b1',
          label: '4b — Thành phần w_proj,1 sau khi chiếu',
          prompt: String.raw`Chiếu $w_{\text{temp}}$ ngược vào tập khả thi $S = \{w : \|w\|_2 \le 1\}$. Tính thành phần đầu tiên $w_{\text{proj}, 1}$.`,
          checkType: 'number',
          expectedValue: 0.6,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.6)',
          formulaHint: String.raw`$w_{\text{proj}} = \frac{1}{\|w_{\text{temp}}\|_2} w_{\text{temp}}$`,
          stepByStepSolution: String.raw`Chiếu lên biên mặt cầu đơn vị $\|w\|_2 = 1$:
$$w_{\text{proj}} = \frac{1}{1.5} \begin{bmatrix} 0.9 \\ 1.2 \end{bmatrix} = \begin{bmatrix} 0.6 \\ 0.8 \end{bmatrix}$$
Kiểm tra: $\sqrt{0.6^2 + 0.8^2} = \sqrt{0.36 + 0.64} = 1.0$. Vậy $w_{\text{proj}, 1} = 0.6$ (và $w_{\text{proj}, 2} = 0.8$).`,
        },
        {
          id: 'm10-hw4-c',
          label: '4c — Số trọng số KHÔNG chia sẻ',
          prompt: String.raw`(Phần B) Nếu mỗi nơ-ron trong $100$ vị trí dùng một bộ trọng số cục bộ riêng (Locally Connected, kích thước cửa sổ $5$, không bias), tổng số trọng số phải lưu là bao nhiêu?`,
          checkType: 'number',
          expectedValue: 500,
          tolerance: 0.5,
          unitOrFormatHint: 'Số nguyên (vd: 500)',
          formulaHint: String.raw`Số vị trí đầu ra $\times$ kích thước cửa sổ cục bộ`,
          stepByStepSolution: String.raw`Mỗi vị trí trong $100$ nơ-ron ẩn cần $5$ trọng số riêng:
$$N_{\text{no-share}} = 100 \times 5 = 500 \text{ trọng số}$$`,
        },
        {
          id: 'm10-hw4-d',
          label: '4d — Hệ số giảm tham số nhờ Sharing',
          prompt: String.raw`Nếu áp dụng Parameter Sharing (tầng tích chập 1D dùng chung đúng 1 kernel kích thước $5$), tổng số trọng số giảm đi bao nhiêu lần?`,
          checkType: 'number',
          expectedValue: 100,
          tolerance: 0.5,
          unitOrFormatHint: 'Số nguyên (vd: 100)',
          formulaHint: String.raw`$\frac{N_{\text{no-share}}}{N_{\text{shared}}}$ với $N_{\text{shared}} = 5$`,
          stepByStepSolution: String.raw`Khi áp dụng **Parameter Sharing**, cả $100$ vị trí dùng chung **duy nhất 1 kernel gồm $5$ trọng số**:
$$N_{\text{shared}} = 5$$
Hệ số giảm số lượng tham số và bộ nhớ:
$$\frac{500}{5} = 100 \text{ lần} \quad (\text{tiết kiệm } 99\% \text{ trọng số!})$$`,
        },
      ],
    },
  ],
};
