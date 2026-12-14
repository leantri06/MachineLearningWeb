import { CheatSheetGroup } from '../types/course';

export const cheatSheet: CheatSheetGroup[] = [
  {
    moduleId: 'm00',
    title: 'Module 0: Toán Nền Tảng (Matrix Calculus, Trị riêng & Bayes)',
    items: [
      {
        name: 'Đạo hàm tuyến tính & toàn phương',
        latex: String.raw`\nabla_{\mathbf{x}}(\mathbf{a}^T\mathbf{x}) = \mathbf{a}, \quad \nabla_{\mathbf{x}}(\mathbf{x}^T A \mathbf{x}) = (A+A^T)\mathbf{x} \xrightarrow{A=A^T} 2A\mathbf{x}`,
        note: String.raw`Quy tắc cốt lõi cho Normal Equation và bài toán PCA/LDA.`,
      },
      {
        name: 'Nhân tử Lagrange & Trị riêng',
        latex: String.raw`\mathcal{L}(\mathbf{u}, \lambda) = \mathbf{u}^T\Sigma\mathbf{u} - \lambda(\mathbf{u}^T\mathbf{u} - 1) \implies \Sigma\mathbf{u} = \lambda\mathbf{u}`,
        note: String.raw`Cực đại $\mathbf{u}^T\Sigma\mathbf{u}$ với $\|\mathbf{u}\|=1$ đạt tại vector riêng ứng với $\lambda_{\max}$.`,
      },
      {
        name: 'Định lý Bayes & Xác suất toàn phần',
        latex: String.raw`P(H \mid E) = \frac{P(E \mid H)P(H)}{\sum_i P(E \mid H_i)P(H_i)}`,
        note: String.raw`Cập nhật niềm tin tiên nghiệm $P(H)$ thành hậu nghiệm $P(H|E)$.`,
      },
    ],
  },
  {
    moduleId: 'm01',
    title: 'Module 1: Nhập Môn ML & Độ Đo Đánh Giá',
    items: [
      {
        name: 'Độ đo Phân lớp nhị phân',
        latex: String.raw`\text{Acc}=\frac{TP+TN}{N},\; P=\frac{TP}{TP+FP},\; R=\frac{TP}{TP+FN},\; F_1=\frac{2PR}{P+R}`,
        note: String.raw`Với dữ liệu mất cân bằng, ưu tiên $F_1$, PR-AUC thay vì Accuracy.`,
      },
      {
        name: 'Độ đo Hồi quy & R²',
        latex: String.raw`\text{MSE}=\frac{1}{N}\sum(y_i-\hat{y}_i)^2,\; \text{RMSE}=\sqrt{\text{MSE}},\; R^2 = 1-\frac{\sum(y_i-\hat{y}_i)^2}{\sum(y_i-\bar{y})^2}`,
        note: String.raw`MAE $=\frac{1}{N}\sum|y_i-\hat{y}_i|$ ít nhạy cảm với ngoại lai hơn MSE.`,
      },
      {
        name: 'Phân rã Bias – Variance',
        latex: String.raw`\mathbb{E}[(y-\hat{f}(x))^2] = \text{Bias}^2[\hat{f}(x)] + \text{Var}[\hat{f}(x)] + \sigma_\epsilon^2`,
        note: String.raw`Underfitting: Bias cao; Overfitting: Variance cao.`,
      },
      {
        name: 'ROC-AUC theo cặp xếp hạng',
        latex: String.raw`\text{AUC} = \frac{\text{Số cặp } (s(x^+)>s(x^-)) + 0.5\cdot\text{Số cặp hòa}}{N_+ \cdot N_-}`,
        note: String.raw`Đo khả năng mô hình xếp hạng mẫu Dương cao hơn mẫu Âm.`,
      },
    ],
  },
  {
    moduleId: 'm02',
    title: 'Module 2: Cây Quyết Định (ID3, C4.5, CART)',
    items: [
      {
        name: 'Entropy & Information Gain (ID3)',
        latex: String.raw`H(S) = -\sum_k p_k\log_2 p_k, \quad IG(S,A) = H(S) - \sum_v \frac{|S_v|}{|S|}H(S_v)`,
        note: String.raw`Đo mức giảm bất định (tính bằng bit) sau khi chia theo thuộc tính $A$.`,
      },
      {
        name: 'Gain Ratio (C4.5)',
        latex: String.raw`\text{GR}(S,A) = \frac{IG(S,A)}{\text{SplitInfo}(S,A)}, \quad \text{SplitInfo}(S,A) = -\sum_v \frac{|S_v|}{|S|}\log_2\frac{|S_v|}{|S|}`,
        note: String.raw`Phạt các thuộc tính có quá nhiều nhánh như ID.`,
      },
      {
        name: 'Gini Index & ΔGini (CART)',
        latex: String.raw`\text{Gini}(S) = 1 - \sum_k p_k^2, \quad \Delta\text{Gini} = \text{Gini}(S) - \sum_v \frac{|S_v|}{|S|}\text{Gini}(S_v)`,
        note: String.raw`CART chia nhị phân bằng cách tối đa hóa $\Delta\text{Gini}$.`,
      },
      {
        name: 'Cắt tỉa Cost-Complexity (CART)',
        latex: String.raw`R_\alpha(T) = R(T) + \alpha |T|`,
        note: String.raw`$R(T)$: lỗi trên cây $T$; $|T|$: số nút lá; $\alpha$ lớn cắt tỉa càng mạnh.`,
      },
    ],
  },
  {
    moduleId: 'm03',
    title: 'Module 3: Học Kết Hợp (Bagging, Random Forest, AdaBoost)',
    items: [
      {
        name: 'Bootstrap & Out-of-Bag (OOB)',
        latex: String.raw`P(\text{OOB}) = \left(1 - \frac{1}{N}\right)^N \xrightarrow{N\to\infty} e^{-1} \approx 0.368`,
        note: String.raw`Khoảng $36.8\%$ mẫu không nằm trong tập Bootstrap dùng để kiểm định OOB.`,
      },
      {
        name: 'Giảm phương sai hội đồng (Bagging)',
        latex: String.raw`E_{\text{COM}} = \frac{1}{M}E_{\text{AV}} \quad (\text{khi sai số không tương quan})`,
        note: String.raw`Random Forest chọn ngẫu nhiên $m \approx \sqrt{d}$ đặc trưng tại mỗi nút để giảm tương quan.`,
      },
      {
        name: 'AdaBoost — Trọng số α_m (chuẩn Bishop)',
        latex: String.raw`\epsilon_m = \sum_{h_m(x_n)\neq t_n} w_n^{(m)}, \qquad \alpha_m = \ln\left(\frac{1-\epsilon_m}{\epsilon_m}\right)`,
        note: String.raw`Lưu ý Bishop không có $\frac{1}{2}$: $\epsilon_m=0.5 \implies \alpha_m=0$.`,
      },
      {
        name: 'AdaBoost — Cập nhật trọng số chuẩn hóa',
        latex: String.raw`w_n^{(m+1)}(\text{sai}) = \frac{w_n^{(m)}}{2\epsilon_m}, \quad w_n^{(m+1)}(\text{đúng}) = \frac{w_n^{(m)}}{2(1-\epsilon_m)}, \quad Y_M(x)=\text{sign}\!\left(\sum_{m=1}^M \alpha_m h_m(x)\right)`,
        note: String.raw`Tương đương nhân $\exp(\alpha_m \mathbb{I}(h_m \neq t_n))$ rồi chia cho $Z_m = 2(1-\epsilon_m)$.`,
      },
    ],
  },
  {
    moduleId: 'm13',
    title: 'Module 4: Hồi Quy Tuyến Tính & Hồi Quy Logistic',
    items: [
      {
        name: 'Hồi quy Tuyến tính MLE (w_ML & β_ML)',
        latex: String.raw`\mathbf{w}_{\text{ML}} = (X^\top X)^{-1} X^\top \mathbf{t}, \qquad \frac{1}{\beta_{\text{ML}}} = \frac{1}{N}\sum_{n=1}^N (t_n - \mathbf{w}_{\text{ML}}^\top \mathbf{x}_n)^2 = \text{MSE}`,
        note: String.raw`Với hàm cơ sở $\Phi \in \mathbb{R}^{N \times M}$ và $K$ mục tiêu $T \in \mathbb{R}^{N \times K}$: $W = (\Phi^\top\Phi)^{-1}\Phi^\top T$.`,
      },
      {
        name: 'Ridge (ℓ₂) vs LASSO (ℓ₁)',
        latex: String.raw`\mathbf{w}_{\text{ridge}} = (\lambda I + X^\top X)^{-1} X^\top \mathbf{t}, \qquad L_{\text{LASSO}} = \frac{1}{2}\sum(t_n - \mathbf{w}^\top \mathbf{x}_n)^2 + \frac{\lambda}{2}\sum |w_m|`,
        note: String.raw`Ridge có nghiệm đóng; LASSO không có nghiệm đóng nhưng ép nhiều trọng số $= 0$.`,
      },
      {
        name: 'Logistic Regression & BCE Gradient',
        latex: String.raw`\hat{y} = \sigma(\mathbf{w}^\top\mathbf{x}) = \frac{1}{1+e^{-\mathbf{w}^\top\mathbf{x}}}, \qquad \Delta\mathbf{w} = X^\top(\hat{\mathbf{y}} - \mathbf{y})`,
        note: String.raw`Biên quyết định ứng ngưỡng $\lambda$: $\mathbf{w}^\top \mathbf{x} = \ln\frac{\lambda}{1-\lambda}$.`,
      },
      {
        name: 'Newton–Raphson / IRLS',
        latex: String.raw`H(\mathbf{w}) = X^\top R X \;\big(R_{nn} = \hat{y}_n(1 - \hat{y}_n)\big), \qquad \mathbf{w}_{\text{new}} = \mathbf{w} - H^{-1}\Delta\mathbf{w}`,
        note: String.raw`Hội tụ bậc hai nhanh hơn hẳn Gradient Descent trên dữ liệu kích thước vừa.`,
      },
    ],
  },
  {
    moduleId: 'm04',
    title: 'Module 5: Học Bayes & Naive Bayes',
    items: [
      {
        name: 'Normal Equation (OLS & Ridge)',
        latex: String.raw`\mathbf{w}_{\text{OLS}}^* = (X^T X)^{-1} X^T \mathbf{y}, \quad \mathbf{w}_{\text{Ridge}}^* = (X^T X + \lambda I)^{-1} X^T \mathbf{y}`,
        note: String.raw`Ridge tương đương MAP với tiên nghiệm Gauss $\mathbf{w} \sim \mathcal{N}(\mathbf{0}, \tau^2 I)$ và $\lambda = \sigma^2/\tau^2$.`,
      },
      {
        name: 'Ước lượng Beta-Bernoulli',
        latex: String.raw`\hat{p}_{\text{MLE}} = \frac{k}{N}, \quad \hat{p}_{\text{MAP}} = \frac{k+\alpha-1}{N+\alpha+\beta-2}, \quad \mathbb{E}[p|D] = \frac{k+\alpha}{N+\alpha+\beta}`,
        note: String.raw`Hậu nghiệm liên hợp là $\text{Beta}(k+\alpha, N-k+\beta)$.`,
      },
      {
        name: 'Naive Bayes & Gaussian Naive Bayes',
        latex: String.raw`\hat{y} = \arg\max_y \left[\ln P(y) + \sum_{j=1}^d \ln P(x_j|y)\right], \quad \sigma_{c_k,d}^2 = \frac{1}{N_k-1}\sum_{i=1}^{N_k}(x_d^{(i)}-\mu_{c_k,d})^2`,
        note: String.raw`Rời rạc làm mượt Laplace $\frac{c(w,y)+1}{\sum c(w',y)+|V|}$; liên tục dùng mật độ Gauss $\mathcal{N}(\mu_{c_k,d}, \sigma_{c_k,d}^2)$.`,
      },
      {
        name: 'Kỳ vọng Lợi ích (Expected Utility)',
        latex: String.raw`EU(a \mid E) = \sum_s P(s \mid E) U(a, s)`,
        note: String.raw`Chọn hành động $a^*$ tối đa hóa lợi ích kỳ vọng hậu nghiệm.`,
      },
    ],
  },
  {
    moduleId: 'm05',
    title: 'Module 6: Giải Thuật Di Truyền (GA)',
    items: [
      {
        name: 'Chọn lọc tỷ lệ thích nghi (Roulette)',
        latex: String.raw`Pr(h_i) = \frac{f(h_i)}{\sum_{j=1}^N f(h_j)}, \qquad \mathbb{E}[n(h_i)] = N \cdot Pr(h_i)`,
        note: String.raw`Tournament selection giúp giảm nguy cơ hội tụ sớm do cá thể siêu sao.`,
      },
      {
        name: 'Định lý Lược đồ (Schema Theorem)',
        latex: String.raw`\mathbb{E}[m(s, t+1)] \ge \frac{\hat{u}(s,t)}{\bar{f}(t)} m(s,t)\left(1 - p_c\frac{d(s)}{l-1}\right)(1-p_m)^{o(s)}`,
        note: String.raw`Khối xây dựng có $d(s)$ ngắn, bậc $o(s)$ nhỏ, $\hat{u} > \bar{f}$ phát triển nhanh.`,
      },
      {
        name: 'Kỳ vọng số bit đột biến',
        latex: String.raw`\mathbb{E}[\text{bit flips}] = p_m \cdot (N \cdot L)`,
        note: String.raw`Với $N$ cá thể độ dài $L$ bit và tỷ lệ đột biến mỗi bit $p_m$.`,
      },
    ],
  },
  {
    moduleId: 'm06',
    title: 'Module 7: Giảm Chiều Dữ Liệu (PCA, LDA, t-SNE)',
    items: [
      {
        name: 'PCA — Phép chiếu & Tái tạo',
        latex: String.raw`\Sigma = \frac{1}{N}X_c^T X_c = U\Lambda U^T, \quad \mathbf{z} = U_k^T(\mathbf{x}-\boldsymbol{\mu}), \quad \hat{\mathbf{x}} = \boldsymbol{\mu} + U_k\mathbf{z}`,
        note: String.raw`Tỷ lệ phương sai giữ lại $= \sum_{i=1}^k \lambda_i / \sum_{j=1}^d \lambda_j$.`,
      },
      {
        name: 'Fisher LDA (Tỷ số Rayleigh)',
        latex: String.raw`J(\mathbf{w}) = \frac{\mathbf{w}^T S_B \mathbf{w}}{\mathbf{w}^T S_W \mathbf{w}} \implies S_W^{-1}S_B\mathbf{w} = \lambda\mathbf{w}`,
        note: String.raw`Với 2 lớp: $\mathbf{w}^* \propto S_W^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)$. Số chiều tối đa $\min(C-1, d)$.`,
      },
      {
        name: 't-SNE (Kullback–Leibler + Student-t)',
        latex: String.raw`q_{ij} = \frac{(1 + \|\mathbf{y}_i - \mathbf{y}_j\|^2)^{-1}}{\sum_{k \neq l}(1 + \|\mathbf{y}_k - \mathbf{y}_l\|^2)^{-1}}, \quad C = \sum_{i \neq j} p_{ij}\ln\frac{p_{ij}}{q_{ij}}`,
        note: String.raw`Đuôi nặng của Student-t khắc phục vấn đề chen chúc (crowding problem) ở 2D.`,
      },
    ],
  },
  {
    moduleId: 'm07',
    title: 'Module 8: Máy Vector Hỗ Trợ (SVM)',
    items: [
      {
        name: 'Khoảng cách & Bề rộng lề',
        latex: String.raw`d_{\text{signed}}(\mathbf{x}) = \frac{\mathbf{w}^T\mathbf{x}+b}{\|\mathbf{w}\|}, \quad |d(\mathbf{x})|=\frac{|\mathbf{w}^T\mathbf{x}+b|}{\|\mathbf{w}\|}, \quad \text{Margin}=\frac{2}{\|\mathbf{w}\|}`,
        note: String.raw`Tối đa hóa lề tương đương tối thiểu hóa $\frac{1}{2}\|\mathbf{w}\|^2$.`,
      },
      {
        name: 'Soft-Margin SVM (Primal)',
        latex: String.raw`\min_{\mathbf{w},b,\boldsymbol{\xi}} \frac{1}{2}\|\mathbf{w}\|^2 + C\sum_{i=1}^N \xi_i \quad \text{s.t. } y_i(\mathbf{w}^T\mathbf{x}_i+b) \ge 1 - \xi_i,\; \xi_i \ge 0`,
        note: String.raw`$\xi_i > 1$: mẫu bị phân lớp sai; $C$ càng lớn phạt vi phạm càng nặng.`,
      },
      {
        name: 'Bài toán Đối ngẫu & Kernel',
        latex: String.raw`\max_{\alpha \ge 0} \sum_i \alpha_i - \frac{1}{2}\sum_{i,j}\alpha_i\alpha_j y_i y_j K(\mathbf{x}_i,\mathbf{x}_j), \quad \text{s.t. } \sum_i \alpha_i y_i = 0`,
        note: String.raw`RBF Kernel: $K(\mathbf{x},\mathbf{z})=\exp(-\gamma\|\mathbf{x}-\mathbf{z}\|^2)$; Poly: $(\mathbf{x}^T\mathbf{z}+c)^d$.`,
      },
    ],
  },
  {
    moduleId: 'm08',
    title: 'Module 9: Mô Hình Đồ Thị (BN, HMM, MaxEnt, CRF)',
    items: [
      {
        name: 'Bayesian Network & Variable Elimination',
        latex: String.raw`P(X)=\prod_i P(X_i \mid \text{Pa}(X_i)), \qquad \sum_X (\phi_1 \cdot \phi_2) = \phi_1 \cdot \sum_X \phi_2 \; (X \notin \text{scope}[\phi_1])`,
        note: String.raw`Factor Reduction $\phi[C=c_1]$ kết hợp Summing-out giúp suy luận nhanh $P(Y \mid E=e)$.`,
      },
      {
        name: 'HMM — Forward, Viterbi & Backward (Baum–Welch)',
        latex: String.raw`\beta_t(i) = \sum_{k=1}^N a_{ik}b_k(O_{t+1})\beta_{t+1}(k), \quad \gamma_t(i) = \frac{\alpha_t(i)\beta_t(i)}{P(O\mid\lambda)}, \quad \hat{a}_{ij} = \frac{\sum_{t=1}^{T-1}\xi_t(i,j)}{\sum_{t=1}^{T-1}\gamma_t(i)}`,
        note: String.raw`Forward ($\sum$) tính $P(O|\lambda)$; Viterbi ($\max$) tìm $\mathbf{y}^*$; Backward ($\beta_T=1$) dùng cho EM.`,
      },
      {
        name: 'Linear-Chain CRF',
        latex: String.raw`P(\mathbf{y}|\mathbf{x}) = \frac{1}{Z(\mathbf{x})}\exp\left(\sum_{t=1}^T\sum_k \lambda_k f_k(y_{t-1}, y_t, \mathbf{x}, t)\right)`,
        note: String.raw`Chuẩn hóa toàn cục $Z(\mathbf{x})$ giúp tránh vấn đề Label Bias của MEMM.`,
      },
    ],
  },
  {
    moduleId: 'm09',
    title: 'Module 10: Mạng Nơ-ron Sâu & Backpropagation',
    items: [
      {
        name: 'Hàm kích hoạt & SiLU (Swish)',
        latex: String.raw`\sigma'(z)=\sigma(1-\sigma),\quad \text{ReLU}(z)=\max(0,z),\quad \operatorname{SiLU}(z)=z\sigma(z)`,
        note: String.raw`LeakyReLU($\alpha=0.01$) tránh Dying ReLU; SiLU trơn mượt cho ConvNets/Transformers.`,
      },
      {
        name: 'Softmax & Cross-Entropy',
        latex: String.raw`\hat{y}_k = \frac{e^{z_k}}{\sum_j e^{z_j}}, \quad L_{\text{CE}} = -\sum_k y_k \ln\hat{y}_k \implies \frac{\partial L_{\text{CE}}}{\partial \mathbf{z}} = \hat{\mathbf{y}} - \mathbf{y}`,
        note: String.raw`Gradient cực gọn cho cả Binary Cross-Entropy + Sigmoid lẫn Softmax.`,
      },
      {
        name: 'Backpropagation (Half-MSE)',
        latex: String.raw`L = \frac{1}{2}(\hat{y}-y)^2 \implies \delta^{(L)} = \hat{y}-y,\quad \delta^{(l)} = ((W^{(l+1)})^T\delta^{(l+1)})\odot g'(\mathbf{z}^{(l)})`,
        note: String.raw`Gradient trọng số: $\frac{\partial L}{\partial W^{(l)}} = \delta^{(l)}(\mathbf{a}^{(l-1)})^T$, $\frac{\partial L}{\partial \mathbf{b}^{(l)}} = \delta^{(l)}$.`,
      },
    ],
  },
  {
    moduleId: 'm10',
    title: 'Module 11: Chính Quy Hóa & Chuẩn Hóa (Dropout, BatchNorm, Label Smoothing)',
    items: [
      {
        name: 'Phạt L1 (Lasso) & L2 (Weight Decay)',
        latex: String.raw`J_{\text{L2}} = L + \frac{\lambda}{2}\|\mathbf{w}\|_2^2 \implies \mathbf{w} \leftarrow (1-\eta\lambda)\mathbf{w} - \eta\nabla L`,
        note: String.raw`L2 làm mịn trọng số; L1 ($+\lambda\|\mathbf{w}\|_1$) tạo trọng số thưa (nhiều số $0$).`,
      },
      {
        name: 'Inverted Dropout',
        latex: String.raw`\tilde{\mathbf{a}}_{\text{train}} = \frac{\mathbf{m}\odot\mathbf{a}}{p}, \; m_i\sim\text{Bernoulli}(p); \qquad \tilde{\mathbf{a}}_{\text{test}} = \mathbf{a}`,
        note: String.raw`Giữ nguyên kỳ vọng kích hoạt giữa pha Train và Test ($p$ là xác suất giữ).`,
      },
      {
        name: 'BatchNorm, LayerNorm & Label Smoothing',
        latex: String.raw`\hat{x} = \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}},\; y = \gamma\hat{x} + \beta \quad \mid \quad y_{y_i}^{\text{smooth}} = 1-\epsilon,\; y_{k\neq y_i}^{\text{smooth}} = \frac{\epsilon}{K-1}`,
        note: String.raw`BatchNorm chuẩn hóa theo batch (hợp CNN); LayerNorm theo đặc trưng (hợp Transformer); Label Smoothing chống quá tự tin.`,
      },
    ],
  },
  {
    moduleId: 'm11',
    title: 'Module 12: Tối Ưu Hóa Huấn Luyện (AdamW, Huber, Focal, Init)',
    items: [
      {
        name: 'Momentum (EMA)',
        latex: String.raw`v_t = \beta v_{t-1} + (1-\beta)g_t, \qquad \theta_t = \theta_{t-1} - \eta v_t`,
        note: String.raw`Hệ số phổ biến $\beta = 0.9$ giúp tăng tốc và giảm dao động.`,
      },
      {
        name: 'Adam & AdamW (Decoupled Weight Decay)',
        latex: String.raw`\hat{m}_t=\frac{m_t}{1-\beta_1^t},\; \hat{v}_t=\frac{v_t}{1-\beta_2^t}, \qquad \theta_t^{\text{AdamW}} = (1-\eta\lambda)\theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t}+\epsilon}`,
        note: String.raw`AdamW tách weight decay khỏi $\sqrt{\hat{v}_t}$; SAM tìm flat minima; Adafactor/Lion tiết kiệm VRAM.`,
      },
      {
        name: 'Huber Loss & Focal Loss',
        latex: String.raw`L_\delta(e)=\begin{cases}\frac{1}{2}e^2 & |e|\le\delta \\ \delta(|e|-\frac{\delta}{2}) & |e|>\delta\end{cases}, \qquad FL(p_t)=-\alpha_t(1-p_t)^\gamma\ln(p_t)`,
        note: String.raw`Huber kháng ngoại lai cho hồi quy; Focal Loss tập trung vào mẫu khó khi mất cân bằng lớp.`,
      },
      {
        name: 'Khởi tạo Xavier & He',
        latex: String.raw`\text{Xavier: } \text{Var}(W)=\frac{2}{n_{\text{in}}+n_{\text{out}}} \quad \mid \quad \text{He (ReLU): } \text{Var}(W)=\frac{2}{n_{\text{in}}}`,
        note: String.raw`Linear LR decay: $\eta_t = \eta_0 - \frac{t}{T}(\eta_0 - \eta_{\min})$.`,
      },
    ],
  },
  {
    moduleId: 'm12',
    title: 'Module 13: Mạng Tích Chập & Hồi Quy (CNN & RNN/LSTM)',
    items: [
      {
        name: 'Kích thước đầu ra Conv2D / Pooling',
        latex: String.raw`H_{\text{out}} = \left\lfloor \frac{H_{\text{in}} + 2P - F}{S} \right\rfloor + 1, \qquad W_{\text{out}} = \left\lfloor \frac{W_{\text{in}} + 2P - F}{S} \right\rfloor + 1`,
        note: String.raw`Với dilation $d$: thay $F$ bằng $F_{\text{eff}} = d(F-1)+1$.`,
      },
      {
        name: 'Tổng tham số lớp Conv2D',
        latex: String.raw`\text{Params} = (F_H \cdot F_W \cdot C_{\text{in}} + 1) \cdot K`,
        note: String.raw`Cộng $1$ bias cho mỗi bộ lọc trong $K$ bộ lọc; không phụ thuộc kích thước ảnh $H_{\text{in}}, W_{\text{in}}$.`,
      },
      {
        name: 'ResNet Residual Block',
        latex: String.raw`\mathbf{y} = \mathcal{F}(\mathbf{x}) + \mathbf{x} \implies \frac{\partial L}{\partial \mathbf{x}} = \frac{\partial L}{\partial \mathbf{y}}\left(\frac{\partial \mathcal{F}}{\partial \mathbf{x}} + I\right)`,
        note: String.raw`Nhờ $+I$, gradient truyền thẳng về lớp nông mà không bị triệt tiêu.`,
      },
      {
        name: 'LSTM (3 cổng) & GRU (2 cổng)',
        latex: String.raw`C_t = f_t \odot C_{t-1} + i_t \odot \tilde{C}_t,\; h_t = o_t \odot \tanh(C_t) \quad \mid \quad h_t^{\text{GRU}} = (1-z_t)\odot h_{t-1} + z_t\odot\tilde{h}_t`,
        note: String.raw`Cả LSTM và GRU dùng cơ chế cổng để giải quyết triệt tiêu gradient trên chuỗi dài.`,
      },
    ],
  },
];
