import { CourseModule } from '../../types/course';

export const module13: CourseModule = {
  id: 'm13',
  number: 4,
  part: 'classical',
  title: 'Hồi Quy Tuyến Tính & Hồi Quy Logistic',
  englishTitle: 'Linear Regression & Logistic Regression',
  subtitle:
    'Từ mô hình tuyến tính, ước lượng MLE tham số độ chính xác nhiễu β, hàm cơ sở phi tuyến (Basis Functions), Ridge/LASSO, hồi quy đa mục tiêu đến phân lớp nhị phân Logistic Regression, BCE và phương pháp bậc hai Newton–Raphson (IRLS).',
  estimatedMinutes: 105,
  prerequisites: ['m00', 'm01'],
  pdfResources: [
    {
      title: 'Slide C3: Linear Regression',
      filename: 'C3-LinearRegression.pdf',
      type: 'slide',
      pageCount: 43,
    },
    {
      title: 'Slide C3: Logistic Regression',
      filename: 'C3-LogisticRegression.pdf',
      type: 'slide',
      pageCount: 24,
    },
    {
      title: 'Bài tập liên quan: ANN Phần 1 (Câu 1–3)',
      filename: 'ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'm13-s1',
      title: '1. Bài Toán Hồi Quy Tuyến Tính, Nhiễu Gauss & Nghiệm MLE (w_ML, β_ML)',
      englishTerms: [
        'Linear Regression',
        'Design Matrix',
        'i.i.d. Assumption',
        'Precision Parameter β',
        'Maximum Likelihood Estimation (MLE)',
        'Mini-Batch Gradient Descent',
      ],
      slidePages: 'C3-LinearRegression.pdf p.3–22',
      whyItMatters: String.raw`Hồi quy tuyến tính (Linear Regression) là mô hình nền tảng nhất cho bài toán dự đoán giá trị liên tục (Regression). Nắm vững hai cách giải — nghiệm giải tích chính xác $(w_{\text{ML}}, \beta_{\text{ML}})$ và thuật toán lặp Mini-batch Gradient Descent — giúp bạn hiểu cách hầu hết các mô hình Học máy hiện đại biến bài toán dự đoán thành tối ưu hóa hàm mất mát NLL.`,
      intuition: String.raw`Hãy tưởng tượng bạn cần đoán giá nhà ($t$) dựa trên diện tích, số phòng ($x_1, x_2$). Bạn giả sử có một quy luật "gốc" tuyến tính $w^\top x$, cộng thêm một phần sai lệch ngẫu nhiên (nhiễu $\epsilon$) dao động đối xứng quanh $0$ như đường cong hình chuông (phân phối chuẩn). Cực đại hóa xác suất quan sát được đúng tập giá nhà thực tế chính là tìm đường thẳng sao cho tổng bình phương khoảng cách thẳng đứng từ các điểm đến đường thẳng là nhỏ nhất — đồng thời độ phân tán còn dư quanh đường thẳng cho bạn biết ngay mức độ nhiễu $\sigma^2 = 1/\beta_{\text{ML}}$ của dữ liệu!`,
      mathContent: String.raw`### 1.1 Tổ chức Dữ liệu & Giả định Mô hình (p.3–9)

Cho $N$ mẫu huấn luyện $\{(\mathbf{x}_n, t_n)\}_{n=1}^N$, mỗi vector đặc trưng có $D$ chiều với phần tử đầu tiên luôn cố định $x_{n,0} = 1$ (đại diện cho hệ số chệch bias $w_0$):
$$\mathbf{x}_n = [1, x_{n,1}, x_{n,2}, \dots, x_{n, D-1}]^\top \in \mathbb{R}^D, \qquad X \in \mathbb{R}^{N \times D}, \qquad \mathbf{t} \in \mathbb{R}^{N \times 1}$$

Mô hình giả định nhãn mục tiêu sinh bởi hàm tối ưu chưa biết $h(\mathbf{x})$ cộng nhiễu Gauss **i.i.d.** (độc lập và đồng phân phối):
$$t = h(\mathbf{x}) + \epsilon, \qquad \epsilon \sim \mathcal{N}(0, \sigma^2) = \mathcal{N}(0, \beta^{-1})$$
trong đó $\beta = \frac{1}{\sigma^2}$ gọi là **tham số độ chính xác (precision parameter)**. Mô hình tuyến tính xấp xỉ $h(\mathbf{x})$ bằng:
$$\hat{y}(\mathbf{x}, \mathbf{w}) = \sum_{d=0}^{D-1} w_d x_d = \mathbf{w}^\top \mathbf{x}$$

### 1.2 Hàm Hợp Lý (Likelihood) & Negative Log-Likelihood (p.10–16)

Với mỗi mẫu, $t_n \sim \mathcal{N}(\mathbf{w}^\top \mathbf{x}_n, \beta^{-1})$:
$$p(t_n \mid \mathbf{x}_n, \mathbf{w}, \beta) = \left(\frac{\beta}{2\pi}\right)^{1/2} \exp\left(-\frac{\beta}{2}[t_n - \mathbf{w}^\top \mathbf{x}_n]^2\right)$$

Theo giả định **i.i.d.**, xác suất đồng thời của cả $N$ mẫu là tích $p(\mathbf{t} \mid X, \mathbf{w}, \beta) = \prod_{n=1}^N p(t_n \mid \mathbf{x}_n, \mathbf{w}, \beta)$. Lấy logarit âm (Negative Log-Likelihood — NLL):
$$L(\mathbf{w}, \beta) \triangleq -\ln p(\mathbf{t} \mid X, \mathbf{w}, \beta) = \beta E_D(\mathbf{w}) - \frac{N}{2}\ln\beta + \frac{N}{2}\ln(2\pi)$$
với **hàm lỗi tổng bình phương (Sum-of-Squares Error)**:
$$E_D(\mathbf{w}) \triangleq \frac{1}{2}\sum_{n=1}^N [t_n - \mathbf{w}^\top \mathbf{x}_n]^2$$

Vì $L(\mathbf{w}, \beta)$ lồi theo từng biến $\mathbf{w}$ và $\beta$:
1. Tối ưu theo $\mathbf{w}$ trước $\iff$ tối thiểu hóa $E_D(\mathbf{w})$.
2. Thay $\mathbf{w}_{\text{ML}}$ vào để tối ưu theo $\beta$ sau.

### 1.3 Nghiệm Giải Tích MLE & Giải Thuật Lặp Mini-batch GD (p.17–22)

- **Nghiệm đóng cho trọng số $\mathbf{w}_{\text{ML}}$:** Giải $\frac{\partial E_D}{\partial \mathbf{w}} = \sum_{n=1}^N (\mathbf{w}^\top \mathbf{x}_n - t_n)\mathbf{x}_n^\top = \mathbf{0}^\top$:
$$\mathbf{w}_{\text{ML}} = (X^\top X)^{-1} X^\top \mathbf{t}$$
- **Nghiệm đóng cho độ chính xác nhiễu $\beta_{\text{ML}}$:** Giải $\frac{\partial L}{\partial \beta} = E_D(\mathbf{w}_{\text{ML}}) - \frac{N}{2\beta} = 0$:
$$\frac{1}{\beta_{\text{ML}}} = \sigma_{\text{ML}}^2 = \frac{1}{N} \sum_{n=1}^N [t_n - \mathbf{w}_{\text{ML}}^\top \mathbf{x}_n]^2$$
- **Giải pháp lặp Mini-batch Gradient Descent (khi $N$ quá lớn hoặc dữ liệu streaming):** Dùng hàm MSE chuẩn hóa theo kích thước batch $B$, $\bar{E}_D(\mathbf{w}) = \frac{1}{2B}\sum_{n=1}^B [t_n - \mathbf{w}^\top \mathbf{x}_n]^2$, có gradient trung bình:
$$\Delta W_B = \frac{1}{B} \sum_{n=1}^B \left(\mathbf{w}^{(t-1)\top}\mathbf{x}_n - t_n\right)\mathbf{x}_n, \qquad \mathbf{w}^{(t)} = \mathbf{w}^{(t-1)} - \eta \Delta W_B$$`,
      formulas: [
        {
          label: 'Nghiệm giải tích MLE cho w và β',
          latex: String.raw`\mathbf{w}_{\text{ML}} = (X^\top X)^{-1} X^\top \mathbf{t}, \qquad \frac{1}{\beta_{\text{ML}}} = \frac{1}{N}\sum_{n=1}^N (t_n - \mathbf{w}_{\text{ML}}^\top \mathbf{x}_n)^2`,
          meaning: String.raw`$\mathbf{w}_{\text{ML}}$ cực tiểu hóa tổng bình phương sai số; $1/\beta_{\text{ML}}$ chính bằng MSE (phương sai nhiễu ước lượng) trên tập huấn luyện.`,
        },
        {
          label: 'Cập nhật Mini-batch Gradient Descent',
          latex: String.raw`\Delta W_B = \frac{1}{B}\sum_{n=1}^B (\mathbf{w}^{(t-1)\top}\mathbf{x}_n - t_n)\mathbf{x}_n, \qquad \mathbf{w}^{(t)} = \mathbf{w}^{(t-1)} - \eta \Delta W_B`,
          meaning: String.raw`Chia cho $B$ giúp độ lớn gradient không phụ thuộc vào kích thước mini-batch.`,
        },
      ],
      keyTakeaways: [
        String.raw`Thêm cột $x_{n,0} = 1$ vào ma trận thiết kế $X \in \mathbb{R}^{N \times D}$ giúp hấp thụ hệ số chệch $w_0$ vào một phép nhân ma trận duy nhất.`,
        String.raw`Cực đại hóa Gaussian Likelihood dẫn trực tiếp đến tối thiểu hóa Sum-of-Squares $E_D(\mathbf{w})$, và $1/\beta_{\text{ML}}$ đúng bằng MSE tập train.`,
        String.raw`Nghiệm đóng $(X^\top X)^{-1}X^\top \mathbf{t}$ là tối ưu nếu $D$ vừa phải và $X^\top X$ khả nghịch; ngược lại dùng Mini-batch GD.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm $\beta$ là phương sai $\sigma^2$: thực tế $\beta = 1/\sigma^2$ là độ chính xác (precision), nên MSE càng nhỏ thì $\beta_{\text{ML}}$ càng lớn.`,
        String.raw`Quên cột $x_{n,0} = 1$ trong ma trận $X$, dẫn đến đường hồi quy bị ép đi qua gốc tọa độ.`,
      ],
    },
    {
      id: 'm13-s2',
      title: '2. Hàm Cơ Sở Phi Tuyến (Basis Functions) & Hồi Quy Đa Mục Tiêu',
      englishTerms: [
        'Basis Functions',
        'Feature Extraction',
        'MSE & RMSE',
        'Multi-Target Prediction',
      ],
      slidePages: 'C3-LinearRegression.pdf p.23–31, 42–43',
      whyItMatters: String.raw`Dữ liệu thực tế hiếm khi nằm thẳng tắp trên một đường thẳng: quỹ đạo ném bóng là parabol, chu kỳ nhiệt độ theo mùa là hình sin. Nhờ **Hàm cơ sở (Basis Functions)** $\phi_j(\mathbf{x})$, mô hình vẫn giữ tính **tuyến tính theo tham số $\mathbf{w}$** (nên vẫn giải được bằng công thức đóng!) trong khi đường cong dự đoán lại **phi tuyến theo đầu vào $\mathbf{x}$**.`,
      intuition: String.raw`Nếu chỉ có một sợi dây thẳng $\hat{y} = w_0 + w_1 x$, bạn không thể uốn nó đi qua hình parabol. Nhưng nếu bạn tạo thêm các đặc trưng mới $x_2 = x^2$, $x_3 = x^3$, rồi xây dựng một mặt phẳng tuyến tính trong không gian $(x, x^2, x^3)$, khi chiếu ngược về không gian 1D ban đầu nó biến thành đường cong đa thức cực kỳ linh hoạt! Tương tự, nếu cần dự đoán đồng thời nhiều chỉ số đầu ra (ví dụ: nhiệt độ VÀ độ ẩm ngày mai), bạn chỉ cần xếp các vector mục tiêu thành từng cột của ma trận $T$ để dùng chung một bộ trích xuất đặc trưng.`,
      mathContent: String.raw`### 2.1 Ánh xạ Phi tuyến qua Hàm Cơ sở $\phi_j(\mathbf{x})$ (p.23–27)

Thay vì dùng trực tiếp vector gốc $\mathbf{x} \in \mathbb{R}^D$, ta ánh xạ qua $M$ hàm cơ sở $\phi_0(\mathbf{x}), \phi_1(\mathbf{x}), \dots, \phi_{M-1}(\mathbf{x})$ (với quy ước $\phi_0(\mathbf{x}) = 1$):
$$\mathbf{x}_{\text{new}} = [\phi_0(\mathbf{x}), \phi_1(\mathbf{x}), \dots, \phi_{M-1}(\mathbf{x})]^\top \in \mathbb{R}^M$$

Ma trận thiết kế sau trích xuất đặc trưng có kích thước $N \times M$:
$$\Phi = \begin{bmatrix} 1 & \phi_1(\mathbf{x}_1) & \dots & \phi_{M-1}(\mathbf{x}_1) \\ \vdots & \vdots & \ddots & \vdots \\ 1 & \phi_1(\mathbf{x}_N) & \dots & \phi_{M-1}(\mathbf{x}_N) \end{bmatrix}$$

Nhờ **tuyến tính theo $\mathbf{w}$**, toàn bộ công thức nghiệm đóng vẫn giữ nguyên cấu trúc:
$$\mathbf{w}_{\text{ML}} = (\Phi^\top \Phi)^{-1} \Phi^\top \mathbf{t} \in \mathbb{R}^{M \times 1}$$

Ngoài đa thức, các phương pháp trích xuất đặc trưng $\mathbf{x} \to \mathbf{x}_{\text{new}}$ trong Slide p.25 còn gồm: biểu diễn đối ngẫu, giảm chiều (PCA, LDA), bộ trích xuất chuyên miền (CV: HOG/SIFT; NLP: BoW; Audio: MFCC) và Deep Learning.

### 2.2 Đánh giá Mô hình: MSE & RMSE (p.28–31)

Trên tập dữ liệu bất kỳ $\langle X, \mathbf{t} \rangle$, vector dự đoán là $\hat{\mathbf{y}}_{\text{pred}} = X\mathbf{w}_{\text{ML}}$ và vector sai số $\mathbf{e} = \mathbf{t} - \hat{\mathbf{y}}_{\text{pred}}$:
$$\text{MSE} = \frac{1}{N}\sum_{n=1}^N [t_n - \mathbf{w}_{\text{ML}}^\top \mathbf{x}_n]^2 = \frac{1}{N}\mathbf{e}^\top \mathbf{e}, \qquad \text{RMSE} = \sqrt{\text{MSE}}$$
RMSE có **cùng đơn vị đo** với biến mục tiêu $t$ (ví dụ: triệu đồng, độ C), nên rất trực quan để đánh giá độ lớn sai số.

### 2.3 Hồi quy Đa mục tiêu (Multi-target Prediction — p.42–43)

Khi cần dự đoán đồng thời $K$ biến mục tiêu liên tục cho mỗi mẫu, ta xếp các vector mục tiêu $\mathbf{t}_k$ vào từng cột của ma trận $T \in \mathbb{R}^{N \times K}$. Với chiến lược **1 bộ trích xuất đặc trưng chung + $K$ mô hình đầu ra**:
$$W = (X^\top X)^{-1} X^\top T \in \mathbb{R}^{M \times K}$$
Mỗi cột $\mathbf{w}_k = (X^\top X)^{-1} X^\top \mathbf{t}_k$ của $W$ chính là vector trọng số tối ưu cho mục tiêu thứ $k$ — điểm cực kỳ hữu ích vì phần ma trận nghịch đảo giả $(X^\top X)^{-1}X^\top$ chỉ cần tính **một lần duy nhất** cho cả $K$ đầu ra!`,
      formulas: [
        {
          label: 'Hồi quy với Ma trận Cơ sở Φ (N × M)',
          latex: String.raw`\mathbf{w}_{\text{ML}} = (\Phi^\top \Phi)^{-1}\Phi^\top \mathbf{t}, \qquad \hat{\mathbf{y}}_{\text{pred}} = \Phi \mathbf{w}_{\text{ML}}`,
          meaning: String.raw`Biến đổi $\mathbf{x} \mapsto \boldsymbol{\phi}(\mathbf{x})$ cho phép khớp đường cong phi tuyến bằng giải tích tuyến tính.`,
        },
        {
          label: 'Nghiệm Đóng Đa Mục Tiêu (K Targets)',
          latex: String.raw`W = (X^\top X)^{-1} X^\top T \in \mathbb{R}^{M \times K}, \qquad \mathbf{w}_k = (X^\top X)^{-1}X^\top \mathbf{t}_k`,
          meaning: String.raw`Cột thứ $k$ của ma trận $W$ là bộ trọng số của biến mục tiêu thứ $k$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Hồi quy đa thức vẫn là "Linear Regression" vì mô hình tuyến tính theo tham số $\mathbf{w}$, chỉ phi tuyến theo đặc trưng gốc $x$.`,
        String.raw`RMSE = $\sqrt{\text{MSE}}$ đo độ lệch chuẩn sai số và giữ nguyên đơn vị vật lý của nhãn $t$.`,
        String.raw`Hồi quy đa mục tiêu dùng chung bộ trích xuất đặc trưng chỉ cần tính $(X^\top X)^{-1}X^\top$ một lần cho cả $K$ đầu ra.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm kích thước $X$ ($N \times D$) trước ánh xạ với $\Phi$ ($N \times M$) sau ánh xạ hàm cơ sở.`,
        String.raw`Quên cột bias $\phi_0(\mathbf{x}) = 1$ khi lập ma trận hàm cơ sở $\Phi$.`,
      ],
    },
    {
      id: 'm13-s3',
      title: '3. Quá Khớp Đa Thức & Chính Quy Hóa: Ridge (ℓ₂) vs LASSO (ℓ₁)',
      englishTerms: [
        'Overfitting',
        'Regularization',
        'Weight Decay',
        'Ridge Regression (L2)',
        'LASSO Regression (L1)',
        'Implicit Feature Selection',
      ],
      slidePages: 'C3-LinearRegression.pdf p.32–41',
      whyItMatters: String.raw`Khi tăng bậc đa thức $M$ quá cao để ép sai số tập Train về $0$, các trọng số $w_m$ bùng nổ lên hàng triệu và đan xen dấu âm/dương để "lượn sóng" qua từng điểm nhiễu. **Chính quy hóa (Regularization)** kìm hãm độ lớn trọng số nhằm giữ mô hình đơn giản và tổng quát hóa tốt trên tập Test.`,
      intuition: String.raw`Quan sát bảng trọng số thực nghiệm trên Slide (p.35): tại bậc $M=4$, các trọng số chỉ vài chục và cho Test RMSE tốt nhất ($0.3242$); nhưng lên $M=10$, các hệ số vọt lên tới $-7{,}379{,}636$ và $+7{,}512{,}073$ để triệt tiêu nhau đúng tại các điểm Train, khiến Test RMSE vọt lên $2.2165$! Thêm số hạng phạt độ lớn trọng số vào hàm mất mát giống như đặt dây cương buộc mô hình không được đẩy trọng số lên quá lớn.`,
      mathContent: String.raw`### 3.1 Phát hiện Overfitting qua Độ lớn Trọng số (p.32–36)

| Bậc $M$ | $w_0$ | $w_1$ | $w_3$ | $w_6$ | Test RMSE | Nhận xét |
|---|---|---|---|---|---|---|
| $M=1$ | $0.71$ | $-1.31$ | — | — | $0.5573$ | Underfitting |
| **$M=4$** | **$0.07$** | **$12.37$** | **$38.98$** | — | **$0.3242$** | **Cân bằng tốt nhất** |
| $M=8$ | $0.04$ | $63.19$ | $7961.97$ | $-83430.82$ | $0.5983$ | Bắt đầu dao động mạnh |
| $M=10$ | $-1.17$ | $-616.15$ | $-160636.58$ | $7{,}512{,}072.96$ | $2.2165$ | Overfitting nghiêm trọng |

Nguyên lý chính quy hóa: Tối thiểu hóa sai số $L(\mathbf{w}) = \frac{1}{2}\sum_{n=1}^N [t_n - \mathbf{w}^\top \mathbf{x}_n]^2$ với ràng buộc độ lớn $\sum_{m=1}^M |w_m|^q \le \eta$. Dùng nhân tử Lagrange ta chuyển về bài toán tối ưu không ràng buộc với hệ số suy giảm trọng số (weight decay) $\lambda > 0$.

### 3.2 Ridge Regression — Chính quy hóa $\ell_2$ ($q = 2$, p.38–39)

$$L_{\text{Ridge}}(\mathbf{w}) = \frac{1}{2}\sum_{n=1}^N [t_n - \mathbf{w}^\top \mathbf{x}_n]^2 + \frac{\lambda}{2}\mathbf{w}^\top \mathbf{w}$$

Hàm mục tiêu vẫn là **hàm lồi chặt** ($\lambda > 0$) và khả vi mọi nơi! Lấy $\nabla_{\mathbf{w}} L_{\text{Ridge}}(\mathbf{w}) = \mathbf{0}$:
$$\mathbf{w}_{\text{ridge}} = (\lambda I + X^\top X)^{-1} X^\top \mathbf{t}$$
Cộng $\lambda I$ vào đường chéo chính của $X^\top X$ còn giúp ma trận **luôn khả nghịch** ngay cả khi $X^\top X$ suy biến hoặc $M > N$! (Từ góc nhìn Bayes, đây chính là ước lượng MAP với Gaussian prior trên $\mathbf{w}$).

### 3.3 LASSO Regression — Chính quy hóa $\ell_1$ ($q = 1$, p.40–41)

$$L_{\text{LASSO}}(\mathbf{w}) = \frac{1}{2}\sum_{n=1}^N [t_n - \mathbf{w}^\top \mathbf{x}_n]^2 + \frac{\lambda}{2}\sum_{m=1}^M |w_m|$$

- Vì $|w_m|$ **không khả vi tại $0$**, LASSO **không có nghiệm đóng** như Ridge mà phải giải bằng các thuật toán tối ưu lặp (Coordinate Descent, Proximal Gradient).
- **Ưu điểm vàng:** Phạt $\ell_1$ ép nhiều trọng số không quan trọng về **đúng bằng $0$** ($w_j = 0$), thực hiện **chọn lọc đặc trưng ngầm định (implicit feature selection)**.`,
      formulas: [
        {
          label: 'Nghiệm đóng Ridge Regression (ℓ₂)',
          latex: String.raw`\mathbf{w}_{\text{ridge}} = (\lambda I + X^\top X)^{-1} X^\top \mathbf{t}`,
          meaning: String.raw`Hệ số $\lambda > 0$ kiểm soát mức độ co trọng số (weight decay) và khử suy biến ma trận.`,
        },
        {
          label: 'Hàm mục tiêu LASSO (ℓ₁)',
          latex: String.raw`L(\mathbf{w}) = \frac{1}{2}\sum_{n=1}^N [t_n - \mathbf{w}^\top \mathbf{x}_n]^2 + \frac{\lambda}{2}\sum_{m=1}^M |w_m|`,
          meaning: String.raw`Tạo nghiệm thưa (nhiều $w_m = 0$) nhưng không có công thức nghiệm đóng.`,
        },
      ],
      keyTakeaways: [
        String.raw`Khi Overfitting xảy ra, trọng số mô hình đa thức thường phình to bất thường kèm dấu âm dương triệt tiêu lẫn nhau.`,
        String.raw`Ridge ($\ell_2$) có nghiệm đóng $(\lambda I + X^\top X)^{-1}X^\top \mathbf{t}$ và co các trọng số nhỏ dần nhưng hiếm khi bằng đúng $0$.`,
        String.raw`LASSO ($\ell_1$) không có nghiệm đóng nhưng tạo nghiệm thưa ($w_j = 0$), tự động loại bỏ đặc trưng dư thừa.`,
      ],
      commonPitfalls: [
        String.raw`Đánh dấu nhầm $\lambda$ lớn là ít chính quy hóa: thực tế $\lambda$ càng lớn thì phạt trọng số càng mạnh (nguy cơ Underfitting).`,
        String.raw`Áp dụng regularization lên cả trọng số bias $w_0$ trong thực hành nâng cao (Slide viết tổng quát $\lambda I$, nhưng khi cài đặt thường tách riêng $w_0$ không phạt để không làm lệch mặt bằng dự đoán).`,
      ],
    },
    {
      id: 'm13-s4',
      title: '4. Hồi Quy Logistic Hai Lớp: Hàm Sigmoid, Ngưỡng λ & Cross-Entropy',
      englishTerms: [
        'Logistic Regression',
        'Two-Class Classification',
        'Sigmoid Function',
        'Decision Threshold λ',
        'Bernoulli Likelihood',
        'Binary Cross-Entropy (BCE)',
      ],
      slidePages: 'C3-LogisticRegression.pdf p.3–16',
      whyItMatters: String.raw`Dù mang tên "Regression", **Hồi quy Logistic** là thuật toán phân loại nhị phân nền tảng nhất của Học máy. Nó biến điểm số tuyến tính $z = \mathbf{w}^\top \mathbf{x} \in (-\infty, +\infty)$ thành xác suất $p(C_1 \mid \mathbf{x}, \mathbf{w}) \in (0, 1)$, mở đường cho mọi bộ phân loại mạng nơ-ron sâu sau này.`,
      intuition: String.raw`Tại sao không dùng thẳng Linear Regression để phân lớp $0$ và $1$? Vì Linear Regression có thể dự đoán ra giá trị $-5$ hay $+12$, chẳng mang ý nghĩa xác suất nào và rất dễ bị kéo lệch bởi một điểm nằm xa. Hàm **Sigmoid** giống như một chiếc phễu ép mềm mượt mà: mọi điểm số $z$ từ âm vô cực đến dương vô cực đều bị nén gọn vào khoảng $(0, 1)$, trong đó $z = 0$ ứng đúng xác suất $0.5$ — ranh giới phân chia 50–50 giữa hai lớp $C_0$ và $C_1$!`,
      mathContent: String.raw`### 4.1 Biểu diễn Nhãn & Mô hình Sigmoid (p.3–11)

- Dữ liệu $X \in \mathbb{R}^{N \times M}$ (cột đầu bằng $1$), hai lớp $C_0, C_1$ được mã hóa chỉ số $y_n \in \{0, 1\}$.
- Mô hình thực hiện 2 bước:
  1. Tính điểm số tuyến tính (logit): $z = \mathbf{w}^\top \mathbf{x}$.
  2. Đi qua hàm kích hoạt **Sigmoid** $\sigma(z) = \frac{1}{1 + e^{-z}}$ để ra xác suất lớp $C_1$:
$$\hat{y} \triangleq p(C_1 \mid \mathbf{x}, \mathbf{w}) = \sigma(\mathbf{w}^\top \mathbf{x}) = \frac{1}{1 + \exp(-\mathbf{w}^\top \mathbf{x})}$$
Ngầm định $p(C_0 \mid \mathbf{x}, \mathbf{w}) = 1 - \hat{y}$.

**Quy trình dự đoán với ngưỡng $\lambda$ (thường $\lambda = 0.5$):**
$$\text{Nếu } \hat{y} \ge \lambda \implies \text{xếp vào lớp } C_1; \quad \text{ngược lại } \implies C_0.$$
(Lưu ý: trên mặt phẳng đặc trưng, biên quyết định $\sigma(\mathbf{w}^\top \mathbf{x}) = \lambda \iff \mathbf{w}^\top \mathbf{x} = \ln\frac{\lambda}{1-\lambda}$ vẫn là một **siêu phẳng tuyến tính**!).

### 4.2 Hàm Mất mát Negative Log-Likelihood / Binary Cross-Entropy (p.12–16)

Với một mẫu $\langle \mathbf{x}_n, y_n \rangle$ ($y_n \in \{0, 1\}$), xác suất dự đoán đúng nhãn viết gọn dưới dạng phân phối Bernoulli:
$$p(y_n \mid \mathbf{x}_n, \mathbf{w}) = \hat{y}_n^{y_n} (1 - \hat{y}_n)^{1 - y_n}$$

Theo nguyên lý MLE trên $N$ mẫu i.i.d., hàm hợp lý là $p(\mathbf{t} \mid X, \mathbf{w}) = \prod_{n=1}^N \hat{y}_n^{y_n}(1 - \hat{y}_n)^{1 - y_n}$. Lấy logarit âm thu được **Binary Cross-Entropy Loss**:
$$L(\mathbf{w}) \triangleq -\ln p(\mathbf{t} \mid X, \mathbf{w}) = -\sum_{n=1}^N \left[ y_n \ln \hat{y}_n + (1 - y_n)\ln(1 - \hat{y}_n) \right]$$

Khác với Linear Regression, $L(\mathbf{w})$ của Logistic Regression **không có nghiệm giải tích đóng** vì $\hat{y}_n$ chứa hàm mũ phi tuyến $\sigma(\mathbf{w}^\top \mathbf{x}_n)$, nhưng nó vẫn là hàm **lồi** nên luôn giải được bằng các phương pháp lặp (Gradient Descent hoặc Newton–Raphson / IRLS).`,
      formulas: [
        {
          label: 'Hàm Sigmoid & Đạo hàm đặc biệt',
          latex: String.raw`\sigma(z) = \frac{1}{1 + e^{-z}}, \qquad \sigma'(z) = \sigma(z)\big(1 - \sigma(z)\big)`,
          meaning: String.raw`Biến đổi logit $z \in \mathbb{R}$ thành xác suất $\hat{y} \in (0, 1)$ với đạo hàm biểu diễn đẹp qua chính $\sigma(z)$.`,
        },
        {
          label: 'Hàm mất mát Binary Cross-Entropy (NLL)',
          latex: String.raw`L(\mathbf{w}) = -\sum_{n=1}^N \left[ y_n \ln \hat{y}_n + (1 - y_n)\ln(1 - \hat{y}_n) \right]`,
          meaning: String.raw`Hàm mục tiêu lồi dùng để tìm $\mathbf{w}$ cực đại hóa Bernoulli Likelihood.`,
        },
      ],
      keyTakeaways: [
        String.raw`Logistic Regression là bộ phân lớp tuyến tính vì biên quyết định $\mathbf{w}^\top \mathbf{x} = \ln\frac{\lambda}{1-\lambda}$ là một siêu phẳng.`,
        String.raw`Dạng gọn $\hat{y}_n^{y_n}(1-\hat{y}_n)^{1-y_n}$ thống nhất cả hai trường hợp $y_n = 1$ và $y_n = 0$ để lấy NLL ra Cross-Entropy.`,
        String.raw`Không có nghiệm đóng cho $\mathbf{w}$, phải tối ưu bằng lặp bậc 1 (GD) hoặc bậc 2 (Newton–Raphson / IRLS).`,
      ],
      commonPitfalls: [
        String.raw`Gọi Logistic Regression là thuật toán hồi quy: thực chất đây là thuật toán **phân lớp** dự đoán xác suất thuộc lớp $C_1$.`,
        String.raw`Quên rằng thay đổi ngưỡng $\lambda \neq 0.5$ chỉ dịch chuyển song song siêu phẳng biên quyết định theo độ lệch $\ln\frac{\lambda}{1-\lambda}$ chứ không đổi phương vector pháp tuyến $\mathbf{w}$.`,
      ],
    },
    {
      id: 'm13-s5',
      title: '5. Đạo Hàm Đồ Thị Tính Toán, IRLS (Newton–Raphson) & Softmax Đa Lớp',
      englishTerms: [
        'Computation Graph',
        'Chain Rule',
        'Hessian Matrix',
        'Newton-Raphson / IRLS',
        'Softmax Regression',
      ],
      slidePages: 'C3-LogisticRegression.pdf p.17–24 & C3-MLP.pdf p.6',
      whyItMatters: String.raw`Phép tính đạo hàm của Binary Cross-Entropy qua hàm Sigmoid tạo ra một phép "khử mẫu số" kỳ diệu: biểu thức phức tạp rút gọn thành đúng $(\hat{y} - y)\mathbf{x}$, giống hệt dạng sai số của Hồi quy Tuyến tính! Hơn nữa, việc biết ma trận Hessian $H = X^\top R X$ giúp hiểu thuật toán **IRLS (Newton–Raphson)** hội tụ nhanh bậc hai mà ` + '`scikit-learn`' + ` hay dùng cho bài toán Logistic Regression cổ điển.`,
      intuition: String.raw`Gradient Descent bước từng bước đều đặn dựa vào độ dốc bậc nhất. Còn **Newton–Raphson (IRLS)** vừa nhìn độ dốc vừa đo **độ cong (Hessian $H = X^\top R X$)** giống như tự động chỉnh bước nhảy dài ở chỗ bằng phẳng và bước ngắn lại ở hẻm núi cong gắt, nhờ đó chỉ cần vài vòng lặp đã chạm đáy hàm Cross-Entropy!`,
      mathContent: String.raw`### 5.1 Lấy đạo hàm theo Đồ thị Tính toán (Chain Rule — p.18–23)

Xét một mẫu $\langle \mathbf{x}, y \rangle$ qua chuỗi $\mathbf{w} \to z = \mathbf{w}^\top \mathbf{x} \to \hat{y} = \sigma(z) \to L(\mathbf{w}; \mathbf{x}, y)$:
1. Đạo hàm của Cross-Entropy theo $\hat{y}$:
$$\frac{dL}{d\hat{y}} = -\frac{y}{\hat{y}} + \frac{1 - y}{1 - \hat{y}} = \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}$$
2. Đạo hàm của Sigmoid theo $z$:
$$\frac{d\hat{y}}{dz} = \hat{y}(1 - \hat{y})$$
3. Đạo hàm của $z = \mathbf{w}^\top \mathbf{x}$ theo $\mathbf{w}$: $\frac{\partial z}{\partial \mathbf{w}} = \mathbf{x}$.

Nhân theo **quy tắc mắt xích (Chain Rule)**, mẫu số $\hat{y}(1-\hat{y})$ bị triệt tiêu hoàn toàn:
$$\Delta \mathbf{w} = \frac{\partial L}{\partial \mathbf{w}} = \frac{dL}{d\hat{y}} \cdot \frac{d\hat{y}}{dz} \cdot \frac{\partial z}{\partial \mathbf{w}} = (\hat{y} - y)\mathbf{x}$$

Gộp toàn bộ $N$ mẫu thành dạng ma trận cực kỳ gọn:
$$\Delta \mathbf{w} = \sum_{n=1}^N (\hat{y}_n - y_n)\mathbf{x}_n = X^\top (\hat{\mathbf{y}} - \mathbf{y})$$

### 5.2 Phương pháp Bậc 2: Newton–Raphson / IRLS (p.24)

Lấy đạo hàm lần nữa của $\Delta \mathbf{w} = \sum_{n=1}^N (\sigma(\mathbf{w}^\top \mathbf{x}_n) - y_n)\mathbf{x}_n$ theo $\mathbf{w}$ ta thu được **ma trận Hessian** $H(\mathbf{w}) \in \mathbb{R}^{M \times M}$:
$$H(\mathbf{w}) \triangleq \nabla\nabla L(\mathbf{w}) = \sum_{n=1}^N \hat{y}_n(1 - \hat{y}_n)\mathbf{x}_n \mathbf{x}_n^\top = X^\top R X$$
trong đó $R \in \mathbb{R}^{N \times N}$ là **ma trận đường chéo** với các phần tử $R_{nn} = \hat{y}_n(1 - \hat{y}_n) \in (0, 0.25]$.
- Vì $R_{nn} > 0$, $H(\mathbf{w}) = X^\top R X$ là ma trận **nửa xác định dương** (và xác định dương khi $X$ đủ hạng), chứng tỏ $L(\mathbf{w})$ là **hàm lồi**!
- Bước cập nhật **Newton–Raphson / Iterative Re-Weighted Least Squares (IRLS)**:
$$\mathbf{w}^{(t+1)} = \mathbf{w}^{(t)} - H(\mathbf{w}^{(t)})^{-1} \Delta \mathbf{w}^{(t)} = \mathbf{w}^{(t)} - (X^\top R X)^{-1} X^\top (\hat{\mathbf{y}} - \mathbf{y})$$

### 5.3 Mở rộng Đa lớp: Softmax Regression (C3-MLP.pdf p.6)

Với $K$ lớp $y \in \{1, \dots, K\}$, mỗi lớp có bộ trọng số $(\mathbf{w}_k, b_k)$ và xác suất dự đoán bởi hàm Softmax:
$$\hat{p}_k = P(y = k \mid \mathbf{x}) = \frac{\exp(\mathbf{w}_k^\top \mathbf{x} + b_k)}{\sum_{j=1}^K \exp(\mathbf{w}_j^\top \mathbf{x} + b_j)}, \qquad L_{\text{CE}} = -\frac{1}{N}\sum_{i=1}^N \sum_{k=1}^K \mathbb{I}\{y_i = k\}\ln \hat{p}_{i,k}$$
Ranh giới giữa hai lớp $k$ và $j$ vẫn là siêu phẳng tuyến tính $(\mathbf{w}_k - \mathbf{w}_j)^\top \mathbf{x} + (b_k - b_j) = 0$.`,
      formulas: [
        {
          label: 'Gradient của Binary Cross-Entropy',
          latex: String.raw`\Delta \mathbf{w} = \frac{\partial L}{\partial \mathbf{w}} = \sum_{n=1}^N (\hat{y}_n - y_n)\mathbf{x}_n = X^\top (\hat{\mathbf{y}} - \mathbf{y})`,
          meaning: String.raw`Thành phần $\hat{y}(1-\hat{y})$ triệt tiêu gọn khi kết hợp Sigmoid và Cross-Entropy.`,
        },
        {
          label: 'Ma trận Hessian & Cập nhật Newton–IRLS',
          latex: String.raw`H(\mathbf{w}) = X^\top R X, \quad R_{nn} = \hat{y}_n(1 - \hat{y}_n), \qquad \mathbf{w}_{\text{new}} = \mathbf{w} - H^{-1}\Delta \mathbf{w}`,
          meaning: String.raw`Ma trận trọng số $R$ thay đổi theo $\mathbf{w}$ qua từng vòng lặp nên gọi là Iterative Re-Weighted Least Squares.`,
        },
      ],
      keyTakeaways: [
        String.raw`Sự kết hợp Sigmoid + Cross-Entropy làm đạo hàm triệt tiêu mẫu số $\hat{y}(1-\hat{y})$, tránh bão hòa gradient và cho công thức sạch $\Delta\mathbf{w} = X^\top(\hat{\mathbf{y}}-\mathbf{y})$.`,
        String.raw`Hessian $H = X^\top R X$ chứng minh bài toán Logistic Regression là lồi và cho phép giải nhanh bằng Newton–Raphson / IRLS.`,
        String.raw`Softmax Regression là tổng quát hóa tự nhiên của Logistic Regression cho $K > 2$ lớp với các vùng phân hoạch tuyến tính từng mảnh.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm thứ tự trừ trong gradient: $\Delta\mathbf{w} = X^\top(\hat{\mathbf{y}} - \mathbf{y})$ chứ không phải $X^\top(\mathbf{y} - \hat{\mathbf{y}})$ (trước khi trừ $\eta\Delta\mathbf{w}$).`,
        String.raw`Quên rằng ma trận $R$ phụ thuộc vào $\mathbf{w}$ hiện tại nên ở mỗi bước IRLS phải tính lại cả $\hat{\mathbf{y}}$, $R$ và $H$.`,
      ],
    },
  ],
  homework: [
    {
      id: 'm13-hw1',
      title: 'Bài tập bổ sung 1: Nghiệm Đóng MLE w_ML & Tham Số Độ Chính Xác Nhiễu β_ML',
      isSupplemental: true,
      statement: String.raw`Cho tập dữ liệu huấn luyện gồm $N = 4$ điểm 1 chiều $(x_{n,1}, t_n)$: $(0, 1)$, $(1, 3)$, $(2, 4)$, $(3, 6)$. Theo quy ước trên slide **C3-LinearRegression.pdf**, ta thêm cột $x_{n,0} = 1$ để lập ma trận thiết kế $X \in \mathbb{R}^{4 \times 2}$ và vector mục tiêu $\mathbf{t} \in \mathbb{R}^{4 \times 1}$:

$$X = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{bmatrix}, \qquad \mathbf{t} = \begin{bmatrix} 1 \\ 3 \\ 4 \\ 6 \end{bmatrix}$$

Giả sử mô hình nhiễu Gauss $t_n = \mathbf{w}^\top \mathbf{x}_n + \epsilon_n$ với $\epsilon_n \sim \mathcal{N}(0, \beta^{-1})$.`,
      subQuestions: [
        {
          id: 'm13-hw1-a',
          label: 'Ý a',
          prompt: String.raw`Tính định thức $\det(X^\top X)$ của ma trận thông tin $X^\top X$.`,
          checkType: 'number',
          expectedValue: 20,
          tolerance: 0.01,
          formulaHint: String.raw`Tính $X^\top X = \begin{bmatrix} N & \sum x_{n,1} \\ \sum x_{n,1} & \sum x_{n,1}^2 \end{bmatrix}$ rồi lấy $ad - bc$.`,
          stepByStepSolution: String.raw`Ta tính từng phần tử của $X^\top X$:
- $N = 4$, $\sum_{n=1}^4 x_{n,1} = 0 + 1 + 2 + 3 = 6$, $\sum_{n=1}^4 x_{n,1}^2 = 0^2 + 1^2 + 2^2 + 3^2 = 14$.

$$X^\top X = \begin{bmatrix} 4 & 6 \\ 6 & 14 \end{bmatrix} \implies \det(X^\top X) = 4 \cdot 14 - 6 \cdot 6 = 56 - 36 = 20$$`,
        },
        {
          id: 'm13-hw1-b',
          label: 'Ý b',
          prompt: String.raw`Tính trọng số hệ số góc $w_1$ trong nghiệm đóng $\mathbf{w}_{\text{ML}} = (X^\top X)^{-1} X^\top \mathbf{t} = [w_0, w_1]^\top$.`,
          checkType: 'number',
          expectedValue: 1.6,
          tolerance: 0.01,
          formulaHint: String.raw`$(X^\top X)^{-1} = \frac{1}{20}\begin{bmatrix} 14 & -6 \\ -6 & 4 \end{bmatrix}$, và $X^\top \mathbf{t} = \begin{bmatrix} \sum t_n \\ \sum x_{n,1} t_n \end{bmatrix}$.`,
          stepByStepSolution: String.raw`1. Tính $X^\top \mathbf{t}$:
$$X^\top \mathbf{t} = \begin{bmatrix} 1 + 3 + 4 + 6 \\ 0\cdot 1 + 1\cdot 3 + 2\cdot 4 + 3\cdot 6 \end{bmatrix} = \begin{bmatrix} 14 \\ 29 \end{bmatrix}$$
2. Nhân với nghịch đảo $(X^\top X)^{-1}$:
$$\mathbf{w}_{\text{ML}} = \frac{1}{20}\begin{bmatrix} 14 & -6 \\ -6 & 4 \end{bmatrix}\begin{bmatrix} 14 \\ 29 \end{bmatrix} = \frac{1}{20}\begin{bmatrix} 196 - 174 \\ -84 + 116 \end{bmatrix} = \frac{1}{20}\begin{bmatrix} 22 \\ 32 \end{bmatrix} = \begin{bmatrix} 1.1 \\ 1.6 \end{bmatrix}$$
Vậy $w_0 = 1.1$ và **$w_1 = 1.6$**.`,
        },
        {
          id: 'm13-hw1-c',
          label: 'Ý c',
          prompt: String.raw`Tính sai số bình phương trung bình $\text{MSE} = \frac{1}{N}\sum_{n=1}^4 (t_n - \mathbf{w}_{\text{ML}}^\top \mathbf{x}_n)^2$ trên tập huấn luyện.`,
          checkType: 'number',
          expectedValue: 0.05,
          tolerance: 0.002,
          formulaHint: String.raw`Tính dự đoán $\hat{y}_n = 1.1 + 1.6 x_{n,1}$ cho từng điểm, lấy $(t_n - \hat{y}_n)^2$ rồi chia $4$.`,
          stepByStepSolution: String.raw`Các giá trị dự đoán $\hat{\mathbf{y}} = X\mathbf{w}_{\text{ML}}$:
- $x=0$: $\hat{y}_1 = 1.1 \implies t_1 - \hat{y}_1 = 1 - 1.1 = -0.1 \implies (-0.1)^2 = 0.01$
- $x=1$: $\hat{y}_2 = 2.7 \implies t_2 - \hat{y}_2 = 3 - 2.7 = 0.3 \implies (0.3)^2 = 0.09$
- $x=2$: $\hat{y}_3 = 4.3 \implies t_3 - \hat{y}_3 = 4 - 4.3 = -0.3 \implies (-0.3)^2 = 0.09$
- $x=3$: $\hat{y}_4 = 5.9 \implies t_4 - \hat{y}_4 = 6 - 5.9 = 0.1 \implies (0.1)^2 = 0.01$

$$\text{MSE} = \frac{0.01 + 0.09 + 0.09 + 0.01}{4} = \frac{0.20}{4} = 0.05$$`,
        },
        {
          id: 'm13-hw1-d',
          label: 'Ý d',
          prompt: String.raw`Tính ước lượng MLE của tham số độ chính xác nhiễu $\beta_{\text{ML}}$ (theo công thức trang 19 slide **C3-LinearRegression.pdf**).`,
          checkType: 'number',
          expectedValue: 20,
          tolerance: 0.1,
          formulaHint: String.raw`$\frac{1}{\beta_{\text{ML}}} = \sigma_{\text{ML}}^2 = \frac{1}{N}\sum_{n=1}^N (t_n - \mathbf{w}_{\text{ML}}^\top \mathbf{x}_n)^2 = \text{MSE}$.`,
          stepByStepSolution: String.raw`Theo nghiệm MLE cho phương sai nhiễu:
$$\frac{1}{\beta_{\text{ML}}} = \text{MSE} = 0.05 \implies \beta_{\text{ML}} = \frac{1}{0.05} = 20$$`,
        },
      ],
    },
    {
      id: 'm13-hw2',
      title: 'Bài tập bổ sung 2: Hàm Cơ Sở Đa Thức φ(x) & Hồi Quy Đa Mục Tiêu W',
      isSupplemental: true,
      statement: String.raw`Xét bài toán hồi quy đồng thời $K = 2$ biến mục tiêu từ đầu vào vô hướng $x \in \{-1, 0, 1\}$ ($N = 3$ mẫu), sử dụng bộ $M = 3$ hàm cơ sở đa thức $\boldsymbol{\phi}(x) = [1,\; x,\; x^2]^\top$:

$$\Phi = \begin{bmatrix} 1 & -1 & 1 \\ 1 & 0 & 0 \\ 1 & 1 & 1 \end{bmatrix}, \qquad T = \begin{bmatrix} 2 & 0 \\ 1 & 2 \\ 4 & 2 \end{bmatrix}$$

trong đó cột 1 của $T$ là $\mathbf{t}^{(1)} = [2, 1, 4]^\top$ và cột 2 là $\mathbf{t}^{(2)} = [0, 2, 2]^\top$.`,
      subQuestions: [
        {
          id: 'm13-hw2-a',
          label: 'Ý a',
          prompt: String.raw`Giải phương trình $W = (\Phi^\top \Phi)^{-1} \Phi^\top T$ để tìm hệ số bậc hai $w_{2,1}$ (ứng với $x^2$ của mục tiêu thứ nhất).`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          formulaHint: String.raw`Khi $N = M = 3$ và $\Phi$ khả nghịch, $(\Phi^\top \Phi)^{-1}\Phi^\top = \Phi^{-1}$, tức đường parabol đi qua chính xác cả 3 điểm!`,
          stepByStepSolution: String.raw`Vì $\Phi$ là ma trận vuông $3 \times 3$ khả nghịch, giải $W = (\Phi^\top \Phi)^{-1}\Phi^\top T = \Phi^{-1} T$ tương đương giải $\Phi \mathbf{w}^{(k)} = \mathbf{t}^{(k)}$:
Với mục tiêu 1:
- $x = 0 \implies w_{0,1} = 1$.
- $x = -1$: $1 - w_{1,1} + w_{2,1} = 2 \implies w_{2,1} - w_{1,1} = 1$.
- $x = 1$: $1 + w_{1,1} + w_{2,1} = 4 \implies w_{2,1} + w_{1,1} = 3$.
Cộng hai phương trình thu được $2 w_{2,1} = 4 \implies w_{2,1} = 2$ và $w_{1,1} = 1$. Vậy $\mathbf{w}^{(1)} = [1, 1, 2]^\top$.`,
        },
        {
          id: 'm13-hw2-b',
          label: 'Ý b',
          prompt: String.raw`Tìm hệ số bậc hai $w_{2,2}$ (ứng với $x^2$ của mục tiêu thứ hai).`,
          checkType: 'number',
          expectedValue: -1,
          tolerance: 0.01,
          formulaHint: String.raw`Tương tự giải $\Phi \mathbf{w}^{(2)} = [0, 2, 2]^\top$.`,
          stepByStepSolution: String.raw`Với mục tiêu 2:
- $x = 0 \implies w_{0,2} = 2$.
- $x = -1$: $2 - w_{1,2} + w_{2,2} = 0 \implies w_{2,2} - w_{1,2} = -2$.
- $x = 1$: $2 + w_{1,2} + w_{2,2} = 2 \implies w_{2,2} + w_{1,2} = 0$.
Cộng hai phương trình thu được $2 w_{2,2} = -2 \implies w_{2,2} = -1$ (và $w_{1,2} = 1$). Vậy $W = \begin{bmatrix} 1 & 2 \\ 1 & 1 \\ 2 & -1 \end{bmatrix}$.`,
        },
        {
          id: 'm13-hw2-c',
          label: 'Ý c',
          prompt: String.raw`Dự đoán giá trị mục tiêu thứ nhất $\hat{y}_1$ tại điểm kiểm tra mới $x = 2$.`,
          checkType: 'number',
          expectedValue: 11,
          tolerance: 0.01,
          formulaHint: String.raw`Biến đổi $x = 2 \mapsto \boldsymbol{\phi}(2) = [1, 2, 4]^\top$ rồi nhân $\boldsymbol{\phi}(2)^\top \mathbf{w}^{(1)}$.`,
          stepByStepSolution: String.raw`Tại $x = 2$, vector đặc trưng mới là $\boldsymbol{\phi}(2) = [1, 2, 2^2]^\top = [1, 2, 4]^\top$.
$$\hat{y}_1(2) = 1\cdot 1 + 1\cdot 2 + 2\cdot 4 = 1 + 2 + 8 = 11$$
(Tham khảo thêm: mục tiêu thứ hai cho $\hat{y}_2(2) = 2 + 1\cdot 2 - 1\cdot 4 = 0$.)`,
        },
      ],
    },
    {
      id: 'm13-hw3',
      title: 'Bài tập bổ sung 3: Ridge Regression Nghiệm Đóng vs Mini-batch Gradient Descent',
      isSupplemental: true,
      statement: String.raw`Cho tập dữ liệu $N = 2$ mẫu:
$$X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}, \qquad \mathbf{t} = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$$`,
      subQuestions: [
        {
          id: 'm13-hw3-a',
          label: 'Ý a',
          prompt: String.raw`Với hệ số phạt Ridge $\lambda = 1$, tính trọng số $w_{\text{ridge}, 1}$ theo công thức $\mathbf{w}_{\text{ridge}} = (\lambda I + X^\top X)^{-1} X^\top \mathbf{t}$.`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          formulaHint: String.raw`Tính $X^\top X = \begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix}$, cộng thêm $I_2$, rồi nghịch đảo ma trận $2 \times 2$.`,
          stepByStepSolution: String.raw`1. Tính $X^\top X$ và $X^\top \mathbf{t}$:
$$X^\top X = \begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix}, \qquad X^\top \mathbf{t} = \begin{bmatrix} 3 + 6 \\ 1\cdot 3 + 2\cdot 6 \end{bmatrix} = \begin{bmatrix} 9 \\ 15 \end{bmatrix}$$
2. Cộng $\lambda I$ với $\lambda = 1$:
$$A = I + X^\top X = \begin{bmatrix} 3 & 3 \\ 3 & 6 \end{bmatrix}, \qquad \det(A) = 18 - 9 = 9$$
3. Giải nghiệm Ridge:
$$\mathbf{w}_{\text{ridge}} = \frac{1}{9}\begin{bmatrix} 6 & -3 \\ -3 & 3 \end{bmatrix}\begin{bmatrix} 9 \\ 15 \end{bmatrix} = \frac{1}{9}\begin{bmatrix} 54 - 45 \\ -27 + 45 \end{bmatrix} = \frac{1}{9}\begin{bmatrix} 9 \\ 18 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$$
Vậy $w_{\text{ridge}, 1} = 2$.`,
        },
        {
          id: 'm13-hw3-b',
          label: 'Ý b',
          prompt: String.raw`Thực hiện 1 bước Mini-batch Gradient Descent (không phạt Ridge) trên batch $B = 2$ mẫu trên, xuất phát từ $\mathbf{w}^{(0)} = [0, 0]^\top$ với tốc độ học $\eta = 0.2$. Tính giá trị $w_1^{(1)}$ sau 1 bước cập nhật.`,
          checkType: 'number',
          expectedValue: 1.5,
          tolerance: 0.01,
          formulaHint: String.raw`Theo Eq. (11) trên slide: $\Delta W_B = \frac{1}{B}\sum_{n=1}^B (\mathbf{w}^{(0)\top}\mathbf{x}_n - t_n)\mathbf{x}_n$, $\mathbf{w}^{(1)} = \mathbf{w}^{(0)} - \eta \Delta W_B$.`,
          stepByStepSolution: String.raw`Tại $\mathbf{w}^{(0)} = [0, 0]^\top$, $\mathbf{w}^{(0)\top}\mathbf{x}_n = 0$ với mọi $n$.
$$\Delta W_B = \frac{1}{2}\left[(0 - 3)\begin{bmatrix}1\\1\end{bmatrix} + (0 - 6)\begin{bmatrix}1\\2\end{bmatrix}\right] = \frac{1}{2}\begin{bmatrix} -9 \\ -15 \end{bmatrix} = \begin{bmatrix} -4.5 \\ -7.5 \end{bmatrix}$$
Cập nhật trọng số với $\eta = 0.2$:
$$\mathbf{w}^{(1)} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} - 0.2\begin{bmatrix} -4.5 \\ -7.5 \end{bmatrix} = \begin{bmatrix} 0.9 \\ 1.5 \end{bmatrix}$$
Vậy $w_1^{(1)} = 1.5$.`,
        },
      ],
    },
    {
      id: 'm13-hw4',
      title: 'Bài tập bổ sung 4: Hồi Quy Logistic — Binary Cross-Entropy & Gradient Xᵀ(ŷ - y)',
      isSupplemental: true,
      statement: String.raw`Xét bài toán phân lớp nhị phân Logistic Regression với $N = 3$ mẫu và vectơ trọng số hiện tại $\mathbf{w}^{(0)} = [0, 0]^\top$:

$$X = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$$`,
      subQuestions: [
        {
          id: 'm13-hw4-a',
          label: 'Ý a',
          prompt: String.raw`Tính tổng hàm mất mát Binary Cross-Entropy (NLL) $L(\mathbf{w}^{(0)}) = -\sum_{n=1}^3 [y_n \ln \hat{y}_n + (1 - y_n)\ln(1 - \hat{y}_n)]$ (làm tròn 4 chữ số thập phân).`,
          checkType: 'number',
          expectedValue: 2.0794,
          tolerance: 0.005,
          formulaHint: String.raw`Tại $\mathbf{w}^{(0)} = [0, 0]^\top$, $z_n = 0 \implies \hat{y}_n = \sigma(0) = 0.5$ cho cả 3 mẫu.`,
          stepByStepSolution: String.raw`Vì $\mathbf{w}^{(0)} = [0, 0]^\top$, ta có $z_n = 0$ và $\hat{y}_n = \frac{1}{1+e^0} = 0.5$ cho mọi $n = 1, 2, 3$.
Mỗi mẫu đều đóng góp $-\ln(0.5) = \ln 2 \approx 0.69315$ vào hàm NLL:
$$L(\mathbf{w}^{(0)}) = -\left[\ln(0.5) + \ln(0.5) + \ln(0.5)\right] = 3\ln 2 \approx 2.0794$$`,
        },
        {
          id: 'm13-hw4-b',
          label: 'Ý b',
          prompt: String.raw`Tính thành phần thứ hai $\Delta w_1$ của vector gradient $\Delta \mathbf{w} = X^\top(\hat{\mathbf{y}} - \mathbf{y}) = [\Delta w_0, \Delta w_1]^\top$.`,
          checkType: 'number',
          expectedValue: -0.5,
          tolerance: 0.005,
          formulaHint: String.raw`Tính vector phần dư $\hat{\mathbf{y}} - \mathbf{y} = [0.5 - 0,\; 0.5 - 0,\; 0.5 - 1]^\top$ rồi nhân với $X^\top$.`,
          stepByStepSolution: String.raw`Vector sai số $\hat{\mathbf{y}} - \mathbf{y} = [0.5,\; 0.5,\; -0.5]^\top$.
$$\Delta \mathbf{w} = X^\top (\hat{\mathbf{y}} - \mathbf{y}) = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \end{bmatrix}\begin{bmatrix} 0.5 \\ 0.5 \\ -0.5 \end{bmatrix} = \begin{bmatrix} 0.5 + 0.5 - 0.5 \\ 0(0.5) + 1(0.5) + 2(-0.5) \end{bmatrix} = \begin{bmatrix} 0.5 \\ -0.5 \end{bmatrix}$$
Vậy $\Delta w_1 = -0.5$.`,
        },
      ],
    },
    {
      id: 'm13-hw5',
      title: 'Bài tập bổ sung 5: Ma Trận Đường Chéo R & Bước Cập Nhật Newton–Raphson (IRLS)',
      isSupplemental: true,
      statement: String.raw`Tiếp tục dữ liệu ở Bài 4 tại $\mathbf{w}^{(0)} = [0, 0]^\top$ (với $\hat{\mathbf{y}} = [0.5, 0.5, 0.5]^\top$ và $\Delta \mathbf{w} = [0.5, -0.5]^\top$):

$$X = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{bmatrix}, \qquad H(\mathbf{w}) = X^\top R X, \qquad R = \operatorname{diag}\big(\hat{y}_n(1 - \hat{y}_n)\big)$$`,
      subQuestions: [
        {
          id: 'm13-hw5-a',
          label: 'Ý a',
          prompt: String.raw`Tính phần tử góc dưới bên phải $H_{22}$ của ma trận Hessian $H(\mathbf{w}^{(0)}) = X^\top R X$.`,
          checkType: 'number',
          expectedValue: 1.25,
          tolerance: 0.005,
          formulaHint: String.raw`Với $\hat{y}_n = 0.5$, $R_{nn} = 0.5(1 - 0.5) = 0.25$, nên $R = 0.25 I_3$ và $H = 0.25 (X^\top X)$.`,
          stepByStepSolution: String.raw`Ta có $R_{nn} = 0.5 \times 0.5 = 0.25$ cho cả 3 mẫu, nên $R = 0.25 I_3$.
$$X^\top X = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ 3 & 5 \end{bmatrix}$$
Suy ra:
$$H = 0.25 \begin{bmatrix} 3 & 3 \\ 3 & 5 \end{bmatrix} = \begin{bmatrix} 0.75 & 0.75 \\ 0.75 & 1.25 \end{bmatrix}$$
Vậy $H_{22} = 1.25$.`,
        },
        {
          id: 'm13-hw5-b',
          label: 'Ý b',
          prompt: String.raw`Thực hiện 1 bước cập nhật Newton–Raphson (IRLS) $\mathbf{w}^{(1)} = \mathbf{w}^{(0)} - H^{-1}\Delta \mathbf{w}$. Tính trọng số $w_1^{(1)}$ mới.`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          formulaHint: String.raw`Tính $\det(H) = 0.75\cdot 1.25 - 0.75^2 = 0.375$, tìm $H^{-1}\Delta\mathbf{w}$ rồi lấy $\mathbf{w}^{(0)} - H^{-1}\Delta\mathbf{w}$.`,
          stepByStepSolution: String.raw`1. Tính định thức và nghịch đảo của $H$:
$$\det(H) = 0.75 \cdot 1.25 - 0.75^2 = 0.9375 - 0.5625 = 0.375 = \frac{3}{8}$$
$$H^{-1} = \frac{8}{3}\begin{bmatrix} 1.25 & -0.75 \\ -0.75 & 0.75 \end{bmatrix} = \begin{bmatrix} 10/3 & -2 \\ -2 & 2 \end{bmatrix}$$
2. Tính bước Newton $H^{-1}\Delta\mathbf{w}$ với $\Delta\mathbf{w} = [0.5, -0.5]^\top$:
$$H^{-1}\Delta\mathbf{w} = \begin{bmatrix} \frac{10}{3}(0.5) + (-2)(-0.5) \\ -2(0.5) + 2(-0.5) \end{bmatrix} = \begin{bmatrix} 8/3 \\ -2 \end{bmatrix}$$
3. Cập nhật:
$$\mathbf{w}^{(1)} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} - \begin{bmatrix} 8/3 \\ -2 \end{bmatrix} = \begin{bmatrix} -8/3 \\ 2 \end{bmatrix}$$
Vậy **$w_1^{(1)} = 2$** (chú ý tại $w_0 \approx -2.67, w_1 = 2$, ranh giới $2x_1 - 2.67 = 0 \implies x_1 = 1.33$ nhảy ngay vào giữa hai lớp $x=1$ nhãn $0$ và $x=2$ nhãn $1$ chỉ sau 1 bước!).`,
        },
      ],
    },
  ],
};
