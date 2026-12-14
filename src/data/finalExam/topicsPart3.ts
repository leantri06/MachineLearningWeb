import { FinalExamTopic } from '../../types/finalExam';

export const finalExamTopicsPart3: FinalExamTopic[] = [
  // =========================================================================
  // CHỦ ĐỀ 7: DISCRIMINATIVE MODELS (MÔ HÌNH PHÂN BIỆT)
  // =========================================================================
  {
    id: 'fe-discriminative',
    order: 7,
    shortTitle: 'Discriminative Models',
    title: 'Discriminative Models (Mô Hình Phân Biệt: Linear Classifiers, CRF & So sánh)',
    englishTitle: 'Conditional Distribution P(Y|X), Linear-Chain CRF, Indicator Features & Gen vs Dis',
    badge: 'Dạng 7',
    accentColor: 'teal',
    relatedModuleIds: ['m08', 'm13'],
    examWeightNote: 'Trọng tâm Mô hình Phân biệt P(Y|X) theo HW.pdf & Slide Chapter 5: Linear-Chain CRF tính tay đầy đủ Z(x), Feature-Based Linear Classifiers, biến đổi Naive Bayes -> Exponential và so sánh định tính + định lượng Generative vs Discriminative.',
    summary:
      'Bao phủ toàn diện họ Mô hình Phân biệt: trực tiếp mô hình hóa P(Y|X), bảng đối xứng Sutton & McCallum (NB ↔ MaxEnt/LR; HMM ↔ Linear-Chain CRF), tính tay đầy đủ hàm phân hoạch Z(x) trong CRF, tránh lỗi thiên lệch nhãn (Label-Bias), và phân tích sâu sự khác biệt với Generative Models khi đặc trưng tương quan.',
    examTips: [
      String.raw`Trong bài **Linear-Chain CRF**, tuyệt đối không bỏ sót bất kỳ chuỗi nhãn nào khi tính hàm phân hoạch $Z(x)$! Với $T=2$ và $|\mathcal{Y}|=2$, phải liệt kê đủ **$2^2 = 4$ chuỗi**: $(0,0), (0,1), (1,0), (1,1)$.`,
      String.raw`Luôn kiểm tra kỹ **trạng thái biên $y_0$** đề bài cho tại bước $t = 1$ để tính đúng đặc trưng chuyển tiếp $f_2(y_1, y_0, x_1)$!`,
      String.raw`Khi giải thích lợi thế của CRF so với HMM và MEMM, luôn nêu đủ 2 điểm vàng: (1) tích hợp **đặc trưng chồng chéo/tương quan tùy ý** không cần giả định độc lập đầu ra; (2) **chuẩn hóa toàn cục $Z(x)$** giúp khắc phục **Label-Bias Problem** của MEMM.`,
    ],
    commonTraps: [
      String.raw`Tính $p(y \mid x)$ trong CRF mà quên tính $Z(x)$ (chỉ ghi $\exp(S(y, x))$), hoặc chỉ cộng tổng 2 chuỗi đề hỏi thay vì toàn bộ $|\mathcal{Y}|^T$ chuỗi khả dĩ!`,
      String.raw`Bỏ qua bước $t = 1$ của đặc trưng chuyển tiếp $\mathbf{1}(y_t \neq y_{t-1})$ khi đề đã cho rõ $y_0 = 0$: tại $t=1$, nếu $y_1 = 1 \neq y_0 = 0$ thì đặc trưng chuyển tiếp ĐÃ kích hoạt bằng $1$ ngay ở bước $t = 1$!`,
      String.raw`Cho rằng Discriminative luôn tốt hơn Generative trong mọi hoàn cảnh: khi dữ liệu huấn luyện **rất nhỏ**, Naive Bayes hội tụ nhanh hơn ($O(\log d)$ mẫu vs $O(d)$ mẫu của Logistic Regression — định lý Ng & Jordan, 2002) và có thể xử lý dữ liệu khuyết/không nhãn tốt hơn.`,
    ],
    theoryBlocks: [
      {
        id: 'fe-dis-t1',
        title: '1. Mô hình Phân biệt (Discriminative) khác Mô hình Sinh (Generative) chỗ nào?',
        intuition: String.raw`Quay lại ví dụ phân biệt tranh **Van Gogh** vs **Picasso**!
- **Mô hình Sinh (Generative)** vất vả học thuộc *cách tự vẽ lại* cả bức tranh của mỗi họa sĩ ($P(X, Y)$).
- **Mô hình Phân biệt (Discriminative)** thực dụng hơn nhiều: nó **không thèm học cách vẽ tranh!** Nó giống như một giám khảo tinh mắt chỉ học đúng **những dấu hiệu giúp phân biệt ngay** giữa 2 người (vd: "cọ xoáy tròn mạnh $\to$ cộng điểm cho Van Gogh; hình khối lập thể góc cạnh $\to$ cộng điểm cho Picasso") để trả lời thẳng câu hỏi: *"Cho bức tranh $X$ này, xác suất là của ai — $P(Y \mid X)$?"*

Chính vì không phải học cấu trúc phức tạp của đầu vào $X$, Mô hình Phân biệt **thoải mái dùng hàng trăm đặc trưng chồng chéo, tương quan nhau** mà không hề bị sai lệch xác suất như Naive Bayes hay HMM!`,
        content: String.raw`### Bảng Đối xứng kinh điển Sutton & McCallum (Bắt buộc thuộc!)
Mỗi mô hình Sinh ở cột trái đều có một "người anh em song sinh" ở cột phải làm cùng một bài toán nhưng bỏ qua $P(X)$ để học thẳng $P(Y \mid X)$:

| Loại dữ liệu | Mô hình Sinh (**Generative**: học $P(X, Y)$) | Mô hình Phân biệt (**Discriminative**: học $P(Y \mid X)$) |
| :--- | :--- | :--- |
| **Đơn điểm (Point-wise)** | **Naive Bayes** | **Logistic Regression / MaxEnt** |
| **Chuỗi (Sequence)** | **Hidden Markov Model (HMM)** | **Linear-Chain CRF** |

### So sánh sâu 4 tiêu chí (Hay ra câu tự luận!)
| Tiêu chí | Generative (NB, BN, HMM) | Discriminative (LR, MaxEnt, CRF, SVM) |
| :--- | :--- | :--- |
| **Cái nó học** | Phân phối đồng thời $P(X, Y) = P(Y)P(X\mid Y)$ | Trực tiếp $P(Y \mid X)$ hoặc ranh giới quyết định (SVM) |
| **Đặc trưng tương quan / lặp** | **Rất dở (đếm lặp xác suất!)** — nếu nhân đôi 1 cột $X_2 = X_1$, Naive Bayes tự tin sai lệch ngay | **Rất giỏi!** Tự động chia sẻ trọng số $\lambda_1 + \lambda_2$ sao cho xác suất vẫn chính xác |
| **Dữ liệu ít vs nhiều** | **Dữ liệu ít:** hội tụ nhanh ($O(\log d)$ mẫu) nhờ giả định mạnh | **Dữ liệu lớn:** cần nhiều mẫu hơn ($O(d)$), nhưng **chính xác hơn ở giới hạn tiệm cận** |
| **Sinh mẫu & dữ liệu khuyết** | **Sinh được dữ liệu $X$ mới**, dễ xử lý dữ liệu thiếu (EM) | **Không sinh được $X$**, chỉ chuyên tâm dự đoán $Y$ từ $X$ |`,
        miniExample: String.raw`Giả sử bạn có 1 đặc trưng đúng: "Email có chữ Free $\implies$ xác suất Spam là $80\%$". Bây giờ bạn lỡ copy thêm 1 cột y hệt nữa: $X_2 \equiv X_1$!
- **Naive Bayes (Generative)** bị lừa, nhân đôi bằng chứng $0.8 \times 0.8$ làm xác suất nhảy vọt sai thành **$94.1\%$** (tự tin thái quá!).
- **Logistic Regression (Discriminative)** tự chia đôi trọng số cho 2 cột nên xác suất tính ra **vẫn giữ chuẩn $80.0\%$**!`,
        examSummary: String.raw`Discriminative học thẳng $P(Y \mid X)$ nên mạnh khi dữ liệu nhiều và đặc trưng tương quan/chồng chéo (như NLP). Nhớ thuộc bảng đối xứng 4 mô hình Sutton & McCallum!`,
      },
      {
        id: 'fe-dis-t2',
        title: '2. Feature-Based Linear Classifier & Biến đổi Naive Bayes sang Exponential Model',
        intuition: String.raw`Làm thế nào một mô hình phân biệt chấm điểm cho các nhãn kiểu chữ (như phân loại một chuỗi ký tự là **NUMBER**, **TEXT**, hay **EMAIL**)? Rất đơn giản: ta thiết kế các **"luật thưởng điểm" (Indicator Features)** — nếu chuỗi $x$ khớp một dấu hiệu ủng hộ lớp $c$ thì **bật công tắc $= 1$** và cộng thêm trọng số $\lambda_k$ vào điểm số của lớp $c$, ngược lại $= 0$! Lớp nào tổng điểm cao nhất thì thắng (và muốn đổi điểm sang xác suất thì chỉ cần đưa qua hàm mũ $e^{\text{score}} / Z(x)$ — Softmax)!`,
        content: String.raw`### Công thức Bộ phân lớp theo Đặc trưng chỉ thị
Mỗi hàm chỉ thị $\mathbf{1}(\text{điều kiện})$ chỉ trả về **$1$** nếu điều kiện đúng và **$0$** nếu sai:
$$\text{score}(c, x) = \sum_{k=1}^K \lambda_k f_k(c, x), \qquad p(c \mid x) = \frac{\exp\!\big(\text{score}(c, x)\big)}{\sum_{c' \in \mathcal{C}} \exp\!\big(\text{score}(c', x)\big)}$$

### Cầu nối bất ngờ: Naive Bayes cũng là một Exponential Model!
Nếu ta lấy $\ln$ của phân phối Naive Bayes $p(y, x) = p(y)\prod_{i=1}^d p(x_i \mid y)$ rồi đội mũ $\exp(\cdot)$ lên lại:
$$p(y \mid x) = \frac{\exp\!\Big(\ln p(y) + \sum_{i=1}^d \ln p(x_i \mid y)\Big)}{\sum_{y'} \exp\!\Big(\ln p(y') + \sum_{i=1}^d \ln p(x_i \mid y')\Big)} = \frac{1}{Z(x)}\exp\!\left(\sum_k \lambda_k f_k(y, x)\right)$$
- Điều này chứng minh **Naive Bayes có đúng dạng toán học của Logistic Regression / MaxEnt** với trọng số $\lambda$ bị gán cứng bằng $\ln p(y)$ và $\ln p(x_i \mid y)$!
- Khác biệt duy nhất: Naive Bayes ước lượng từng $\lambda_k$ độc lập nhau bằng cách đếm, còn Logistic Regression / MaxEnt **tối ưu chung tất cả $\lambda_k$ cùng lúc** để tối đa hóa $p(y \mid x)$!`,
        miniExample: String.raw`Với 2 luật: $f_1 = \mathbf{1}(c=\text{NUMBER})\cdot \mathbf{1}(x \text{ toàn số})$ ($\lambda_1 = 2$) và $f_2 = \mathbf{1}(c=\text{TEXT})\cdot \mathbf{1}(x \text{ có chữ cái})$ ($\lambda_2 = 1$).
- Cho $x = \text{"123"}$: lớp NUMBER được $2(1) = 2$ điểm, lớp TEXT được $1(0) = 0$ điểm $\implies$ chọn **NUMBER**.
- Cho $x = \text{"abc123"}$: không toàn số nhưng có chữ cái $\implies$ NUMBER được $0$ điểm, TEXT được $1$ điểm $\implies$ chọn **TEXT**!`,
        examSummary: String.raw`Indicator Feature $= 1$ khi khớp cả nhãn $c$ lẫn dấu hiệu của $x$, ngược lại $= 0$. Naive Bayes viết được thành Exponential Model với $\lambda = \ln P$, nhưng học tham số theo Joint $P(X,Y)$ thay vì trực tiếp $P(Y\mid X)$.`,
      },
      {
        id: 'fe-dis-t3',
        title: '3. Linear-Chain CRF — Giải mã công thức Z(x) & Lỗi Label-Bias',
        intuition: String.raw`Nếu MaxEnt chỉ gắn nhãn cho **1 từ đơn lẻ**, thì **Linear-Chain CRF** là bản nâng cấp gắn nhãn cho **cả một câu gồm $T$ từ liên tiếp** (vd: *"Facebook CEO Zuckerberg"* $\to$ ` + `'ORG, O, PER'` + `)!
Cách chấm điểm của CRF cực kỳ dễ hình dung: với **một chuỗi nhãn ứng viên $y = (y_1, y_2, \dots, y_T)$**, ta đi dọc từ bước $t=1$ tới $t=T$, ở mỗi bước cộng 2 loại điểm:
1. **Điểm hợp với dữ liệu tại bước $t$** (vd $y_t \cdot x_t$).
2. **Điểm chuyển tiếp từ nhãn cũ $y_{t-1}$ sang nhãn mới $y_t$** (vd có bị đổi nhãn đột ngột hay không: $\mathbf{1}(y_t \neq y_{t-1})$).
Cộng hết các bước lại ra **Tổng điểm $S(y, x)$ của cả chuỗi**! Cuối cùng lấy $e^{S(y, x)}$ chia cho **tổng $Z(x)$ của TẤT CẢ các chuỗi nhãn có thể có**!`,
        content: String.raw`### Đọc từng ký hiệu trong công thức Linear-Chain CRF
Cho chuỗi quan sát $x = (x_1, \dots, x_T)$ và chuỗi nhãn $y = (y_1, \dots, y_T)$ (kèm trạng thái biên khởi đầu $y_0$ cho trước):
1. **Tổng điểm của chuỗi nhãn $y$:**
   $$S(y, x) = \sum_{t=1}^T \sum_{k=1}^K \lambda_k f_k(y_t, y_{t-1}, x_t)$$
2. **Hàm phân hoạch toàn cục $Z(x)$ (Mẫu số chuẩn hóa):** Phải liệt kê **TẤT CẢ $|\mathcal{Y}|^T$ chuỗi nhãn khả dĩ** $y'$ rồi cộng $\exp(S(y', x))$ lại:
   $$Z(x) = \sum_{y' \in \mathcal{Y}^T} \exp\!\big(S(y', x)\big)$$
   *(Ví dụ: độ dài $T = 2$, nhãn nhị phân $\{0, 1\} \implies$ có đúng $2^2 = 4$ chuỗi: $(0,0),\; (0,1),\; (1,0),\; (1,1)$!)*
3. **Xác suất có điều kiện của chuỗi $y$:**
   $$p(y \mid x) = \frac{\exp\!\big(S(y, x)\big)}{Z(x)}$$
   *(Mẹo siêu hay khi chỉ muốn so sánh 2 chuỗi $y$ và $y'$: chia hai xác suất cho nhau thì $Z(x)$ tự triệt tiêu $\implies \dfrac{p(y'\mid x)}{p(y\mid x)} = \exp\big(S(y', x) - S(y, x)\big)$!)*

### Hiểu lỗi Thiên lệch Nhãn (Label-Bias Problem) của MEMM chỉ bằng 1 câu!
- Trong **MEMM**, xác suất bị **ép chuẩn hóa cục bộ** từng bước: $\sum_{y_t} p(y_t \mid y_{t-1}, x_t) = 1$. Hãy tưởng tượng 1 ngã tư chỉ có **duy nhất 1 lối rẽ ra**: dù biển báo quan sát $x_t$ có hét lên "Cấm đi đường này!", thì lối rẽ đó vẫn bị ép nhận **$100\%$ xác suất** vì chẳng có lối nào khác để chia! Đó chính là **Label-Bias**!
- **CRF sửa triệt để** bằng cách KHÔNG chuẩn hóa từng bước, mà gom điểm số của cả chuỗi lại rồi mới **chuẩn hóa toàn cục 1 lần bằng $Z(x)$**!`,
        miniExample: String.raw`Cho $T = 2$, $x = (2, 4)$, $y_0 = 0$, $f_1 = y_t x_t$ ($\lambda_1 = 0.25$), $f_2 = \mathbf{1}(y_t \neq y_{t-1})$ ($\lambda_2 = -0.5$).
- Thử tính điểm cho chuỗi $y = (0, 1)$:
  - Bước $t=1$ ($y_0=0 \to y_1=0, x_1=2$): $0.25(0\cdot 2) - 0.5(0) = 0$.
  - Bước $t=2$ ($y_1=0 \to y_2=1, x_2=4$): $0.25(1\cdot 4) - 0.5(1) = 1.0 - 0.5 = 0.5$.
  $\implies S((0,1), x) = 0 + 0.5 = \mathbf{0.5}$.
- Làm tương tự cho 3 chuỗi còn lại $(0,0), (1,0), (1,1)$ rồi cộng $e^{S}$ lại là ra $Z(x)$!`,
        formulas: [
          {
            label: 'Linear-Chain CRF & Hàm phân hoạch toàn cục Z(x)',
            latex: String.raw`p(y \mid x) = \frac{1}{Z(x)} \exp\!\left(\sum_{t=1}^T \sum_k \lambda_k f_k(y_t, y_{t-1}, x_t)\right), \qquad Z(x) = \sum_{y' \in \mathcal{Y}^T} \exp\!\big(S(y', x)\big)`,
            meaning: String.raw`Nhớ kiểm tra kỹ trạng thái biên $y_0$ tại $t=1$ và liệt kê đủ tất cả $|\mathcal{Y}|^T$ chuỗi khi tính $Z(x)$!`,
          },
        ],
        examSummary: String.raw`CRF vượt trội HMM (dùng đặc trưng chồng chéo tùy ý trên toàn chuỗi $x$) và vượt trội MEMM (chuẩn hóa toàn cục $Z(x)$ xóa bỏ **Label-Bias Problem**).`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-dis-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Định nghĩa **Mô hình Phân biệt (Discriminative Model)** và so sánh chi tiết với **Mô hình Sinh (Generative Model)** theo 4 tiêu chí. Kể tên 2 cặp đối xứng kinh điển (Sutton & McCallum).`,
        modelAnswer: String.raw`- **Định nghĩa:** Discriminative Model ước lượng **trực tiếp phân phối có điều kiện $P(Y \mid X)$** (hoặc hàm quyết định $f(X) \to Y$) mà không cần mô hình hóa phân phối đầu vào $P(X)$.
- **So sánh 4 tiêu chí:**
  1. *Mục tiêu:* Generative học $P(X, Y)$; Discriminative học trực tiếp $P(Y \mid X)$.
  2. *Đặc trưng tương quan:* Generative dễ sai lệch (đếm lặp xác suất); Discriminative xử lý rất tốt đặc trưng chồng chéo/tương quan.
  3. *Cỡ dữ liệu:* Generative hội tụ nhanh với ít dữ liệu ($O(\log d)$) nhưng sai số tiệm cận cao hơn; Discriminative cần nhiều dữ liệu hơn ($O(d)$) nhưng đạt độ chính xác tiệm cận tốt hơn.
  4. *Sinh mẫu & dữ liệu khuyết:* Generative sinh được mẫu mới và dễ dùng EM; Discriminative không sinh được $X$.
- **Bảng đối xứng Sutton & McCallum:** Naive Bayes $\leftrightarrow$ Logistic Regression / MaxEnt (đơn điểm); HMM $\leftrightarrow$ Linear-Chain CRF (chuỗi).`,
      },
      {
        id: 'fe-dis-qa2',
        tag: 'Hay ra ý b)',
        question: String.raw`Trong **Linear-Chain CRF**, nêu vai trò của **hàm đặc trưng $f_k(y_t, y_{t-1}, x_t)$** và **hàm phân hoạch toàn cục $Z(x)$**. Tại sao tính $Z(x)$ bằng vét cạn bị bùng nổ và thực tế tính bằng cách nào?`,
        modelAnswer: String.raw`- **Hàm đặc trưng $f_k(y_t, y_{t-1}, x_t)$:** Mã hóa đồng thời quan hệ giữa quan sát $x$ với nhãn $y_t$ (đặc trưng trạng thái) và tương tác giữa cặp nhãn kế tiếp $(y_{t-1}, y_t)$ (đặc trưng chuyển tiếp), không yêu cầu các đặc trưng phải độc lập nhau.
- **Hàm phân hoạch $Z(x) = \sum_{y'\in \mathcal{Y}^T} \exp(S(y', x))$:** Đảm bảo tổng xác suất trên toàn bộ $|\mathcal{Y}|^T$ chuỗi nhãn bằng đúng $1$ (chuẩn hóa toàn cục).
- **Độ phức tạp & cách tính thực tế:** Vét cạn tốn $O(T|\mathcal{Y}|^T)$ (bùng nổ hàm mũ theo độ dài chuỗi $T$). Trong thực tế, do CRF có cấu trúc chuỗi bậc 1, ta dùng **Quy hoạch động Forward–Backward cho CRF** để tính $Z(x)$ trong $O(T|\mathcal{Y}|^2)$ và dùng **Viterbi** để giải mã $y^* = \arg\max_y S(y, x)$ (không cần $Z(x)$ khi chỉ giải mã!).`,
      },
      {
        id: 'fe-dis-qa3',
        tag: 'Hay ra ý b)',
        question: String.raw`Giải thích **Vấn đề Thiên lệch Nhãn (Label-Bias Problem)** trong mô hình **MEMM** và lý do **Linear-Chain CRF** khắc phục được hoàn toàn vấn đề này.`,
        modelAnswer: String.raw`- **Label-Bias trong MEMM:** MEMM phân rã $p(y \mid x) = \prod_{t=1}^T p(y_t \mid y_{t-1}, x_t)$ và **chuẩn hóa cục bộ** tại từng bước thời gian ($\sum_{y_t} p(y_t \mid y_{t-1}, x_t) = 1$). Hệ quả: nếu một trạng thái $y_{t-1}$ chỉ có 1 (hoặc rất ít) nhánh chuyển ra, toàn bộ xác suất $100\%$ buộc phải dồn qua nhánh đó **bất chấp quan sát $x_t$ không khớp chút nào** — các trạng thái có entropy chuyển tiếp thấp bị thiên vị giả tạo!
- **CRF khắc phục:** CRF bỏ chuẩn hóa cục bộ và dùng **duy nhất một hàm phân hoạch toàn cục $Z(x)$** cho toàn chuỗi, cho phép mọi bước thời gian cộng/trừ điểm số tự do và so sánh công bằng ở quy mô cả chuỗi.`,
      },
      {
        id: 'fe-dis-qa4',
        tag: 'Chứng minh',
        question: String.raw`Chứng minh ngắn gọn rằng bộ phân lớp **Naive Bayes** có thể viết lại thành một **Mô hình Hàm mũ (Exponential / Log-Linear Model)** và chỉ ra điểm khác biệt cốt lõi khi huấn luyện so với MaxEnt / Logistic Regression.`,
        modelAnswer: String.raw`- Từ $p(y, x) = p(y)\prod_{i=1}^d p(x_i \mid y)$, đưa qua $\exp(\ln(\cdot))$ và chuẩn hóa:
  $$p(y \mid x) = \frac{\exp\!\big(\ln p(y) + \sum_{i=1}^d \ln p(x_i \mid y)\big)}{\sum_{y'} \exp\!\big(\ln p(y') + \sum_{i=1}^d \ln p(x_i \mid y')\big)} = \frac{1}{Z(x)}\exp\!\left(\sum_k \lambda_k f_k(y, x)\right)$$
  với $f_k$ là các hàm chỉ thị và $\lambda_k$ là $\ln p(y)$ hoặc $\ln p(x_i \mid y)$.
- **Khác biệt cốt lõi khi huấn luyện:** Naive Bayes ước lượng **từng tham số $\lambda_k$ riêng rẽ** bằng đếm tần suất (tối đa hóa Joint Likelihood $P(X, Y)$ dưới giả định độc lập), còn MaxEnt / Logistic Regression **học đồng thời toàn bộ $\lambda$** để tối đa hóa trực tiếp **Conditional Likelihood $P(Y \mid X)$**, giúp tự bù trừ khi các đặc trưng tương quan nhau.`,
      },
      {
        id: 'fe-dis-qa5',
        tag: 'Hay ra ý a)',
        question: String.raw`Kể tên 4 ví dụ tiêu biểu của **Mô hình Phân biệt (Discriminative Models)** trong chương trình và phân loại đâu là **mô hình xác suất có điều kiện**, đâu là **mô hình ranh giới trực tiếp (non-probabilistic)**.`,
        modelAnswer: String.raw`- **Nhóm Discriminative Xác suất** (ước lượng trực tiếp $P(Y \mid X)$):
  1. **Logistic Regression** (nhị phân & Softmax đa lớp).
  2. **Maximum Entropy (MaxEnt)**.
  3. **Linear-Chain Conditional Random Field (CRF)** (cho dữ liệu chuỗi).
- **Nhóm Discriminative Phi xác suất / Ranh giới trực tiếp** (học trực tiếp hàm ánh xạ $f(x) \to y$ mà không nhất thiết xuất xác suất):
  4. **Support Vector Machines (SVM)** (và Decision Trees / Perceptron).`,
      },
    ],
    subTypes: [
      {
        id: 'fe-dis-st0',
        code: 'Dạng 7.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết Discriminative & CRF → Ý c, d Tính Exponential & CRF',
        description:
          'Cấu trúc chuẩn 4 ý: a, b lý thuyết Discriminative vs Generative & CRF/Label-Bias; c tính xác suất mô hình phân biệt; d tính tỷ số xác suất 2 chuỗi trong CRF.',
        methodSteps: [
          String.raw`Ý a), b): Nêu đúng định nghĩa $P(Y \mid X)$, bảng 4 tiêu chí + Sutton & McCallum, vai trò $Z(x)$ và Label-Bias.`,
          String.raw`Ý c), d): Tính score $S(y, x)$, $Z(x)$, và tận dụng mẹo rút gọn $Z(x)$ khi tính tỷ số $\frac{p(y'|x)}{p(y|x)} = \exp(S(y',x) - S(y,x))$.`,
        ],
        exercises: [
          {
            id: 'fe-dis-ex4',
            code: 'DIS-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết Discriminative & CRF → c Tính Exponential, d Tỷ số CRF)',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Ý a,b Lý thuyết', 'Gen vs Dis', 'Exponential Model', 'CRF Ratio'],
            statement: String.raw`Xét họ **Mô hình Phân biệt (Discriminative Models)** từ bài toán đơn điểm (Logistic / MaxEnt) đến bài toán chuỗi (Linear-Chain CRF).
Trong các ý tính toán c) và d):
- **Cho ý c):** Mô hình hàm mũ nhị phân $\mathcal{Y} = \{-1, +1\}$ với $f_1(y, x) = y\cdot x_1,\; f_2(y, x) = y\cdot x_2$, trọng số $\lambda_1 = 0.6,\; \lambda_2 = -0.2$ và điểm $x = (2, 1)$.
- **Cho ý d):** Linear-Chain CRF trên chuỗi $x = (1, 3)$, $y_0 = 0$, $f_1(y_t, y_{t-1}, x_t) = y_t x_t$ ($\lambda_1 = 0.5$) và $f_2(y_t, y_{t-1}, x_t) = \mathbf{1}(y_t \neq y_{t-1})$ ($\lambda_2 = -1.0$).`,
            parts: [
              {
                id: 'fe-dis-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Định nghĩa **Mô hình Phân biệt (Discriminative Model)**, lập bảng đối xứng **Sutton & McCallum** (4 mô hình) và so sánh **Generative vs Discriminative** theo 4 tiêu chí trọng tâm.`,
                checkType: 'self_check',
                hint: String.raw`Đối xứng: NB↔MaxEnt/LR, HMM↔Linear-Chain CRF; 4 tiêu chí: đối tượng học, tương quan đặc trưng, cỡ mẫu, khả năng sinh mẫu.`,
                solution: String.raw`- **Định nghĩa:** Mô hình Phân biệt trực tiếp mô hình hóa phân phối có điều kiện $P(Y \mid X)$ (hoặc trực tiếp học ranh giới phân lớp $X \to Y$) thay vì ước lượng phân phối đồng thời $P(X, Y)$.
- **Bảng đối xứng Sutton & McCallum:**
  - Đơn điểm: Naive Bayes (Generative) $\longleftrightarrow$ Logistic Regression / MaxEnt (Discriminative).
  - Chuỗi: HMM (Generative) $\longleftrightarrow$ Linear-Chain CRF (Discriminative).
- **So sánh 4 tiêu chí:**
  1. *Hàm mục tiêu:* Generative tối ưu $P(X, Y)$; Discriminative tối ưu trực tiếp $P(Y \mid X)$.
  2. *Đặc trưng tương quan:* Discriminative xử lý vượt trội các đặc trưng chồng chéo/phụ thuộc; Generative dễ bị đếm lặp xác suất.
  3. *Cỡ mẫu:* Generative hội tụ nhanh khi $N$ nhỏ; Discriminative đạt sai số tiệm cận thấp hơn khi $N$ lớn.
  4. *Sinh dữ liệu:* Generative sinh được mẫu mới & xử lý dữ liệu khuyết tốt; Discriminative không sinh được $X$.`,
              },
              {
                id: 'fe-dis-ex4-b',
                label: 'b)',
                kind: 'theory',
                prompt: String.raw`Viết công thức mô hình **Linear-Chain CRF**, giải thích ý nghĩa **Feature Function** và **Hàm phân hoạch toàn cục $Z(x)$**, đồng thời chỉ rõ cách CRF khắc phục **Label-Bias Problem** của MEMM.`,
                checkType: 'self_check',
                hint: String.raw`So sánh chuẩn hóa cục bộ từng bước (MEMM) với chuẩn hóa toàn cục 1 lần trên cả chuỗi $Z(x)$ (CRF).`,
                solution: String.raw`- **Công thức Linear-Chain CRF:**
  $$p(y \mid x) = \frac{1}{Z(x)}\exp\!\left(\sum_{t=1}^T \sum_k \lambda_k f_k(y_t, y_{t-1}, x_t)\right), \qquad Z(x) = \sum_{y'\in\mathcal{Y}^T} \exp\!\big(S(y', x)\big)$$
- **Feature Function $f_k$** cho phép đưa tùy ý các đặc trưng trạng thái lẫn chuyển tiếp (kể cả phụ thuộc ngữ cảnh toàn chuỗi $x$) mà không cần giả định độc lập đầu ra như HMM.
- **Khắc phục Label-Bias:** MEMM chuẩn hóa xác suất cục bộ $\sum_{y_t} p(y_t \mid y_{t-1}, x_t) = 1$ tại mỗi bước, khiến trạng thái có ít nhánh chuyển ra ép xác suất cao bất chấp quan sát $x_t$ không phù hợp. CRF chuẩn hóa **toàn cục** bằng duy nhất một $Z(x)$ trên toàn chuỗi nhãn, cho phép điểm số ở mọi bước cạnh tranh công bằng nên loại bỏ hoàn toàn Label-Bias.`,
              },
              {
                id: 'fe-dis-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Với mô hình hàm mũ ở ý c), tính điểm số $S(+1, x),\; S(-1, x)$, hàm phân hoạch $Z(x)$ và xác suất $p(y = +1 \mid x)$ cho $x = (2, 1)$.`,
                checkType: 'number',
                expectedValue: 0.8808,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất p(y = +1 | x) (vd: 0.8808)',
                hint: String.raw`$S(+1, x) = 0.6(2) - 0.2(1) = 1.0$, $S(-1, x) = -1.0 \implies p(+1 \mid x) = \frac{e^1}{e^1 + e^{-1}} = \frac{1}{1+e^{-2}}$.`,
                solution: String.raw`- $S(+1, x) = 0.6(+1)(2) + (-0.2)(+1)(1) = 1.2 - 0.2 = \mathbf{1.0}$
- $S(-1, x) = 0.6(-1)(2) + (-0.2)(-1)(1) = \mathbf{-1.0}$
- $Z(x) = e^{1.0} + e^{-1.0} \approx 2.71828 + 0.36788 = \mathbf{3.08616}$
- $p(y = +1 \mid x) = \dfrac{2.71828}{3.08616} = \dfrac{1}{1 + e^{-2}} \approx \mathbf{0.8808} \implies$ dự đoán nhãn $\mathbf{+1}$.`,
              },
              {
                id: 'fe-dis-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Với Linear-Chain CRF ở ý d), tính tổng điểm $S(y, x)$ của hai chuỗi $y = (0, 1)$ và $y' = (1, 1)$, từ đó tính trực tiếp tỷ số xác suất $\dfrac{p(y' \mid x)}{p(y \mid x)}$ mà **không cần tính $Z(x)$**!`,
                checkType: 'number',
                expectedValue: 1.6487,
                tolerance: 0.006,
                unitOrFormatHint: 'Nhập tỷ số p(y\' | x) / p(y | x) (vd: 1.6487)',
                hint: String.raw`Mẫu số $Z(x)$ giống nhau ở cả tử và mẫu nên tự triệt tiêu: $\frac{p(y'|x)}{p(y|x)} = \exp\big(S(y', x) - S(y, x)\big)$!`,
                solution: String.raw`1. **Tính điểm $S(y, x)$ với $x = (1, 3),\; y_0 = 0,\; \lambda_1 = 0.5,\; \lambda_2 = -1.0$:**
   - Chuỗi $y = (0, 1)$:
     - $t=1$: $0.5(0\cdot 1) - 1.0(0) = 0$
     - $t=2$: $0.5(1\cdot 3) - 1.0(1) = 1.5 - 1.0 = 0.5$
     $\implies S(y, x) = \mathbf{0.5}$.
   - Chuỗi $y' = (1, 1)$:
     - $t=1$: $0.5(1\cdot 1) - 1.0(1) = 0.5 - 1.0 = -0.5$
     - $t=2$: $0.5(1\cdot 3) - 1.0(0) = 1.5$
     $\implies S(y', x) = -0.5 + 1.5 = \mathbf{1.0}$.

2. **Tỷ số xác suất (triệt tiêu $Z(x)$):**
$$\frac{p(y' \mid x)}{p(y \mid x)} = \frac{\frac{1}{Z(x)}e^{S(y', x)}}{\frac{1}{Z(x)}e^{S(y, x)}} = \exp\!\big(S(y', x) - S(y, x)\big) = e^{1.0 - 0.5} = e^{0.5} \approx \mathbf{1.6487}$$
$\implies$ Chuỗi $y' = (1, 1)$ có xác suất cao hơn chuỗi $y = (0, 1)$ khoảng **$1.65$ lần**!`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-dis-st1',
        code: 'Dạng 7.1',
        title: 'Linear-Chain CRF: Tính Score, Hàm phân hoạch Z(x) & Giải mã Chuỗi',
        description:
          'Tính đầy đủ điểm số cho mọi chuỗi nhãn khả dĩ, tính hàm phân hoạch toàn cục Z(x), tính p(y|x), tìm chuỗi nhãn tối ưu và giải thích ưu thế của CRF trước HMM/MEMM.',
        methodSteps: [
          String.raw`Liệt kê đủ $|\mathcal{Y}|^T$ chuỗi nhãn khả dĩ; chú ý giá trị biên $y_0$ tại $t=1$.`,
          String.raw`Tính $S(y, x) = \sum_{t=1}^T \sum_k \lambda_k f_k(y_t, y_{t-1}, x_t)$ và $\exp(S(y, x))$ cho từng chuỗi.`,
          String.raw`Cộng tổng $\exp(S(y', x))$ ra $Z(x)$, rồi chia để được $p(y \mid x)$ và chọn chuỗi có score/xác suất cao nhất.`,
        ],
        exercises: [
          {
            id: 'fe-dis-ex1',
            code: 'DIS-01',
            title: 'Tính Tay Đầy Đủ Linear-Chain CRF (Score, Z(x), Xác suất Chuỗi & Giải mã)',
            difficulty: 'hard',
            estimatedMinutes: 16,
            tags: ['Linear-Chain CRF', 'Partition Function', 'Label-Bias'],
            statement: String.raw`Cho mô hình **Linear-Chain CRF** trên chuỗi quan sát độ dài $T = 2$: $x = (x_1, x_2) = (2, 4)$ với tập nhãn nhị phân $\mathcal{Y} = \{0, 1\}$ và trạng thái biên khởi đầu $y_0 = 0$.

Mô hình sử dụng 2 hàm đặc trưng:
- **Đặc trưng trạng thái:** $f_1(y_t, y_{t-1}, x_t) = y_t \cdot x_t$ với trọng số $\lambda_1 = 0.25$
- **Đặc trưng chuyển tiếp:** $f_2(y_t, y_{t-1}, x_t) = \mathbf{1}(y_t \neq y_{t-1})$ với trọng số $\lambda_2 = -0.5$`,
            parts: [
              {
                id: 'fe-dis-ex1-a',
                label: 'a)',
                prompt: String.raw`Tính tổng điểm số $S(y, x) = \sum_{t=1}^2 \big[\lambda_1 f_1(y_t, y_{t-1}, x_t) + \lambda_2 f_2(y_t, y_{t-1}, x_t)\big]$ cho cả $4$ chuỗi nhãn khả dĩ: $(0,0),\; (0,1),\; (1,0),\; (1,1)$.`,
                checkType: 'number',
                expectedValue: 1.0,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập điểm số S((1,1), x) (vd: 1.0)',
                hint: String.raw`Nhớ $y_0 = 0$! Với $y = (1, 1)$: tại $t=1$, $y_1=1 \neq y_0=0$ nên $f_2=1$; tại $t=2$, $y_2=1 = y_1=1$ nên $f_2=0$.`,
                solution: String.raw`Tính chi tiết từng bước $t=1$ ($x_1=2, y_0=0$) và $t=2$ ($x_2=4$):

1. **$y = (0, 0)$:**
   - $t=1$: $0.25(0\cdot 2) - 0.5(0) = 0$
   - $t=2$: $0.25(0\cdot 4) - 0.5(0) = 0$
   $\implies S((0,0), x) = \mathbf{0.0}$

2. **$y = (0, 1)$:**
   - $t=1$: $0.25(0\cdot 2) - 0.5(0) = 0$
   - $t=2$: $0.25(1\cdot 4) - 0.5(1) = 1.0 - 0.5 = 0.5$
   $\implies S((0,1), x) = \mathbf{0.5}$

3. **$y = (1, 0)$:**
   - $t=1$: $0.25(1\cdot 2) - 0.5(1) = 0.5 - 0.5 = 0$
   - $t=2$: $0.25(0\cdot 4) - 0.5(1) = -0.5$
   $\implies S((1,0), x) = \mathbf{-0.5}$

4. **$y = (1, 1)$:**
   - $t=1$: $0.25(1\cdot 2) - 0.5(1) = 0.5 - 0.5 = 0$
   - $t=2$: $0.25(1\cdot 4) - 0.5(0) = 1.0$
   $\implies S((1,1), x) = \mathbf{1.0}$`,
              },
              {
                id: 'fe-dis-ex1-b',
                label: 'b)',
                prompt: String.raw`Tính hàm phân hoạch toàn cục (Partition Function) $Z(x) = \sum_{y' \in \{0,1\}^2} \exp\!\big(S(y', x)\big)$.`,
                checkType: 'number',
                expectedValue: 5.9735,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị Z(x) (vd: 5.9735)',
                hint: String.raw`Cộng $e^{0} + e^{0.5} + e^{-0.5} + e^{1.0}$.`,
                solution: String.raw`Tính giá trị hàm mũ cho cả 4 chuỗi nhãn:
- $e^{0.0} = 1.00000$
- $e^{0.5} \approx 1.64872$
- $e^{-0.5} \approx 0.60653$
- $e^{1.0} \approx 2.71828$

Cộng tổng toàn cục:
$$Z(x) = 1.00000 + 1.64872 + 0.60653 + 2.71828 = \mathbf{5.97353}$$`,
              },
              {
                id: 'fe-dis-ex1-c',
                label: 'c)',
                prompt: String.raw`Tính xác suất có điều kiện $p(y = (0, 1) \mid x)$ và $p(y = (1, 1) \mid x)$, từ đó chỉ ra chuỗi nhãn tối ưu nhất $y^* = \arg\max_y p(y \mid x)$.`,
                checkType: 'number',
                expectedValue: 0.4551,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất p(y = (1,1) | x) (vd: 0.4551)',
                hint: String.raw`Chia $\exp(S(y, x))$ cho $Z(x) \approx 5.97353$.`,
                solution: String.raw`- $p(y = (0, 1) \mid x) = \dfrac{e^{0.5}}{Z(x)} = \dfrac{1.64872}{5.97353} \approx \mathbf{0.2760} \quad (27.60\%)$
- $p(y = (1, 1) \mid x) = \dfrac{e^{1.0}}{Z(x)} = \dfrac{2.71828}{5.97353} \approx \mathbf{0.4551} \quad (45.51\%)$
*(Các chuỗi còn lại: $p((0,0)\mid x) = 16.74\%$, $p((1,0)\mid x) = 10.15\%$; tổng đúng $100\%$ ✓).*

**Chuỗi nhãn tối ưu:** Vì $S((1,1), x) = 1.0$ lớn nhất (xác suất $45.51\%$), ta chọn $\mathbf{y^* = (1, 1)}$.`,
              },
              {
                id: 'fe-dis-ex1-d',
                label: 'd)',
                prompt: String.raw`Giải thích vì sao Linear-Chain CRF khắc phục được cả (i) hạn chế của **HMM** trong việc dùng đặc trưng ngữ cảnh phức tạp, lẫn (ii) **Label-Bias Problem** của mô hình **MEMM**.`,
                checkType: 'self_check',
                hint: String.raw`So sánh cơ chế mô hình hóa $P(Y, X)$ (HMM), chuẩn hóa cục bộ (MEMM) và chuẩn hóa toàn cục $Z(x)$ (CRF).`,
                solution: String.raw`1. **So với HMM (Generative):**
   - HMM bị trói buộc bởi giả định độc lập đầu ra $P(x_t \mid y_t)$: nếu muốn dùng nhiều đặc trưng chồng chéo (vd từ hiện tại viết hoa, hậu tố "-ing", đứng sau từ "Dr.", độ dài từ…), việc mô hình hóa $P(x_t \mid y_t)$ trở nên sai lệch hoặc bùng nổ.
   - **CRF** mô hình hóa trực tiếp $P(Y \mid X)$ nên có thể đưa **bất kỳ hàm đặc trưng phụ thuộc vào cả chuỗi đầu vào $x$** vào $f_k(y_t, y_{t-1}, x)$ mà không cần giả định độc lập giữa các đặc trưng.

2. **So với MEMM (Label-Bias Problem):**
   - **MEMM** chuẩn hóa xác suất **cục bộ** tại mỗi bước thời gian: $\sum_{y_t} p(y_t \mid y_{t-1}, x_t) = 1$. Do đó, một trạng thái $y_{t-1}$ có ít nhánh chuyển ra (entropy chuyển tiếp thấp) sẽ ép toàn bộ khối lượng xác suất dồn vào các nhánh đó, bỏ qua thông tin từ quan sát $x_t$ — gọi là **thiên lệch nhãn (Label-Bias)**.
   - **CRF** dùng **một hàm phân hoạch toàn cục $Z(x)$ duy nhất** cho cả chuỗi, nên điểm số các bước cộng dồn tự do và cạnh tranh công bằng trên toàn bộ không gian chuỗi nhãn $\mathcal{Y}^T$, loại bỏ hoàn toàn Label-Bias!`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-dis-st2',
        code: 'Dạng 7.2',
        title: 'Indicator Linear Classifiers, NB → Exponential & Hiệu ứng Đặc trưng Tương quan',
        description:
          'Tính điểm & xác suất với đặc trưng chỉ thị, chuyển đổi Naive Bayes sang Exponential Model, và chứng minh định lượng lợi thế của Discriminative khi có đặc trưng tương quan/trùng lặp.',
        methodSteps: [
          String.raw`Kiểm tra điều kiện kích hoạt ($0$ hoặc $1$) của từng hàm chỉ thị $f_k(c, x)$ rồi nhân $\lambda_k$ cộng lại.`,
          String.raw`Chuyển Naive Bayes sang Exponential bằng cách lấy $\log$ đưa lên số mũ: $\lambda = \log P$.`,
          String.raw`Khi phân tích đặc trưng trùng lặp $X_2 = X_1$, tính song song $P_{\text{NB}}(Y \mid X_1, X_2)$ và $P_{\text{LR}}(Y \mid X_1, X_2)$ để chỉ rõ hiện tượng đếm lặp xác suất.`,
        ],
        exercises: [
          {
            id: 'fe-dis-ex2',
            code: 'DIS-02',
            title: 'Indicator Feature Classifier & Biến đổi Naive Bayes thành Exponential Model',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Indicator Features', 'Exponential Model', 'NB to Log-Linear'],
            statement: String.raw`**Phần 1:** Xét bộ phân lớp chuỗi ký tự $\mathcal{C} = \{\text{EMAIL},\; \text{PHONE},\; \text{TEXT}\}$ với 4 hàm đặc trưng chỉ thị:
- $f_1(c, x) = \mathbf{1}(c = \text{EMAIL})\cdot \mathbf{1}(x \text{ chứa } \text{'@'})$, $\;\lambda_1 = 2.0$
- $f_2(c, x) = \mathbf{1}(c = \text{PHONE})\cdot \mathbf{1}(x \text{ chỉ gồm chữ số})$, $\;\lambda_2 = 1.8$
- $f_3(c, x) = \mathbf{1}(c = \text{TEXT})\cdot \mathbf{1}(x \text{ chứa chữ cái})$, $\;\lambda_3 = 1.0$
- $f_4(c, x) = \mathbf{1}(c = \text{EMAIL})\cdot \mathbf{1}(x \text{ kết thúc bằng } \text{'.vn'})$, $\;\lambda_4 = 0.5$

**Phần 2:** Cho bộ phân lớp Naive Bayes nhị phân với $p(c)=0.6,\; p(x_1=1\mid c)=0.8,\; p(x_2=1\mid c)=0.25$ và $p(\bar{c})=0.4,\; p(x_1=1\mid \bar{c})=0.2,\; p(x_2=1\mid \bar{c})=0.75$ tại $x = (1, 1)$.`,
            parts: [
              {
                id: 'fe-dis-ex2-a',
                label: 'a)',
                prompt: String.raw`Ở Phần 1, tính điểm số $\text{score}(c, x_1)$ và xác suất Softmax/Exponential $p(c \mid x_1)$ trên cả 3 lớp cho chuỗi $x_1 = \text{"sv@hcmut.edu.vn"}$.`,
                checkType: 'number',
                expectedValue: 0.7662,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất p(EMAIL | x1) (vd: 0.7662)',
                hint: String.raw`Chuỗi "sv@hcmut.edu.vn" chứa '@', kết thúc bằng '.vn' và có chứa chữ cái (không chỉ gồm chữ số).`,
                solution: String.raw`1. **Điểm số từng lớp cho $x_1 = \text{"sv@hcmut.edu.vn"}$:**
- $\text{score}(\text{EMAIL}, x_1) = 2.0(1) + 0.5(1) = \mathbf{2.5}$
- $\text{score}(\text{PHONE}, x_1) = 1.8(0) = \mathbf{0.0}$
- $\text{score}(\text{TEXT}, x_1) = 1.0(1) = \mathbf{1.0}$

2. **Tính hàm phân hoạch $Z(x_1)$ và xác suất:**
- $e^{2.5} \approx 12.18249$, $\;e^{0.0} = 1.00000$, $\;e^{1.0} \approx 2.71828$
- $Z(x_1) = 12.18249 + 1.00000 + 2.71828 = 15.90078$
$$p(\text{EMAIL} \mid x_1) = \frac{12.18249}{15.90078} \approx \mathbf{0.7662}$$
$$p(\text{PHONE} \mid x_1) \approx 0.0629, \qquad p(\text{TEXT} \mid x_1) \approx 0.1710$$
$\implies$ Phân lớp **EMAIL**.`,
              },
              {
                id: 'fe-dis-ex2-b',
                label: 'b)',
                prompt: String.raw`Tính điểm số và phân lớp cho hai đầu vào $x_2 = \text{"0901234567"}$ và $x_3 = \text{"abc123"}$.`,
                checkType: 'self_check',
                hint: String.raw`Kiểm tra từng điều kiện chỉ thị cho $x_2$ (toàn chữ số) và $x_3$ (vừa chữ cái vừa số).`,
                solution: String.raw`- **Với $x_2 = \text{"0901234567"}$** (chỉ gồm chữ số, không có '@', không có chữ cái):
  - $\text{score}(\text{EMAIL}, x_2) = 0$, $\;\text{score}(\text{PHONE}, x_2) = 1.8$, $\;\text{score}(\text{TEXT}, x_2) = 0$.
  $\implies$ Dự đoán **PHONE**.

- **Với $x_3 = \text{"abc123"}$** (chứa chữ cái, không chỉ gồm chữ số, không có '@'):
  - $\text{score}(\text{EMAIL}, x_3) = 0$, $\;\text{score}(\text{PHONE}, x_3) = 0$, $\;\text{score}(\text{TEXT}, x_3) = 1.0$.
  $\implies$ Dự đoán **TEXT**.`,
              },
              {
                id: 'fe-dis-ex2-c',
                label: 'c)',
                prompt: String.raw`Ở Phần 2, viết lại bộ phân lớp Naive Bayes dưới dạng **Exponential Model** $p(y \mid x) = \frac{1}{Z(x)}\exp(\sum \lambda_k f_k(y, x))$ (chỉ rõ các $f_k, \lambda_k$), tính log-score cho hai lớp $c$ và $\bar{c}$ tại $x = (1, 1)$ và suy ra $p(c \mid x)$.`,
                checkType: 'number',
                expectedValue: 0.6667,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất p(c | x) (vd: 0.6667 hoặc 2/3)',
                hint: String.raw`Đặt $\lambda_{0,y} = \ln p(y)$ và $\lambda_{i,y} = \ln p(x_i=1 \mid y)$, sau đó tính $e^{\text{score}(c)} = 0.6 \times 0.8 \times 0.25 = 0.12$.`,
                solution: String.raw`1. **Biểu diễn Exponential Model của Naive Bayes:**
Định nghĩa 6 hàm đặc trưng chỉ thị cho $y' \in \{c, \bar{c}\}$:
- $f_{0, y'}(y, x) = \mathbf{1}(y = y')$ với trọng số $\lambda_{0, y'} = \ln p(y')$.
- $f_{i, y'}(y, x) = \mathbf{1}(y = y' \land x_i = 1)$ với trọng số $\lambda_{i, y'} = \ln p(x_i = 1 \mid y')$ ($i = 1, 2$).
Khi đó:
$$p(y \mid x) = \frac{p(y)\prod_{i=1}^2 p(x_i\mid y)}{\sum_{y'} p(y')\prod_{i=1}^2 p(x_i\mid y')} = \frac{1}{Z(x)}\exp\!\left(\sum_k \lambda_k f_k(y, x)\right)$$

2. **Tính log-score tại $x = (1, 1)$:**
- $\text{score}(c, x) = \ln(0.6) + \ln(0.8) + \ln(0.25) = \ln(0.12) \approx -2.1203$
- $\text{score}(\bar{c}, x) = \ln(0.4) + \ln(0.2) + \ln(0.75) = \ln(0.06) \approx -2.8134$

3. **Xác suất hậu nghiệm & Phân lớp:**
$$p(c \mid x) = \frac{e^{\ln 0.12}}{e^{\ln 0.12} + e^{\ln 0.06}} = \frac{0.12}{0.12 + 0.06} = \frac{2}{3} \approx \mathbf{0.6667} > \frac{1}{3} \implies \text{Lớp } \mathbf{c}$$`,
              },
              {
                id: 'fe-dis-ex2-d',
                label: 'd)',
                prompt: String.raw`Lập bảng đối xứng Sutton & McCallum (4 mô hình) và nêu 3 tiêu chí thực tế giúp quyết định khi nào nên chọn **Discriminative Model** thay cho **Generative Model**.`,
                checkType: 'self_check',
                hint: String.raw`Bảng 2x2: (Point-wise / Sequence) × (Generative / Discriminative); 3 tiêu chí: cỡ dữ liệu, tương quan đặc trưng, mục tiêu bài toán (chỉ phân lớp hay cần sinh mẫu/xử lý thiếu dữ liệu).`,
                solution: String.raw`**1. Bảng đối xứng Sutton & McCallum:**
- Phân lớp đơn điểm: **Naive Bayes** (Generative) $\longleftrightarrow$ **Logistic Regression / MaxEnt** (Discriminative).
- Gán nhãn chuỗi: **Hidden Markov Model — HMM** (Generative) $\longleftrightarrow$ **Linear-Chain CRF** (Discriminative).

**2. Khi nào nên chọn Discriminative Model?**
1. **Đặc trưng có tương quan mạnh hoặc chồng chéo:** Ví dụ trong NLP (từ viết hoa, tiền tố, hậu tố, ngữ cảnh lân cận) — Discriminative không cần giả định độc lập đầu vào nên không bị sai lệch xác suất.
2. **Tập dữ liệu huấn luyện đủ lớn:** Discriminative tối ưu trực tiếp $P(Y \mid X)$ nên đạt **sai số tiệm cận thấp hơn** Generative khi $N$ lớn.
3. **Mục tiêu thuần túy là phân lớp / dự đoán $Y$ từ $X$:** Không cần sinh dữ liệu mới, không cần mô hình hóa $P(X)$ hay phát hiện ngoại lai trên miền đầu vào.`,
              },
            ],
          },
          {
            id: 'fe-dis-ex3',
            code: 'DIS-03',
            title: 'So sánh Định lượng Generative (Naive Bayes) vs Discriminative (Logistic) khi Đặc trưng Tương quan',
            difficulty: 'hard',
            estimatedMinutes: 15,
            tags: ['Correlated Features', 'Overconfidence', 'Generative vs Discriminative'],
            statement: String.raw`Xét bài toán phân lớp nhị phân $Y \in \{0, 1\}$ cân bằng ($P(Y=1) = P(Y=0) = 0.5$) với một đặc trưng nhị phân $X_1 \in \{0, 1\}$ có phân phối thực:
$$P(X_1 = 1 \mid Y = 1) = 0.8, \qquad P(X_1 = 1 \mid Y = 0) = 0.2$$
Sau đó, kỹ sư dữ liệu vô tình đưa thêm vào một đặc trưng thứ hai **$X_2$ bị sao chép y hệt $X_1$** ($X_2 \equiv X_1$, tức tương quan $100\%$). Ta cần dự đoán cho mẫu quan sát có $(X_1 = 1,\; X_2 = 1)$.`,
            parts: [
              {
                id: 'fe-dis-ex3-a',
                label: 'a)',
                prompt: String.raw`Khi chỉ dùng duy nhất đặc trưng $X_1 = 1$, tính xác suất hậu nghiệm chính xác $P(Y = 1 \mid X_1 = 1)$. Vì $X_2 \equiv X_1$ không mang thêm thông tin mới nào, xác suất thực $P(Y = 1 \mid X_1 = 1, X_2 = 1)$ bằng bao nhiêu?`,
                checkType: 'number',
                expectedValue: 0.8,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất hậu nghiệm đúng P(Y = 1 | X1 = 1) (vd: 0.8)',
                hint: String.raw`Áp dụng Định lý Bayes: $\frac{0.5 \times 0.8}{0.5 \times 0.8 + 0.5 \times 0.2}$.`,
                solution: String.raw`Theo Định lý Bayes:
$$P(Y = 1 \mid X_1 = 1) = \frac{P(Y=1)P(X_1=1\mid Y=1)}{P(Y=1)P(X_1=1\mid Y=1) + P(Y=0)P(X_1=1\mid Y=0)} = \frac{0.5 \times 0.8}{0.5 \times 0.8 + 0.5 \times 0.2} = \frac{0.4}{0.5} = \mathbf{0.80}$$

Vì $X_2 \equiv X_1$ hoàn toàn dư thừa (biết $X_1=1$ thì chắc chắn $X_2=1$), xác suất thực của bài toán **vẫn phải bằng đúng $0.80$**!`,
              },
              {
                id: 'fe-dis-ex3-b',
                label: 'b)',
                prompt: String.raw`Tính xác suất $P_{\text{NB}}(Y = 1 \mid X_1 = 1, X_2 = 1)$ mà mô hình **Naive Bayes** tính ra khi có cả hai đặc trưng trùng lặp $(X_1, X_2)$. Nhận xét hiện tượng sai lệch xảy ra.`,
                checkType: 'number',
                expectedValue: 0.9412,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất Naive Bayes tính ra (vd: 0.9412 hoặc 16/17)',
                hint: String.raw`Naive Bayes nhân hai lần likelihood: $0.5 \times 0.8 \times 0.8$ so với $0.5 \times 0.2 \times 0.2$.`,
                solution: String.raw`Do giả định độc lập có điều kiện $X_1 \perp X_2 \mid Y$ bị vi phạm, Naive Bayes vẫn nhân đôi likelihood:
- $u_1 = P(Y=1)\, P(X_1=1\mid Y=1)\, P(X_2=1\mid Y=1) = 0.5 \times 0.8 \times 0.8 = 0.32$
- $u_0 = P(Y=0)\, P(X_1=1\mid Y=0)\, P(X_2=1\mid Y=0) = 0.5 \times 0.2 \times 0.2 = 0.02$

Chuẩn hóa:
$$P_{\text{NB}}(Y = 1 \mid X_1=1, X_2=1) = \frac{0.32}{0.32 + 0.02} = \frac{16}{17} \approx \mathbf{0.9412} \quad (94.12\%)$$

**Nhận xét:** Naive Bayes **đếm lặp bằng chứng (double-counting)**, đẩy xác suất từ $80\%$ vọt lên $94.12\%$ (hiện tượng **tự tin thái quá — overconfidence**)! Nếu ta sao chép thêm 5 cột tương quan, đặc trưng này sẽ đè bẹp hoàn toàn mọi đặc trưng độc lập khác!`,
              },
              {
                id: 'fe-dis-ex3-c',
                label: 'c)',
                prompt: String.raw`Chỉ ra bộ tham số $(w_0, w_1, w_2)$ của **Logistic Regression** (Discriminative Model) trên cặp đặc trưng $(X_1, X_2)$ sao cho mô hình khôi phục **chính xác $100\%$** xác suất thực $P(Y=1 \mid X_1, X_2) = 0.80$ tại $(1,1)$ và $0.20$ tại $(0,0)$.`,
                checkType: 'number',
                expectedValue: 1.3863,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị trọng số w1 = w2 khi chia đều trọng số (tức ln(4) ≈ 1.3863)',
                hint: String.raw`Log-odds đúng tại $X_1=1$ là $\ln\frac{0.8}{0.2} = \ln 4$, còn tại $X_1=0$ là $\ln\frac{0.2}{0.8} = -\ln 4$. Từ đó $w_0 = -\ln 4$ và $w_1 + w_2 = 2\ln 4$.`,
                solution: String.raw`1. **Log-odds thực tế của dữ liệu:**
   - Tại $(0, 0)$: $\ln\dfrac{0.2}{0.8} = -\ln 4 \approx -1.3863 \implies w_0 = -\ln 4$.
   - Tại $(1, 1)$: $\ln\dfrac{0.8}{0.2} = +\ln 4 \implies w_0 + w_1 + w_2 = \ln 4 \implies w_1 + w_2 = 2\ln 4$.

2. **Cơ chế của Logistic Regression (đặc biệt khi có L2 Regularization):**
   Thay vì ép $w_1 = w_2 = 2\ln 4$ như Naive Bayes, Logistic Regression tự động **chia đôi trọng số** cho hai đặc trưng trùng lặp:
   $$w_0 = -\ln 4 \approx -1.3863, \qquad w_1 = w_2 = \ln 4 \approx \mathbf{1.3863}$$
   Kiểm tra lại tại $(1, 1)$:
   $$z = -\ln 4 + \ln 4(1) + \ln 4(1) = +\ln 4 \implies \hat{y} = \sigma(\ln 4) = \frac{4}{5} = \mathbf{0.80} \quad (\text{Chính xác tuyệt đối!})$$`,
              },
              {
                id: 'fe-dis-ex3-d',
                label: 'd)',
                prompt: String.raw`Liên hệ kết quả câu b)–c) để giải thích lý do các mô hình phân biệt (**Logistic Regression, MaxEnt, CRF**) thường vượt trội mô hình sinh (**Naive Bayes, HMM**) trong xử lý ngôn ngữ tự nhiên (NLP), đồng thời nêu 1 trường hợp ngoại lệ mà **Naive Bayes** vẫn có thể thắng.`,
                checkType: 'self_check',
                hint: String.raw`NLP dùng hàng nghìn đặc trưng n-gram / chính tả chồng chéo nhau; ngoại lệ là khi dữ liệu huấn luyện rất ít (Ng & Jordan 2002).`,
                solution: String.raw`1. **Vì sao Discriminative thắng áp đảo trong NLP?**
   Các đặc trưng văn bản (từ khóa, bigram, tiền tố, viết hoa, từ đứng trước…) vốn **tương quan và chồng chéo cực mạnh** (tương tự hiện tượng $X_2 \approx X_1$). Discriminative Models (MaxEnt, Logistic Regression, CRF) tối ưu trực tiếp $P(Y \mid X)$ nên tự điều chỉnh chia sẻ trọng số $\lambda_k$ mà không bị lỗi đếm lặp xác suất như Naive Bayes hay HMM.

2. **Trường hợp ngoại lệ Naive Bayes thắng:**
   Khi **tập dữ liệu huấn luyện rất nhỏ** ($N$ nhỏ, số chiều $d$ lớn): theo định lý kinh điển của Ng & Jordan (2002), Naive Bayes cần cỡ mẫu chỉ $O(\log d)$ để hội tụ nhanh tới giới hạn tiệm cận (Variance thấp do giả định mạnh), trong khi Logistic Regression cần $O(d)$ mẫu mới tránh được overfitting.`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHỦ ĐỀ 8: XÁC SUẤT & BAYESIAN NETWORK (NHIỀU TÍNH TOÁN)
  // =========================================================================
  {
    id: 'fe-bayesnet',
    order: 8,
    shortTitle: 'Xác suất & Bayes Net',
    title: 'Xác Suất & Bayesian Network (Nhiều Tính Toán)',
    englishTitle: 'DAG Factorization, Marginal/Diagnostic/Intercausal Inference, Factors & Variable Elimination, Expected Utility',
    badge: 'Dạng 8',
    accentColor: 'orange',
    relatedModuleIds: ['m08', 'm04', 'm00'],
    examWeightNote: 'Thầy nhấn mạnh CÂU NÀY NHIỀU TÍNH TOÁN! Hãy thành thạo bấm máy chính xác xác suất toàn phần, Bayes ngược, Explaining Away, bảng đại số Factors (Reduction/Product/Variable Elimination) và Kỳ vọng lợi ích.',
    summary:
      'Chuyên đề tính toán xác suất chuyên sâu trên Mạng Bayes theo đúng slide BayesNetIntroduction.pdf: phân rã DAG & tiết kiệm tham số, 4 kiểu suy luận (Marginal, Causal, Diagnostic, Intercausal / Explaining Away), D-separation (Chain/Fork/Collider), Đại số nhân tử (Factors) & Variable Elimination từng bước, và Ra quyết định theo Expected Utility.',
    examTips: [
      String.raw`Khi đếm số tham số độc lập của Mạng Bayes, với mỗi nút $X_i$ có tập cha $\text{Pa}(X_i)$, số tham số tại nút đó là $(|\text{Val}(X_i)| - 1) \times \prod_{U \in \text{Pa}(X_i)} |\text{Val}(U)|$ — **tuyệt đối đừng quên trừ 1** (vì tổng xác suất trên mỗi dòng CPT bằng 1)!`,
      String.raw`Mẹo kiểm tra chống sai số khi tính tay trên Mạng Bayes: ở mọi bảng phân phối biên (vd $P(G=A)+P(G=B)$) hoặc hậu nghiệm chuẩn hóa, **luôn kiểm tra tổng đúng bằng $1$** và giữ ít nhất 4–5 chữ số thập phân ở các bước trung gian!`,
      String.raw`Trong Variable Elimination, **thu gọn bằng chứng (Factor Reduction) ngay từ đầu**, rồi **khử từng biến trung gian sớm** bằng luật phân phối $\sum_X (\phi_1 \phi_2) = \phi_1 \sum_X \phi_2$ để bảng tính nhỏ gọn, ít sai sót nhất!`,
    ],
    commonTraps: [
      String.raw`Nhầm lẫn quy tắc **Collider (V-structure: $A \to C \leftarrow B$)**: khi $C$ **chưa** được quan sát thì $A \perp B$ (nhánh bị chặn!); khi $C$ (hoặc hậu duệ của $C$) **đã** được quan sát thì nhánh mở ra làm $A \not\perp B \mid C$ (**Explaining Away**)! Ngược hoàn toàn với Chain ($A\to C\to B$) và Fork ($A\leftarrow C\to B$).`,
      String.raw`Quên **chuẩn hóa** kết quả cuối cùng $\psi(Y)$ bằng $\frac{\psi(y)}{\sum_{y'} \psi(y')}$ sau khi thực hiện Factor Product & Variable Elimination để tính $P(Y \mid E = e)$.`,
      String.raw`Trong bài toán chẩn đoán y tế/cảnh báo, nhầm **độ đặc hiệu** $P(T^- \mid \neg D)$ với **tỷ lệ dương tính giả** $P(T^+ \mid \neg D) = 1 - P(T^- \mid \neg D)$.`,
    ],
    theoryBlocks: [
      {
        id: 'fe-bn-t1',
        title: '1. Mạng Bayes là gì? Tại sao nó tiết kiệm hàng chục lần số tham số?',
        intuition: String.raw`Giả sử bạn muốn mô hình hóa 10 sự kiện Đúng/Sai liên quan nhau (Mưa, Kẹt xe, Đi trễ, Quên ô…). Nếu viết bảng xác suất đồng thời đầy đủ $P(X_1, \dots, X_{10})$, bạn phải điền tới **$2^{10} - 1 = 1{,}023$ con số** — không ai làm nổi!
**Mạng Bayes (Bayesian Network)** chỉ đơn giản là **vẽ sơ đồ mũi tên Nguyên nhân $\to$ Kết quả** (không có vòng tròn khép kín — gọi là **DAG**)! Tại mỗi nút, bạn chỉ cần ghi bảng xác suất của nút đó **dựa trên đúng những nút cha trỏ thẳng vào nó** (CPT).
Ví dụ: **Bão ($A$) $\to$ Mất điện ($B$) $\to$ Rớt mạng ($C$)**. Một khi bạn đã biết chắc *Mất điện ($B$)* rồi, thì có *Bão ($A$)* hay không cũng chẳng ảnh hưởng trực tiếp thêm tới *Rớt mạng ($C$)* nữa! Nhờ những mối "độc lập có điều kiện" đó, bảng khổng lồ vỡ ra thành vài bảng nhỏ tí xíu!`,
        content: String.raw`### Hai công thức gốc của mọi bài Mạng Bayes
1. **Công thức phân rã phân phối đồng thời (Factorization):** Muốn tính xác suất đồng thời của tất cả các biến, chỉ cần **nhân hết các bảng CPT của từng nút lại với nhau**:
   $$P(X_1, X_2, \dots, X_n) = \prod_{i=1}^n P\big(X_i \mid \text{Pa}(X_i)\big)$$
   *(Trong đó $\text{Pa}(X_i)$ là tập các nút **cha** có mũi tên đi trực tiếp vào $X_i$; nếu nút không có cha thì viết là $P(X_i)$).*
2. **Tính chất Markov cục bộ (Đọc thẳng từ hình vẽ):**
   $$X_i \perp \text{NonDescendants}(X_i) \mid \text{Pa}(X_i)$$
   *Dịch sang tiếng Việt đời thường:* Khi đã biết rõ tất cả **cha mẹ** của $X_i$, thì $X_i$ độc lập với mọi nút khác **không phải con cháu** của nó!

### Cách đếm số tham số độc lập (Siêu dễ ăn điểm ý a!)
- Trong bảng CPT của một nút $X_i$ có $k$ giá trị khả dĩ (vd nhị phân $k=2$, điểm $\{A, B, C\}$ thì $k=3$), mỗi dòng của bảng có tổng bằng $1$ nên chỉ cần lưu **$k - 1$ số độc lập** (số cuối tự lấy $1$ trừ đi!).
- Nhân $(k - 1)$ với số dòng của bảng (= tích số giá trị của tất cả các nút cha):
  $$\text{Số tham số của nút } X_i = \big(|\text{Val}(X_i)| - 1\big) \times \prod_{U \in \text{Pa}(X_i)} |\text{Val}(U)|$$
- Cộng hết các nút lại rồi so sánh với bảng đồng thời đầy đủ $\left(\prod_{i=1}^n |\text{Val}(X_i)|\right) - 1$!`,
        miniExample: String.raw`Mạng 3 biến nhị phân ($k=2$): **Trí thông minh ($I$) $\to$ Điểm ($S$) $\to$ Việc làm ($J$)**.
- Phân rã: $P(I, S, J) = P(I)\, P(S \mid I)\, P(J \mid S)$.
- Đếm tham số: $I$ (không cha) cần $1$ số; $S$ (1 cha) cần $2 \times 1 = 2$ số; $J$ (1 cha) cần $2 \times 1 = 2$ số $\implies$ tổng **$5$ tham số** (thay vì $2^3 - 1 = 7$).
- Tính nhanh 1 kịch bản: $P(I=\text{High}, S=\text{High}, J=+) = 0.4 \times 0.7 \times 0.6 = \mathbf{0.168}$.`,
        formulas: [
          {
            label: 'Phân rã Mạng Bayes & Markov cục bộ',
            latex: String.raw`P(X_1, \dots, X_n) = \prod_{i=1}^n P\big(X_i \mid \text{Pa}(X_i)\big) \iff X_i \perp \text{NonDescendants}(X_i) \mid \text{Pa}(X_i)`,
            meaning: String.raw`Chỉ cần nhân xác suất từng nút khi biết tập cha của nó — không cần lập bảng $2^n$ dòng!`,
          },
        ],
        examSummary: String.raw`Nhớ 3 bước ở ý a): (1) Viết tích $\prod P(X_i \mid \text{Pa}(X_i))$; (2) Đếm tham số từng nút (nhớ **trừ 1** ở số giá trị của $X_i$); (3) Nêu 4 lợi ích: tiết kiệm tham số, trực quan nhân quả, dễ bảo trì cục bộ, suy luận nhanh!`,
      },
      {
        id: 'fe-bn-t2',
        title: '2. D-Separation (Chain / Fork / Collider) & 4 Kiểu Suy luận (Explaining Away!)',
        intuition: String.raw`Một câu hỏi kinh điển rất hay làm sinh viên rối: *"Trong hình vẽ Mạng Bayes, biến $A$ có độc lập với biến $B$ khi biết $C$ không?"*
Bạn chỉ cần nhớ **1 quy tắc đối lập cực kỳ dễ nhớ** cho 3 mô hình chữ V:
- **Chain ($A \to C \to B$)** (Bão $\to$ Mất điện $\to$ Rớt mạng) và **Fork ($A \leftarrow C \to B$)** (Cảm cúm gây ra cả Ho lẫn Sốt): **Giống nhau!** Chưa biết $C$ thì $A, B$ liên quan nhau; **biết $C$ rồi thì CHẶN đứng thông tin** ($A \perp B \mid C$)!
- **Collider / V-structure ($A \to C \leftarrow B$)** (Trời mưa $\to$ Sân ướt $\leftarrow$ Máy tưới cỏ): **NGƯỢC LẠI HOÀN TOÀN!**
  - *Chưa nhìn ra sân:* Trời mưa và máy tưới cỏ chẳng liên quan gì nhau ($A \perp B$, bị chặn).
  - *Đã thấy Sân ướt ($C$ đã biết):* Tự nhiên 2 nguyên nhân bắt đầu **"cạnh tranh giải thích"** ($A \not\perp B \mid C$)! Nếu biết thêm máy tưới cỏ đang bật, bạn lập tức giảm nghi ngờ trời mưa — hiện tượng siêu hay này gọi là **Explaining Away (Suy luận liên nhân quả)**!`,
        content: String.raw`### Bảng tra nhanh D-Separation (3 cấu trúc bộ ba)
| Cấu trúc | Mũi tên | Khi nút giữa $C$ **CHƯA** biết | Khi nút giữa $C$ **ĐÃ** biết |
| :--- | :---: | :--- | :--- |
| **Chain (Chuỗi)** | $A \to C \to B$ | **Mở** ($A \not\perp B$) | **Chặn** ($A \perp B \mid C$) |
| **Fork (Nhánh rẽ)** | $A \leftarrow C \to B$ | **Mở** ($A \not\perp B$) | **Chặn** ($A \perp B \mid C$) |
| **Collider (Hội tụ)** | $A \to C \leftarrow B$ | **Chặn** ($A \perp B$) | **Mở** ($A \not\perp B \mid C$ — *Explaining Away!*) |

*(Lưu ý nhỏ: Với Collider, chỉ cần biết **hậu duệ** của $C$ — ví dụ biết $L$ dưới $G$ — cũng đủ làm mở đường $I \to G \leftarrow D$!)*

### Bốn kiểu câu hỏi suy luận thường gặp trong đề thi (Slide tr. 21–26)
1. **Không bằng chứng (Marginal):** Tính $P(Y)$ — dùng **Xác suất toàn phần** cộng lần lượt từ nút gốc đi xuống.
2. **Nhân quả / Dự đoán (Causal):** Biết nguyên nhân $\to$ tính hệ quả, vd $P(L \mid I=\text{high})$ (đi **thuận chiều mũi tên**).
3. **Chẩn đoán (Diagnostic):** Biết triệu chứng $\to$ truy ngược nguyên nhân, vd $P(\text{Bệnh} \mid \text{Triệu chứng})$ (đi **ngược chiều mũi tên** bằng Định lý Bayes!).
4. **Liên nhân quả (Intercausal / Explaining Away):** Biết kết quả + biết thêm 1 nguyên nhân $\to$ cập nhật nguyên nhân kia, vd $P(I \mid G = C, D = \text{hard})$.`,
        examSummary: String.raw`Ghi nhớ "thần chú": **Chain & Fork: biết giữa là CHẶN**; **Collider ($A\to C\leftarrow B$): chưa biết là CHẶN, biết giữa là MỞ (Explaining Away)**!`,
      },
      {
        id: 'fe-bn-t3',
        title: '3. Công cụ Tính tay: Đại số Factors, Variable Elimination & Kỳ vọng Lợi ích',
        intuition: String.raw`Khi Mạng Bayes có 4–5 biến và đề bắt tính $P(C=1 \mid B=1, X=1)$, nếu bạn liệt kê hết $2^5 = 32$ dòng bảng đồng thời thì vừa lâu vừa cực dễ bấm nhầm máy tính!
**Thuật toán Variable Elimination (dùng Factors)** giống như rút gọn phân số từng bước nhỏ:
- **Bước 1 (Cắt gọn bảng — Reduction):** Đề đã cho $B=1, X=1$ rồi thì **gạch bỏ sạch** các dòng $B=0$ và $X=0$ trong bảng CPT đi!
- **Bước 2 (Khử từng biến thừa — Product + Summing-out):** Còn biến nào không có trong câu hỏi (như $S, P$) thì chỉ gom những bảng nhỏ chứa đúng biến đó, nhân vào nhau rồi **cộng gộp biến đó biến mất**!
- **Bước 3 (Chuẩn hóa):** Cuối cùng chỉ còn 1 bảng 2 dòng cho biến cần hỏi $C \in \{1, 0\}$ — lấy từng dòng chia cho tổng 2 dòng là ra ngay xác suất chuẩn!`,
        content: String.raw`### Ba phép toán siêu đơn giản trên bảng Factor $\phi(\mathbf{X})$
*(Factor chẳng qua là một **bảng số không âm**; tổng các dòng của Factor không nhất thiết bằng $1$!)*
1. **Factor Reduction (Thu gọn theo bằng chứng):** Giữ lại đúng các dòng thỏa $E = e$ (bỏ hết các dòng khác).
2. **Factor Product (Nhân 2 bảng):** $\psi(X, Y, Z) = \phi_1(X, Y) \cdot \phi_2(Y, Z)$ — ghép các dòng có **cùng giá trị biến chung $Y$** rồi nhân 2 số tương ứng với nhau.
3. **Variable Elimination / Summing-out (Cộng khử biến $Y$):** $\tau(X) = \sum_Y \phi(X, Y)$ — giữ nguyên $X$, cộng hết các dòng ứng với mọi giá trị của $Y$ lại thành 1 dòng (biến $Y$ biến mất!).
4. **Luật phân phối vàng (Lý do VE nhanh):** Nếu $X$ không nằm trong bảng $\phi_1$, ta được đẩy $\phi_1$ ra ngoài dấu tổng:
   $$\sum_X (\phi_1 \cdot \phi_2) = \phi_1 \cdot \sum_X \phi_2$$

### Công thức Bayes Chẩn đoán & Kỳ vọng Lợi ích (Expected Utility)
- **Xác suất toàn phần & Bayes ngược** (nhớ: *Độ đặc hiệu* $= P(T^- \mid \neg D) \implies$ *Dương tính giả* $P(T^+ \mid \neg D) = 1 - P(T^- \mid \neg D)$!):
  $$P(T^+) = P(T^+ \mid D)P(D) + P(T^+ \mid \neg D)P(\neg D), \qquad P(D \mid T^+) = \frac{P(T^+ \mid D)P(D)}{P(T^+)}$$
- **Ra quyết định tối ưu theo Kỳ vọng Lợi ích (Expected Utility):**
  Với mỗi hành động $a$ (vd "Mang ô" hay "Sơ tán"), nhân **lợi ích từng kịch bản** với **xác suất hậu nghiệm kịch bản đó** rồi cộng lại; hành động nào có kỳ vọng lợi ích lớn hơn thì chọn!
  $$\mathbb{E}[U \mid a, e] = \sum_{s} U(a, s)\, P(s \mid e), \qquad a^* = \arg\max_a \mathbb{E}[U \mid a, e]$$`,
        miniExample: String.raw`Ví dụ Variable Elimination 2 dòng: Biết $\phi_1(A, B)$ có $(+,+): 0.1,\; (+,-): 0.3,\; (-,+): 0.2,\; (-,-): 0.4$.
- Muốn **khử biến $B$** ($\sum_B \phi_1(A, B)$):
  - Với $A = +$: cộng $0.1 + 0.3 = \mathbf{0.4}$.
  - Với $A = -$: cộng $0.2 + 0.4 = \mathbf{0.6}$.
  Xong! Bảng 4 dòng đã thu gọn thành bảng 2 dòng $\tau(A) = P(A)$!`,
        formulas: [
          {
            label: 'Suy luận VE & Ra quyết định Kỳ vọng Lợi ích',
            latex: String.raw`P(Y \mid E=e) = \frac{\psi(Y)}{\sum_{y'} \psi(y')}, \qquad \mathbb{E}[U \mid a, e] = \sum_s U(a, s)\, P(s \mid e)`,
            meaning: String.raw`Bước cuối cùng của Variable Elimination LUÔN là bước **chuẩn hóa** chia cho tổng các dòng!`,
          },
        ],
        examSummary: String.raw`Khi bấm máy câu nhiều tính toán: luôn giữ **4–5 chữ số thập phân** ở bước trung gian, kiểm tra tổng phân phối bằng $1$, và nhớ đừng nhầm Độ đặc hiệu $P(T^-\mid\neg D)$ với Dương tính giả $1 - P(T^-\mid\neg D)$!`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-bn-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Định nghĩa **Mạng Bayes (Bayesian Network)** (cú pháp & ngữ nghĩa). Phát biểu **Tính chất Markov cục bộ** và nêu **4 lợi ích lớn** của Mạng Bayes so với bảng phân phối đồng thời đầy đủ (Slide *BayesNetIntroduction.pdf* tr. 17–20).`,
        modelAnswer: String.raw`- **Cú pháp:** Đồ thị có hướng không chu trình (**DAG**) mà mỗi nút là 1 biến ngẫu nhiên $X_i$, cung $X \to Y$ biểu diễn ảnh hưởng trực tiếp, kèm bảng phân phối điều kiện cục bộ **CPT/CPD** $P(X_i \mid \text{Pa}(X_i))$ tại mỗi nút.
- **Ngữ nghĩa (Tính chất Markov cục bộ):** Mỗi biến độc lập có điều kiện với mọi nút không phải hậu duệ khi đã biết tập cha của nó:
  $$X_i \perp \text{NonDescendants}(X_i) \mid \text{Pa}(X_i) \iff P(X_1, \dots, X_n) = \prod_{i=1}^n P\big(X_i \mid \text{Pa}(X_i)\big)$$
- **Bốn lợi ích lớn (Slide tr. 17–20):**
  1. Biểu diễn trực quan quan hệ nhân quả giữa các biến.
  2. **Giảm mạnh số lượng tham số & bộ nhớ** (vd Student BN 5 biến giảm từ $47$ xuống chỉ còn $15$ tham số).
  3. **Dễ bảo trì / mở rộng cục bộ:** Thêm hoặc bỏ biến/cung chỉ tác động cục bộ lên CPT liên quan.
  4. Có các **thuật toán suy luận nhanh** (như Variable Elimination bằng đại số Factors).`,
      },
      {
        id: 'fe-bn-qa2',
        tag: 'Hay ra ý a)',
        question: String.raw`Phân biệt **4 kiểu suy luận phổ biến** trên Mạng Bayes (không bằng chứng, nhân quả, chẩn đoán, liên nhân quả) và nêu ví dụ minh họa cho hiện tượng **Explaining Away**.`,
        modelAnswer: String.raw`1. **Suy luận không bằng chứng (Marginal):** $P(Y)$ — vd tính $P(G)$ hay $P(L)$.
2. **Suy luận nhân quả / dự đoán (Causal / Predictive):** Biết nguyên nhân $\to$ dự đoán hệ quả, vd $P(L \mid I = \text{high})$.
3. **Suy luận chẩn đoán / giải thích (Diagnostic / Explanatory):** Biết triệu chứng/hệ quả $\to$ truy ngược nguyên nhân, vd $P(\text{Lung Cancer} \mid \text{Breath}=+, \text{Chest Pain}=+)$.
4. **Suy luận liên nhân quả (Intercausal / Explaining Away):** Đã biết kết quả chung và biết thêm 1 nguyên nhân $\to$ cập nhật lại niềm tin về nguyên nhân còn lại. *Ví dụ:* Khi sinh viên bị điểm $C$ ($G=C$), niềm tin trí thông minh $I=\text{high}$ giảm xuống; nhưng khi biết thêm môn đó rất khó ($D=\text{hard}$), nguyên nhân "đề khó" giải tỏa cho $I$, làm $P(I=\text{high} \mid G=C, D=\text{hard})$ tăng trở lại!`,
      },
      {
        id: 'fe-bn-qa3',
        tag: 'So sánh',
        question: String.raw`Trình bày quy tắc **D-separation** trên 3 cấu trúc bộ ba cơ bản: **Chain**, **Fork**, và **Collider (V-structure)**. Tại sao Collider có hành vi ngược hoàn toàn với Chain và Fork?`,
        modelAnswer: String.raw`- **Chain ($A \to C \to B$)** và **Fork ($A \leftarrow C \to B$):**
  - Khi $C$ **chưa** quan sát: đường đi **mở** ($A \not\perp B$).
  - Khi $C$ **đã** quan sát: đường đi bị **chặn** ($A \perp B \mid C$).
- **Collider / V-structure ($A \to C \leftarrow B$):**
  - Khi $C$ (và mọi hậu duệ của $C$) **chưa** quan sát: đường đi bị **chặn** ($A \perp B$ — hai nguyên nhân ban đầu độc lập nhau).
  - Khi $C$ (hoặc hậu duệ của $C$) **đã** quan sát: đường đi **mở ra** ($A \not\perp B \mid C$ — hai nguyên nhân cạnh tranh giải thích cùng 1 kết quả nên trở nên phụ thuộc có điều kiện, chính là *Explaining Away*!).`,
      },
      {
        id: 'fe-bn-qa4',
        tag: 'Hay ra ý b)',
        question: String.raw`Định nghĩa **Factor $\phi(X)$** trong Mạng Bayes và trình bày **3 phép toán cơ bản** trên Factor. Tại sao thuật toán **Variable Elimination** nhanh hơn rất nhiều so với nhân ra bảng đồng thời đầy đủ?`,
        modelAnswer: String.raw`- **Factor $\phi(\mathbf{X}): \mathbf{X} \to \mathbb{R}^+$** ánh xạ mỗi tổ hợp giá trị của phạm vi $\text{scope}[\phi] = \mathbf{X}$ sang số thực không âm (tổng các dòng không nhất thiết bằng $1$).
- **Ba phép toán:** (1) **Factor Reduction** $\phi[E=e]$ (giữ dòng khớp bằng chứng); (2) **Factor Product** $\phi_1 \cdot \phi_2$; (3) **Variable Elimination / Summing-out** $\sum_Y \phi(\dots, Y)$.
- **Tại sao nhanh hơn:** Nhờ **luật phân phối** $\sum_X (\phi_1 \cdot \phi_2) = \phi_1 \cdot \sum_X \phi_2$ (nếu $X \notin \text{scope}[\phi_1]$), Variable Elimination đẩy phép cộng biên vào sát những factor nhỏ thực sự chứa biến bị khử thay vì phải lập bảng tích khổng lồ $O(2^n)$ toàn mạng rồi mới cộng!`,
      },
      {
        id: 'fe-bn-qa5',
        tag: 'Hay ra ý b)',
        question: String.raw`Giải thích ngắn gọn **Nghịch lý Tỷ lệ nền (Base-Rate Fallacy)** trong chẩn đoán Bayes và cách kết hợp xác suất hậu nghiệm với **Kỳ vọng lợi ích (Expected Utility)** để ra quyết định tối ưu.`,
        modelAnswer: String.raw`- **Base-Rate Fallacy:** Với bệnh/sự kiện hiếm gặp (tỷ lệ nền $P(D)$ rất nhỏ, vd $1\%$–$5\%$), ngay cả khi xét nghiệm có độ nhạy và độ đặc hiệu cao ($90\%$–$98\%$), số lượng người khỏe mạnh quá áp đảo khiến số ca dương tính giả lớn hơn cả dương tính thật $\implies$ hậu nghiệm $P(D \mid T^+)$ vẫn khá thấp.
- **Ra quyết định bằng Expected Utility:** Thay vì chỉ phân lớp theo ngưỡng $50\%$, ta cân nhắc chi phí/lợi ích $U(a, s)$ của từng hành động $a$ trong từng trạng thái $s$: chọn $a^* = \arg\max_a \sum_s U(a, s)\, P(s \mid e)$. Khi thiệt hại của sai lầm bỏ sót quá lớn, hành động phòng ngừa vẫn tối ưu ngay cả khi $P(D \mid e) < 0.5$!`,
      },
    ],
    subTypes: [
      {
        id: 'fe-bn-st0',
        code: 'Dạng 8.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết Mạng Bayes & D-sep → Ý c, d Tính suy luận chuỗi',
        description:
          'Cấu trúc chuẩn 4 ý: a, b hỏi lý thuyết cú pháp/ngữ nghĩa Mạng Bayes, D-separation & 4 kiểu suy luận; c, d tính đầy đủ xác suất biên và suy luận chẩn đoán ngược nhiều tầng.',
        methodSteps: [
          String.raw`Ý a), b): Viết chuẩn công thức phân rã, Markov cục bộ, bảng Chain/Fork/Collider và 4 kiểu truy vấn.`,
          String.raw`Ý c), d): Tính tuần tự từ gốc $A \to B \to C$ theo xác suất toàn phần, sau đó dùng Bayes (tận dụng $C \perp A \mid B$) để suy luận ngược $P(B \mid C)$ và $P(A \mid C)$.`,
        ],
        exercises: [
          {
            id: 'fe-bn-ex4',
            code: 'BN-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết Mạng Bayes & D-sep → c, d Tính Suy luận Biên & Chẩn đoán)',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['Ý a,b Lý thuyết', 'Bayesian Network', 'D-Separation', 'Diagnostic Inference'],
            statement: String.raw`Xét mô hình đồ thị có hướng **Mạng Bayes (Bayesian Network)**.
Trong các ý tính toán c) và d), xét Mạng Bayes dạng chuỗi gồm 3 biến nhị phân $A \to B \to C$ (nhận giá trị $\{0, 1\}$) với các bảng CPT:
- $P(A = 1) = 0.4,\quad P(A = 0) = 0.6$
- $P(B = 1 \mid A = 1) = 0.8,\quad P(B = 1 \mid A = 0) = 0.3$
- $P(C = 1 \mid B = 1) = 0.9,\quad P(C = 1 \mid B = 0) = 0.2$`,
            parts: [
              {
                id: 'fe-bn-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Định nghĩa **Mạng Bayes**, phát biểu **Tính chất Markov cục bộ** và công thức phân rã phân phối đồng thời. Nêu 3 lợi ích lớn của Mạng Bayes so với lưu bảng đồng thời đầy đủ.`,
                checkType: 'self_check',
                hint: String.raw`DAG + CPT; $X_i \perp \text{NonDescendants}(X_i) \mid \text{Pa}(X_i)$; 3 lợi ích: tiết kiệm tham số, trực quan nhân quả, suy luận nhanh & dễ bảo trì.`,
                solution: String.raw`- **Định nghĩa:** Mạng Bayes là đồ thị có hướng không chu trình (DAG) gắn kèm bảng phân phối điều kiện cục bộ $P(X_i \mid \text{Pa}(X_i))$ tại mỗi nút biến ngẫu nhiên $X_i$.
- **Ngữ nghĩa & Phân rã:**
  $$X_i \perp \text{NonDescendants}(X_i) \mid \text{Pa}(X_i) \iff P(X_1, \dots, X_n) = \prod_{i=1}^n P\big(X_i \mid \text{Pa}(X_i)\big)$$
- **Ba lợi ích chính:** (1) Giảm bùng nổ số lượng tham số và bộ nhớ từ hàm mũ xuống nhỏ gọn; (2) Biểu diễn trực quan quan hệ nhân quả và dễ cập nhật/bảo trì cục bộ; (3) Cho phép chạy các thuật toán suy luận hiệu quả (Variable Elimination).`,
              },
              {
                id: 'fe-bn-ex4-b',
                label: 'b)',
                kind: 'theory',
                prompt: String.raw`Phân biệt quy tắc **D-separation** của 3 cấu trúc bộ ba (**Chain, Fork, Collider**) và kể tên kèm công thức mẫu của **4 kiểu suy luận** trên Mạng Bayes.`,
                checkType: 'self_check',
                hint: String.raw`Chain & Fork bị chặn khi biết nút giữa $C$; Collider ngược lại (mở khi biết $C$ hoặc hậu duệ).`,
                solution: String.raw`1. **Ba cấu trúc D-separation:**
   - *Chain* ($A \to C \to B$) và *Fork* ($A \leftarrow C \to B$): mở khi $C$ chưa biết; **bị chặn** ($A \perp B \mid C$) khi $C$ đã quan sát.
   - *Collider / V-structure* ($A \to C \leftarrow B$): **bị chặn** ($A \perp B$) khi $C$ và hậu duệ chưa biết; **mở** ($A \not\perp B \mid C$) khi $C$ (hoặc hậu duệ) đã quan sát (Explaining Away).
2. **Bốn kiểu suy luận:**
   - *Marginal (không bằng chứng):* $P(Y)$.
   - *Causal / Predictive (nhân quả):* $P(\text{Effect} \mid \text{Cause})$.
   - *Diagnostic / Explanatory (chẩn đoán):* $P(\text{Cause} \mid \text{Effect})$.
   - *Intercausal (liên nhân quả / Explaining Away):* $P(\text{Cause}_1 \mid \text{Effect}, \text{Cause}_2)$.`,
              },
              {
                id: 'fe-bn-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Trên mạng chuỗi $A \to B \to C$ ở đề bài, tính chính xác xác suất biên $P(B = 1)$ và $P(C = 1)$.`,
                checkType: 'number',
                expectedValue: 0.55,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập xác suất biên P(C = 1) (vd: 0.55)',
                hint: String.raw`Tính $P(B=1) = \sum_a P(B=1|A=a)P(A=a)$, sau đó $P(C=1) = \sum_b P(C=1|B=b)P(B=b)$.`,
                solution: String.raw`1. **Xác suất biên $P(B = 1)$:**
$$P(B = 1) = P(B=1 \mid A=1)P(A=1) + P(B=1 \mid A=0)P(A=0) = (0.8)(0.4) + (0.3)(0.6) = 0.32 + 0.18 = \mathbf{0.50}$$
$\implies P(B = 0) = 1 - 0.50 = 0.50$.

2. **Xác suất biên $P(C = 1)$:**
$$P(C = 1) = P(C=1 \mid B=1)P(B=1) + P(C=1 \mid B=0)P(B=0) = (0.9)(0.50) + (0.2)(0.50) = 0.45 + 0.10 = \mathbf{0.55}$$`,
              },
              {
                id: 'fe-bn-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Biết quan sát được $C = 1$, thực hiện suy luận chẩn đoán tính cả hai xác suất hậu nghiệm $P(B = 1 \mid C = 1)$ và $P(A = 1 \mid C = 1)$.`,
                checkType: 'number',
                expectedValue: 0.5527,
                tolerance: 0.004,
                unitOrFormatHint: 'Nhập xác suất P(A = 1 | C = 1) (vd: 0.5527)',
                hint: String.raw`Vì $C \perp A \mid B$, ta tính $P(A=1, C=1) = P(A=1)\sum_{b\in\{0,1\}} P(B=b|A=1)P(C=1|B=b)$ rồi chia cho $P(C=1)=0.55$.`,
                solution: String.raw`1. **Tính $P(B = 1 \mid C = 1)$ bằng Bayes:**
$$P(B = 1 \mid C = 1) = \frac{P(C=1 \mid B=1)\,P(B=1)}{P(C=1)} = \frac{0.9 \times 0.50}{0.55} = \frac{0.45}{0.55} = \frac{9}{11} \approx \mathbf{0.8182}$$

2. **Tính $P(A = 1, C = 1)$ (khử biến trung gian $B$, dùng $C \perp A \mid B$):**
$$\begin{aligned}
P(A = 1, C = 1) &= P(A=1)\Big[P(B=1\mid A=1)P(C=1\mid B=1) + P(B=0\mid A=1)P(C=1\mid B=0)\Big] \\
&= 0.4\Big[(0.8)(0.9) + (0.2)(0.2)\Big] = 0.4(0.72 + 0.04) = 0.4(0.76) = 0.304
\end{aligned}$$

3. **Chuẩn hóa tìm $P(A = 1 \mid C = 1)$:**
$$P(A = 1 \mid C = 1) = \frac{P(A=1, C=1)}{P(C=1)} = \frac{0.304}{0.55} \approx \mathbf{0.5527} \quad (55.27\%)$$
*(Nhận xét: Bằng chứng $C = 1$ truyền ngược qua $B$ đã nâng niềm tin vào $A = 1$ từ $40\%$ lên $55.27\%$!)*`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-bn-st1',
        code: 'Dạng 8.1',
        title: 'Suy luận Đầy đủ trên Mạng Bayes (Đếm tham số, Marginal, Diagnostic & Explaining Away)',
        description:
          'Bài toán tính tay nhiều tầng kinh điển trên Student Bayesian Network: phân rã joint, đếm tham số, tính xác suất biên, chẩn đoán ngược và kiểm chứng định lượng hiện tượng Explaining Away.',
        methodSteps: [
          String.raw`Tính số tham số theo từng nút: $(|\text{Val}(X_i)| - 1)\prod |\text{Val}(\text{Pa})|$.`,
          String.raw`Tính xác suất biên theo thứ tự topo từ nút gốc xuống nút lá bằng công thức xác suất toàn phần.`,
          String.raw`Với suy luận chẩn đoán & liên nhân quả, dùng Định lý Bayes kết hợp cộng biên đúng các biến ẩn (nhớ giữ 4–5 chữ số thập phân ở bước trung gian!).`,
        ],
        exercises: [
          {
            id: 'fe-bn-ex1',
            code: 'BN-01',
            title: 'Mạng Bayes Sinh Viên (D, I, G, L): Tham số, Biên, Chẩn đoán & Explaining Away',
            difficulty: 'hard',
            estimatedMinutes: 20,
            tags: ['Student BN', 'Parameter Count', 'Diagnostic', 'Explaining Away'],
            statement: String.raw`Xét Mạng Bayes **Student Network** gồm 4 biến nhị phân với cấu trúc DAG: $D \to G,\; I \to G,\; G \to L$, trong đó:
- $D \in \{\text{easy}, \text{hard}\}$ (Độ khó môn học): $P(D=\text{easy}) = 0.6,\; P(D=\text{hard}) = 0.4$
- $I \in \{\text{low}, \text{high}\}$ (Trí thông minh): $P(I=\text{low}) = 0.7,\; P(I=\text{high}) = 0.3$
- $G \in \{A, B\}$ (Điểm môn học) và $L \in \{\text{strong}, \text{weak}\}$ (Thư giới thiệu) có các bảng CPT:

| $I$ | $D$ | $P(G=A \mid I, D)$ | $P(G=B \mid I, D)$ |
| :---: | :---: | :---: | :---: |
| low | easy | $0.4$ | $0.6$ |
| low | hard | $0.1$ | $0.9$ |
| high | easy | $0.9$ | $0.1$ |
| high | hard | $0.5$ | $0.5$ |

| $G$ | $P(L=\text{strong} \mid G)$ | $P(L=\text{weak} \mid G)$ |
| :---: | :---: | :---: |
| $A$ | $0.9$ | $0.1$ |
| $B$ | $0.2$ | $0.8$ |`,
            parts: [
              {
                id: 'fe-bn-ex1-a',
                label: 'a)',
                prompt: String.raw`Viết công thức phân rã phân phối đồng thời $P(D, I, G, L)$, tính **số tham số độc lập** của Mạng Bayes so với bảng phân phối đồng thời đầy đủ, và liệt kê $\text{NonDescendants}(I)$ cùng $\text{NonDescendants}(L)$.`,
                checkType: 'number',
                expectedValue: 8,
                tolerance: 0.001,
                unitOrFormatHint: 'Nhập số tham số độc lập của Mạng Bayes (số nguyên)',
                hint: String.raw`Đếm từng nút: $D$ (1), $I$ (1), $G$ (4 dòng $\times$ 1), $L$ (2 dòng $\times$ 1). So với $2^4 - 1 = 15$.`,
                solution: String.raw`1. **Phân rã phân phối đồng thời:**
$$P(D, I, G, L) = P(D)\, P(I)\, P(G \mid I, D)\, P(L \mid G)$$

2. **Số tham số độc lập:**
- **Mạng Bayes:**
  - $P(D)$: $2 - 1 = 1$
  - $P(I)$: $2 - 1 = 1$
  - $P(G \mid I, D)$: $2 \times 2 \times (2 - 1) = 4$
  - $P(L \mid G)$: $2 \times (2 - 1) = 2$
  - **Tổng cộng:** $1 + 1 + 4 + 2 = \mathbf{8}$ tham số.
- **Bảng đồng thời đầy đủ:** $2 \times 2 \times 2 \times 2 - 1 = \mathbf{15}$ tham số (Mạng Bayes tiết kiệm gần một nửa!).

3. **Tập $\text{NonDescendants}$** (các nút khác nó mà không có đường đi có hướng từ nó tới):
- Hậu duệ của $I$ là $\{G, L\} \implies \text{NonDescendants}(I) = \{D\}$.
- Hậu duệ của $L$ là $\emptyset \implies \text{NonDescendants}(L) = \{D, I, G\}$.`,
              },
              {
                id: 'fe-bn-ex1-b',
                label: 'b)',
                prompt: String.raw`**Suy luận biên (Marginal):** Tính chính xác xác suất biên $P(G = A)$, $P(G = B)$ và từ đó tính $P(L = \text{strong})$.`,
                checkType: 'number',
                expectedValue: 0.4926,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập xác suất P(L = strong) (vd: 0.4926)',
                hint: String.raw`Cộng 4 tổ hợp $(I, D)$ cho $P(G = A)$, sau đó $P(L=\text{strong}) = 0.9 P(G=A) + 0.2 P(G=B)$.`,
                solution: String.raw`1. **Tính $P(G = A) = \sum_{I, D} P(I)P(D)P(G=A \mid I, D)$:**
- $(I=\text{low}, D=\text{easy})$: $0.7 \times 0.6 \times 0.4 = 0.168$
- $(I=\text{low}, D=\text{hard})$: $0.7 \times 0.4 \times 0.1 = 0.028$
- $(I=\text{high}, D=\text{easy})$: $0.3 \times 0.6 \times 0.9 = 0.162$
- $(I=\text{high}, D=\text{hard})$: $0.3 \times 0.4 \times 0.5 = 0.060$
$$\implies P(G = A) = 0.168 + 0.028 + 0.162 + 0.060 = \mathbf{0.418}$$
$$\implies P(G = B) = 1 - 0.418 = \mathbf{0.582}$$

2. **Tính $P(L = \text{strong})$:**
$$\begin{aligned}
P(L = \text{strong}) &= P(L = \text{strong} \mid G=A) P(G=A) + P(L = \text{strong} \mid G=B) P(G=B) \\
&= 0.9(0.418) + 0.2(0.582) = 0.3762 + 0.1164 = \mathbf{0.4926}
\end{aligned}$$`,
              },
              {
                id: 'fe-bn-ex1-c',
                label: 'c)',
                prompt: String.raw`**Suy luận chẩn đoán (Diagnostic):** Biết sinh viên nhận được thư giới thiệu mạnh ($L = \text{strong}$), hãy tính cả hai xác suất hậu nghiệm $P(G = A \mid L = \text{strong})$ và $P(I = \text{high} \mid L = \text{strong})$.`,
                checkType: 'number',
                expectedValue: 0.4373,
                tolerance: 0.004,
                unitOrFormatHint: 'Nhập xác suất P(I = high | L = strong) (vd: 0.4373)',
                hint: String.raw`Tính $P(I=\text{high}, G=A)$ và $P(I=\text{high}, G=B)$ trước, rồi nhân với $P(L=\text{strong}\mid G)$ cộng lại chia cho $P(L=\text{strong}) = 0.4926$.`,
                solution: String.raw`1. **Tính $P(G = A \mid L = \text{strong})$:**
$$P(G = A \mid L = \text{strong}) = \frac{P(L=\text{strong} \mid G=A)\, P(G=A)}{P(L=\text{strong})} = \frac{0.9 \times 0.418}{0.4926} = \frac{0.3762}{0.4926} \approx \mathbf{0.7637}$$

2. **Tính $P(I = \text{high}, L = \text{strong})$ bằng cách khử $D$ và $G$:**
- $P(I = \text{high}, G = A) = 0.162 + 0.060 = 0.222$
- $P(I = \text{high}, G = B) = P(I=\text{high}) - P(I=\text{high}, G=A) = 0.300 - 0.222 = 0.078$
  *(Kiểm tra trực tiếp: $0.3(0.6)(0.1) + 0.3(0.4)(0.5) = 0.018 + 0.060 = 0.078$ ✓).*
- Cộng theo $G \in \{A, B\}$ (vì $L \perp I \mid G$):
  $$P(I = \text{high}, L = \text{strong}) = 0.222(0.9) + 0.078(0.2) = 0.1998 + 0.0156 = 0.2154$$

3. **Chuẩn hóa theo $P(L = \text{strong}) = 0.4926$:**
$$P(I = \text{high} \mid L = \text{strong}) = \frac{0.2154}{0.4926} \approx \mathbf{0.4373} \quad (43.73\%)$$
*(Nhận xét: Thư giới thiệu mạnh đẩy niềm tin sinh viên thông minh từ mức tiên nghiệm $30\%$ lên $43.73\%$!)*`,
              },
              {
                id: 'fe-bn-ex1-d',
                label: 'd)',
                prompt: String.raw`**Suy luận liên nhân quả (Explaining Away):** Tính (i) $P(I = \text{high} \mid G = B)$ (khi chưa biết độ khó môn học) và (ii) $P(I = \text{high} \mid G = B,\; D = \text{hard})$ (khi biết thêm môn học rất khó). So sánh hai giá trị và giải thích hiện tượng *Explaining Away*.`,
                checkType: 'number',
                expectedValue: 0.1923,
                tolerance: 0.004,
                unitOrFormatHint: 'Nhập xác suất P(I = high | G = B, D = hard) (vd: 0.1923)',
                hint: String.raw`(i) $\frac{P(I=\text{high}, G=B)}{P(G=B)} = \frac{0.078}{0.582}$; (ii) cố định $D=\text{hard}$ và áp dụng Bayes cho $I \in \{\text{high}, \text{low}\}$.`,
                solution: String.raw`1. **Khi chỉ biết $G = B$ (chưa biết độ khó $D$):**
$$P(I = \text{high} \mid G = B) = \frac{P(I = \text{high}, G = B)}{P(G = B)} = \frac{0.078}{0.582} \approx \mathbf{0.1340} \quad (13.40\%)$$

2. **Khi biết thêm môn học khó ($G = B,\; D = \text{hard}$):**
Vì $I \perp D$, tính hai vế chưa chuẩn hóa (rút gọn $P(D=\text{hard}) = 0.4$ chung):
- $I = \text{high}$: $P(I=\text{high})P(G=B \mid \text{high}, \text{hard}) = 0.3 \times 0.5 = 0.15$
- $I = \text{low}$: $P(I=\text{low})P(G=B \mid \text{low}, \text{hard}) = 0.7 \times 0.9 = 0.63$

Chuẩn hóa:
$$P(I = \text{high} \mid G = B,\; D = \text{hard}) = \frac{0.15}{0.15 + 0.63} = \frac{0.15}{0.78} = \frac{5}{26} \approx \mathbf{0.1923} \quad (19.23\%)$$

3. **Giải thích hiện tượng Explaining Away:**
- Khi thấy sinh viên nhận điểm $B$, xác suất sinh viên thông minh giảm mạnh từ $30\%$ xuống còn $13.40\%$.
- Nhưng khi biết thêm môn đó **rất khó ($D = \text{hard}$)**, nguyên nhân "do môn học khó" đã đứng ra giải thích bớt kết quả điểm $B$, giúp "minh oan" một phần cho trí thông minh của sinh viên — đẩy $P(I=\text{high})$ tăng ngược trở lại từ **$13.40\%$ lên $19.23\%$**! Đây là đặc trưng kinh điển của cấu trúc Collider $I \to G \leftarrow D$.`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-bn-st2',
        code: 'Dạng 8.2',
        title: 'Đại số Nhân tử (Factors), Variable Elimination & D-Separation',
        description:
          'Thực hành trọn vẹn quy trình tính tay bằng bảng Factors (Reduction → Product → Summing-out → Normalization) trên Mạng Bayes Ung thư Phổi (Slide tr. 9 & 25) và kiểm tra D-separation.',
        methodSteps: [
          String.raw`Thu gọn (Reduction) các bảng CPT chứa biến bằng chứng $B=1, X=1$.`,
          String.raw`Khử từng biến ẩn theo thứ tự: $\tau_1(C, P) = \sum_S \phi_S(S)\phi_C(C, S, P)$, rồi $\tau_2(C) = \sum_P \phi_P(P)\tau_1(C, P)$.`,
          String.raw`Nhân các factor còn lại trên $C$ rồi chuẩn hóa; kiểm tra D-separation bằng 3 mẫu Chain/Fork/Collider.`,
        ],
        exercises: [
          {
            id: 'fe-bn-ex2',
            code: 'BN-02',
            title: 'Thuật toán Variable Elimination Bằng Bảng Factors trên Mạng Ung thư Phổi',
            difficulty: 'hard',
            estimatedMinutes: 20,
            tags: ['Factors', 'Variable Elimination', 'Lung Cancer BN', 'D-Separation'],
            statement: String.raw`Xét Mạng Bayes chẩn đoán y tế (mô phỏng Slide *BayesNetIntroduction.pdf* trang 9 & 25) gồm 5 biến nhị phân $\{0, 1\}$:
- **Hút thuốc ($S$)** và **Ô nhiễm ($P$)** cùng tác động tới **Ung thư phổi ($C$)**: $S \to C \leftarrow P$.
- **Ung thư phổi ($C$)** gây ra hai triệu chứng **Khó thở ($B$)** và **X-quang bất thường ($X$)**: $B \leftarrow C \to X$.

Các bảng CPT:
- $P(S=1) = 0.3,\; P(S=0) = 0.7$; $\qquad P(P=1) = 0.2,\; P(P=0) = 0.8$
- $P(C=1 \mid S=0, P=0) = 0.01$; $\;P(C=1 \mid S=0, P=1) = 0.05$; $\;P(C=1 \mid S=1, P=0) = 0.10$; $\;P(C=1 \mid S=1, P=1) = 0.25$
- $P(B=1 \mid C=1) = 0.80,\; P(B=1 \mid C=0) = 0.10$
- $P(X=1 \mid C=1) = 0.90,\; P(X=1 \mid C=0) = 0.05$

**Mục tiêu:** Tính xác suất chẩn đoán $P(C = 1 \mid B = 1,\; X = 1)$ bằng **Đại số Nhân tử & Variable Elimination**.`,
            parts: [
              {
                id: 'fe-bn-ex2-a',
                label: 'a)',
                prompt: String.raw`**Bước 1 (Factor Reduction):** Áp dụng phép thu gọn theo bằng chứng $B = 1$ và $X = 1$ lên $\phi_B(B, C) = P(B \mid C)$ và $\phi_X(X, C) = P(X \mid C)$. Viết bảng giá trị của hai factor sau thu gọn và tích $\phi_{BX}(C) = \phi_B[B=1](C)\cdot \phi_X[X=1](C)$.`,
                checkType: 'number',
                expectedValue: 0.72,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị φ_BX(C = 1) (vd: 0.72)',
                hint: String.raw`Chỉ giữ lại các dòng có $B=1$ và $X=1$ rồi nhân theo từng giá trị $C \in \{1, 0\}$.`,
                solution: String.raw`Giữ lại các dòng khớp bằng chứng $B = 1,\; X = 1$:

| $C$ | $\phi_B[B=1](C)$ | $\phi_X[X=1](C)$ | $\phi_{BX}(C) = \phi_B[B=1] \cdot \phi_X[X=1]$ |
| :---: | :---: | :---: | :---: |
| $1$ | $0.80$ | $0.90$ | $0.80 \times 0.90 = \mathbf{0.720}$ |
| $0$ | $0.10$ | $0.05$ | $0.10 \times 0.05 = \mathbf{0.005}$ |

*(Lưu ý: tổng hai dòng là $0.725 \neq 1$, hoàn toàn bình thường vì đây là Factor chưa chuẩn hóa!)*`,
              },
              {
                id: 'fe-bn-ex2-b',
                label: 'b)',
                prompt: String.raw`**Bước 2 (Variable Elimination khử $S$ rồi khử $P$):** Tính tuần tự factor trung gian $\tau_1(C, P) = \sum_S \phi_S(S)\,\phi_C(C, S, P)$ và sau đó tính $\tau_2(C) = \sum_P \phi_P(P)\,\tau_1(C, P)$ (chính là phân phối biên $P(C)$).`,
                checkType: 'number',
                expectedValue: 0.0516,
                tolerance: 0.001,
                unitOrFormatHint: 'Nhập giá trị τ_2(C = 1) = P(C = 1) (vd: 0.0516)',
                hint: String.raw`Tính $\tau_1(C=1, P=0) = 0.7(0.01) + 0.3(0.10) = 0.037$ và $\tau_1(C=1, P=1) = 0.7(0.05) + 0.3(0.25) = 0.110$.`,
                solution: String.raw`1. **Khử biến $S$ để tạo $\tau_1(C, P) = \sum_{s \in \{0,1\}} P(S=s)\, P(C \mid S=s, P)$:**
- Với $C = 1,\; P = 0$: $0.7(0.01) + 0.3(0.10) = 0.007 + 0.030 = \mathbf{0.037}$
- Với $C = 1,\; P = 1$: $0.7(0.05) + 0.3(0.25) = 0.035 + 0.075 = \mathbf{0.110}$
- (Tương ứng $C = 0$: $\tau_1(0, 0) = 1 - 0.037 = 0.963$; $\;\tau_1(0, 1) = 1 - 0.110 = 0.890$).

2. **Khử biến $P$ để tạo $\tau_2(C) = \sum_{p \in \{0,1\}} P(P=p)\,\tau_1(C, P=p)$:**
- $\tau_2(C = 1) = P(C = 1) = 0.8(0.037) + 0.2(0.110) = 0.0296 + 0.0220 = \mathbf{0.0516}$
- $\tau_2(C = 0) = P(C = 0) = 1 - 0.0516 = \mathbf{0.9484}$
*(Kiểm tra lại $C=0$: $0.8(0.963) + 0.2(0.890) = 0.7704 + 0.1780 = 0.9484$ ✓).*`,
              },
              {
                id: 'fe-bn-ex2-c',
                label: 'c)',
                prompt: String.raw`**Bước 3 (Factor Product & Normalization):** Tính tích cuối cùng $\psi(C) = \tau_2(C) \cdot \phi_{BX}(C)$ và chuẩn hóa để thu được xác suất chẩn đoán $P(C = 1 \mid B = 1,\; X = 1)$.`,
                checkType: 'number',
                expectedValue: 0.8868,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất P(C = 1 | B = 1, X = 1) (vd: 0.8868)',
                hint: String.raw`Nhân $\tau_2(1) \times 0.720$ và $\tau_2(0) \times 0.005$ rồi chia cho tổng của chúng.`,
                solution: String.raw`1. **Nhân hai factor còn lại trên phạm vi $\{C\}$:**
- $\psi(C = 1) = \tau_2(1) \cdot \phi_{BX}(1) = 0.0516 \times 0.720 = \mathbf{0.037152}$
- $\psi(C = 0) = \tau_2(0) \cdot \phi_{BX}(0) = 0.9484 \times 0.005 = \mathbf{0.004742}$

2. **Chuẩn hóa (chia cho $Z = \psi(1) + \psi(0) = 0.041894$):**
$$P(C = 1 \mid B = 1,\; X = 1) = \frac{0.037152}{0.037152 + 0.004742} = \frac{0.037152}{0.041894} \approx \mathbf{0.8868} \quad (88.68\%)$$
$$P(C = 0 \mid B = 1,\; X = 1) \approx \mathbf{0.1132} \quad (11.32\%)$$

*(Nhận xét: Dù tỷ lệ ung thư phổi nền chỉ $5.16\%$, khi cả hai triệu chứng khó thở và X-quang bất thường cùng xuất hiện, xác suất mắc bệnh tăng vọt lên gần $88.7\%$!)*`,
              },
              {
                id: 'fe-bn-ex2-d',
                label: 'd)',
                prompt: String.raw`Dựa trên cấu trúc DAG của mạng, xét đúng/sai và giải thích ngắn gọn 4 khẳng định độc lập (D-separation): (i) $S \perp P$; (ii) $S \perp P \mid C$; (iii) $B \perp X \mid C$; (iv) $S \perp B \mid C$.`,
                checkType: 'self_check',
                hint: String.raw`Nhận diện rõ Collider ($S \to C \leftarrow P$), Fork ($B \leftarrow C \to X$) và Chain ($S \to C \to B$).`,
                solution: String.raw`1. **(i) $S \perp P$: ĐÚNG.** Đường nối duy nhất $S \to C \leftarrow P$ là một **Collider (V-structure)** và nút $C$ (cũng như hậu duệ $B, X$) chưa được quan sát nên đường đi bị chặn.
2. **(ii) $S \perp P \mid C$: SAI.** Khi nút Collider $C$ được quan sát, đường $S \to C \leftarrow P$ **được mở ra** (hiện tượng *Explaining Away*): biết bệnh nhân bị ung thư phổi nhưng sống ở môi trường sạch ($P=0$) sẽ làm tăng mạnh xác suất người đó hút thuốc ($S=1$)!
3. **(iii) $B \perp X \mid C$: ĐÚNG.** Cấu trúc **Fork** $B \leftarrow C \to X$ bị chặn khi nút chung $C$ đã biết (triệu chứng chỉ phụ thuộc nguyên nhân chung $C$).
4. **(iv) $S \perp B \mid C$: ĐÚNG.** Cấu trúc **Chain** $S \to C \to B$ bị chặn khi nút trung gian $C$ đã biết (cũng chính là tính chất Markov cục bộ vì $S \in \text{NonDescendants}(B)$ và $\text{Pa}(B) = \{C\}$).`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-bn-st3',
        code: 'Dạng 8.3',
        title: 'Bayes Chẩn Đoán & Ra Quyết Định Tối Ưu (Expected Utility)',
        description:
          'Tính xác suất toàn phần, Bayes ngược (hậu nghiệm dương tính & âm tính), kỳ vọng lợi ích của các hành động và tìm ngưỡng xác suất tối ưu.',
        methodSteps: [
          String.raw`Chuyển độ đặc hiệu thành tỷ lệ dương tính giả: $P(A^+ \mid \neg F) = 1 - P(A^- \mid \neg F)$.`,
          String.raw`Tính $P(A^+)$ bằng xác suất toàn phần rồi áp dụng Bayes cho $P(F \mid A^+)$ và $P(F \mid A^-)$.`,
          String.raw`Tính $\mathbb{E}[U \mid a_i, A^+] = \sum_s U(a_i, s) P(s \mid A^+)$ và giải bất phương trình $\mathbb{E}[U \mid a_1] \ge \mathbb{E}[U \mid a_2]$ tìm ngưỡng $p^*$.`,
        ],
        exercises: [
          {
            id: 'fe-bn-ex3',
            code: 'BN-03',
            title: 'Hệ thống Cảnh báo Lũ quét: Suy luận Bayes & Quyết định Tối ưu Kỳ vọng Lợi ích',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Bayes Theorem', 'Total Probability', 'Expected Utility', 'Decision Threshold'],
            statement: String.raw`Một hệ thống cảm biến cảnh báo lũ quét trong mùa mưa có các thống kê:
- Tỷ lệ thực sự xảy ra lũ quét trong ngày: $P(F) = 0.05$ (không lũ: $P(\neg F) = 0.95$).
- **Độ nhạy (Sensitivity):** $P(A^+ \mid F) = 0.96$ (xác suất chuông báo kêu khi có lũ).
- **Độ đặc hiệu (Specificity):** $P(A^- \mid \neg F) = 0.90$ (xác suất chuông im khi không có lũ).

Bảng lợi ích (Utility) của hai hành động khi ra quyết định:

| Hành động | Thực tế Có lũ ($F$) | Thực tế Không lũ ($\neg F$) |
| :--- | :---: | :---: |
| **Sơ tán ($a_1$)** | $+100$ | $-15$ |
| **Không sơ tán ($a_2$)** | $-200$ | $+10$ |`,
            parts: [
              {
                id: 'fe-bn-ex3-a',
                label: 'a)',
                prompt: String.raw`Tính xác suất hệ thống phát tín hiệu cảnh báo $P(A^+)$ bằng công thức xác suất toàn phần.`,
                checkType: 'number',
                expectedValue: 0.143,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập xác suất P(A+) (vd: 0.143)',
                hint: String.raw`Đừng quên $P(A^+ \mid \neg F) = 1 - 0.90 = 0.10$.`,
                solution: String.raw`Xác suất báo động giả (False Positive Rate):
$$P(A^+ \mid \neg F) = 1 - P(A^- \mid \neg F) = 1 - 0.90 = 0.10$$

Theo công thức xác suất toàn phần:
$$\begin{aligned}
P(A^+) &= P(A^+ \mid F)P(F) + P(A^+ \mid \neg F)P(\neg F) \\
&= (0.96)(0.05) + (0.10)(0.95) = 0.048 + 0.095 = \mathbf{0.143} \quad (14.3\%)
\end{aligned}$$`,
              },
              {
                id: 'fe-bn-ex3-b',
                label: 'b)',
                prompt: String.raw`Tính xác suất hậu nghiệm thực sự có lũ khi chuông kêu $P(F \mid A^+)$ và xác suất bỏ sót lũ khi chuông im $P(F \mid A^-)$. Giải thích nghịch lý tỷ lệ nền (Base-Rate Fallacy) ở kết quả $P(F \mid A^+)$.`,
                checkType: 'number',
                expectedValue: 0.3357,
                tolerance: 0.004,
                unitOrFormatHint: 'Nhập xác suất P(F | A+) (vd: 0.3357)',
                hint: String.raw`$P(F \mid A^+) = \frac{0.048}{0.143}$; $P(F \mid A^-) = \frac{(1-0.96)(0.05)}{1 - 0.143}$.`,
                solution: String.raw`1. **Khi chuông kêu ($A^+$):**
$$P(F \mid A^+) = \frac{P(A^+ \mid F)P(F)}{P(A^+)} = \frac{0.048}{0.143} \approx \mathbf{0.3357} \quad (33.57\%)$$

2. **Khi chuông im ($A^-$):**
Ta có $P(A^-) = 1 - 0.143 = 0.857$ và $P(A^- \mid F) = 1 - 0.96 = 0.04$:
$$P(F \mid A^-) = \frac{0.04 \times 0.05}{0.857} = \frac{0.002}{0.857} \approx \mathbf{0.00233} \quad (0.23\%)$$

3. **Giải thích Base-Rate Fallacy:** Dù độ nhạy tới $96\%$, xác suất thực sự có lũ khi chuông kêu chỉ $33.57\%$ vì **tỷ lệ nền $P(F) = 5\%$ rất nhỏ**: lượng ngày không có lũ chiếm tới $95\%$, nên chỉ $10\%$ báo động giả trên nhóm $95\%$ ($0.095$) đã gần gấp đôi số báo động đúng ($0.048$)!`,
              },
              {
                id: 'fe-bn-ex3-c',
                label: 'c)',
                prompt: String.raw`Khi chuông cảnh báo kêu ($A^+$), tính kỳ vọng lợi ích $\mathbb{E}[U \mid a_1, A^+]$ (Sơ tán) và $\mathbb{E}[U \mid a_2, A^+]$ (Không sơ tán), từ đó chọn quyết định tối ưu.`,
                checkType: 'number',
                expectedValue: 23.60,
                tolerance: 0.15,
                unitOrFormatHint: 'Nhập kỳ vọng lợi ích E[U | Sơ tán, A+] (vd: 23.60)',
                hint: String.raw`Dùng $p = P(F \mid A^+) = 0.335664$ và $1 - p = 0.664336$.`,
                solution: String.raw`Đặt $p = P(F \mid A^+) = \frac{48}{143} \approx 0.335664$ và $1 - p = \frac{95}{143} \approx 0.664336$:

- **Hành động Sơ tán ($a_1$):**
  $$\mathbb{E}[U \mid a_1, A^+] = (+100)(0.335664) + (-15)(0.664336) = 33.5664 - 9.9650 = \mathbf{+23.60}$$

- **Hành động Không sơ tán ($a_2$):**
  $$\mathbb{E}[U \mid a_2, A^+] = (-200)(0.335664) + (+10)(0.664336) = -67.1329 + 6.6434 = \mathbf{-60.49}$$

**Quyết định tối ưu:** Dù xác suất có lũ chỉ $33.57\% < 50\%$, vì thiệt hại khi bỏ sót lũ quá lớn ($-200$), $\mathbb{E}[U \mid a_1, A^+] = +23.60 \gg -60.49 \implies$ **chọn hành động Sơ tán ($a_1$)**!`,
              },
              {
                id: 'fe-bn-ex3-d',
                label: 'd)',
                prompt: String.raw`Tìm **ngưỡng xác suất hậu nghiệm tối thiểu** $p^* = P(F \mid \text{evidence})$ để hành động **Sơ tán** mang lại kỳ vọng lợi ích cao hơn **Không sơ tán**.`,
                checkType: 'number',
                expectedValue: 0.0769,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập ngưỡng p* (vd: 0.0769 hoặc 1/13)',
                hint: String.raw`Giải bất phương trình $100 p - 15(1 - p) \ge -200 p + 10(1 - p)$.`,
                solution: String.raw`Hành động Sơ tán ($a_1$) tối ưu hơn Không sơ tán ($a_2$) khi và chỉ khi:
$$\mathbb{E}[U \mid a_1] \ge \mathbb{E}[U \mid a_2]$$
$$\iff 100 p - 15(1 - p) \ge -200 p + 10(1 - p)$$
$$\iff 115 p - 15 \ge -210 p + 10$$
$$\iff 325 p \ge 25 \iff p \ge \frac{25}{325} = \frac{1}{13} \approx \mathbf{0.0769} \quad (7.69\%)$$

**Ý nghĩa thực tế:** Chỉ cần xác suất hậu nghiệm có lũ vượt ngưỡng **$7.69\%$** là đã nên ra lệnh sơ tán ngay (so với $P(F \mid A^+) = 33.57\% \gg 7.69\%$ và $P(F \mid A^-) = 0.23\% \ll 7.69\%$).`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHỦ ĐỀ 9: THUẬT TOÁN ADABOOST
  // =========================================================================
  {
    id: 'fe-adaboost',
    order: 9,
    shortTitle: 'AdaBoost',
    title: 'Thuật Toán AdaBoost (Adaptive Boosting)',
    englishTitle: 'Weighted Error, Classifier Weights α_m, Weight Update, Decision Stumps & Theory',
    badge: 'Dạng 9',
    accentColor: 'fuchsia',
    relatedModuleIds: ['m03'],
    examWeightNote: 'Thường ra 1 câu tự luận 4 ý chạy tay 2 vòng lặp AdaBoost (tính ε_m, α_m, cập nhật & chuẩn hóa w^{(m+1)}, dự đoán H(x)) + chứng minh/giải thích trường hợp biên ε = 0.5 hoặc nhạy cảm với nhiễu!',
    summary:
      'Làm chủ hoàn toàn thuật toán AdaBoost theo đúng quy ước giáo trình HCMUT (Bishop PRML / Ensemble_HW.pdf) lẫn quy ước Freund–Schapire: chạy tay nhiều vòng lặp, chọn Decision Stump tối ưu, tính chất vàng "tổng trọng số mẫu sai mới luôn bằng 0.5", trường hợp biên ε_m ≥ 0.5 và độ nhạy với nhiễu nhãn.',
    examTips: [
      String.raw`**ĐỌC KỸ CÔNG THỨC ĐỀ BÀI CHO!** Theo *Ensemble_HW.pdf* (quy ước Bishop PRML): $\alpha_m = \ln\frac{1-\epsilon_m}{\epsilon_m}$ kèm $\tilde{w}_n^{(m+1)} = w_n^{(m)}\exp(\alpha_m I(\text{sai}))$. Theo *Freund & Schapire*: $\alpha_m = \frac{1}{2}\ln\frac{1-\epsilon_m}{\epsilon_m}$ kèm $\tilde{w}_n^{(m+1)} = w_n^{(m)}\exp(-\alpha_m t_n y_m(x_n))$. Hai hệ công thức này cho **cùng hệt vector trọng số chuẩn hóa $w^{(m+1)}$** và cùng dấu dự đoán $Y_M(x)$!`,
      String.raw`**MẸO KIỂM TRA SIÊU NHANH KHI LÀM BÀI THI:** Sau khi cập nhật & chuẩn hóa xong $w^{(m+1)}$ (với $0 < \epsilon_m < 1$), **tổng trọng số mới của các mẫu bị sai ở vòng $m$ BẮT BUỘC BẰNG ĐÚNG $0.5$**, và tổng trọng số các mẫu đoán đúng cũng bằng **$0.5$**! Nếu không ra $0.5$, bạn đã tính nhầm đâu đó!`,
      String.raw`Thay $e^{\alpha_m} = \frac{1-\epsilon_m}{\epsilon_m}$ trực tiếp (dạng phân số gọn!) để tính trọng số mới **chính xác tuyệt đối** mà không bị sai số làm tròn hàm ` + '`ln`' + ` và ` + '`exp`' + `!`,
    ],
    commonTraps: [
      String.raw`Quên **chuẩn hóa** $\sum_{n=1}^N w_n^{(m+1)} = 1$ trước khi sang vòng lặp tiếp theo — dẫn đến $\epsilon_{m+1}$ sai hoàn toàn (thậm chí $> 1$).`,
      String.raw`Tính nhầm $\epsilon_m$ bằng cách đếm tỷ lệ mẫu sai $\frac{\text{số mẫu sai}}{N}$ ở vòng 2, 3 thay vì lấy **tổng trọng số** $\sum w_n^{(m)} I(y_m(x_n)\neq t_n)$! Chỉ ở vòng 1 (khi trọng số đều $1/N$) hai công thức mới trùng nhau!`,
      String.raw`Lẫn lộn công thức $\alpha_m$ của quy ước này với quy tắc cập nhật $w_n$ của quy ước kia (vd lấy $\alpha_m = \frac{1}{2}\ln\frac{1-\epsilon_m}{\epsilon_m}$ nhưng lại chỉ nhân cho mẫu sai $\exp(\alpha_m I(\text{sai}))$ — SAI!).`,
    ],
    theoryBlocks: [
      {
        id: 'fe-ada-t1',
        title: '1. AdaBoost hoạt động thế nào? Hiểu trong 30 giây qua cách ôn thi!',
        intuition: String.raw`Hãy hình dung cách bạn ôn thi thông minh nhất:
- **Lượt 1:** Bạn làm thử cả bộ đề 5 câu — coi như 5 câu ban đầu **quan trọng ngang nhau** ($w_n^{(1)} = 1/5 = 0.2$). Làm xong bạn thấy mình đúng 4 câu, **chỉ sai đúng câu 5**!
- **Lượt 2:** Thay vì ôn lại đều cả 5 câu, bạn **khoanh bút đỏ thật to vào câu 5 (tăng trọng số của mẫu bị sai lên thật lớn!)** và giảm sự chú ý ở 4 câu đã biết làm. Lượt 2 bạn tập trung giải quyết dứt điểm câu 5!
- **Bỏ phiếu cuối cùng:** Sau $M$ lượt, bạn có $M$ "phiên bản" mô hình yếu $y_1, y_2, \dots, y_M$ (thường là các **Decision Stump** — cây 1 tầng cắt 1 nhát thẳng đơn giản). Bộ nào làm ít sai hơn sẽ nhận **trọng số phiếu bầu $\alpha_m$ to hơn**; cuối cùng lấy dấu tổng phiếu bầu có trọng số!`,
        content: String.raw`### Chạy tay từng bước 1 vòng lặp AdaBoost (Chuẩn quy ước Bishop / *Ensemble_HW.pdf*)
Cho $N$ mẫu huấn luyện có nhãn nhị phân $t_n \in \{-1, +1\}$.
- **Khởi tạo (Vòng 1):** Mọi mẫu quan trọng ngang nhau: $w_n^{(1)} = \dfrac{1}{N}$ (tổng bằng $1$).

Tại mỗi vòng lặp $m = 1, 2, \dots, M$:
1. **Tính lỗi có trọng số $\epsilon_m$:** Cộng trọng số hiện tại của **những mẫu bị $y_m$ đoán sai**!
   $$\epsilon_m = \sum_{n=1}^N w_n^{(m)}\, I\!\big(y_m(x_n) \neq t_n\big)$$
   *(Chú ý cực quan trọng: ở vòng 2, 3 không còn trọng số đều $1/N$ nữa nên phải cộng đúng $w_n^{(m)}$ của các mẫu sai!)*
2. **Tính trọng số phiếu bầu $\alpha_m$ của mô hình $y_m$:**
   $$\alpha_m = \ln\!\left(\frac{1 - \epsilon_m}{\epsilon_m}\right)$$
   *(Nhẩm trực giác: $\epsilon_m$ càng nhỏ gần $0$ thì $\frac{1-\epsilon_m}{\epsilon_m}$ càng to $\implies \alpha_m$ càng lớn — mô hình giỏi được tiếng nói nặng ký! Nếu $\epsilon_m = 0.5$ thì $\alpha_m = \ln(1) = 0$ — đoán mò không có quyền bỏ phiếu!)*
3. **Cập nhật trọng số mẫu cho vòng sau & Chuẩn hóa:**
   - Mẫu đoán **ĐÚNG** ($I = 0$): **giữ nguyên** $\tilde{w}_n^{(m+1)} = w_n^{(m)} \cdot 1$.
   - Mẫu đoán **SAI** ($I = 1$): **nhân phóng đại** với $e^{\alpha_m} = \dfrac{1 - \epsilon_m}{\epsilon_m}$ (thay phân số trực tiếp, không cần bấm ln rồi exp!):
     $$\tilde{w}_n^{(m+1)} = w_n^{(m)} \cdot \frac{1 - \epsilon_m}{\epsilon_m}$$
   - **Chuẩn hóa (bắt buộc!):** Cộng tổng $Z_m = \sum_{j=1}^N \tilde{w}_j^{(m+1)}$ rồi chia từng phần tử cho $Z_m$ để tổng trọng số mới bằng đúng $1$!
4. **Dự đoán cuối cùng sau $M$ vòng:**
   $$H(x) = \sum_{m=1}^M \alpha_m y_m(x), \qquad Y_M(x) = \text{sign}\big(H(x)\big) \in \{-1, +1\}$$`,
        miniExample: String.raw`Có $N = 4$ mẫu, $w^{(1)} = (0.25, 0.25, 0.25, 0.25)$. Vòng 1 chỉ sai duy nhất **mẫu 1**:
- $\epsilon_1 = 0.25 \implies \alpha_1 = \ln\!\left(\frac{0.75}{0.25}\right) = \ln(3) \approx \mathbf{1.0986}$, và $e^{\alpha_1} = \mathbf{3}$.
- Trước chuẩn hóa: mẫu 1 nhân $3 \to 0.75$; 3 mẫu đúng giữ nguyên $0.25 \implies (0.75, 0.25, 0.25, 0.25)$, tổng $Z_1 = 1.50$.
- Chia cho $1.50 \implies w^{(2)} = \mathbf{(0.50,\; \frac{1}{6},\; \frac{1}{6},\; \frac{1}{6})}$! (Kiểm tra nhanh: mẫu sai đúng bằng **$0.50$**, 3 mẫu đúng cộng lại $= \frac{3}{6} = \mathbf{0.50}$ ✓!).`,
        formulas: [
          {
            label: 'Bộ 4 công thức AdaBoost (Quy ước Bishop / HCMUT)',
            latex: String.raw`\epsilon_m = \sum_{\text{sai}} w_n^{(m)}, \quad \alpha_m = \ln\frac{1-\epsilon_m}{\epsilon_m}, \quad \tilde{w}_n^{(m+1)} = w_n^{(m)} e^{\alpha_m I(\text{sai})}, \quad Y_M(x) = \text{sign}\!\left(\sum_{m=1}^M \alpha_m y_m(x)\right)`,
            meaning: String.raw`Nhớ mẹo: $e^{\alpha_m} = \frac{1-\epsilon_m}{\epsilon_m}$ và hệ số chuẩn hóa luôn là $Z_m = 2(1-\epsilon_m)$!`,
          },
        ],
        examSummary: String.raw`4 bước lặp AdaBoost: tính $\epsilon_m$ (tổng trọng số mẫu sai) $\to$ tính $\alpha_m = \ln\frac{1-\epsilon_m}{\epsilon_m}$ $\to$ nhân mẫu sai với $\frac{1-\epsilon_m}{\epsilon_m}$ rồi **chuẩn hóa** $\to$ dự đoán $\text{sign}(\sum \alpha_m y_m(x))$.`,
      },
      {
        id: 'fe-ada-t2',
        title: '2. Hai Quy ước Công thức, Mẹo kiểm tra 50/50 & Tại sao AdaBoost sợ Nhiễu?',
        intuition: String.raw`Khi đọc sách hoặc tìm trên mạng, bạn sẽ thấy có **2 bộ công thức AdaBoost hơi khác nhau hệ số $\frac{1}{2}$** — đừng hoang mang! Cả hai đều cho ra **vector trọng số chuẩn hóa $w^{(m+1)}$ GIỐNG HỆT NHAU $100\%$** và **dự đoán $Y_M(x)$ GIỐNG HỆT NHAU $100\%$**!
Còn lý do AdaBoost **sợ dữ liệu nhiễu (outliers)** cũng rất đời thường: nếu trong đề ôn có 1 câu in sai đáp án (nhiễu nhãn), bạn cứ khoanh đỏ mãi câu đó to đùng lên qua từng vòng, cuối cùng quên hết kiến thức đúng chỉ để học thuộc mỗi câu in sai đó!`,
        content: String.raw`### So sánh 2 quy ước công thức (Kiểm tra đề cho quy ước nào thì dùng quy ước đó!)
| Bước | Quy ước **Bishop PRML / HCMUT (*Ensemble_HW.pdf*)** | Quy ước **Freund & Schapire (1997)** |
| :--- | :--- | :--- |
| **$\alpha_m$** | $\alpha_m = \ln\!\left(\dfrac{1-\epsilon_m}{\epsilon_m}\right)$ | $\alpha_m^{\text{FS}} = \dfrac{1}{2}\ln\!\left(\dfrac{1-\epsilon_m}{\epsilon_m}\right) = \dfrac{1}{2}\alpha_m$ |
| **Cập nhật mẫu đúng** | Nhân với $1$ (giữ nguyên) | Nhân với $e^{-\alpha_m^{\text{FS}}} = \sqrt{\frac{\epsilon_m}{1-\epsilon_m}}$ (giảm xuống) |
| **Cập nhật mẫu sai** | Nhân với $e^{\alpha_m} = \dfrac{1-\epsilon_m}{\epsilon_m}$ (tăng mạnh) | Nhân với $e^{+\alpha_m^{\text{FS}}} = \sqrt{\frac{1-\epsilon_m}{\epsilon_m}}$ (tăng lên) |
| **Tỷ số Sai / Đúng** | $\dfrac{1-\epsilon_m}{\epsilon_m}$ | $\dfrac{\sqrt{(1-\epsilon_m)/\epsilon_m}}{\sqrt{\epsilon_m/(1-\epsilon_m)}} = \dfrac{1-\epsilon_m}{\epsilon_m}$ (**Y HỆT NHAU!**) |

### 3 Tính chất lý thuyết hay hỏi nhất ở ý b), c), d)
1. **Mẹo tự kiểm tra bài làm — Quy luật cân bằng 50/50:**
   Sau khi cập nhật & chuẩn hóa ở bất kỳ vòng nào ($0 < \epsilon_m < 1$), **tổng trọng số mới của nhóm bị sai luôn bằng ĐÚNG $0.5$**, và nhóm đoán đúng cũng bằng **$0.5$**!
   - *Hệ quả thông minh:* Nếu đem bộ phân loại cũ $y_m$ chấm lại trên trọng số mới $w^{(m+1)}$, lỗi của nó biến thành đúng $0.5$ (vô ích!), ép vòng $m+1$ phải tìm ra một bộ phân loại **mới hoàn toàn**!
2. **Trường hợp biên $\epsilon_m = 0.5$ và $\epsilon_m > 0.5$:**
   - $\epsilon_m = 0.5 \implies \alpha_m = 0$, trọng số không đổi $\implies$ dừng sớm hoặc đổi weak learner.
   - $\epsilon_m > 0.5 \implies \alpha_m < 0$: chỉ cần **đảo ngược nhãn** $-y_m(x)$ thì lỗi thành $1 - \epsilon_m < 0.5$ (vd đoán sai $80\%$ thì đảo ngược thành đoán đúng $80\%$!).
3. **Giảm Bias mạnh nhưng nhạy với nhiễu nhãn (Exponential Loss):**
   - AdaBoost tương đương tối thiểu hóa **Exponential Loss** $\sum_n \exp(-t_n H(x_n))$. Các điểm nhiễu nhãn (outliers) liên tục bị sai sẽ có trọng số phình to theo hàm mũ, kéo méo biên quyết định $\implies$ dễ overfit khi dữ liệu nhiều nhiễu nhãn (trái ngược Bagging/Random Forest rất bền trước nhiễu).`,
        examSummary: String.raw`3 mẹo ăn điểm lý thuyết AdaBoost: (1) Hai quy ước Bishop & Freund–Schapire cho cùng $w^{(m+1)}$ và cùng dấu $Y_M$; (2) Sau chuẩn hóa tổng nhóm sai $= 0.5$ (dùng để kiểm tra bài làm ngay trong phòng thi!); (3) AdaBoost giảm Bias tốt nhưng nhạy cảm nhiễu nhãn vì tối thiểu Exponential Loss.`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-ada-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Trình bày tư tưởng cốt lõi của thuật toán **AdaBoost (Adaptive Boosting)**, vai trò của **Weak Learner** (vd Decision Stump) và viết đầy đủ các bước toán học ở vòng lặp $m$.`,
        modelAnswer: String.raw`- **Tư tưởng cốt lõi:** Huấn luyện **tuần tự** một chuỗi các bộ phân loại yếu (*Weak Learners* — chỉ cần có lỗi $\epsilon_m < 0.5$, vd Decision Stump 1 tầng). Sau mỗi vòng $m$, **tăng trọng số của các mẫu bị phân loại sai** và giảm tương đối trọng số các mẫu đúng để vòng $m+1$ buộc phải tập trung sửa các mẫu khó; cuối cùng kết hợp mọi bộ phân loại bằng tổng có trọng số $\alpha_m$.
- **Các công thức chính ở vòng $m$ (quy ước Bishop / *Ensemble_HW.pdf*):**
  1. Khởi tạo $w_n^{(1)} = 1/N$.
  2. Lỗi có trọng số: $\epsilon_m = \sum_{n=1}^N w_n^{(m)} I(y_m(x_n) \neq t_n)$.
  3. Trọng số mô hình: $\alpha_m = \ln\!\left(\dfrac{1-\epsilon_m}{\epsilon_m}\right)$.
  4. Cập nhật & chuẩn hóa: $\tilde{w}_n^{(m+1)} = w_n^{(m)}\exp\big(\alpha_m I(y_m(x_n)\neq t_n)\big)$, $\;w_n^{(m+1)} = \tilde{w}_n^{(m+1)} / \sum_j \tilde{w}_j^{(m+1)}$.
  5. Dự đoán cuối cùng: $Y_M(x) = \text{sign}\!\left(\sum_{m=1}^M \alpha_m y_m(x)\right)$.`,
      },
      {
        id: 'fe-ada-qa2',
        tag: 'Hay ra ý b)',
        question: String.raw`Phân tích ý nghĩa của hai trường hợp đặc biệt trong AdaBoost: **$\epsilon_m = 0.5$** và **$\epsilon_m > 0.5$** (vd $\epsilon_m = 0.8$). Tại sao không muốn $\epsilon_m = 0$ ở bộ phân loại quá phức tạp?`,
        modelAnswer: String.raw`- **Khi $\epsilon_m = 0.5$:** Bộ phân loại chỉ tốt ngang đoán ngẫu nhiên $\implies \alpha_m = \ln(1) = 0$ (vô hiệu hóa tiếng nói) và trọng số mẫu giữ nguyên $w^{(m+1)} = w^{(m)}$ $\implies$ thuật toán không học thêm được gì, cần dừng hoặc đổi weak learner.
- **Khi $\epsilon_m > 0.5$:** Bộ phân loại đoán ngược có hệ thống $\implies \alpha_m < 0$; chỉ cần **đảo dấu dự đoán** $-y_m(x)$ sẽ biến thành bộ phân loại tốt với lỗi $1 - \epsilon_m < 0.5$!
- **Khi $\epsilon_m = 0$:** $\alpha_m \to +\infty$ (chia cho $0$); nếu dùng cây quá sâu fit $100\%$ ngay vòng 1 thì AdaBoost mất tác dụng kết hợp tuần tự và dễ overfit (vì vậy AdaBoost luôn dùng **weak learner** có bias cao).`,
      },
      {
        id: 'fe-ada-qa3',
        tag: 'Chứng minh',
        question: String.raw`Giải thích vì sao sau khi cập nhật & chuẩn hóa trọng số ở vòng $m$, tổng trọng số của nhóm mẫu sai luôn bằng **$0.5$** và điều này có ý nghĩa gì đối với vòng lặp $m + 1$?`,
        modelAnswer: String.raw`- Nhóm mẫu sai có tổng trọng số cũ là $\epsilon_m$, nhân hệ số $e^{\alpha_m} = \frac{1-\epsilon_m}{\epsilon_m}$ cho tổng chưa chuẩn hóa bằng $1 - \epsilon_m$.
- Nhóm mẫu đúng có tổng cũ $1 - \epsilon_m$, nhân $1$ vẫn bằng $1 - \epsilon_m$.
- Sau khi chia tổng $2(1-\epsilon_m)$, mỗi nhóm chiếm đúng **$\frac{1}{2} = 0.5$**!
- **Ý nghĩa cho vòng $m + 1$:** Nếu ta chấm lại chính bộ phân loại $y_m$ cũ trên bộ trọng số mới $w^{(m+1)}$, lỗi có trọng số của nó sẽ là **đúng $0.5$** (vô ích!), nhờ đó ép buộc vòng $m+1$ phải chọn một bộ phân loại **khác và bổ trợ** cho $y_m$!`,
      },
      {
        id: 'fe-ada-qa4',
        tag: 'So sánh',
        question: String.raw`So sánh hai quy ước công thức AdaBoost phổ biến (**Bishop PRML / *Ensemble_HW.pdf*** vs **Freund & Schapire**). Chúng có cho cùng kết quả phân lớp không?`,
        modelAnswer: String.raw`- **Bishop PRML:** $\alpha_m = \ln\frac{1-\epsilon_m}{\epsilon_m}$, chỉ nhân mẫu sai với $e^{\alpha_m} = \frac{1-\epsilon_m}{\epsilon_m}$ (mẫu đúng giữ nguyên $\times 1$).
- **Freund & Schapire:** $\alpha_m^{\text{FS}} = \frac{1}{2}\ln\frac{1-\epsilon_m}{\epsilon_m}$, nhân mẫu sai với $e^{+\alpha_m^{\text{FS}}}$ và nhân mẫu đúng với $e^{-\alpha_m^{\text{FS}}}$.
- **Tính tương đương:** Tỷ số trọng số giữa mẫu sai và mẫu đúng ở cả hai quy ước đều bằng đúng $\frac{1-\epsilon_m}{\epsilon_m}$, nên sau khi chuẩn hóa $\sum w_n^{(m+1)} = 1$, hai quy ước cho **vector trọng số giống nhau tuyệt đối**! Đồng thời $\alpha_m = 2\alpha_m^{\text{FS}}$ nên dấu $\text{sign}(\sum \alpha_m y_m(x))$ hoàn toàn đồng nhất!`,
      },
      {
        id: 'fe-ada-qa5',
        tag: 'Hay ra ý b)',
        question: String.raw`Nêu ưu điểm lớn nhất và nhược điểm lớn nhất của **AdaBoost** khi so sánh với **Bagging / Random Forest**. Tại sao AdaBoost lại nhạy cảm với nhiễu nhãn (label noise)?`,
        modelAnswer: String.raw`- **Ưu điểm:** Giảm **Bias** rất mạnh, kết hợp được các bộ học cực đơn giản (Decision Stump) thành ranh giới phi tuyến có độ chính xác cao, ít siêu tham số cần tinh chỉnh (chủ yếu là số vòng $M$).
- **Nhược điểm:** (1) Huấn luyện **tuần tự** nên khó song song hóa như Bagging; (2) **Rất nhạy cảm với nhiễu nhãn và outliers**.
- **Nguyên nhân nhạy cảm nhiễu:** Về bản chất toán học, AdaBoost tối thiểu hóa **Exponential Loss** $\sum \exp(-t_n H(x_n))$. Một mẫu bị gán sai nhãn liên tục bị phân lớp sai sẽ bị tăng trọng số theo hàm mũ qua các vòng, kéo toàn bộ các bộ học yếu sau tập trung chạy theo điểm nhiễu gây overfitting.`,
      },
    ],
    subTypes: [
      {
        id: 'fe-ada-st0',
        code: 'Dạng 9.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết AdaBoost → Ý c, d Cập nhật trọng số & Dự đoán',
        description:
          'Cấu trúc chuẩn 4 ý: a, b trình bày thuật toán, trường hợp biên ε ≥ 0.5 & độ nhạy nhiễu; c chạy tay vòng 1 cập nhật trọng số; d tổng hợp dự đoán cuối cùng Y_3(x*).',
        methodSteps: [
          String.raw`Ý a), b): Viết đủ 4 công thức AdaBoost ($\epsilon_m, \alpha_m, w_n^{(m+1)}, Y_M$), giải thích $\epsilon_m = 0.5, > 0.5$ và Exponential Loss.`,
          String.raw`Ý c), d): Tính $\epsilon_1, \alpha_1$, dùng $e^{\alpha_1} = \frac{1-\epsilon_1}{\epsilon_1}$ tính chính xác $w^{(2)}$ (kiểm tra mẫu sai $= 0.5$), rồi tính $H(x^*) = \sum \alpha_m y_m(x^*)$.`,
        ],
        exercises: [
          {
            id: 'fe-ada-ex4',
            code: 'ADA-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết AdaBoost & Nhiễu → c Cập nhật Vòng 1, d Dự đoán Cuối)',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Ý a,b Lý thuyết', 'AdaBoost', 'Weight Update', 'Final Prediction'],
            statement: String.raw`Xét thuật toán **AdaBoost** cho bài toán phân lớp nhị phân ($t_n \in \{-1, +1\}$) theo quy ước *Ensemble_HW.pdf* (Bishop PRML).
Trong các ý tính toán c) và d):
- **Cho ý c):** Tập huấn luyện gồm $N = 4$ mẫu với trọng số ban đầu đều $w_n^{(1)} = 0.25$. Ở vòng 1, bộ phân loại yếu $y_1$ dự đoán đúng mẫu $1, 3, 4$ và **sai duy nhất mẫu 2**.
- **Cho ý d):** Sau 3 vòng AdaBoost ta thu được $\alpha_1 = 1.2,\; \alpha_2 = 0.7,\; \alpha_3 = 0.4$. Trên mẫu kiểm tra $x^*$, các dự đoán tương ứng là $y_1(x^*) = +1,\; y_2(x^*) = -1,\; y_3(x^*) = -1$.`,
            parts: [
              {
                id: 'fe-ada-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Trình bày tư tưởng cốt lõi của thuật toán **AdaBoost**, khái niệm **Weak Learner** và viết đầy đủ các công thức tại vòng lặp $m$ ($\epsilon_m,\; \alpha_m,\; w_n^{(m+1)}$ và hàm dự đoán cuối cùng $Y_M(x)$).`,
                checkType: 'self_check',
                hint: String.raw`Nêu huấn luyện tuần tự tăng trọng số mẫu sai + bộ 4 công thức chuẩn Bishop / *Ensemble_HW.pdf*.`,
                solution: String.raw`- **Tư tưởng:** AdaBoost huấn luyện **tuần tự** các bộ phân loại yếu (*Weak Learners* — như Decision Stump chỉ cần tốt hơn đoán mò, tức $\epsilon_m < 0.5$). Sau mỗi vòng, tăng trọng số các mẫu bị sai để bộ học sau tập trung sửa lỗi, cuối cùng bỏ phiếu có trọng số $\alpha_m$.
- **Bộ công thức vòng $m$ (khởi tạo $w_n^{(1)} = 1/N$):**
  1. Lỗi có trọng số: $\epsilon_m = \sum_{n=1}^N w_n^{(m)} I(y_m(x_n) \neq t_n)$.
  2. Trọng số phiếu bầu: $\alpha_m = \ln\!\left(\dfrac{1-\epsilon_m}{\epsilon_m}\right)$.
  3. Cập nhật & chuẩn hóa: $\tilde{w}_n^{(m+1)} = w_n^{(m)} \exp\big(\alpha_m I(y_m(x_n)\neq t_n)\big)$, $\;w_n^{(m+1)} = \dfrac{\tilde{w}_n^{(m+1)}}{\sum_j \tilde{w}_j^{(m+1)}}$.
  4. Dự đoán cuối cùng: $H(x) = \sum_{m=1}^M \alpha_m y_m(x)$, $\quad Y_M(x) = \text{sign}\big(H(x)\big)$.`,
              },
              {
                id: 'fe-ada-ex4-b',
                label: 'b)',
                kind: 'theory',
                prompt: String.raw`Giải thích ý nghĩa khi $\epsilon_m = 0.5$ và cách xử lý khi $\epsilon_m > 0.5$. Phân tích vì sao AdaBoost giảm Bias mạnh nhưng lại **nhạy cảm với nhiễu nhãn (outliers)** hơn Bagging/Random Forest.`,
                checkType: 'self_check',
                hint: String.raw`$\epsilon=0.5 \implies \alpha=0$; $\epsilon > 0.5 \implies$ đảo dấu $-y_m(x)$; Exponential Loss thổi phồng trọng số điểm nhiễu.`,
                solution: String.raw`1. **Trường hợp biên:**
   - Khi $\epsilon_m = 0.5$: $\alpha_m = \ln(1) = 0$ (bộ học bị vô hiệu hóa, trọng số $w$ không đổi $\implies$ dừng hoặc chọn weak learner khác).
   - Khi $\epsilon_m > 0.5$: đảo ngược dự đoán thành $-y_m(x)$ sẽ cho lỗi mới $1 - \epsilon_m < 0.5$ và trọng số dương!
2. **Độ nhạy với nhiễu nhãn:** AdaBoost tối thiểu hóa **Exponential Loss** $\sum_n \exp(-t_n H(x_n))$. Điểm bị gán sai nhãn liên tục bị dự đoán sai sẽ bị **tăng trọng số theo hàm mũ**, khiến các bộ học yếu sau bị kéo lệch chạy theo điểm nhiễu (overfitting). Ngược lại Bagging/Random Forest không bao giờ tăng trọng số điểm nhiễu nên ổn định hơn nhiều.`,
              },
              {
                id: 'fe-ada-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Với dữ liệu ở ý c) ($N=4$, sai duy nhất mẫu 2 ở vòng 1), tính $\epsilon_1$, $\alpha_1$ và vector trọng số chuẩn hóa $w^{(2)}$.`,
                checkType: 'number',
                expectedValue: 1.0986,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị α_1 (vd: 1.0986)',
                hint: String.raw`$\epsilon_1 = 0.25 \implies \alpha_1 = \ln\frac{0.75}{0.25} = \ln 3$; hệ số nhân mẫu sai là $e^{\alpha_1} = 3$.`,
                solution: String.raw`- Lỗi có trọng số vòng 1 (chỉ sai mẫu 2): $\epsilon_1 = w_2^{(1)} = \mathbf{0.25}$.
- Trọng số mô hình $y_1$:
  $$\alpha_1 = \ln\!\left(\frac{1 - 0.25}{0.25}\right) = \ln(3) \approx \mathbf{1.0986}, \qquad e^{\alpha_1} = 3$$
- Cập nhật trước chuẩn hóa:
  - Mẫu $1, 3, 4$ (đúng): $0.25 \times 1 = 0.25$
  - Mẫu $2$ (sai): $0.25 \times 3 = 0.75$
  - Tổng chuẩn hóa: $Z_1 = 0.25 + 0.75 + 0.25 + 0.25 = 1.50$.
- Vector trọng số chuẩn hóa cho vòng 2:
  $$w^{(2)} = \left(\frac{1}{6},\; \frac{1}{2},\; \frac{1}{6},\; \frac{1}{6}\right) \approx \mathbf{(0.1667,\; 0.5000,\; 0.1667,\; 0.1667)}$$`,
              },
              {
                id: 'fe-ada-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Với dữ liệu ở ý d), tính tổng có trọng số $H(x^*) = \sum_{m=1}^3 \alpha_m y_m(x^*)$ và kết luận lớp dự đoán $Y_3(x^*)$.`,
                checkType: 'number',
                expectedValue: 0.1,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị H(x*) (vd: 0.1)',
                hint: String.raw`Tính $1.2(+1) + 0.7(-1) + 0.4(-1)$.`,
                solution: String.raw`$$H(x^*) = (1.2)(+1) + (0.7)(-1) + (0.4)(-1) = 1.2 - 0.7 - 0.4 = \mathbf{+0.1}$$
**Kết luận dự đoán:** $Y_3(x^*) = \text{sign}(+0.1) = \mathbf{+1}$.
*(Nhận xét thú vị: Dù 2/3 bộ bỏ phiếu $-1$, nhưng bộ $y_1$ có độ chính xác rất cao nên mang trọng số $\alpha_1 = 1.2$ áp đảo tổng $0.7 + 0.4 = 1.1$ của hai bộ còn lại!)*`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-ada-st1',
        code: 'Dạng 9.1',
        title: 'Chạy Tay Nhiều Vòng Lặp AdaBoost & Chọn Decision Stump',
        description:
          'Thực hiện đầy đủ 2–3 vòng lặp tính ε_m, α_m, cập nhật & chuẩn hóa w^{(m+1)}, chọn Decision Stump tối ưu trên dữ liệu 1D và tính dự đoán cuối cùng Y_M(x).',
        methodSteps: [
          String.raw`Tính $\epsilon_m = \sum_{\text{sai}} w_n^{(m)}$ (chú ý tổng trọng số, không phải đếm số mẫu chia $N$!).`,
          String.raw`Tính $\alpha_m = \ln\frac{1-\epsilon_m}{\epsilon_m}$ và dùng $e^{\alpha_m} = \frac{1-\epsilon_m}{\epsilon_m}$ dạng phân số để tính $\tilde{w}_n^{(m+1)}$.`,
          String.raw`Chuẩn hóa $w_n^{(m+1)}$ (kiểm tra nhanh: tổng nhóm sai $= 0.5$ và tổng toàn bộ $= 1.0$), rồi tính $H(x) = \sum \alpha_m y_m(x)$.`,
        ],
        exercises: [
          {
            id: 'fe-ada-ex1',
            code: 'ADA-01',
            title: 'Chạy Tay 2 Vòng Lặp AdaBoost & Tổng hợp Dự đoán Cuối cùng',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['AdaBoost', 'Multi-Round', 'Weight Update', 'Final Prediction'],
            statement: String.raw`Xét bài toán phân lớp nhị phân gồm $N = 5$ mẫu huấn luyện với nhãn $t = (+1,\; +1,\; -1,\; -1,\; +1)$ và trọng số khởi tạo đều $w_n^{(1)} = 0.2$ ($n = 1, \dots, 5$). Áp dụng quy ước chuẩn *Ensemble_HW.pdf* (Bishop PRML):
$$\alpha_m = \ln\!\left(\frac{1 - \epsilon_m}{\epsilon_m}\right), \qquad \tilde{w}_n^{(m+1)} = w_n^{(m)} \exp\!\Big(\alpha_m I\big(y_m(x_n) \neq t_n\big)\Big)$$
- **Vòng 1 ($m=1$):** Bộ phân loại yếu $y_1$ dự đoán đúng mẫu $1, 2, 3, 4$ và **sai duy nhất mẫu 5**.
- **Vòng 2 ($m=2$):** Bộ phân loại yếu $y_2$ dự đoán đúng mẫu $1, 3, 5$ và **sai mẫu 2 và mẫu 4**.`,
            parts: [
              {
                id: 'fe-ada-ex1-a',
                label: 'a)',
                prompt: String.raw`Tính lỗi có trọng số $\epsilon_1$ và trọng số phiếu bầu $\alpha_1$ của bộ phân loại $y_1$ ở vòng 1.`,
                checkType: 'number',
                expectedValue: 1.3863,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị α_1 (vd: 1.3863)',
                hint: String.raw`Chỉ mẫu 5 sai với $w_5^{(1)} = 0.2 \implies \epsilon_1 = 0.2$, rồi $\alpha_1 = \ln\frac{0.8}{0.2} = \ln 4$.`,
                solution: String.raw`- Lỗi có trọng số ở vòng 1 (chỉ sai mẫu 5):
  $$\epsilon_1 = w_5^{(1)} = \mathbf{0.2}$$
- Trọng số mô hình $y_1$:
  $$\alpha_1 = \ln\!\left(\frac{1 - 0.2}{0.2}\right) = \ln(4) \approx \mathbf{1.3863}$$`,
              },
              {
                id: 'fe-ada-ex1-b',
                label: 'b)',
                prompt: String.raw`Cập nhật và chuẩn hóa đầy đủ vector trọng số $w^{(2)} = (w_1^{(2)}, \dots, w_5^{(2)})$ cho vòng 2. Kiểm chứng tổng trọng số nhóm mẫu sai vòng 1 bằng $0.5$.`,
                checkType: 'number',
                expectedValue: 0.125,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập trọng số mới w_1^(2) của mẫu 1 (vd: 0.125)',
                hint: String.raw`Hệ số nhân cho mẫu sai là $e^{\alpha_1} = 4$: mẫu 5 tăng thành $0.2 \times 4 = 0.8$; 4 mẫu đúng giữ $0.2$; tổng $= 1.6$.`,
                solution: String.raw`Ta có $e^{\alpha_1} = e^{\ln 4} = 4$:
- **Trước chuẩn hóa:**
  - Mẫu đúng ($1, 2, 3, 4$): $\tilde{w}_n^{(2)} = 0.2 \times 1 = 0.2$
  - Mẫu sai ($5$): $\tilde{w}_5^{(2)} = 0.2 \times 4 = 0.8$
  - Tổng chuẩn hóa: $Z_1 = 4(0.2) + 0.8 = 1.6$ (khớp $2(1 - \epsilon_1) = 2(0.8) = 1.6$ ✓).

- **Sau chuẩn hóa:**
  - $w_1^{(2)} = w_2^{(2)} = w_3^{(2)} = w_4^{(2)} = \dfrac{0.2}{1.6} = \mathbf{0.125} = \dfrac{1}{8}$
  - $w_5^{(2)} = \dfrac{0.8}{1.6} = \mathbf{0.500} = \dfrac{1}{2}$

**Kiểm chứng:** Trọng số nhóm sai (mẫu 5) đúng bằng **$0.5$**, tổng 4 mẫu đúng $= 4 \times 0.125 = \mathbf{0.5}$ ✓!`,
              },
              {
                id: 'fe-ada-ex1-c',
                label: 'c)',
                prompt: String.raw`Dựa trên $w^{(2)}$, tính lỗi có trọng số $\epsilon_2$, trọng số $\alpha_2$ của $y_2$ ở vòng 2, và cập nhật chuẩn hóa vector trọng số $w^{(3)}$ sau vòng 2.`,
                checkType: 'number',
                expectedValue: 1.0986,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị α_2 (vd: 1.0986)',
                hint: String.raw`Mẫu 2 và mẫu 4 sai $\implies \epsilon_2 = w_2^{(2)} + w_4^{(2)} = 0.125 + 0.125 = 0.25$, nên $e^{\alpha_2} = 3$.`,
                solution: String.raw`1. **Lỗi có trọng số & $\alpha_2$ ở vòng 2 (sai mẫu 2 và 4):**
$$\epsilon_2 = w_2^{(2)} + w_4^{(2)} = 0.125 + 0.125 = \mathbf{0.25}$$
$$\alpha_2 = \ln\!\left(\frac{1 - 0.25}{0.25}\right) = \ln(3) \approx \mathbf{1.0986}$$

2. **Cập nhật & chuẩn hóa trọng số $w^{(3)}$ (với $e^{\alpha_2} = 3$):**
- Trước chuẩn hóa:
  - Mẫu $1, 3$ (đúng): $0.125$
  - Mẫu $5$ (đúng): $0.500$
  - Mẫu $2, 4$ (sai): $0.125 \times 3 = 0.375$
  - Tổng $Z_2 = 0.125 + 0.375 + 0.125 + 0.375 + 0.500 = 1.500$ ($= 2(1 - 0.25)$ ✓).
- Sau chuẩn hóa (chia cho $1.5 = 3/2$):
  $$w^{(3)} = \left(\frac{1}{12},\; \frac{1}{4},\; \frac{1}{12},\; \frac{1}{4},\; \frac{1}{3}\right) \approx \mathbf{(0.0833,\; 0.2500,\; 0.0833,\; 0.2500,\; 0.3333)}$$
  *(Kiểm chứng: tổng nhóm sai $w_2^{(3)} + w_4^{(3)} = 0.25 + 0.25 = 0.5$ ✓).*`,
              },
              {
                id: 'fe-ada-ex1-d',
                label: 'd)',
                prompt: String.raw`Giả sử sau vòng 3 ta có thêm $\alpha_3 = 0.6$. Với một điểm kiểm tra mới $x^*$, ba bộ phân loại yếu dự đoán lần lượt: $y_1(x^*) = -1,\; y_2(x^*) = +1,\; y_3(x^*) = +1$. Tính $H(x^*) = \sum_{m=1}^3 \alpha_m y_m(x^*)$ và kết luận lớp dự đoán $Y_3(x^*)$.`,
                checkType: 'number',
                expectedValue: 0.3123,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị tổng có trọng số H(x*) (vd: 0.3123)',
                hint: String.raw`Tính $\alpha_1(-1) + \alpha_2(+1) + 0.6(+1) = -\ln 4 + \ln 3 + 0.6$.`,
                solution: String.raw`Tính tổng phiếu bầu có trọng số:
$$\begin{aligned}
H(x^*) &= \alpha_1 y_1(x^*) + \alpha_2 y_2(x^*) + \alpha_3 y_3(x^*) \\
&= (1.38629)(-1) + (1.09861)(+1) + (0.6)(+1) \\
&= -1.38629 + 1.09861 + 0.60000 = \mathbf{+0.3123}
\end{aligned}$$

**Kết luận dự đoán cuối cùng:**
$$Y_3(x^*) = \text{sign}\big(H(x^*)\big) = \text{sign}(+0.3123) = \mathbf{+1}$$`,
              },
            ],
          },
          {
            id: 'fe-ada-ex2',
            code: 'ADA-02',
            title: 'AdaBoost với Decision Stump 1D: Biến 3 Bộ Học Yếu Thành Độ Chính Xác 100%',
            difficulty: 'hard',
            estimatedMinutes: 18,
            tags: ['Decision Stump', 'AdaBoost', 'Zero Training Error'],
            statement: String.raw`Cho 5 điểm dữ liệu 1 chiều không tách tuyến tính được bằng một ngưỡng đơn lẻ:

| Mẫu $n$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Tọa độ $x_n$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| Nhãn thực $t_n$ | $+1$ | $+1$ | $-1$ | $+1$ | $-1$ |

Các bộ phân loại yếu là các **Decision Stump** dạng $h(x) = +1$ nếu $x < \theta$ (hoặc $x > \theta$), ngược lại $-1$. Sử dụng quy ước Bishop ($\alpha_m = \ln\frac{1-\epsilon_m}{\epsilon_m}$), khởi tạo $w_n^{(1)} = 0.2$.`,
            parts: [
              {
                id: 'fe-ada-ex2-a',
                label: 'a)',
                prompt: String.raw`**Vòng 1:** Chọn Decision Stump $h_1(x) = +1$ nếu $x < 2.5$ (ngược lại $-1$). Xác định dự đoán của $h_1$ trên 5 mẫu, tính $\epsilon_1$, $\alpha_1$ và vector trọng số chuẩn hóa $w^{(2)}$.`,
                checkType: 'number',
                expectedValue: 0.5,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập trọng số mới w_4^(2) của mẫu bị sai x4 = 4 (vd: 0.5)',
                hint: String.raw`$h_1$ dự đoán $(+1, +1, -1, -1, -1) \implies$ chỉ sai duy nhất mẫu $4$ ($x_4 = 4, t_4 = +1$).`,
                solution: String.raw`- Dự đoán của $h_1(x)$ ($x < 2.5 \Rightarrow +1$): $(+1,\; +1,\; -1,\; -1,\; -1)$.
- So với nhãn thực $(+1, +1, -1, +1, -1)$: **chỉ sai mẫu 4** ($x_4 = 4$).
- $\epsilon_1 = 0.2$, $\;\alpha_1 = \ln\frac{0.8}{0.2} = \ln 4 \approx \mathbf{1.3863}$, $\;e^{\alpha_1} = 4$.
- Cập nhật & chuẩn hóa ($Z_1 = 1.6$):
  $$w^{(2)} = (0.125,\; 0.125,\; 0.125,\; \mathbf{0.500},\; 0.125)$$`,
              },
              {
                id: 'fe-ada-ex2-b',
                label: 'b)',
                prompt: String.raw`**Vòng 2:** So sánh hai stump ứng viên: $g_A(x) = +1 \text{ nếu } x < 4.5$ và $g_B(x) = +1 \text{ nếu } x > 3.5$. Chọn stump tốt hơn làm $h_2$, tính $\epsilon_2$, $\alpha_2$ và vector trọng số chuẩn hóa $w^{(3)}$.`,
                checkType: 'number',
                expectedValue: 1.9459,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị α_2 của stump tối ưu (vd: 1.9459)',
                hint: String.raw`$g_A$ chỉ sai mẫu 3 (trọng số $0.125$), còn $g_B$ sai mẫu 1, 2, 5 (trọng số $0.375$).`,
                solution: String.raw`1. **So sánh lỗi có trọng số trên $w^{(2)}$:**
- $g_A$ ($x < 4.5 \Rightarrow +1$): dự đoán $(+1, +1, +1, +1, -1) \implies$ chỉ sai mẫu 3: $\epsilon(g_A) = w_3^{(2)} = \mathbf{0.125} = \frac{1}{8}$.
- $g_B$ ($x > 3.5 \Rightarrow +1$): dự đoán $(-1, -1, -1, +1, +1) \implies$ sai mẫu $1, 2, 5$: $\epsilon(g_B) = 0.125 \times 3 = 0.375$.
$\implies$ Chọn **$h_2 = g_A$** ($x < 4.5 \Rightarrow +1$).

2. **Tính $\alpha_2$ và cập nhật $w^{(3)}$:**
$$\alpha_2 = \ln\!\left(\frac{1 - 1/8}{1/8}\right) = \ln(7) \approx \mathbf{1.9459}, \qquad e^{\alpha_2} = 7$$
- Trước chuẩn hóa: mẫu 3 tăng thành $\frac{1}{8}\times 7 = \frac{7}{8}$; các mẫu đúng giữ $(\frac{1}{8}, \frac{1}{8}, \frac{1}{2}, \frac{1}{8})$; tổng $Z_2 = \frac{7}{8} + \frac{7}{8} = \frac{7}{4}$.
- Sau chuẩn hóa (chia cho $7/4$):
  $$w^{(3)} = \left(\frac{1}{14},\; \frac{1}{14},\; \frac{1}{2},\; \frac{2}{7},\; \frac{1}{14}\right)$$`,
              },
              {
                id: 'fe-ada-ex2-c',
                label: 'c)',
                prompt: String.raw`**Vòng 3:** Chọn stump $h_3(x) = +1$ nếu $x > 3.5$ (ngược lại $-1$). Tính $\epsilon_3$ và $\alpha_3$ dựa trên $w^{(3)}$.`,
                checkType: 'number',
                expectedValue: 1.2993,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị α_3 (vd: 1.2993)',
                hint: String.raw`$h_3$ dự đoán $(-1, -1, -1, +1, +1) \implies$ sai mẫu $1, 2, 5$ có tổng trọng số $\frac{3}{14}$.`,
                solution: String.raw`- Dự đoán của $h_3$ ($x > 3.5 \Rightarrow +1$): $(-1,\; -1,\; -1,\; +1,\; +1)$.
- Đối chiếu nhãn thực $(+1, +1, -1, +1, -1)$: **đúng mẫu 3 (trọng số $1/2$) và mẫu 4 (trọng số $2/7$)**, sai mẫu $1, 2, 5$.
- Lỗi có trọng số vòng 3:
  $$\epsilon_3 = w_1^{(3)} + w_2^{(3)} + w_5^{(3)} = \frac{1}{14} + \frac{1}{14} + \frac{1}{14} = \frac{3}{14} \approx 0.2143$$
- Trọng số mô hình $h_3$:
  $$\alpha_3 = \ln\!\left(\frac{1 - 3/14}{3/14}\right) = \ln\!\left(\frac{11}{3}\right) \approx \mathbf{1.2993}$$`,
              },
              {
                id: 'fe-ada-ex2-d',
                label: 'd)',
                prompt: String.raw`Tính $H(x_n) = \alpha_1 h_1(x_n) + \alpha_2 h_2(x_n) + \alpha_3 h_3(x_n)$ cho **cả 5 mẫu huấn luyện** để chứng minh tổ hợp 3 Decision Stump đạt **độ chính xác $100\%$** (dù từng stump đơn lẻ đều không thể phân tách sạch dữ liệu)!`,
                checkType: 'number',
                expectedValue: -0.7397,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị H(x3) tại mẫu khó nhất x3 = 3 (vd: -0.7397)',
                hint: String.raw`Với $\alpha_1 \approx 1.3863,\; \alpha_2 \approx 1.9459,\; \alpha_3 \approx 1.2993$, kiểm tra đặc biệt tại $x_3 = 3$: $h_1=-1, h_2=+1, h_3=-1$.`,
                solution: String.raw`Với $\alpha_1 = 1.3863,\; \alpha_2 = 1.9459,\; \alpha_3 = 1.2993$:

| $x_n$ | $t_n$ | $(h_1, h_2, h_3)$ | $H(x_n) = \sum \alpha_m h_m(x_n)$ | $\text{sign}(H)$ | Kết quả |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $+1$ | $(+1, +1, -1)$ | $+1.3863 + 1.9459 - 1.2993 = +2.0329$ | $+1$ | Đúng ✓ |
| $2$ | $+1$ | $(+1, +1, -1)$ | $+2.0329$ | $+1$ | Đúng ✓ |
| $3$ | $-1$ | $(-1, +1, -1)$ | $-1.3863 + 1.9459 - 1.2993 = \mathbf{-0.7397}$ | $-1$ | Đúng ✓ |
| $4$ | $+1$ | $(-1, +1, +1)$ | $-1.3863 + 1.9459 + 1.2993 = +1.8589$ | $+1$ | Đúng ✓ |
| $5$ | $-1$ | $(-1, -1, +1)$ | $-1.3863 - 1.9459 + 1.2993 = -2.0329$ | $-1$ | Đúng ✓ |

**Kết luận:** Mỗi Decision Stump đơn lẻ là một bộ phân loại tuyến tính 1D yếu (luôn mắc ít nhất $20\%$ lỗi), nhưng tổ hợp AdaBoost của 3 stump đã tạo thành ranh giới phi tuyến đạt **$100\%$ độ chính xác (giảm Bias mạnh mẽ)**!`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-ada-st2',
        code: 'Dạng 9.2',
        title: 'Phân tích Lý thuyết, Trường hợp Biên, Tương đương 2 Quy ước & Độ nhạy Nhiễu',
        description:
          'Xử lý trường hợp biên ε = 0.5 / ε > 0.5, chứng minh sự tương đương tuyệt đối giữa quy ước Bishop và Freund–Schapire, chứng minh tổng trọng số mẫu sai mới = 0.5, và phân tích ảnh hưởng của nhiễu nhãn.',
        methodSteps: [
          String.raw`Thay $\epsilon = 0.5$ vào $\alpha = \ln\frac{1-\epsilon}{\epsilon} = 0$ để phân tích hiệu ứng vô hiệu hóa bộ học.`,
          String.raw`So sánh tỷ lệ trọng số giữa mẫu sai và mẫu đúng ở hai quy ước để chứng minh sau chuẩn hóa chúng đồng nhất.`,
          String.raw`Biến đổi tổng $\sum_{\text{sai}} \tilde{w}_n^{(m+1)}$ và $\sum_{\text{đúng}} \tilde{w}_n^{(m+1)}$ để chứng minh cùng bằng $1 - \epsilon_m$.`,
        ],
        exercises: [
          {
            id: 'fe-ada-ex3',
            code: 'ADA-03',
            title: 'Trường hợp Biên ε = 0.5, Chứng minh Tương đương 2 Quy ước & Tính chất 50/50',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['Edge Cases', 'Bishop vs Freund-Schapire', '50/50 Proof', 'Noise Sensitivity'],
            statement: String.raw`Xét bài toán AdaBoost trên $N = 4$ mẫu với trọng số ban đầu đều $w_n^{(1)} = 0.25$ ($n = 1, 2, 3, 4$).
- **Kịch bản A:** Bộ phân loại $y_1$ phân lớp sai 2 mẫu (mẫu 1 và mẫu 3).
- **Kịch bản B:** Bộ phân loại $y_1'$ phân lớp sai đúng 1 mẫu (mẫu 1).`,
            parts: [
              {
                id: 'fe-ada-ex3-a',
                label: 'a)',
                prompt: String.raw`Trong **Kịch bản A** (sai 2/4 mẫu), tính $\epsilon_1, \alpha_1$ và $w^{(2)}$. Giải thích ý nghĩa khi $\epsilon_m = 0.5$ và cách xử lý nếu gặp bộ phân loại có $\epsilon_m = 0.8 > 0.5$.`,
                checkType: 'number',
                expectedValue: 0,
                tolerance: 0.001,
                unitOrFormatHint: 'Nhập giá trị α_1 trong Kịch bản A (số nguyên)',
                hint: String.raw`$\epsilon_1 = 0.25 + 0.25 = 0.5 \implies \alpha_1 = \ln(1) = 0$.`,
                solution: String.raw`1. **Tính toán Kịch bản A:**
- $\epsilon_1 = w_1^{(1)} + w_3^{(1)} = 0.25 + 0.25 = 0.5$.
- $\alpha_1 = \ln\!\left(\frac{1 - 0.5}{0.5}\right) = \ln(1) = \mathbf{0}$.
- Trọng số cập nhật: $\tilde{w}_n^{(2)} = 0.25 \cdot e^0 = 0.25 \implies w^{(2)} = (0.25, 0.25, 0.25, 0.25)$ (hoàn toàn không đổi!).

2. **Ý nghĩa & Cách xử lý khi $\epsilon_m > 0.5$:**
- Khi $\epsilon_m = 0.5$, bộ phân loại không tốt hơn tung đồng xu ngẫu nhiên, nên AdaBoost gán $\alpha_m = 0$ (không cho quyền bỏ phiếu) và thuật toán dừng hoặc tìm weak learner khác.
- Khi $\epsilon_m = 0.8 > 0.5$, bộ phân loại đoán ngược có hệ thống! Ta chỉ cần **đảo ngược nhãn dự đoán** $\tilde{y}_m(x) = -y_m(x)$ để thu được lỗi mới $\tilde{\epsilon}_m = 1 - 0.8 = 0.2 < 0.5$ (hoặc giữ nguyên $\alpha_m = \ln\frac{0.2}{0.8} = -\ln 4 < 0$ trong tổng $\alpha_m y_m(x)$, cũng tương đương việc đảo dấu!).`,
              },
              {
                id: 'fe-ada-ex3-b',
                label: 'b)',
                prompt: String.raw`Trong **Kịch bản B** (chỉ sai mẫu 1), tính $\alpha_1'$ và vector trọng số chuẩn hóa $w^{(2)}$ theo **cả hai quy ước**: (i) Bishop ($\alpha = \ln\frac{1-\epsilon}{\epsilon}$) và (ii) Freund–Schapire ($\alpha_{\text{FS}} = \frac{1}{2}\ln\frac{1-\epsilon}{\epsilon}$). Chứng minh chúng cho kết quả trọng số giống hệt nhau!`,
                checkType: 'number',
                expectedValue: 0.5,
                tolerance: 0.002,
                unitOrFormatHint: 'Nhập trọng số chuẩn hóa w_1^(2) của mẫu 1 sau Kịch bản B (vd: 0.5)',
                hint: String.raw`$\epsilon_1' = 0.25$; với Bishop nhân mẫu 1 với $3$, các mẫu khác với $1$; với FS nhân mẫu 1 với $\sqrt{3}$, các mẫu khác với $1/\sqrt{3}$.`,
                solution: String.raw`Ta có $\epsilon_1' = 0.25 \implies \dfrac{1 - \epsilon_1'}{\epsilon_1'} = 3$.

1. **Theo quy ước Bishop / *Ensemble_HW.pdf*:**
   - $\alpha_1' = \ln(3) \approx 1.0986$, $\;e^{\alpha_1'} = 3$.
   - Chưa chuẩn hóa: $(0.25 \times 3,\; 0.25,\; 0.25,\; 0.25) = (0.75,\; 0.25,\; 0.25,\; 0.25)$, tổng $= 1.50$.
   - Chuẩn hóa: $w^{(2)} = \mathbf{(0.5,\; \frac{1}{6},\; \frac{1}{6},\; \frac{1}{6})}$.

2. **Theo quy ước Freund–Schapire:**
   - $\alpha_{\text{FS}} = \frac{1}{2}\ln(3) \approx 0.5493$, $\;e^{+\alpha_{\text{FS}}} = \sqrt{3}$, $\;e^{-\alpha_{\text{FS}}} = \frac{1}{\sqrt{3}}$.
   - Chưa chuẩn hóa: $\left(0.25\sqrt{3},\; \frac{0.25}{\sqrt{3}},\; \frac{0.25}{\sqrt{3}},\; \frac{0.25}{\sqrt{3}}\right) = \frac{0.25}{\sqrt{3}}(3,\; 1,\; 1,\; 1)$, tổng $= \frac{1.5}{\sqrt{3}}$.
   - Chuẩn hóa (rút gọn $\frac{1}{\sqrt{3}}$): $w^{(2)} = \mathbf{(0.5,\; \frac{1}{6},\; \frac{1}{6},\; \frac{1}{6})}$!

**Kết luận:** Cả hai quy ước đều giữ đúng tỷ lệ giữa mẫu sai và mẫu đúng bằng $\frac{1-\epsilon}{\epsilon} = 3$, nên **vector trọng số chuẩn hóa $w^{(2)}$ giống nhau tuyệt đối** và dự đoán $\text{sign}(\sum \alpha_m y_m(x)) = \text{sign}(2\sum \alpha_{\text{FS},m} y_m(x))$ hoàn toàn đồng nhất!`,
              },
              {
                id: 'fe-ada-ex3-c',
                label: 'c)',
                prompt: String.raw`Chứng minh tổng quát rằng với mọi $0 < \epsilon_m < 1$, sau mỗi bước cập nhật và chuẩn hóa của AdaBoost, tổng trọng số mới của tập mẫu sai luôn bằng đúng $\frac{1}{2}$ (và tập mẫu đúng cũng bằng $\frac{1}{2}$).`,
                checkType: 'self_check',
                hint: String.raw`Tách tổng $\sum_{n=1}^N \tilde{w}_n^{(m+1)}$ thành tổng trên tập sai $E_m$ (tổng cũ $= \epsilon_m$) và tập đúng $C_m$ (tổng cũ $= 1-\epsilon_m$).`,
                solution: String.raw`Gọi $E_m = \{n : y_m(x_n) \neq t_n\}$ là tập mẫu sai và $C_m = \{n : y_m(x_n) = t_n\}$ là tập mẫu đúng ở vòng $m$. Theo định nghĩa:
$$\sum_{n \in E_m} w_n^{(m)} = \epsilon_m, \qquad \sum_{n \in C_m} w_n^{(m)} = 1 - \epsilon_m$$

Sau khi nhân hệ số cập nhật Bishop ($e^{\alpha_m} = \frac{1-\epsilon_m}{\epsilon_m}$ cho $E_m$, nhân $1$ cho $C_m$):
- Tổng chưa chuẩn hóa nhóm sai: $\sum_{n \in E_m} \tilde{w}_n^{(m+1)} = \frac{1-\epsilon_m}{\epsilon_m}\sum_{n\in E_m} w_n^{(m)} = \frac{1-\epsilon_m}{\epsilon_m}\cdot \epsilon_m = 1 - \epsilon_m$.
- Tổng chưa chuẩn hóa nhóm đúng: $\sum_{n \in C_m} \tilde{w}_n^{(m+1)} = 1 \cdot \sum_{n\in C_m} w_n^{(m)} = 1 - \epsilon_m$.
- Hệ số chuẩn hóa: $Z_m = (1 - \epsilon_m) + (1 - \epsilon_m) = 2(1 - \epsilon_m)$.

Suy ra sau khi chuẩn hóa:
$$\sum_{n \in E_m} w_n^{(m+1)} = \frac{1 - \epsilon_m}{2(1 - \epsilon_m)} = \mathbf{\frac{1}{2}}, \qquad \sum_{n \in C_m} w_n^{(m+1)} = \frac{1 - \epsilon_m}{2(1 - \epsilon_m)} = \mathbf{\frac{1}{2}} \quad \blacksquare$$`,
              },
              {
                id: 'fe-ada-ex3-d',
                label: 'd)',
                prompt: String.raw`Phân tích vì sao AdaBoost giảm Bias rất mạnh nhưng lại **nhạy cảm hơn nhiều với nhiễu nhãn (label noise / outliers)** so với Bagging và Random Forest.`,
                checkType: 'self_check',
                hint: String.raw`Liên hệ hàm mất mát Exponential Loss và cơ chế khuếch đại trọng số $e^{\alpha_m}$ lặp đi lặp lại qua nhiều vòng trên các điểm bị gán sai nhãn.`,
                solution: String.raw`1. **Lý do giảm Bias mạnh:** Mỗi vòng lặp AdaBoost buộc bộ phân loại yếu mới tập trung vào đúng vùng dữ liệu mà tổng hợp các vòng trước còn sai (cân bằng trọng số sai/đúng $50/50$), liên tục bẻ cong biên quyết định phi tuyến để giảm lỗi huấn luyện theo hàm mũ.

2. **Lý do nhạy cảm với nhiễu nhãn (Outliers) hơn Bagging / Random Forest:**
   - Một mẫu bị **gán sai nhãn (label noise)** nằm sâu giữa vùng của lớp đối diện sẽ liên tục bị các bộ phân loại yếu phân lớp sai qua nhiều vòng.
   - Cơ chế tăng trọng số theo hàm mũ (tương đương tối thiểu hóa **Exponential Loss** $\sum \exp(-t_n H(x_n))$) sẽ **thổi phồng trọng số của điểm nhiễu lên cực lớn**, buộc các vòng sau hy sinh độ chính xác trên dữ liệu sạch chỉ để cố uốn cong biên bao lấy điểm nhiễu đó $\implies$ gây overfitting!
   - Ngược lại, **Bagging / Random Forest** huấn luyện song song trên các tập bootstrap có trọng số đồng đều (một điểm nhiễu chỉ xuất hiện trung bình ở $63.2\%$ cây và không bao giờ bị khuếch đại trọng số), nên chịu nhiễu bền vững hơn rất nhiều.`,
              },
            ],
          },
        ],
      },
    ],
  },
];
