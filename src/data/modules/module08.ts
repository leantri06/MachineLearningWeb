import { CourseModule } from '../../types/course';

export const module08: CourseModule = {
  id: 'm08',
  number: 9,
  part: 'classical',
  title: 'Mô Hình Đồ Thị & Mô Hình Phân Biệt (BN, HMM, MaxEnt, CRF)',
  englishTitle: 'Graphical Models, HMM & Discriminative Models (MaxEnt, CRF)',
  subtitle:
    'Mạng Bayes, suy luận & đại số nhân tử (Factor Product, Variable Elimination), Mô hình Markov Ẩn (Forward, Viterbi, Backward & Baum–Welch), và cầu nối đối xứng sang mô hình phân biệt (MaxEnt & Linear-Chain CRF).',
  estimatedMinutes: 135,
  prerequisites: ['m00', 'm13', 'm04'],
  pdfResources: [
    {
      title: 'Slide 2026: Bayesian Network Introduction',
      filename: 'BayesNetIntroduction.pdf',
      type: 'slide',
      pageCount: 37,
    },
    {
      title: 'Slide 2026: Hidden Markov Models (HMM)',
      filename: 'HMM.pdf',
      type: 'slide',
      pageCount: 32,
    },
    {
      title: 'Slide gốc: Chapter 5 - Graphical Models',
      filename: 'Chapter 5 - Graphical Models.pdf',
      type: 'slide',
      pageCount: 65,
    },
    {
      title: 'Bài tập: Discriminative Models (HW)',
      filename: 'HW.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'sec-bn-nb-generative',
      title: 'Phần A: Mạng Bayes & Naive Bayes như Mô hình Sinh dữ liệu (Generative Graphical Models)',
      englishTerms: [
        'Bayesian Network',
        'Directed Acyclic Graph (DAG)',
        'Conditional Independence',
        'Factorization',
        'Generative Model',
        'Discriminative Model',
      ],
      slidePages: 'BayesNetIntroduction.pdf p.3–19 & Chapter 5 p.3–17',
      whyItMatters: String.raw`Nếu có $n$ biến nhị phân, bảng phân phối đồng thời đầy đủ $p(x_1, \dots, x_n)$ cần tới $2^n - 1$ tham số — bùng nổ theo hàm mũ khi $n$ lớn! **Mô hình đồ thị xác suất (Graphical Models)** mã hóa các **tính độc lập có điều kiện** bằng đồ thị, giúp phân rã phân phối đồng thời thành tích các thừa số cục bộ nhỏ gọn, dễ học và dễ suy diễn.`,
      intuition: String.raw`Hãy hình dung một cây phả hệ nhân quả: điểm thi của bạn ($D$) phụ thuộc trực tiếp vào mức độ ôn tập ($C$), còn việc bạn ôn tập ($C$) lại phụ thuộc vào độ khó đề ($A$) và sức khỏe ($B$). Một khi đã biết chắc mức độ ôn tập $C$, thì độ khó đề $A$ hay bạn bè rủ đi chơi ($E$) không còn cung cấp thêm thông tin trực tiếp nào về điểm $D$ nữa — đó chính là **độc lập có điều kiện**. Mô hình **Sinh (Generative)** như Naive Bayes hay Mạng Bayes học toàn bộ cơ chế sinh ra cả nguyên nhân lẫn biểu hiện $p(C, A)$, từ đó vừa phân lớp được vừa tạo được mẫu dữ liệu giả lập mới.`,
      mathContent: String.raw`### 1. Mạng Bayes & Phép phân rã Phân phối đồng thời (Slide trang 3–7)

Một **Mạng Bayes (Bayesian Network)** là đồ thị có hướng không chu trình (DAG), trong đó mỗi nút đại diện cho một biến ngẫu nhiên $x_i$ và các cung có hướng biểu diễn sự phụ thuộc xác suất trực tiếp từ tập nút cha $\text{Parents}(x_i)$ tới $x_i$.

Nhờ cấu trúc đồ thị, phân phối xác suất đồng thời của toàn bộ $n$ biến được **phân rã (factorization)** thành tích các phân phối có điều kiện cục bộ:
$$p(x_1, x_2, \dots, x_n) = \prod_{i=1}^{n} p\big(x_i \mid \text{Parents}(x_i)\big)$$

**Ví dụ trực tiếp trên Slide (trang 6–7):** Với đồ thị 5 biến $(A, B, C, D, E)$ trong đó $A, B$ là cha của $C$, còn $C$ là cha của cả $D$ và $E$:
- **Tính độc lập có điều kiện (Conditional Independence):** Khi biết trạng thái của cha $C$, biến $D$ độc lập có điều kiện với $A, B, E$:
$$p(D \mid C, E, A, B) = p(D \mid C)$$
- **Phân rã phân phối đồng thời:**
$$p(A, B, C, D, E) = p(D \mid C)\, p(E \mid C)\, p(C \mid A, B)\, p(A)\, p(B)$$
Thay vì lưu bảng xác suất đồng thời kích thước $2^5 - 1 = 31$ tham số (nếu các biến nhị phân), mạng Bayes chỉ cần $1 + 1 + 4 + 2 + 2 = 10$ tham số độc lập!

### 2. Naive Bayes là Mô hình Sinh (Generative Model) (Slide trang 8–17)

Trong bộ phân lớp **Naive Bayes**, mỗi đối tượng $x$ được mô tả bởi bộ thuộc tính $\langle a_1, a_2, \dots, a_n \rangle$ và một biến nhãn lớp $C$:
- Về mặt đồ thị, $C$ là **nút cha duy nhất** trỏ tới tất cả các thuộc tính $A_1, A_2, \dots, A_n$ (giả định các thuộc tính độc lập có điều kiện với nhau khi biết lớp $C$).
- Do đó, Naive Bayes định nghĩa **phân phối đồng thời (joint distribution)**:
$$p(C, A_1, A_2, \dots, A_n) = p(C) \prod_{i=1}^{n} p(A_i \mid C)$$
- Khi phân lớp, ta tìm lớp $c \in \mathcal{C}$ cực đại hóa hậu nghiệm $p(c \mid a_1, \dots, a_n) \propto p(c)\, p(a_1, \dots, a_n \mid c)$:
$$c_{\text{NB}} = \arg\max_{c \in \mathcal{C}} \; p(c) \prod_{i=1}^{n} p(a_i \mid c)$$

### 3. Phân biệt Mô hình Sinh (Generative) vs Mô hình Phân biệt (Discriminative)

| Tiêu chí | Mô hình Sinh (Generative: Naive Bayes, BN, HMM) | Mô hình Phân biệt (Discriminative: Logistic Reg, MaxEnt, CRF) |
| :--- | :--- | :--- |
| **Đối tượng mô hình hóa** | Phân phối đồng thời $p(C, A)$ hay $p(Y, X)$ | Phân phối có điều kiện trực tiếp $P(C \mid A)$ hay $p(Y \mid X)$ |
| **Khả năng sinh mẫu** | **Có** — có thể lấy mẫu $(C, A)$ theo $p(C, A)$ | **Không** — chỉ phân biệt nhãn $C$ khi đã cho sẵn $A$ |
| **Giả định độc lập** | Thường cần giả định mạnh giữa các đặc trưng $A_i \mid C$ | Không cần mô hình hóa $p(X)$, tự do dùng đặc trưng phụ thuộc nhau |
| **Bài toán mở rộng chuỗi** | **Hidden Markov Model (HMM)** | **Conditional Random Field (CRF)** |`,
      formulas: [
        {
          label: 'Phân rã Mạng Bayes (BN Factorization)',
          latex: String.raw`p(x_1, \dots, x_n) = \prod_{i=1}^{n} p\big(x_i \mid \text{Parents}(x_i)\big)`,
          meaning: String.raw`Xác suất đồng thời bằng tích xác suất có điều kiện của từng nút khi biết các nút cha trực tiếp của nó.`,
        },
        {
          label: 'Phân phối đồng thời Naive Bayes',
          latex: String.raw`p(C, A_1, \dots, A_n) = p(C)\prod_{i=1}^{n} p(A_i \mid C)`,
          meaning: String.raw`Naive Bayes là một Mạng Bayes hình sao đặc biệt với $C$ là gốc sinh ra toàn bộ các thuộc tính $A_i$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Mạng Bayes dùng đồ thị DAG để giảm bùng nổ số lượng tham số nhờ độc lập có điều kiện.`,
        String.raw`Naive Bayes là mô hình sinh vì nó mô hình hóa phân phối đồng thời $p(C, A) = p(C)\prod p(A_i|C)$ chứ không chỉ $P(C|A)$.`,
        String.raw`Mô hình phân biệt (như Logistic Regression hay CRF) bỏ qua việc ước lượng $p(X)$ và tập trung trực tiếp vào ranh giới $p(Y|X)$.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm lẫn độc lập có điều kiện $p(D \mid C, A) = p(D \mid C)$ với độc lập tuyệt đối $p(D \mid A) = p(D)$ (khi chưa biết $C$, thông tin vẫn truyền qua $A \to C \to D$).`,
        String.raw`Cho rằng Naive Bayes là mô hình phân biệt chỉ vì công thức cuối dùng $\arg\max_c p(c)\prod p(a_i|c)$ để phân lớp.`,
      ],
    },
    {
      id: 'sec-bn-inference-factors',
      title: 'Phần A2: Suy luận trên Mạng Bayes & Đại số Nhân tử (Factors & Variable Elimination)',
      englishTerms: [
        'Local Markov Semantics',
        'Causal / Diagnostic / Intercausal Reasoning',
        'Explaining Away',
        'Factor Product & Reduction',
        'Variable Elimination',
      ],
      slidePages: 'BayesNetIntroduction.pdf p.11–37',
      whyItMatters: String.raw`Mạng Bayes không chỉ giúp lưu phân phối gọn gàng (ví dụ Student BN 5 biến $D, I, G, S, L$ chỉ tốn $1+1+8+2+3 = \mathbf{15}$ tham số thay vì $2\times 2\times 3\times 2\times 2 - 1 = \mathbf{47}$ tham số của bảng đồng thời!), mà còn là công cụ suy luận xác suất $P(Y \mid E=e)$ hiệu quả nhờ **đại số nhân tử (Factors)** và **khử biến (Variable Elimination)**.`,
      intuition: String.raw`Hãy hình dung một câu chuyện sinh viên: Độ khó môn học ($D$) và Trí thông minh ($I$) cùng ảnh hưởng tới Điểm số ($G$). Nếu bạn thấy sinh viên bị điểm C ($G=C$), ban đầu bạn đoán có thể bạn ấy chưa thông minh lắm (suy luận chẩn đoán). Nhưng ngay khi bạn biết thêm môn đó **cực kỳ khó** ($D=\text{hard}$), lời giải thích "do đề khó" đã giải tỏa cho trí thông minh của sinh viên — xác suất $I=\text{high}$ lập tức tăng trở lại! Hiện tượng hai nguyên nhân độc lập cạnh tranh giải thích một kết quả chung khi kết quả đã quan sát được gọi là **Explaining Away (Suy luận liên nhân quả)**.`,
      mathContent: String.raw`### 1. Ngữ nghĩa Độc lập Cục bộ & Bốn Kiểu Suy luận (BayesNetIntroduction.pdf p.11–26)

Trong Mạng Bayes $G$, mọi biến $X_i$ đều độc lập có điều kiện với mọi nút không phải hậu duệ của nó khi biết tập nút cha $\text{Pa}(X_i)$:
$$X_i \perp \text{NonDescendants}(X_i) \mid \text{Pa}(X_i) \iff P(X_1, \dots, X_n) = \prod_{i=1}^n P(X_i \mid \text{Pa}(X_i))$$

**Bốn dạng suy luận phổ biến:**
1. **Không bằng chứng (Marginal):** $P(Y)$, ví dụ $P(S), P(L)$.
2. **Nhân quả / Dự đoán (Causal / Predictive):** Biết nguyên nhân $\to$ suy ra hệ quả, vd $\arg\max_L P(L \mid I=\text{high})$.
3. **Chẩn đoán / Giải thích (Diagnostic / Explanatory):** Biết triệu chứng/hệ quả $\to$ truy ngược nguyên nhân, vd $P(\text{Lung Cancer}=+ \mid \text{Breath}=+, \text{Chest Pain}=+)$.
4. **Liên nhân quả (Intercausal / Explaining Away):** Đã biết kết quả ($G=C$) và một nguyên nhân ($D=\text{hard}$) $\to$ cập nhật niềm tin về nguyên nhân còn lại $P(I \mid G=C, D=\text{hard})$.

### 2. Đại số Nhân tử (Factors) & Khử biến (Variable Elimination — p.27–37)

Một **Factor** $\phi(\mathbf{X})$ là ánh xạ từ các tổ hợp giá trị của tập biến phạm vi $\text{scope}[\phi] = \mathbf{X}$ vào $\mathbb{R}^+$ (chú ý: tổng các giá trị trong một Factor **không nhất thiết bằng 1**, vì nó thống nhất cả phân phối đồng thời lẫn CPD!).

**Ba phép toán cơ bản trên Factor:**
1. **Nhân Factor (Factor Product):** $\psi(X, Y, Z) = \phi_1(X, Y) \cdot \phi_2(Y, Z)$, với mỗi tổ hợp $(x_i, y_j, z_k)$ nhận giá trị $\phi_1(x_i, y_j) \times \phi_2(y_j, z_k)$. Toàn bộ phân phối đồng thời của BN là tích của tất cả các CPD factor: $P(\mathbf{X}) = \prod_{i=1}^n \phi_i(X_i \mid \text{Pa}(X_i))$.
2. **Thu gọn theo Bằng chứng (Factor Reduction):** $\phi[C = c_1](A, B, C)$ chỉ giữ lại các dòng trong $\phi(A, B, C)$ thỏa $C = c_1$ (vẫn giữ $C$ trong phạm vi hoặc rút gọn khi tính).
3. **Khử biến / Cộng biên (Variable Elimination / Summing-out):**
$$\psi(X_1, \dots, X_k) = \sum_Y \phi(X_1, \dots, X_k, Y)$$

**Tính chất vàng giúp tăng tốc suy luận (p.37):** Phép nhân và cộng có tính giao hoán, kết hợp và **phân phối**:
$$\sum_X (\phi_1 \cdot \phi_2) = \phi_1 \cdot \sum_X \phi_2 \qquad (\text{nếu } X \notin \text{scope}[\phi_1])$$
Nhờ đẩy phép tổng $\sum_X$ vào trong chỉ trên những factor thực sự chứa $X$, ta tránh phải nhân ra bảng khổng lồ toàn mạng!`,
      formulas: [
        {
          label: 'Tính chất Markov Cục bộ & Tiết kiệm Tham số',
          latex: String.raw`X_i \perp \text{NonDescendants}(X_i) \mid \text{Pa}(X_i), \qquad P(\mathbf{X}) = \prod_{i=1}^n \phi_i(X_i \mid \text{Pa}(X_i))`,
          meaning: String.raw`Ví dụ Student BN 5 biến giảm từ $47$ tham số bảng đồng thời xuống chỉ còn $15$ tham số.`,
        },
        {
          label: 'Ba phép toán Factor & Luật Phân phối',
          latex: String.raw`\sum_X (\phi_1 \cdot \phi_2) = \phi_1 \cdot \sum_X \phi_2 \quad (X \notin \text{scope}[\phi_1])`,
          meaning: String.raw`Cơ sở của thuật toán Variable Elimination: đẩy tổng vào sát các factor liên quan để tránh bùng nổ kích thước bảng.`,
        },
      ],
      keyTakeaways: [
        String.raw`Suy luận Intercausal (Explaining Away) xảy ra ở cấu trúc V-structure ($I \to G \leftarrow D$) khi biến chung $G$ được quan sát.`,
        String.raw`Factor $\phi(\mathbf{X})$ là cấu trúc dữ liệu chung biểu diễn cả CPD lẫn phân phối chưa chuẩn hóa; tổng các dòng không cần bằng $1$.`,
        String.raw`Variable Elimination thực hiện xen kẽ Factor Reduction (áp bằng chứng), Factor Product và Summing-out biến không phải biến truy vấn.`,
      ],
      commonPitfalls: [
        String.raw`Quên chuẩn hóa kết quả cuối cùng $\psi(Y)$ bằng cách chia cho $\sum_y \psi(y)$ khi suy luận $P(Y \mid E=e)$ sau các bước nhân và khử biến.`,
        String.raw`Nhân toàn bộ các factor lại thành bảng đồng thời khổng lồ rồi mới cộng biên thay vì khử từng biến trung gian sớm.`,
      ],
    },
    {
      id: 'sec-hmm-architecture-forward',
      title: 'Phần B1: Mô hình Markov Ẩn (HMM) & Thuật toán Forward (Bài toán Đánh giá)',
      englishTerms: [
        'Hidden Markov Model (HMM)',
        'Markov Assumption',
        'Output Independence',
        'Forward Algorithm',
        'Dynamic Programming',
      ],
      slidePages: 'HMM.pdf p.3–18 & Chapter 5 p.18–39',
      whyItMatters: String.raw`Thế giới thực đầy rẫy **dữ liệu chuỗi** phụ thuộc thời gian: lời nói, chuỗi gen DNA, câu văn bản (gán nhãn từ loại POS, nhận dạng thực thể tên NER). Naive Bayes xem mỗi từ là độc lập nên mất ngữ cảnh chuỗi; **HMM** mở rộng động cho Mạng Bayes (và mở rộng tuần tự cho Naive Bayes) để mô hình hóa cả **chuỗi trạng thái ẩn** lẫn **chuỗi quan sát**.`,
      intuition: String.raw`Hãy xem hai ví dụ kinh điển trên Slide: (1) **Trò chơi Hộp & Bóng (HMM.pdf p.3–7):** Có 3 cái bình chứa bóng Đỏ, Xanh lá, Vàng đặt trong phòng kín; người chơi ở ngoài chỉ nhìn thấy chuỗi màu bóng rút ra ($O = \text{Red, Red, Yellow...}$) mà không thấy bình nào được chọn. (2) **Vẻ mặt bạn thân ngày thi (Chapter 5 p.21–26):** Ta thấy chuỗi vẻ mặt (*mệt mỏi, say xỉn, lo lắng, ổn*) nhưng trạng thái ẩn tối qua (*xem TV, đi pub, đi tiệc, học bài*) bị che khuất. Thuật toán **Forward** gom gọn tổng xác suất mọi kịch bản kết thúc tại trạng thái $i$ vào đúng 1 con số $\alpha_t(i)$ rồi truyền sang bước tiếp theo!`,
      mathContent: String.raw`### 1. Bộ tham số & Hai giả định độc lập của HMM (Slide trang 27–33)

Một mô hình HMM $\lambda = (\pi, A, B)$ gồm:
- Tập $N$ **trạng thái ẩn** (hidden states) $\mathcal{S} = \{s_1, \dots, s_N\}$ và tập **ký hiệu quan sát** (observations).
- **Phân phối khởi đầu $\pi$:** $\pi_i = p(y_1 = s_i)$ (quy ước $p(y_1 \mid y_0) = p(y_1)$).
- **Ma trận chuyển trạng thái $A$:** $A_{ij} = p(y_t = s_j \mid y_{t-1} = s_i)$.
- **Ma trận phát xạ $B$:** $B_i(x) = p(x_t = x \mid y_t = s_i)$.

**Hai giả định độc lập có điều kiện cốt lõi (Slide trang 30):**
1. **Giả định Markov bậc 1 (Markov Assumption):** Trạng thái tại thời điểm $t$ chỉ phụ thuộc vào trạng thái ngay trước nó tại $t-1$:
$$p(y_t \mid y_{t-1}, Z) = p(y_t \mid y_{t-1})$$
2. **Giả định độc lập đầu ra (Output Independence):** Quan sát $x_t$ tại thời điểm $t$ chỉ phụ thuộc vào trạng thái hiện tại $y_t$:
$$p(x_t \mid y_t, Z) = p(x_t \mid y_t)$$

Nhờ 2 giả định này, **phân phối đồng thời** của chuỗi trạng thái $Y = (y_1,\dots,y_T)$ và chuỗi quan sát $X = (x_1,\dots,x_T)$ là:
$$p(Y, X) = \prod_{t=1}^{T} p(y_t \mid y_{t-1})\, p(x_t \mid y_t) \qquad \text{với } p(y_1 \mid y_0) = p(y_1)$$

### 2. Bài toán 1 (Evaluation): Thuật toán Forward (Slide trang 34–39)

**Mục tiêu:** Tính xác suất biên của chuỗi quan sát $P(X \mid \lambda) = \sum_{y_1, \dots, y_T} p(y_1, \dots, y_T, x_1, \dots, x_T)$.
Nếu tính vét cạn (brute-force) qua tất cả $N^T$ chuỗi trạng thái, độ phức tạp là $O(T \cdot N^T)$ — bất khả thi khi $T$ dài!

**Ý tưởng Quy hoạch động (Forward Variable):** Định nghĩa biến tiến $\alpha_t(y_t)$ là xác suất đồng thời của việc ở trạng thái $y_t$ tại bước $t$ và đã phát ra $t$ quan sát đầu tiên:
$$\alpha_t(y_t) = p(y_t, x_1, x_2, \dots, x_t)$$

**Chứng minh công thức truy hồi (Slide trang 37–38):**
$$\begin{aligned}
\alpha_t(y_t) &= \sum_{y_{t-1}} p(y_t, y_{t-1}, x_1, \dots, x_t) \\
&= \sum_{y_{t-1}} p(x_t \mid y_t, y_{t-1}, x_1, \dots, x_{t-1})\, p(y_t \mid y_{t-1}, x_1, \dots, x_{t-1})\, p(y_{t-1}, x_1, \dots, x_{t-1}) \\
&= \sum_{y_{t-1}} p(x_t \mid y_t)\, p(y_t \mid y_{t-1})\, \alpha_{t-1}(y_{t-1}) \\
&= p(x_t \mid y_t) \sum_{y_{t-1}} p(y_t \mid y_{t-1})\, \alpha_{t-1}(y_{t-1})
\end{aligned}$$

**Ba bước thực thi thuật toán Forward:**
1. **Khởi tạo ($t = 1$):** $\alpha_1(y_1) = p(x_1 \mid y_1)\, p(y_1) = B_{y_1}(x_1)\, \pi_{y_1}$.
2. **Đệ quy ($t = 2, \dots, T$):** $\alpha_t(y_t) = p(x_t \mid y_t) \sum_{y_{t-1}} p(y_t \mid y_{t-1})\, \alpha_{t-1}(y_{t-1})$.
3. **Kết thúc:** $P(X \mid \lambda) = \sum_{y_T} \alpha_T(y_T)$.

**Độ phức tạp:** Giảm ngoạn mục từ $O(N^T)$ xuống chỉ còn **$O(N^2 T)$**! Đồng thời, theo định lý Bayes, phân phối lọc tại bước $t$ là $p(y_t \mid x_1, \dots, x_t) = \frac{\alpha_t(y_t)}{p(x_1, \dots, x_t)}$.`,
      formulas: [
        {
          label: 'Phân phối đồng thời HMM',
          latex: String.raw`p(Y, X) = p(y_1)\, p(x_1 \mid y_1) \prod_{t=2}^{T} p(y_t \mid y_{t-1})\, p(x_t \mid y_t)`,
          meaning: String.raw`HMM là mô hình sinh cho dữ liệu chuỗi, kết hợp xác suất khởi đầu, chuyển tiếp và phát xạ.`,
        },
        {
          label: 'Công thức truy hồi Forward',
          latex: String.raw`\alpha_t(y_t) = p(x_t \mid y_t) \sum_{y_{t-1}} p(y_t \mid y_{t-1})\, \alpha_{t-1}(y_{t-1})`,
          meaning: String.raw`Cộng tổng xác suất từ mọi trạng thái tiền nhiệm $y_{t-1}$ để đạt độ phức tạp $O(N^2 T)$ thay vì $O(N^T)$.`,
        },
        {
          label: 'Xác suất chuỗi quan sát (Evaluation)',
          latex: String.raw`P(X \mid \lambda) = \sum_{y_T \in \mathcal{S}} \alpha_T(y_T)`,
          meaning: String.raw`Tổng giá trị Forward ở bước thời gian cuối $T$ cho chính xác xác suất quan sát được chuỗi $X$.`,
        },
      ],
      keyTakeaways: [
        String.raw`HMM được xác định bởi bộ ba $\lambda = (\pi, A, B)$ cùng 2 giả định: Markov bậc 1 và độc lập phát xạ.`,
        String.raw`Thuật toán Forward dùng biến $\alpha_t(y_t) = p(y_t, x_{1:t})$ để giảm độ phức tạp tính $P(X|\lambda)$ từ $O(N^T)$ xuống $O(N^2 T)$.`,
        String.raw`Biến $\alpha_t(y_t)$ lấy TỔNG ($\sum$) qua tất cả các đường đi khả dĩ kết thúc tại $y_t$.`,
      ],
      commonPitfalls: [
        String.raw`Quên nhân $p(x_t \mid y_t)$ khi tính $\alpha_t(y_t)$ (chỉ nhân mỗi $\sum p(y_t|y_{t-1})\alpha_{t-1}$).`,
        String.raw`Quên bước kết thúc cộng tổng $\sum_{y_T} \alpha_T(y_T)$ mà lấy nhầm $\max_{y_T} \alpha_T(y_T)$ làm $P(X|\lambda)$.`,
      ],
    },
    {
      id: 'sec-hmm-viterbi-learning',
      title: 'Phần B2: Thuật toán Viterbi (Giải mã) & Huấn luyện HMM (Supervised / EM)',
      englishTerms: [
        'Viterbi Algorithm',
        'Backpointer',
        'Decoding Problem',
        'Supervised Estimation',
        'Baum-Welch / Viterbi Training',
        'BIO Notation',
      ],
      slidePages: 'HMM.pdf p.19–32 & Chapter 5 p.40–65',
      whyItMatters: String.raw`Biết xác suất một câu văn bản xảy ra chưa đủ — ta cần tìm ra **chuỗi nhãn tối ưu nhất** gán cho từng từ trong câu (Bài toán 2: Decoding), và trước đó phải biết cách **học bộ tham số $(\pi, A, B)$** từ dữ liệu có nhãn hoặc không nhãn (Bài toán 3: Learning). Đây là cốt lõi của hệ thống gán nhãn thực thể tên (NER) và từ loại (POS tagging).`,
      intuition: String.raw`Nếu Forward giống như cộng tất cả lưu lượng nước chảy từ nhiều con suối đổ về hồ $y_t$, thì **Viterbi** giống như tìm **tuyến đường ngắn/mạnh nhất duy nhất** đi từ đầu đến $y_t$: tại mỗi ngã rẽ, ta chỉ giữ lại nhánh cha tốt nhất và cắm một mũi tên chỉ ngược (**backpointer**) để cuối hành trình lần ngược về điểm xuất phát!`,
      mathContent: String.raw`### 1. Bài toán 2 (Decoding): Thuật toán Viterbi (Slide trang 40–47)

**Mục tiêu:** Tìm chuỗi trạng thái $Y^* = (y_1^*, \dots, y_T^*)$ có xác suất hậu nghiệm cao nhất:
$$Y^* = \arg\max_{Y} p(Y \mid X) = \arg\max_{Y} p(Y, X)$$
(vì mẫu số $p(X)$ không phụ thuộc vào $Y$).

Định nghĩa biến Viterbi $v_t(y_t)$ là xác suất lớn nhất của một đường đi đơn lẻ kết thúc tại $y_t$ ở bước $t$:
$$v_t(y_t) = \max_{y_1, \dots, y_{t-1}} p(y_1, \dots, y_{t-1}, y_t, x_1, \dots, x_t)$$

**Quy hoạch động Viterbi (thay $\sum$ trong Forward bằng $\max$ và lưu Backpointer $\psi_t$):**
1. **Khởi tạo ($t = 1$):**
$$v_1(y_1) = p(x_1 \mid y_1)\, p(y_1), \qquad \psi_1(y_1) = \text{None}$$
2. **Đệ quy ($t = 2, \dots, T$):**
$$v_t(y_t) = p(x_t \mid y_t) \max_{y_{t-1}} \big[\, p(y_t \mid y_{t-1})\, v_{t-1}(y_{t-1}) \,\big]$$
$$\psi_t(y_t) = \arg\max_{y_{t-1}} \big[\, p(y_t \mid y_{t-1})\, v_{t-1}(y_{t-1}) \,\big]$$
3. **Kết thúc & Truy vết (Traceback):**
$$y_T^* = \arg\max_{y_T} v_T(y_T), \qquad y_t^* = \psi_{t+1}(y_{t+1}^*) \quad (t = T-1, \dots, 1)$$

### 2. Trả lời câu hỏi Slide trang 48–50: Có dùng kết quả Forward cho Viterbi được không?

> **Câu hỏi trên Slide (p.48 & p.50):** *"Could the results from the forward algorithm be used for Viterbi algorithm?"*
>
> **Trả lời: KHÔNG (No)!** Có 3 lý do toán học cốt lõi:
> 1. **Khác phép toán tích lũy ($\sum$ vs $\max$):** $\alpha_t(y_t)$ **cộng tổng** xác suất của *tất cả* các đường đi tiền tố dẫn tới $y_t$. Một trạng thái có nhiều đường đi trung bình cộng lại có thể có $\alpha_t$ lớn hơn trạng thái chứa **đường đi đơn lẻ tốt nhất** $v_t$!
> 2. **Không thể chọn tham lam từng bước (Greedy $\arg\max_t \alpha_t$):** Việc chọn riêng lẻ $y_t = \arg\max_s \alpha_t(s)$ tại mỗi thời điểm $t$ không tối ưu hóa xác suất đồng thời $p(y_1, \dots, y_T, X)$ của cả chuỗi — thậm chí có thể ghép ra cặp $(y_{t-1}^*, y_t^*)$ có xác suất chuyển $p(y_t^* \mid y_{t-1}^*) = 0$ (đường đi bất khả thi)!
> 3. **Thiếu con trỏ truy vết (Backpointer):** Thuật toán Forward chỉ giữ giá trị tổng vô hướng $\alpha_t$, không lưu trạng thái cha tối ưu $\psi_t(y_t)$ nên không thể truy vết ngược tìm đường đi $Y^*$. *(Bạn có thể kiểm chứng ngay điều này trong tab **Mô Phỏng Trực Quan** tại Ngày 2: Shop!)*

### 3. Bài toán 3 (Learning): Huấn luyện HMM & Ứng dụng NER (Slide trang 51–64)

- **Huấn luyện có giám sát (Supervised Learning — Đếm tần suất MLE, Slide p.52):** Khi có tập câu đã gán nhãn đầy đủ $(Y, X)$:
  - $\hat{\pi}_i = p(y_i) = \dfrac{\text{số chuỗi bắt đầu bằng } y_i}{\text{tổng số chuỗi}}$
  - $\hat{A}_{ij} = p(y_j \mid y_i) = \dfrac{\text{số cặp chuyển tiếp } (y_i \to y_j)}{\text{tổng số lần chuyển ra khỏi } y_i}$
  - $\hat{B}_i(x_j) = p(x_j \mid y_i) = \dfrac{\text{số lần trạng thái } y_i \text{ phát ra } x_j}{\text{tổng số lần xuất hiện trạng thái } y_i}$
- **Huấn luyện không giám sát (Unsupervised Learning, Slide p.54–59):** Khi chỉ có chuỗi quan sát $X$ (không có nhãn $Y$), ta lặp luân phiên kiểu **EM**:
  - *Viterbi Training (Hard-EM — như trên Slide p.56–59):* Khởi tạo $(\pi, A, B)$ $\to$ dùng **Viterbi** gán chuỗi nhãn tốt nhất $Y^*$ cho từng $X$ $\to$ cập nhật lại $(\pi, A, B)$ bằng đếm tần suất như học có giám sát $\to$ lặp đến hội tụ.
  - *Baum-Welch (Soft-EM, HMM.pdf p.26–32):* Không gán cứng 1 đường đi như Viterbi Training mà dùng thuật toán **Forward–Backward** ($\alpha_t(i), \beta_t(i)$) để tính xác suất hậu nghiệm mềm:
    - **Thuật toán Backward ($\beta_t(i)$):** Khởi tạo $\beta_T(i) = 1 \; (\forall i = 1\dots N)$; truy hồi lùi từ $t = T-1$ về $1$:
$$\beta_t(i) = \sum_{k=1}^N a_{ik}\, b_k(O_{t+1})\, \beta_{t+1}(k)$$
    - **Xác suất ở trạng thái $s_i$ tại bước $t$ ($\gamma_t$) & xác suất chuyển tiếp $s_i \to s_j$ ($\xi_t$):**
$$\gamma_t(i) = P(q_t = s_i \mid O, \lambda) = \frac{\alpha_t(i)\beta_t(i)}{\sum_{j=1}^N \alpha_t(j)\beta_t(j)} = \sum_{j=1}^N \xi_t(i, j)$$
$$\xi_t(i, j) = P(q_t = s_i, q_{t+1} = s_j \mid O, \lambda) = \frac{\alpha_t(i)\, a_{ij}\, b_j(O_{t+1})\, \beta_{t+1}(j)}{P(O \mid \lambda)}$$
    - **Bước M (Cập nhật $\pi, A, B$):**
$$\hat{\pi}_i = \gamma_1(i), \qquad \hat{a}_{ij} = \frac{\sum_{t=1}^{T-1}\xi_t(i, j)}{\sum_{t=1}^{T-1}\gamma_t(i)}, \qquad \hat{b}_j(k) = \frac{\sum_{t=1, O_t = v_k}^{T}\gamma_t(j)}{\sum_{t=1}^{T}\gamma_t(j)}$$
- **Ứng dụng Nhận dạng thực thể tên (NER) & Ký hiệu BIO (Slide p.60–64):**
  - Câu đơn giản: *"Facebook/ORG CEO/NIL Zuckerberg/PER visited/NIL Vietnam/LOC"*.
  - Với thực thể đa từ như *"... John von Neumann is ..."*, dùng **BIO notation**: **B-PER** (*John*), **I-PER** (*von*, *Neumann*), **O** (*is*), giúp HMM học được cấu trúc bắt đầu (**B**) và phần bên trong (**I**) của một cụm danh từ riêng.`,
      formulas: [
        {
          label: 'Truy hồi Viterbi & Backpointer',
          latex: String.raw`v_t(y_t) = p(x_t \mid y_t)\max_{y_{t-1}}\big[p(y_t \mid y_{t-1})\,v_{t-1}(y_{t-1})\big], \qquad \psi_t(y_t) = \arg\max_{y_{t-1}}\big[p(y_t \mid y_{t-1})\,v_{t-1}(y_{t-1})\big]`,
          meaning: String.raw`Giữ lại đúng nhánh tiền nhiệm tối ưu tại mỗi ô và lưu con trỏ $\psi_t$ để truy vết ngược.`,
        },
        {
          label: 'Ước lượng Tham số HMM có giám sát (MLE)',
          latex: String.raw`p(y_j \mid y_i) = \frac{\text{count}(y_i \to y_j)}{\sum_{y} \text{count}(y_i \to y)}, \qquad p(x_k \mid y_i) = \frac{\text{count}(y_i, x_k)}{\sum_{x} \text{count}(y_i, x)}`,
          meaning: String.raw`Đếm trực tiếp tần suất chuyển tiếp và phát xạ từ tập chuỗi đã gán nhãn.`,
        },
        {
          label: 'Backward & Baum–Welch (EM) trong HMM',
          latex: String.raw`\beta_t(i) = \sum_{k=1}^N a_{ik}b_k(O_{t+1})\beta_{t+1}(k), \quad \gamma_t(i) = \frac{\alpha_t(i)\beta_t(i)}{P(O\mid\lambda)}, \quad \hat{a}_{ij} = \frac{\sum_{t=1}^{T-1}\xi_t(i,j)}{\sum_{t=1}^{T-1}\gamma_t(i)}`,
          meaning: String.raw`E-step tính kỳ vọng mềm $\gamma_t, \xi_t$ từ Forward–Backward; M-step cập nhật lại $\pi, A, B$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Viterbi thay phép $\sum$ trong Forward thành $\max$ và lưu backpointer $\psi_t$ để truy vết chuỗi tối ưu $Y^*$ trong $O(N^2 T)$.`,
        String.raw`Không thể dùng kết quả $\alpha_t$ của Forward để suy ra đường đi Viterbi vì tổng xác suất các nhánh khác với nhánh cực đại đơn lẻ và không có backpointer.`,
        String.raw`Học có giám sát HMM chỉ cần đếm tần suất MLE; học không giám sát lặp Viterbi/Forward-Backward kiểu EM; NER đa từ dùng chuẩn BIO.`,
      ],
      commonPitfalls: [
        String.raw`Nghĩ rằng chỉ cần lấy $\arg\max_{y_t} \alpha_t(y_t)$ ở từng bước là ra được chuỗi Viterbi.`,
        String.raw`Khi tính mẫu số của $p(y_j \mid y_i)$ trong Supervised HMM, quên rằng phần tử cuối cùng của một câu không tạo ra chuyển tiếp đi tiếp nào nên tổng chuyển tiếp từ $y_i$ có thể nhỏ hơn tổng số lần $y_i$ xuất hiện.`,
      ],
    },
    {
      id: 'sec-generative-to-discriminative',
      title: 'Phần C: Cầu nối sang Mô hình Phân biệt (Naive Bayes ↔ MaxEnt / Logistic, HMM ↔ Linear-Chain CRF)',
      englishTerms: [
        'Sutton & McCallum Symmetry',
        'Feature Functions',
        'Exponential / Log-linear Model',
        'Maximum Entropy (MaxEnt)',
        'Linear-Chain CRF',
        'Partition Function Z(x)',
      ],
      slidePages: '15–17, 33 & HW.pdf',
      whyItMatters: String.raw`Tại sao trên Slide trang 16 và trang 33 lại đặt **CRF** đối xứng trực tiếp với **Naive Bayes** và **HMM**? Vì HMM bị trói buộc bởi hai giả định độc lập khắc nghiệt: muốn dùng các đặc trưng phong phú, chồng chéo lên nhau (ví dụ: từ hiện tại viết hoa, có chứa số, đứng sau từ *"Ông"*, tiền tố/hậu tố...) mà không lo bùng nổ hay sai lệch xác suất, ta phải chuyển từ **Mô hình Sinh** sang **Mô hình Phân biệt (MaxEnt & CRF)** — đây cũng là trọng tâm toàn bộ 5 bài tập trong file **HW.pdf**!`,
      intuition: String.raw`Mô hình Sinh giống một họa sĩ cố gắng vẽ lại toàn bộ bức chân dung dữ liệu $x$ cho từng lớp rồi so xem bức nào giống nhất — rất vất vả nếu $x$ có nhiều chi tiết tương quan. Mô hình Phân biệt giống trọng tài chỉ nhìn tập hợp các **hàm đặc trưng (feature functions)** $f_k(y, x)$ được trọng số hóa $\lambda_k$: đặc trưng nào ủng hộ nhãn $y$ thì cộng điểm $\lambda_k f_k$, cuối cùng đưa qua hàm $\exp(\cdot)/Z(x)$ (softmax) để biến điểm số thành xác suất có điều kiện $p(y \mid x)$!`,
      mathContent: String.raw`### 1. Bảng đối xứng Kinh điển (Sutton & McCallum)

| Dạng bài toán | Mô hình Sinh (Generative: $p(y, x)$) | Mô hình Phân biệt (Discriminative: $p(y \mid x)$) |
| :--- | :--- | :--- |
| **Phân loại đơn điểm (Point-wise)** | **Naive Bayes** | **Logistic Regression / MaxEnt** |
| **Gán nhãn chuỗi (Sequence)** | **Hidden Markov Model (HMM)** | **Linear-Chain CRF** |

Hai cặp mô hình trên có mối quan hệ **chặt chẽ về mặt toán học**: mỗi cặp dùng cùng cấu trúc đồ thị (đơn điểm hoặc chuỗi tuyến tính), chỉ khác ở chỗ bên trái tối đa hóa $p(y, x)$ còn bên phải tối đa hóa trực tiếp $p(y \mid x)$ dưới dạng **mô hình hàm mũ (Exponential / Log-linear model)**.

### 2. Chứng minh: Naive Bayes viết lại thành Exponential Model (HW Bài tập 5)

Xét bài toán phân lớp nhị phân $y \in \{c, \bar{c}\}$ với Naive Bayes:
$$p(y, x) = p(y) \prod_{i=1}^{d} p(x_i \mid y)$$
Lấy logarit tự nhiên (log-probability) hai vế:
$$\log p(y, x) = \log p(y) + \sum_{i=1}^{d} \log p(x_i \mid y)$$
Định nghĩa các **hàm đặc trưng chỉ thị (indicator feature functions)** $f_0(y, x) = \mathbf{1}(y = c)$ (và tương ứng cho $\bar{c}$), $f_{i, y'}(y, x) = \mathbf{1}(y = y' \land x_i = 1)$ với trọng số bằng đúng log-xác suất $\lambda_{i, y'} = \log p(x_i = 1 \mid y')$ và $\lambda_{0, y'} = \log p(y')$. Khi đó:
$$p(y \mid x) = \frac{p(y, x)}{\sum_{y'} p(y', x)} = \frac{\exp\big(\log p(y, x)\big)}{\sum_{y'} \exp\big(\log p(y', x)\big)} = \frac{1}{Z(x)} \exp\left(\sum_{k} \lambda_k f_k(y, x)\right)$$
Chứng minh hoàn chỉnh rằng **Naive Bayes thực chất chỉ là một trường hợp đặc biệt của Logistic Regression / MaxEnt** với bộ trọng số cố định theo log xác suất! Nhưng thay vì ước lượng $\lambda_k$ từ giả định độc lập, MaxEnt và Logistic Regression **học trực tiếp $\lambda_k$** để tối ưu $p(y \mid x)$.

### 3. Feature Functions, Nguyên lý Maximum Entropy (MaxEnt) & Logistic Regression (HW Bài 1, 2, 4)

- **Hàm đặc trưng (Feature Function) $f_k(y, x)$:** Là hàm ánh xạ cặp (nhãn $y$, đầu vào $x$) sang một giá trị thực (thường là $0/1$ hoặc $y \cdot x_i$). Bộ phân lớp tuyến tính tính điểm cho mỗi lớp $y$:
$$\text{score}(y, x) = \sum_{k} \lambda_k f_k(y, x)$$
- **Nguyên lý Maximum Entropy (MaxEnt):** Trong số tất cả các phân phối $p(y \mid x)$ thỏa mãn tập dữ liệu huấn luyện, hãy chọn phân phối **phẳng nhất / ít định kiến chủ quan nhất** — tức cực đại hóa entropy có điều kiện:
$$\max_{p} \; H(p) = -\sum_{x, y} \tilde{p}(x)\, p(y \mid x) \log p(y \mid x)$$
với **ràng buộc kỳ vọng thực nghiệm khớp kỳ vọng mô hình** cho mọi đặc trưng $k$:
$$\hat{E}[f_k] = E_p[f_k], \qquad \text{trong đó } \hat{E}[f_k] = \frac{1}{N} \sum_{i=1}^{N} f_k(y^{(i)}, x^{(i)})$$
Giải bài toán nhân tử Lagrange này cho ra nghiệm duy nhất có dạng **Exponential Model** (cũng chính là Logistic Regression đa lớp / nhị phân):
$$p(y \mid x) = \frac{1}{Z(x)} \exp\left(\sum_{k} \lambda_k f_k(y, x)\right), \qquad Z(x) = \sum_{y' \in \mathcal{Y}} \exp\left(\sum_{k} \lambda_k f_k(y', x)\right)$$

### 4. Linear-Chain Conditional Random Field (CRF) (HW Bài tập 3)

Khi chuyển sang bài toán chuỗi $x = (x_1, \dots, x_T)$ và chuỗi nhãn $y = (y_1, \dots, y_T)$, mỗi hàm đặc trưng $f_k(y_t, y_{t-1}, x_t)$ có thể nhìn cả nhãn hiện tại $y_t$, nhãn liền trước $y_{t-1}$ và quan sát $x_t$ (thậm chí toàn bộ $x$). Xác suất có điều kiện của toàn chuỗi nhãn $y$ là:
$$p(y \mid x) = \frac{1}{Z(x)} \exp\left(\sum_{t=1}^{T} \sum_{k} \lambda_k f_k(y_t, y_{t-1}, x_t)\right)$$
trong đó **hàm phân hoạch (partition function) $Z(x)$** chuẩn hóa bằng cách lấy tổng trên **tất cả các chuỗi nhãn $y'$ khả dĩ**:
$$Z(x) = \sum_{y' \in \mathcal{Y}^T} \exp\left(\sum_{t=1}^{T} \sum_{k} \lambda_k f_k(y'_t, y'_{t-1}, x_t)\right)$$
- **Ưu điểm vượt trội so với HMM:** CRF chuẩn hóa toàn cục theo $Z(x)$ trên cả chuỗi, không cần giả định độc lập đầu ra $p(x_t \mid y_t)$ nên tích hợp tự do các đặc trưng ngữ cảnh phức tạp, đồng thời tránh được **lỗi thiên lệch nhãn (label-bias problem)** của các mô hình chuẩn hóa cục bộ.`,
      formulas: [
        {
          label: 'Mô hình Exponential / MaxEnt / Logistic Regression',
          latex: String.raw`p(y \mid x) = \frac{1}{Z(x)} \exp\left(\sum_{k} \lambda_k f_k(y, x)\right), \qquad Z(x) = \sum_{y'} \exp\left(\sum_{k} \lambda_k f_k(y', x)\right)`,
          meaning: String.raw`Phân phối có điều kiện tối đa hóa entropy dưới các ràng buộc kỳ vọng đặc trưng $\hat{E}[f_k] = E_p[f_k]$.`,
        },
        {
          label: 'Kỳ vọng thực nghiệm của Feature Function',
          latex: String.raw`\hat{E}[f_k] = \frac{1}{N} \sum_{i=1}^{N} f_k\big(y^{(i)}, x^{(i)}\big) = E_p[f_k]`,
          meaning: String.raw`Trung bình giá trị của $f_k$ quan sát được trên tập dữ liệu mẫu phải khớp với kỳ vọng theo mô hình.`,
        },
        {
          label: 'Xác suất chuỗi của Linear-Chain CRF',
          latex: String.raw`p(y \mid x) = \frac{1}{Z(x)} \exp\left(\sum_{t=1}^{T} \sum_{k} \lambda_k f_k(y_t, y_{t-1}, x_t)\right)`,
          meaning: String.raw`Tổng quát hóa MaxEnt cho dữ liệu chuỗi với hàm chuẩn hóa toàn cục $Z(x) = \sum_{y'} \exp(\text{score}(y', x))$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Sutton & McCallum: Naive Bayes $\leftrightarrow$ MaxEnt/Logistic Regression (đơn điểm); HMM $\leftrightarrow$ Linear-Chain CRF (chuỗi).`,
        String.raw`Naive Bayes viết dưới dạng log-linear có các trọng số $\lambda_k$ là $\log p(c)$ và $\log p(x_i \mid c)$.`,
        String.raw`Trong MaxEnt và CRF, mẫu số $Z(x)$ luôn đảm bảo $\sum_y p(y \mid x) = 1$; với CRF, tổng lấy trên toàn bộ $|\mathcal{Y}|^T$ chuỗi nhãn khả dĩ.`,
      ],
      commonPitfalls: [
        String.raw`Quên tính đầy đủ tất cả $|\mathcal{Y}|^T$ chuỗi nhãn khi tìm hàm phân hoạch $Z(x)$ trong bài tập Linear-Chain CRF.`,
        String.raw`Quên bước trạng thái biên $y_0$ tại $t=1$ khi tính đặc trưng chuyển tiếp $f(y_t, y_{t-1}, x_t)$ ở bước đầu tiên.`,
        String.raw`Nhầm lẫn hàm đặc trưng $f_k(y, x)$ trong Logistic Regression ($Y = \{-1, +1\}$) với hàm chỉ thị $0/1$ trong MaxEnt.`,
      ],
    },
  ],
  homework: [
    {
      id: 'hw8-q1',
      title: 'Bài tập 1: Logistic Regression và Feature Functions',
      sourcePdf: 'HW.pdf',
      statement: String.raw`Cho mô hình logistic regression với các feature functions:
$$f_1(y, x) = y \cdot x_1 \qquad \text{và} \qquad f_2(y, x) = y \cdot x_2$$
và trọng số $\lambda_1 = 0.5$, $\lambda_2 = -0.2$. Giả sử $\mathcal{Y} = \{-1, +1\}$ và $x = (2, 3)$.`,
      subQuestions: [
        {
          id: 'hw8-q1-a',
          label: 'a)',
          prompt: String.raw`Tính xác suất $p(y = +1 \mid x)$:`,
          checkType: 'number',
          expectedValue: 0.6900,
          tolerance: 0.005,
          unitOrFormatHint: 'Nhập số thập phân (làm tròn 4 chữ số, vd: 0.6900)',
          formulaHint: String.raw`Tính điểm số $S(y) = \lambda_1 f_1(y, x) + \lambda_2 f_2(y, x)$ cho $y = +1$ và $y = -1$, rồi tính $\frac{e^{S(+1)}}{e^{S(+1)} + e^{S(-1)}}$.`,
          stepByStepSolution: String.raw`Tính điểm số tuyến tính $S(y, x) = \lambda_1 f_1(y, x) + \lambda_2 f_2(y, x)$ cho từng nhãn:
- Với $y = +1$:
$$f_1(+1, x) = (+1)(2) = 2, \qquad f_2(+1, x) = (+1)(3) = 3$$
$$S(+1, x) = 0.5(2) + (-0.2)(3) = 1.0 - 0.6 = 0.4$$
- Với $y = -1$:
$$f_1(-1, x) = (-1)(2) = -2, \qquad f_2(-1, x) = (-1)(3) = -3$$
$$S(-1, x) = 0.5(-2) + (-0.2)(-3) = -1.0 + 0.6 = -0.4$$
Suy ra hàm chuẩn hóa $Z(x) = e^{0.4} + e^{-0.4} \approx 1.49182 + 0.67032 = 2.16214$, và:
$$p(y = +1 \mid x) = \frac{e^{0.4}}{e^{0.4} + e^{-0.4}} = \frac{1}{1 + e^{-0.8}} \approx \mathbf{0.6900} \quad (0.68997)$$`,
        },
        {
          id: 'hw8-q1-b',
          label: 'b)',
          prompt: String.raw`Tính xác suất $p(y = -1 \mid x)$:`,
          checkType: 'number',
          expectedValue: 0.3100,
          tolerance: 0.005,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.3100)',
          formulaHint: String.raw`Dùng $p(y = -1 \mid x) = 1 - p(y = +1 \mid x) = \frac{e^{S(-1, x)}}{Z(x)}$.`,
          stepByStepSolution: String.raw`Từ kết quả câu a):
$$p(y = -1 \mid x) = \frac{e^{-0.4}}{e^{0.4} + e^{-0.4}} = 1 - 0.68997 \approx \mathbf{0.3100} \quad (0.31003)$$`,
        },
        {
          id: 'hw8-q1-c',
          label: 'c)',
          prompt: String.raw`Phân lớp nhãn dự đoán $y$ cho $x$ theo mô hình logistic regression (nhập giá trị nhãn $+1$ hoặc $-1$):`,
          checkType: 'number',
          expectedValue: 1,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập 1 (hoặc +1) hay -1',
          formulaHint: String.raw`Chọn $y^* = \arg\max_{y \in \{-1, +1\}} p(y \mid x)$.`,
          stepByStepSolution: String.raw`Vì $p(y = +1 \mid x) \approx 0.6900 > p(y = -1 \mid x) \approx 0.3100$, mô hình phân lớp $x = (2, 3)$ vào nhãn **$y = +1$**.`,
        },
      ],
    },
    {
      id: 'hw8-q2',
      title: 'Bài tập 2: Maximum Entropy Model với Constraints',
      sourcePdf: 'HW.pdf',
      statement: String.raw`Cho tập dữ liệu gồm 2 điểm:
$$(x_1, y_1) = (1, A), \qquad (x_2, y_2) = (2, B)$$
Với các feature functions:
$$f_1(y, x) = \mathbf{1}(y = A) \cdot x, \qquad f_2(y, x) = \mathbf{1}(y = B) \cdot x$$`,
      subQuestions: [
        {
          id: 'hw8-q2-a1',
          label: 'a1)',
          prompt: String.raw`Tính giá trị kỳ vọng thực nghiệm $\hat{E}(f_1)$:`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập phân số 1/2 hoặc số thập phân 0.5',
          formulaHint: String.raw`Áp dụng $\hat{E}(f_1) = \frac{1}{N}\sum_{i=1}^N f_1(y_i, x_i)$ với $N = 2$.`,
          stepByStepSolution: String.raw`Tính $f_1$ trên từng điểm dữ liệu:
- Tại $(x_1, y_1) = (1, A)$: $f_1(A, 1) = \mathbf{1}(A = A) \cdot 1 = 1 \cdot 1 = 1$.
- Tại $(x_2, y_2) = (2, B)$: $f_1(B, 2) = \mathbf{1}(B = A) \cdot 2 = 0 \cdot 2 = 0$.
Kỳ vọng thực nghiệm của $f_1$:
$$\hat{E}(f_1) = \frac{1}{2}\big(f_1(A, 1) + f_1(B, 2)\big) = \frac{1 + 0}{2} = \mathbf{0.5}$$`,
        },
        {
          id: 'hw8-q2-a2',
          label: 'a2)',
          prompt: String.raw`Tính giá trị kỳ vọng thực nghiệm $\hat{E}(f_2)$:`,
          checkType: 'number',
          expectedValue: 1.0,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số nguyên hoặc số thập phân (vd: 1)',
          formulaHint: String.raw`Áp dụng $\hat{E}(f_2) = \frac{1}{N}\sum_{i=1}^N f_2(y_i, x_i)$ với $N = 2$.`,
          stepByStepSolution: String.raw`Tính $f_2$ trên từng điểm dữ liệu:
- Tại $(x_1, y_1) = (1, A)$: $f_2(A, 1) = \mathbf{1}(A = B) \cdot 1 = 0$.
- Tại $(x_2, y_2) = (2, B)$: $f_2(B, 2) = \mathbf{1}(B = B) \cdot 2 = 2$.
Kỳ vọng thực nghiệm của $f_2$:
$$\hat{E}(f_2) = \frac{1}{2}\big(f_2(A, 1) + f_2(B, 2)\big) = \frac{0 + 2}{2} = \mathbf{1.0}$$`,
        },
        {
          id: 'hw8-q2-b',
          label: 'b)',
          prompt: String.raw`Viết các ràng buộc cho mô hình Maximum Entropy.`,
          checkType: 'self_check',
          formulaHint: String.raw`Mô hình $p(y \mid x)$ phải có kỳ vọng mô hình $E_p(f_k) = \sum_{x, y} \tilde{p}(x) p(y \mid x) f_k(y, x)$ bằng đúng $\hat{E}(f_k)$, đồng thời $\sum_{y} p(y \mid x) = 1$.`,
          stepByStepSolution: String.raw`Với phân phối thực nghiệm $\tilde{p}(x_1=1) = \frac{1}{2}$ và $\tilde{p}(x_2=2) = \frac{1}{2}$, bộ ràng buộc của mô hình Maximum Entropy là:
1. **Ràng buộc khớp kỳ vọng đặc trưng:**
$$E_p(f_1) = \sum_{i=1}^{2} \tilde{p}(x_i) \sum_{y \in \{A, B\}} p(y \mid x_i) f_1(y, x_i) = \frac{1}{2}\big(p(A \mid 1)\cdot 1 + p(A \mid 2)\cdot 2\big) = \hat{E}(f_1) = 0.5$$
$$E_p(f_2) = \sum_{i=1}^{2} \tilde{p}(x_i) \sum_{y \in \{A, B\}} p(y \mid x_i) f_2(y, x_i) = \frac{1}{2}\big(p(B \mid 1)\cdot 1 + p(B \mid 2)\cdot 2\big) = \hat{E}(f_2) = 1.0$$
2. **Ràng buộc chuẩn hóa xác suất:**
$$p(A \mid x) + p(B \mid x) = 1, \quad p(y \mid x) \ge 0 \quad (\forall x \in \{1, 2\},\; y \in \{A, B\})$$`,
        },
        {
          id: 'hw8-q2-c',
          label: 'c)',
          prompt: String.raw`Viết công thức xác suất $p(y \mid x)$ dưới dạng exponential model.`,
          checkType: 'self_check',
          formulaHint: String.raw`Dùng $p(y \mid x) = \frac{1}{Z(x)} \exp(\lambda_1 f_1(y, x) + \lambda_2 f_2(y, x))$ rồi rút gọn theo từng nhãn $A, B$.`,
          stepByStepSolution: String.raw`Giải bài toán cực đại hóa entropy với nhân tử Lagrange $(\lambda_1, \lambda_2)$ cho ta mô hình hàm mũ:
$$p(y \mid x) = \frac{1}{Z(x)} \exp\big(\lambda_1 f_1(y, x) + \lambda_2 f_2(y, x)\big) = \frac{\exp\big(\lambda_1 \mathbf{1}(y=A)x + \lambda_2 \mathbf{1}(y=B)x\big)}{\exp(\lambda_1 x) + \exp(\lambda_2 x)}$$
Cụ thể:
$$p(y = A \mid x) = \frac{e^{\lambda_1 x}}{e^{\lambda_1 x} + e^{\lambda_2 x}}, \qquad p(y = B \mid x) = \frac{e^{\lambda_2 x}}{e^{\lambda_1 x} + e^{\lambda_2 x}}$$`,
        },
      ],
    },
    {
      id: 'hw8-q3',
      title: 'Bài tập 3: Conditional Random Fields (Linear-Chain CRF)',
      sourcePdf: 'HW.pdf',
      statement: String.raw`Cho chuỗi quan sát $x = (x_1, x_2) = (5, 10)$ và chuỗi nhãn $y = (y_1, y_2) = (0, 1)$, với tập nhãn khả dĩ tại mỗi bước là $\{0, 1\}$. Các feature functions:
$$f_1(y_t, y_{t-1}, x_t) = y_t \cdot x_t, \qquad f_2(y_t, y_{t-1}, x_t) = \mathbf{1}(y_t \neq y_{t-1})$$
Với trọng số $\lambda_1 = 0.1$, $\lambda_2 = -0.5$, giả sử $y_0 = 0$.`,
      subQuestions: [
        {
          id: 'hw8-q3-a1',
          label: 'a1)',
          prompt: String.raw`Tính hàm chuẩn hóa (partition function) $Z(x) = \sum_{y' \in \{0,1\}^2} \exp\big(\text{score}(y', x)\big)$:`,
          checkType: 'number',
          expectedValue: 5.9735,
          tolerance: 0.03,
          unitOrFormatHint: 'Nhập số thập phân (làm tròn 4 chữ số, vd: 5.9735)',
          formulaHint: String.raw`Liệt kê đủ 4 chuỗi nhãn $y' \in \{(0,0), (0,1), (1,0), (1,1)\}$, tính tổng $\sum_{t=1}^2 [\lambda_1 y'_t x_t + \lambda_2 \mathbf{1}(y'_t \neq y'_{t-1})]$ rồi lấy $\exp(\cdot)$ và cộng lại.`,
          stepByStepSolution: String.raw`Với $y_0 = 0$, $x_1 = 5$, $x_2 = 10$, điểm số của một chuỗi $y' = (y'_1, y'_2)$ là:
$$S(y') = \big[0.1(y'_1 \cdot 5) - 0.5\cdot\mathbf{1}(y'_1 \neq 0)\big] + \big[0.1(y'_2 \cdot 10) - 0.5\cdot\mathbf{1}(y'_2 \neq y'_1)\big]$$
Tính cho đủ cả $2^2 = 4$ chuỗi nhãn khả dĩ:
1. $y' = (0, 0)$: $S = (0 - 0) + (0 - 0) = 0 \implies e^{0} = 1.0000$
2. $y' = (0, 1)$: $S = (0 - 0) + (1.0 - 0.5) = 0.5 \implies e^{0.5} \approx 1.6487$
3. $y' = (1, 0)$: $S = (0.5 - 0.5) + (0 - 0.5) = -0.5 \implies e^{-0.5} \approx 0.6065$
4. $y' = (1, 1)$: $S = (0.5 - 0.5) + (1.0 - 0) = 1.0 \implies e^{1.0} \approx 2.7183$

Suy ra hàm chuẩn hóa:
$$Z(x) = 1.0000 + 1.6487 + 0.6065 + 2.7183 = \mathbf{5.9735}$$`,
        },
        {
          id: 'hw8-q3-a2',
          label: 'a2)',
          prompt: String.raw`Tính xác suất $p(y \mid x)$ cho $y = (0, 1)$ theo công thức CRF:`,
          checkType: 'number',
          expectedValue: 0.2760,
          tolerance: 0.005,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.2760)',
          formulaHint: String.raw`Lấy $\frac{\exp(S(0, 1))}{Z(x)} = \frac{e^{0.5}}{5.9735}$.`,
          stepByStepSolution: String.raw`Thay giá trị chưa chuẩn hóa $\exp(S(0, 1)) = e^{0.5} \approx 1.64872$ và $Z(x) \approx 5.97353$:
$$p\big(y = (0, 1) \mid x\big) = \frac{1.64872}{5.97353} \approx \mathbf{0.2760}$$`,
        },
        {
          id: 'hw8-q3-b',
          label: 'b)',
          prompt: String.raw`Tính xác suất cho chuỗi nhãn khác $y' = (1, 1)$ và so sánh với $y = (0, 1)$. Nhập giá trị $p(y' = (1, 1) \mid x)$:`,
          checkType: 'number',
          expectedValue: 0.4551,
          tolerance: 0.005,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.4551)',
          formulaHint: String.raw`Lấy $\frac{\exp(S(1, 1))}{Z(x)} = \frac{e^{1.0}}{5.9735}$.`,
          stepByStepSolution: String.raw`Với $y' = (1, 1)$, ta đã tính ở câu a1):
- Bước $t = 1$: $y'_1 = 1 \neq y_0 = 0 \implies 0.1(1 \cdot 5) - 0.5(1) = 0$.
- Bước $t = 2$: $y'_2 = 1 = y'_1 \implies 0.1(1 \cdot 10) - 0.5(0) = 1.0$.
Tổng điểm $S(1, 1) = 1.0$, giá trị chưa chuẩn hóa là $e^{1.0} \approx 2.71828$. Vậy:
$$p\big(y' = (1, 1) \mid x\big) = \frac{2.71828}{5.97353} \approx \mathbf{0.4551}$$
**So sánh:** $p(y' = (1,1) \mid x) \approx 0.4551 > p(y = (0,1) \mid x) \approx 0.2760$ (và đây cũng là chuỗi nhãn có xác suất cao nhất trong cả 4 chuỗi vì $y'_1 = 1$ hưởng thêm $0.1 \times 5 = 0.5$ bù vừa đủ cho chi phí chuyển nhãn từ $y_0=0$, sau đó giữ nguyên nhãn $1$ ở $t=2$ nên không bị phạt $\lambda_2 = -0.5$).`,
        },
      ],
    },
    {
      id: 'hw8-q4',
      title: 'Bài tập 4: Feature-Based Linear Classifier với Indicator Features',
      sourcePdf: 'HW.pdf',
      statement: String.raw`Cho bài toán phân lớp với tập nhãn $\mathcal{C} = \{\text{NUMBER}, \text{TEXT}\}$. Các feature functions:
$$f_1(c, x) = \mathbf{1}(c = \text{NUMBER}) \cdot \mathbf{1}(x \text{ chỉ chứa chữ số})$$
$$f_2(c, x) = \mathbf{1}(c = \text{TEXT}) \cdot \mathbf{1}(x \text{ chứa chữ cái})$$
Với trọng số $\lambda_1 = 2$, $\lambda_2 = 1$. Điểm số của lớp $c$ là $\text{Score}(c, x) = \lambda_1 f_1(c, x) + \lambda_2 f_2(c, x)$.`,
      subQuestions: [
        {
          id: 'hw8-q4-a',
          label: 'a)',
          prompt: String.raw`Tính điểm số cho $x = \text{"123"}$. Nhập điểm số $\text{Score}(\text{NUMBER}, \text{"123"})$:`,
          checkType: 'number',
          expectedValue: 2,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số nguyên',
          formulaHint: String.raw`Chuỗi "123" chỉ chứa chữ số và không chứa chữ cái.`,
          stepByStepSolution: String.raw`Với $x = \text{"123"}$ (chỉ gồm chữ số, không có chữ cái):
- Lớp **NUMBER**: $f_1(\text{NUMBER}, \text{"123"}) = 1 \cdot 1 = 1$, $f_2(\text{NUMBER}, \text{"123"}) = 0 \implies \text{Score}(\text{NUMBER}, \text{"123"}) = 2(1) + 1(0) = \mathbf{2}$.
- Lớp **TEXT**: $f_1(\text{TEXT}, \text{"123"}) = 0$, $f_2(\text{TEXT}, \text{"123"}) = 1 \cdot 0 = 0 \implies \text{Score}(\text{TEXT}, \text{"123"}) = 2(0) + 1(0) = \mathbf{0}$.`,
        },
        {
          id: 'hw8-q4-b',
          label: 'b)',
          prompt: String.raw`Tính điểm số cho $x = \text{"abc123"}$. Nhập điểm số $\text{Score}(\text{TEXT}, \text{"abc123"})$:`,
          checkType: 'number',
          expectedValue: 1,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số nguyên',
          formulaHint: String.raw`Chuỗi "abc123" có chứa chữ cái (nên không phải "chỉ chứa chữ số").`,
          stepByStepSolution: String.raw`Với $x = \text{"abc123"}$ (có chứa chữ cái, không phải chỉ toàn chữ số):
- Lớp **NUMBER**: $f_1(\text{NUMBER}, \text{"abc123"}) = 1 \cdot 0 = 0$, $f_2 = 0 \implies \text{Score}(\text{NUMBER}, \text{"abc123"}) = \mathbf{0}$.
- Lớp **TEXT**: $f_1 = 0$, $f_2(\text{TEXT}, \text{"abc123"}) = 1 \cdot 1 = 1 \implies \text{Score}(\text{TEXT}, \text{"abc123"}) = 2(0) + 1(1) = \mathbf{1}$.`,
        },
        {
          id: 'hw8-q4-c',
          label: 'c)',
          prompt: String.raw`Phân lớp cho mỗi chuỗi $x = \text{"123"}$ và $x = \text{"abc123"}$.`,
          checkType: 'self_check',
          formulaHint: String.raw`So sánh $\text{Score}(\text{NUMBER}, x)$ và $\text{Score}(\text{TEXT}, x)$ cho từng chuỗi.`,
          stepByStepSolution: String.raw`Chọn lớp có điểm số cao nhất $\hat{c} = \arg\max_{c \in \{\text{NUMBER}, \text{TEXT}\}} \text{Score}(c, x)$:
- Với $x = \text{"123"}$: $\text{Score}(\text{NUMBER}) = 2 > \text{Score}(\text{TEXT}) = 0 \implies$ Phân vào lớp **NUMBER**.
- Với $x = \text{"abc123"}$: $\text{Score}(\text{TEXT}) = 1 > \text{Score}(\text{NUMBER}) = 0 \implies$ Phân vào lớp **TEXT**.`,
        },
      ],
    },
    {
      id: 'hw8-q5',
      title: 'Bài tập 5: Naive Bayes như Exponential Model',
      sourcePdf: 'HW.pdf',
      statement: String.raw`Cho mô hình Naive Bayes với:
$$p(c) = 0.6, \qquad p(x_1 \mid c) = 0.7, \qquad p(x_2 \mid c) = 0.3$$
$$p(\bar{c}) = 0.4, \qquad p(x_1 \mid \bar{c}) = 0.2, \qquad p(x_2 \mid \bar{c}) = 0.8$$
Với $x = (x_1, x_2) = (1, 1)$ và $c$ là lớp tích cực.`,
      subQuestions: [
        {
          id: 'hw8-q5-a',
          label: 'a)',
          prompt: String.raw`Viết lại $c_{\text{NB}}$ dưới dạng exponential model với các feature functions thích hợp.`,
          checkType: 'self_check',
          formulaHint: String.raw`Viết $\log p(y, x) = \log p(y) + \sum_{i=1}^2 \log p(x_i \mid y)$ thành tổ hợp tuyến tính $\sum_k \lambda_k f_k(y, x)$ rồi đưa vào $\exp(\cdot)/Z(x)$.`,
          stepByStepSolution: String.raw`Định nghĩa các feature functions chỉ thị cho từng lớp $y \in \{c, \bar{c}\}$ và từng thuộc tính nhị phân $x_i$:
- $f_{0, c}(y, x) = \mathbf{1}(y = c)$, $\quad f_{0, \bar{c}}(y, x) = \mathbf{1}(y = \bar{c})$ với trọng số $\lambda_{0, c} = \ln p(c),\; \lambda_{0, \bar{c}} = \ln p(\bar{c})$.
- $f_{i, y'}(y, x) = \mathbf{1}(y = y') \cdot x_i$ ($i \in \{1, 2\},\; y' \in \{c, \bar{c}\}$) với trọng số $\lambda_{i, y'} = \ln p(x_i = 1 \mid y')$.

Khi đó $p(y, x) = \exp\big(\sum_k \lambda_k f_k(y, x)\big)$, và xác suất hậu nghiệm trở thành dạng **exponential model**:
$$p(y \mid x) = \frac{\exp\left(\lambda_{0,y} + \sum_{i=1}^{2} \lambda_{i,y} x_i\right)}{\sum_{y' \in \{c, \bar{c}\}} \exp\left(\lambda_{0,y'} + \sum_{i=1}^{2} \lambda_{i,y'} x_i\right)}, \qquad c_{\text{NB}} = \arg\max_{y \in \{c, \bar{c}\}} p(y \mid x)$$`,
        },
        {
          id: 'hw8-q5-b1',
          label: 'b1)',
          prompt: String.raw`Tính log-probability tự nhiên $\ln p(c, x)$ cho lớp $c$:`,
          checkType: 'number',
          expectedValue: -2.0715,
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập số thập phân âm (dùng logarit tự nhiên ln, vd: -2.0715)',
          formulaHint: String.raw`Tính $\ln p(c, x) = \ln p(c) + \ln p(x_1 \mid c) + \ln p(x_2 \mid c) = \ln(0.6 \times 0.7 \times 0.3)$.`,
          stepByStepSolution: String.raw`Ta có:
$$p(c, x) = p(c)\, p(x_1 \mid c)\, p(x_2 \mid c) = 0.6 \times 0.7 \times 0.3 = 0.126$$
Lấy logarit tự nhiên:
$$\ln p(c, x) = \ln(0.6) + \ln(0.7) + \ln(0.3) \approx -0.51083 - 0.35667 - 1.20397 = \mathbf{-2.0715}$$`,
        },
        {
          id: 'hw8-q5-b2',
          label: 'b2)',
          prompt: String.raw`Tính log-probability tự nhiên $\ln p(\bar{c}, x)$ cho lớp $\bar{c}$:`,
          checkType: 'number',
          expectedValue: -2.7489,
          tolerance: 0.02,
          unitOrFormatHint: 'Nhập số thập phân âm (dùng ln, vd: -2.7489)',
          formulaHint: String.raw`Tính $\ln p(\bar{c}, x) = \ln(0.4 \times 0.2 \times 0.8)$.`,
          stepByStepSolution: String.raw`Ta có:
$$p(\bar{c}, x) = p(\bar{c})\, p(x_1 \mid \bar{c})\, p(x_2 \mid \bar{c}) = 0.4 \times 0.2 \times 0.8 = 0.064$$
Lấy logarit tự nhiên:
$$\ln p(\bar{c}, x) = \ln(0.4) + \ln(0.2) + \ln(0.8) \approx -0.91629 - 1.60944 - 0.22314 = \mathbf{-2.7489}$$`,
        },
        {
          id: 'hw8-q5-c',
          label: 'c)',
          prompt: String.raw`Tính xác suất hậu nghiệm $p(c \mid x) = \frac{e^{\ln p(c, x)}}{e^{\ln p(c, x)} + e^{\ln p(\bar{c}, x)}}$ và kết luận phân lớp:`,
          checkType: 'number',
          expectedValue: 0.6632,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.6632)',
          formulaHint: String.raw`Dùng $p(c \mid x) = \frac{p(c, x)}{p(c, x) + p(\bar{c}, x)} = \frac{0.126}{0.126 + 0.064}$.`,
          stepByStepSolution: String.raw`Chuẩn hóa từ hai điểm log-probability (hay trực tiếp từ $0.126$ và $0.064$):
$$p(c \mid x) = \frac{e^{-2.0715}}{e^{-2.0715} + e^{-2.7489}} = \frac{0.126}{0.126 + 0.064} = \frac{0.126}{0.190} \approx \mathbf{0.6632}$$
Vì $p(c \mid x) \approx 0.6632 > 0.5$ (tương ứng $\ln p(c, x) = -2.0715 > \ln p(\bar{c}, x) = -2.7489$), ta phân lớp $x = (1, 1)$ vào lớp tích cực **$c$**.`,
        },
      ],
    },
    {
      id: 'hw8-q6',
      title: 'Bài tập 6 (Bổ sung chuẩn HCMUT): Ước lượng Tham số HMM có Giám sát (Supervised NER)',
      isSupplemental: true,
      statement: String.raw`Cho tập huấn luyện gồm 4 câu đã được gán nhãn thực thể tên (NER) với tập trạng thái ẩn $\mathcal{S} = \{\text{PER}, \text{O}\}$ và từ vựng quan sát $\{\text{An}, \text{Binh}, \text{gap}, \text{chao}\}$:
1. **Câu 1:** $\text{An}/\text{PER} \;\; \text{gap}/\text{O} \;\; \text{Binh}/\text{PER}$
2. **Câu 2:** $\text{Binh}/\text{PER} \;\; \text{chao}/\text{O} \;\; \text{An}/\text{PER}$
3. **Câu 3:** $\text{chao}/\text{O} \;\; \text{gap}/\text{O} \;\; \text{An}/\text{PER}$
4. **Câu 4:** $\text{An}/\text{PER} \;\; \text{Binh}/\text{PER} \;\; \text{chao}/\text{O} \;\; \text{Binh}/\text{PER}$

Áp dụng phương pháp đếm tần suất MLE trên Slide trang 52 (không dùng làm mịn Laplace).`,
      subQuestions: [
        {
          id: 'hw8-q6-a',
          label: 'a)',
          prompt: String.raw`Tính xác suất khởi đầu $\pi(\text{PER}) = p(y_1 = \text{PER})$:`,
          checkType: 'number',
          expectedValue: 0.75,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập phân số 3/4 hoặc số thập phân 0.75',
          formulaHint: String.raw`Đếm số câu bắt đầu bằng nhãn PER chia cho tổng số câu (4 câu).`,
          stepByStepSolution: String.raw`Xét nhãn đầu tiên của 4 câu:
- Câu 1 bắt đầu bằng **PER**, Câu 2 bằng **PER**, Câu 3 bằng **O**, Câu 4 bằng **PER**.
- Có $3$ trên $4$ câu bắt đầu bằng **PER**, nên:
$$\pi(\text{PER}) = \frac{3}{4} = \mathbf{0.75}, \qquad \pi(\text{O}) = \frac{1}{4} = 0.25$$`,
        },
        {
          id: 'hw8-q6-b1',
          label: 'b1)',
          prompt: String.raw`Tính xác suất chuyển trạng thái $P(\text{O} \mid \text{PER})$:`,
          checkType: 'number',
          expectedValue: 0.75,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập phân số 3/4 hoặc 0.75',
          formulaHint: String.raw`Đếm mọi cặp chuyển tiếp kề nhau xuất phát từ PER trong 4 câu (lưu ý nhãn đứng cuối câu không có chuyển tiếp kế tiếp).`,
          stepByStepSolution: String.raw`Liệt kê tất cả các chuyển tiếp xuất phát từ trạng thái **PER**:
- Câu 1: $\text{PER} \to \text{O}$ (từ *An* sang *gap*). (*Binh* ở cuối câu không chuyển tiếp).
- Câu 2: $\text{PER} \to \text{O}$ (từ *Binh* sang *chao*). (*An* cuối câu).
- Câu 3: không có chuyển tiếp nào xuất phát từ PER (*An* ở cuối câu).
- Câu 4: $\text{PER} \to \text{PER}$ (*An* $\to$ *Binh*) và $\text{PER} \to \text{O}$ (*Binh* $\to$ *chao*). (*Binh* ở cuối câu).

Tổng số lần chuyển tiếp ra khỏi PER là $1 + 1 + 0 + 2 = 4$ lần, trong đó có $3$ lần chuyển sang **O** và $1$ lần sang **PER**:
$$P(\text{O} \mid \text{PER}) = \frac{3}{4} = \mathbf{0.75}, \qquad P(\text{PER} \mid \text{PER}) = \frac{1}{4} = 0.25$$`,
        },
        {
          id: 'hw8-q6-b2',
          label: 'b2)',
          prompt: String.raw`Tính xác suất chuyển trạng thái $P(\text{PER} \mid \text{O})$:`,
          checkType: 'number',
          expectedValue: 0.8,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập phân số 4/5 hoặc 0.8',
          formulaHint: String.raw`Đếm mọi cặp chuyển tiếp kề nhau xuất phát từ O trong 4 câu.`,
          stepByStepSolution: String.raw`Liệt kê tất cả các chuyển tiếp xuất phát từ trạng thái **O**:
- Câu 1: $\text{O} \to \text{PER}$ (*gap* $\to$ *Binh*)
- Câu 2: $\text{O} \to \text{PER}$ (*chao* $\to$ *An*)
- Câu 3: $\text{O} \to \text{O}$ (*chao* $\to$ *gap*) và $\text{O} \to \text{PER}$ (*gap* $\to$ *An*)
- Câu 4: $\text{O} \to \text{PER}$ (*chao* $\to$ *Binh*)

Tổng số lần chuyển tiếp từ O là $5$, trong đó có $4$ lần sang **PER** và $1$ lần sang **O**:
$$P(\text{PER} \mid \text{O}) = \frac{4}{5} = \mathbf{0.8}, \qquad P(\text{O} \mid \text{O}) = \frac{1}{5} = 0.2$$`,
        },
        {
          id: 'hw8-q6-c1',
          label: 'c1)',
          prompt: String.raw`Tính xác suất phát xạ $P(\text{An} \mid \text{PER})$:`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập phân số 4/8 hoặc 0.5',
          formulaHint: String.raw`Đếm tổng số token mang nhãn PER trong cả 4 câu và số lần nhãn PER đi kèm từ "An".`,
          stepByStepSolution: String.raw`Liệt kê mọi token có nhãn **PER**:
- Câu 1: *An*, *Binh* (2)
- Câu 2: *Binh*, *An* (2)
- Câu 3: *An* (1)
- Câu 4: *An*, *Binh*, *Binh* (3)
Tổng cộng có $8$ token nhãn PER, trong đó từ *An* xuất hiện $4$ lần và *Binh* xuất hiện $4$ lần:
$$P(\text{An} \mid \text{PER}) = \frac{4}{8} = \mathbf{0.5}, \qquad P(\text{Binh} \mid \text{PER}) = \frac{4}{8} = 0.5$$`,
        },
        {
          id: 'hw8-q6-c2',
          label: 'c2)',
          prompt: String.raw`Tính xác suất phát xạ $P(\text{chao} \mid \text{O})$:`,
          checkType: 'number',
          expectedValue: 0.6,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập phân số 3/5 hoặc 0.6',
          formulaHint: String.raw`Đếm tổng số token mang nhãn O trong cả 4 câu và số lần nhãn O đi kèm từ "chao".`,
          stepByStepSolution: String.raw`Liệt kê mọi token có nhãn **O**:
- Câu 1: *gap* (1)
- Câu 2: *chao* (1)
- Câu 3: *chao*, *gap* (2)
- Câu 4: *chao* (1)
Tổng cộng có $5$ token nhãn O, trong đó *chao* xuất hiện $3$ lần và *gap* xuất hiện $2$ lần:
$$P(\text{chao} \mid \text{O}) = \frac{3}{5} = \mathbf{0.6}, \qquad P(\text{gap} \mid \text{O}) = \frac{2}{5} = 0.4$$`,
        },
      ],
    },
    {
      id: 'hw8-q7',
      title: 'Bài tập 7 (Bổ sung chuẩn HCMUT): Thuật toán Forward trên HMM 2 trạng thái',
      isSupplemental: true,
      statement: String.raw`Xét HMM chẩn đoán sức khỏe $\lambda = (\pi, A, B)$ với 2 trạng thái ẩn $\mathcal{S} = \{\text{H (Healthy)}, \text{F (Fever)}\}$ và 3 quan sát $\{\text{Normal}, \text{Cold}, \text{Dizzy}\}$:
- **Khởi đầu $\pi$:** $\pi(H) = 0.6$, $\pi(F) = 0.4$.
- **Chuyển trạng thái $A$:** $P(H \mid H) = 0.7$, $P(F \mid H) = 0.3$; $\quad P(H \mid F) = 0.4$, $P(F \mid F) = 0.6$.
- **Phát xạ $B$:**
  - Từ $H$: $P(\text{Normal} \mid H) = 0.5$, $P(\text{Cold} \mid H) = 0.4$, $P(\text{Dizzy} \mid H) = 0.1$.
  - Từ $F$: $P(\text{Normal} \mid F) = 0.1$, $P(\text{Cold} \mid F) = 0.3$, $P(\text{Dizzy} \mid F) = 0.6$.

Cho chuỗi quan sát trong 3 ngày liên tiếp: $O = (\text{Normal}, \text{Cold}, \text{Dizzy})$.`,
      subQuestions: [
        {
          id: 'hw8-q7-a',
          label: 'a)',
          prompt: String.raw`Khởi tạo bước $t = 1$ ($x_1 = \text{Normal}$): tính $\alpha_1(H)$:`,
          checkType: 'number',
          expectedValue: 0.3,
          tolerance: 0.005,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.3)',
          formulaHint: String.raw`Dùng $\alpha_1(s) = \pi(s) \cdot P(x_1 \mid s)$.`,
          stepByStepSolution: String.raw`Tại $t = 1$ ($x_1 = \text{Normal}$):
$$\alpha_1(H) = \pi(H) \cdot P(\text{Normal} \mid H) = 0.6 \times 0.5 = \mathbf{0.3}$$
$$\alpha_1(F) = \pi(F) \cdot P(\text{Normal} \mid F) = 0.4 \times 0.1 = 0.04$$`,
        },
        {
          id: 'hw8-q7-b',
          label: 'b)',
          prompt: String.raw`Tính bước quy hoạch động $t = 2$ ($x_2 = \text{Cold}$): tính $\alpha_2(H)$:`,
          checkType: 'number',
          expectedValue: 0.0904,
          tolerance: 0.001,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.0904)',
          formulaHint: String.raw`Dùng $\alpha_2(H) = P(\text{Cold} \mid H) \cdot \big[\alpha_1(H)P(H \mid H) + \alpha_1(F)P(H \mid F)\big]$.`,
          stepByStepSolution: String.raw`Tại $t = 2$ ($x_2 = \text{Cold}$):
$$\alpha_2(H) = 0.4 \times \big(0.3 \times 0.7 + 0.04 \times 0.4\big) = 0.4 \times (0.21 + 0.016) = 0.4 \times 0.226 = \mathbf{0.0904}$$
$$\alpha_2(F) = 0.3 \times \big(0.3 \times 0.3 + 0.04 \times 0.6\big) = 0.3 \times (0.09 + 0.024) = 0.3 \times 0.114 = 0.0342$$`,
        },
        {
          id: 'hw8-q7-c',
          label: 'c)',
          prompt: String.raw`Hoàn tất bước $t = 3$ ($x_3 = \text{Dizzy}$) và tính tổng xác suất quan sát $P(O \mid \lambda) = \alpha_3(H) + \alpha_3(F)$:`,
          checkType: 'number',
          expectedValue: 0.03628,
          tolerance: 0.0005,
          unitOrFormatHint: 'Nhập số thập phân 5 chữ số (vd: 0.03628)',
          formulaHint: String.raw`Tính $\alpha_3(H)$ và $\alpha_3(F)$ với $x_3 = \text{Dizzy}$ rồi cộng hai giá trị lại.`,
          stepByStepSolution: String.raw`Tại $t = 3$ ($x_3 = \text{Dizzy}$):
$$\alpha_3(H) = 0.1 \times \big(\alpha_2(H)\cdot 0.7 + \alpha_2(F)\cdot 0.4\big) = 0.1 \times (0.0904 \times 0.7 + 0.0342 \times 0.4)$$
$$= 0.1 \times (0.06328 + 0.01368) = 0.1 \times 0.07696 = 0.007696$$
$$\alpha_3(F) = 0.6 \times \big(\alpha_2(H)\cdot 0.3 + \alpha_2(F)\cdot 0.6\big) = 0.6 \times (0.0904 \times 0.3 + 0.0342 \times 0.6)$$
$$= 0.6 \times (0.02712 + 0.02052) = 0.6 \times 0.04764 = 0.028584$$
Tổng xác suất của chuỗi quan sát $O$ là:
$$P(O \mid \lambda) = \alpha_3(H) + \alpha_3(F) = 0.007696 + 0.028584 = \mathbf{0.03628}$$`,
        },
      ],
    },
    {
      id: 'hw8-q8',
      title: 'Bài tập 8 (Bổ sung chuẩn HCMUT): Giải mã Viterbi & Truy vết Backpointer',
      isSupplemental: true,
      statement: String.raw`Sử dụng đúng mô hình HMM $\lambda = (\pi, A, B)$ và chuỗi quan sát $O = (\text{Normal}, \text{Cold}, \text{Dizzy})$ ở **Bài tập 7**. Hãy áp dụng **thuật toán Viterbi** để tìm chuỗi trạng thái ẩn tối ưu nhất $Y^* = (y_1^*, y_2^*, y_3^*)$.`,
      subQuestions: [
        {
          id: 'hw8-q8-a',
          label: 'a)',
          prompt: String.raw`Tính giá trị Viterbi tại bước $t = 2$ ($x_2 = \text{Cold}$): nhập $v_2(H)$:`,
          checkType: 'number',
          expectedValue: 0.084,
          tolerance: 0.001,
          unitOrFormatHint: 'Nhập số thập phân (vd: 0.084)',
          formulaHint: String.raw`Với $v_1(H) = 0.3, v_1(F) = 0.04$, tính $v_2(H) = P(\text{Cold} \mid H) \cdot \max\big(v_1(H)P(H\mid H),\; v_1(F)P(H\mid F)\big)$.`,
          stepByStepSolution: String.raw`- **Bước $t = 1$ ($x_1 = \text{Normal}$):**
$$v_1(H) = 0.3, \qquad v_1(F) = 0.04$$
- **Bước $t = 2$ ($x_2 = \text{Cold}$):**
  - Xét nút $H$: so sánh nhánh $H \to H$: $0.3 \times 0.7 = 0.21$ vs nhánh $F \to H$: $0.04 \times 0.4 = 0.016$. Chọn $\max = 0.21$ (từ $H$), nên $\psi_2(H) = H$ và:
$$v_2(H) = 0.4 \times 0.21 = \mathbf{0.084}$$
  - Xét nút $F$: so sánh nhánh $H \to F$: $0.3 \times 0.3 = 0.09$ vs nhánh $F \to F$: $0.04 \times 0.6 = 0.024$. Chọn $\max = 0.09$ (từ $H$), nên $\psi_2(F) = H$ và:
$$v_2(F) = 0.3 \times 0.09 = 0.027$$`,
        },
        {
          id: 'hw8-q8-b',
          label: 'b)',
          prompt: String.raw`Hoàn tất bước $t = 3$ ($x_3 = \text{Dizzy}$) và tính xác suất đường đi tối ưu $v_3^* = \max_s v_3(s)$:`,
          checkType: 'number',
          expectedValue: 0.01512,
          tolerance: 0.0005,
          unitOrFormatHint: 'Nhập số thập phân 5 chữ số (vd: 0.01512)',
          formulaHint: String.raw`Tính $v_3(H)$ và $v_3(F)$ từ $v_2(H)=0.084, v_2(F)=0.027$ rồi lấy giá trị lớn hơn.`,
          stepByStepSolution: String.raw`Tại $t = 3$ ($x_3 = \text{Dizzy}$):
- Xét nút $H$:
  - Từ $H$: $0.084 \times 0.7 = 0.0588$
  - Từ $F$: $0.027 \times 0.4 = 0.0108$
  - Chọn $\max = 0.0588$ ($\psi_3(H) = H$), suy ra $v_3(H) = 0.1 \times 0.0588 = 0.00588$.
- Xét nút $F$:
  - Từ $H$: $0.084 \times 0.3 = 0.0252$
  - Từ $F$: $0.027 \times 0.6 = 0.0162$
  - Chọn $\max = 0.0252$ ($\psi_3(F) = H$), suy ra $v_3(F) = 0.6 \times 0.0252 = \mathbf{0.01512}$.

Vậy $v_3^* = \max(0.00588, 0.01512) = \mathbf{0.01512}$ (đạt được tại trạng thái $y_3^* = F$).`,
        },
        {
          id: 'hw8-q8-c',
          label: 'c)',
          prompt: String.raw`Truy vết ngược bằng backpointer để tìm chuỗi trạng thái tối ưu $Y^* = (y_1^*, y_2^*, y_3^*)$:`,
          checkType: 'text',
          expectedText: 'H-H-F',
          unitOrFormatHint: 'Nhập theo dạng chữ cái nối bằng gạch ngang, vd: H-H-F',
          formulaHint: String.raw`Bắt đầu từ $y_3^* = \arg\max_s v_3(s) = F$, tra ngược $y_2^* = \psi_3(y_3^*)$ và $y_1^* = \psi_2(y_2^*)$.`,
          stepByStepSolution: String.raw`Thực hiện truy vết ngược từ cuối chuỗi:
1. Tại $t = 3$: $v_3(F) = 0.01512 > v_3(H) = 0.00588 \implies y_3^* = \mathbf{F}$.
2. Tại $t = 2$: $y_2^* = \psi_3(F) = \mathbf{H}$.
3. Tại $t = 1$: $y_1^* = \psi_2(H) = \mathbf{H}$.

Vậy chuỗi trạng thái tối ưu là **$Y^* = (\text{H}, \text{H}, \text{F})$** (tức **H-H-F**), với xác suất đồng thời $p(H, H, F, O) = 0.01512$.`,
        },
      ],
    },
    {
      id: 'hw8-q9',
      title: 'Bài tập 9 (Bổ sung theo BayesNetIntroduction.pdf): Đại Số Nhân Tử & Variable Elimination',
      isSupplemental: true,
      statement: String.raw`Xét Mạng Bayes chuỗi $I \to S \to J$ (Trí thông minh $\to$ Điểm GPA $\to$ Việc làm) lấy nguyên bản từ slide **BayesNetIntroduction.pdf** trang 5:
- $P(I=\text{Low}) = 0.6,\quad P(I=\text{High}) = 0.4$
- $P(S=\text{Low} \mid I=\text{Low}) = 0.99,\quad P(S=\text{High} \mid I=\text{Low}) = 0.01$
- $P(S=\text{Low} \mid I=\text{High}) = 0.3,\quad P(S=\text{High} \mid I=\text{High}) = 0.7$
- $P(J=- \mid S=\text{Low}) = 0.7,\quad P(J=+ \mid S=\text{Low}) = 0.3$
- $P(J=- \mid S=\text{High}) = 0.4,\quad P(J=+ \mid S=\text{High}) = 0.6$

Biết ứng viên có việc làm tốt ($J = +$), hãy dùng **Factor Product, Factor Reduction & Variable Elimination** để suy luận xác suất ứng viên thông minh cao $P(I = \text{High} \mid J = +)$.`,
      subQuestions: [
        {
          id: 'hw8-q9-a',
          label: 'a)',
          prompt: String.raw`Nhân hai nhân tử $\phi_{12}(I, S) = \phi_1(I)\cdot \phi_2(S \mid I)$. Tính giá trị $\phi_{12}(I = \text{High}, S = \text{High})$:`,
          checkType: 'number',
          expectedValue: 0.28,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.28)',
          formulaHint: String.raw`$\phi_{12}(\text{High}, \text{High}) = P(I=\text{High}) \times P(S=\text{High} \mid I=\text{High})$.`,
          stepByStepSolution: String.raw`Bảng tích $\phi_{12}(I, S) = \phi_1(I)\cdot\phi_2(S \mid I)$ gồm 4 dòng:
- $(\text{Low}, \text{Low}) \to 0.6 \times 0.99 = 0.594$
- $(\text{Low}, \text{High}) \to 0.6 \times 0.01 = 0.006$
- $(\text{High}, \text{Low}) \to 0.4 \times 0.3 = 0.120$
- $(\text{High}, \text{High}) \to 0.4 \times 0.7 = \mathbf{0.280}$`,
        },
        {
          id: 'hw8-q9-b',
          label: 'b)',
          prompt: String.raw`Thu gọn nhân tử thứ ba theo bằng chứng $\phi_3[J = +](S)$, nhân với $\phi_{12}(I, S)$ và khử biến $S$ để thu được $\psi(I) = \sum_S \phi_{12}(I, S)\cdot \phi_3[J=+](S)$. Tính $\psi(I = \text{High})$:`,
          checkType: 'number',
          expectedValue: 0.204,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.204)',
          formulaHint: String.raw`$\phi_3[J=+](S=\text{Low}) = 0.3$ và $\phi_3[J=+](S=\text{High}) = 0.6$.`,
          stepByStepSolution: String.raw`Nhân với $\phi_3[J=+](S)$ rồi cộng biên theo $S \in \{\text{Low}, \text{High}\}$:
- $\psi(\text{High}) = \phi_{12}(\text{High}, \text{Low})\cdot 0.3 + \phi_{12}(\text{High}, \text{High})\cdot 0.6 = 0.120 \times 0.3 + 0.280 \times 0.6 = 0.036 + 0.168 = \mathbf{0.204}$
- (Tương tự $\psi(\text{Low}) = 0.594 \times 0.3 + 0.006 \times 0.6 = 0.1782 + 0.0036 = 0.1818$.)`,
        },
        {
          id: 'hw8-q9-c',
          label: 'c)',
          prompt: String.raw`Chuẩn hóa $\psi(I)$ để tính xác suất hậu nghiệm chẩn đoán $P(I = \text{High} \mid J = +)$ (làm tròn 4 chữ số thập phân):`,
          checkType: 'number',
          expectedValue: 0.5288,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân 4 chữ số (vd: 0.5288)',
          formulaHint: String.raw`$P(I=\text{High} \mid J=+) = \frac{\psi(\text{High})}{\psi(\text{Low}) + \psi(\text{High})}$.`,
          stepByStepSolution: String.raw`Tổng bằng chứng $P(J = +) = \psi(\text{Low}) + \psi(\text{High}) = 0.1818 + 0.2040 = 0.3858$.
$$P(I = \text{High} \mid J = +) = \frac{0.204}{0.3858} \approx \mathbf{0.5288}$$
*(Nhận xét: Trước khi thấy $J=+$, $P(I=\text{High}) = 0.40$; sau khi thấy có việc làm tốt, niềm tin tăng lên $52.88\%$!)*`,
        },
      ],
    },
    {
      id: 'hw8-q10',
      title: 'Bài tập 10 (Bổ sung theo HMM.pdf): Thuật toán Backward (βₜ) & Bước E của Baum–Welch',
      isSupplemental: true,
      statement: String.raw`Xét mô hình HMM 2 trạng thái $\{s_1, s_2\}$ và 2 ký hiệu quan sát $\{R, Y\}$:
- Khởi đầu: $\pi = [0.6,\; 0.4]$
- Chuyển trạng thái: $A = \begin{bmatrix} 0.7 & 0.3 \\ 0.4 & 0.6 \end{bmatrix}$
- Phát xạ (cột $R, Y$): $B = \begin{bmatrix} 0.5 & 0.5 \\ 0.2 & 0.8 \end{bmatrix}$

Cho chuỗi quan sát độ dài $T = 2$: $O = (O_1 = R,\; O_2 = Y)$. Thực hiện thuật toán Forward cho biết $\alpha_1 = [0.30,\; 0.08]$, $\alpha_2 = [0.121,\; 0.1104]$, và $P(O \mid \lambda) = 0.121 + 0.1104 = 0.2314$.`,
      subQuestions: [
        {
          id: 'hw8-q10-a',
          label: 'a)',
          prompt: String.raw`Khởi tạo $\beta_2(1) = \beta_2(2) = 1$. Dùng thuật toán Backward tính $\beta_1(1)$:`,
          checkType: 'number',
          expectedValue: 0.59,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.59)',
          formulaHint: String.raw`$\beta_1(1) = a_{11} b_1(O_2)\beta_2(1) + a_{12} b_2(O_2)\beta_2(2)$ với $O_2 = Y$.`,
          stepByStepSolution: String.raw`Tại $t = 1$, $O_2 = Y$ có $b_1(Y) = 0.5$ và $b_2(Y) = 0.8$:
$$\beta_1(1) = 0.7 \times 0.5 \times 1 + 0.3 \times 0.8 \times 1 = 0.35 + 0.24 = \mathbf{0.59}$$
(Tương tự $\beta_1(2) = 0.4 \times 0.5 \times 1 + 0.6 \times 0.8 \times 1 = 0.68$. Kiểm tra chéo: $\alpha_1(1)\beta_1(1) + \alpha_1(2)\beta_1(2) = 0.30(0.59) + 0.08(0.68) = 0.177 + 0.0544 = 0.2314 = P(O|\lambda)$!)`,
        },
        {
          id: 'hw8-q10-b',
          label: 'b)',
          prompt: String.raw`Tính xác suất hậu nghiệm ở trạng thái $s_1$ tại bước đầu tiên $\gamma_1(1) = \hat{\pi}_1 = \frac{\alpha_1(1)\beta_1(1)}{P(O \mid \lambda)}$ (làm tròn 4 chữ số thập phân):`,
          checkType: 'number',
          expectedValue: 0.7649,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân 4 chữ số (vd: 0.7649)',
          formulaHint: String.raw`Thay $\alpha_1(1) = 0.30, \beta_1(1) = 0.59, P(O\mid\lambda) = 0.2314$.`,
          stepByStepSolution: String.raw`$$\gamma_1(1) = \frac{0.30 \times 0.59}{0.2314} = \frac{0.177}{0.2314} \approx \mathbf{0.7649}$$
Trong bước M của Baum–Welch, giá trị khởi đầu được cập nhật thành $\hat{\pi}_1 = 0.7649$ (và $\hat{\pi}_2 = 1 - 0.7649 = 0.2351$).`,
        },
        {
          id: 'hw8-q10-c',
          label: 'c)',
          prompt: String.raw`Tính xác suất chuyển tiếp đồng thời $\xi_1(1, 2) = P(q_1 = s_1, q_2 = s_2 \mid O, \lambda)$ (làm tròn 4 chữ số thập phân):`,
          checkType: 'number',
          expectedValue: 0.3111,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân 4 chữ số (vd: 0.3111)',
          formulaHint: String.raw`$\xi_1(1, 2) = \frac{\alpha_1(1)\, a_{12}\, b_2(O_2)\, \beta_2(2)}{P(O \mid \lambda)}$.`,
          stepByStepSolution: String.raw`Thay $\alpha_1(1) = 0.30$, $a_{12} = 0.3$, $b_2(Y) = 0.8$, $\beta_2(2) = 1$:
$$\xi_1(1, 2) = \frac{0.30 \times 0.3 \times 0.8 \times 1}{0.2314} = \frac{0.072}{0.2314} \approx \mathbf{0.3111}$$`,
        },
      ],
    },
  ],
};
