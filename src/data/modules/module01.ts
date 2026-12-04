import { CourseModule } from '../../types/course';

export const module01: CourseModule = {
  id: 'm01',
  number: 1,
  part: 'classical',
  title: 'Nhập Môn Học Máy & Độ Đo Đánh Giá',
  englishTitle: 'Introduction to Machine Learning & Evaluation Metrics',
  subtitle:
    'Nắm vững bản chất Học Máy (T-P-E), các loại hình học, quy trình Train/Val/Test & K-Fold CV, phân rã Bias–Variance, Inductive Bias và toàn bộ hệ thống độ đo Phân loại & Hồi quy.',
  estimatedMinutes: 110,
  prerequisites: ['m00'],
  pdfResources: [
    {
      title: 'Chapter 1 - Introduction',
      filename: 'Chapter 1 - Introduction.pdf',
      type: 'slide',
      pageCount: 32,
    },
    {
      title: 'Giới thiệu về Học Máy (Bài tập về nhà)',
      filename: 'Introduction_ML_HW_VN.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'm01-s1',
      title: '1. Học Máy là gì & Các loại hình Học Máy',
      englishTerms: [
        'Task - Performance - Experience (T-P-E)',
        'Supervised Learning',
        'Unsupervised Learning',
        'Reinforcement Learning',
        'Evolutionary Learning',
        'Classification vs Regression',
      ],
      slidePages: '2–12 (Chapter 1 - Introduction.pdf)',
      whyItMatters: String.raw`Lập trình truyền thống yêu cầu con người viết tay từng luật if-else tường minh — điều bất khả thi với nhận diện ảnh, lọc thư rác hay dự đoán giá nhà khi có hàng trăm yếu tố tương tác phức tạp. Học Máy (Machine Learning) đảo ngược cách tiếp cận: đưa dữ liệu vào để máy tự rút ra quy luật. Hiểu đúng bài toán thuộc loại hình nào là bước đầu tiên quyết định toàn bộ kiến trúc và thuật toán bạn sẽ dùng.`,
      intuition: String.raw`Thay vì dạy một đứa trẻ danh sách 500 quy tắc "voi phải có vòi dài > 1m, màu xám...", bạn chỉ cần cho trẻ xem 100 tấm ảnh ghi rõ "đây là con voi (+)" và "đây không phải voi (-)". Trẻ tự tổng quát hóa khái niệm "voi" và nhận ra được một con voi chưa từng thấy bao giờ. Như slide nhấn mạnh: **Học là một quá trình tổng quát hóa hay quy nạp (generalization / induction)** từ kinh nghiệm quá khứ sang tình huống mới.`,
      mathContent: String.raw`### 1.1 Hai định nghĩa kinh điển của Học Máy (Slide trang 3–6)

- **Arthur Samuel (1959):** *"Lĩnh vực nghiên cứu giúp máy tính có khả năng học mà không cần được lập trình tường minh (without being explicitly programmed)."*
- **Tom Mitchell (1997):** *"Một chương trình máy tính được nói là học từ **kinh nghiệm $E$ (Experience)** đối với một lớp **nhiệm vụ $T$ (Task)** và **thước đo hiệu năng $P$ (Performance measure)**, nếu hiệu năng của nó ở các nhiệm vụ trong $T$, đo bằng $P$, được cải thiện theo kinh nghiệm $E$."*

**Ví dụ minh họa bộ ba $(T, P, E)$:**
1. *Nhận diện con voi (Slide trang 7):* Cho bảng kinh nghiệm gồm 6 con vật với 5 thuộc tính nhị phân (Gray?, Mammal?, Large?, Vegetarian?, Wild?) và nhãn Elephant ($+/-$).
   - $T$: Phân loại xem một con vật mới (ví dụ mẫu 7, 8, 9 đang là dấu $?$) có phải voi không.
   - $P$: Tỷ lệ phân loại đúng (Accuracy) hoặc F1-Score.
   - $E$: Tập 6 ví dụ đã gán nhãn trong bảng.
2. *Chơi cờ vua:* $T$ = chơi cờ, $P$ = tỷ lệ thắng, $E$ = các ván tự đấu với chính mình.

### 1.2 Bốn loại hình Học Máy (Slide trang 10–12)

1. **Học có giám sát (Supervised Learning):** Thuật toán học trên dữ liệu **có nhãn** $(x_i, y_i)$ (biết đầu ra mong muốn). Đây là nhánh phổ biến nhất, gồm 2 bài toán chính:
   - **Phân loại (Classification):** Đầu ra $y$ là nhãn rời rạc (ví dụ: Spam / Không Spam, chữ số $0 \dots 9$, bệnh / khỏe).
   - **Hồi quy (Regression):** Đầu ra $y \in \mathbb{R}$ là giá trị liên tục (ví dụ: dự đoán giá nhà, nhiệt độ, doanh thu) — tìm đường cong đi càng gần các điểm dữ liệu càng tốt.
2. **Học không giám sát (Unsupervised Learning):** Dữ liệu **không có nhãn** $\{x_i\}$ (không biết đầu ra mong muốn). Máy tự tìm cấu trúc ẩn như gom cụm (Clustering) hay giảm chiều dữ liệu (PCA, t-SNE).
3. **Học tăng cường (Reinforcement Learning):** Nằm giữa có giám sát và không giám sát. Tác tử (agent) thử hành động trong môi trường và nhận tín hiệu thưởng/phạt (reward): nó **được báo khi trả lời sai nhưng không được chỉ trực tiếp đáp án đúng là gì** (ví dụ: robot tập đi, AlphaGo).
4. **Học tiến hóa (Evolutionary Learning):** Xem tiến hóa sinh học (chọn lọc tự nhiên, lai ghép, đột biến) như một quá trình học để tăng khả năng sống sót và sinh sản (ví dụ: Giải thuật di truyền — Genetic Algorithm).`,
      formulas: [
        {
          label: 'Dữ liệu Học có giám sát',
          latex: String.raw`\mathcal{D} = \{(x_i, y_i)\}_{i=1}^{N}, \qquad \hat{y} = f_\theta(x)`,
          meaning: String.raw`Mỗi mẫu gồm vector đặc trưng $x_i$ và nhãn đúng $y_i$; mục tiêu là học hàm $f_\theta$ xấp xỉ ánh xạ thật.`,
        },
        {
          label: 'Phân biệt Classification & Regression',
          latex: String.raw`y \in \{1, \dots, C\} \text{ (Classification)} \quad \text{vs.} \quad y \in \mathbb{R} \text{ (Regression)}`,
          meaning: String.raw`Phân loại dự đoán nhãn rời rạc; hồi quy dự đoán đại lượng số liên tục.`,
        },
      ],
      keyTakeaways: [
        String.raw`Mọi bài toán ML chuẩn đều phải định nghĩa rõ bộ ba của Tom Mitchell: Task $T$, Performance $P$, Experience $E$.`,
        String.raw`Supervised learning có nhãn $(x, y)$; Unsupervised learning chỉ có $(x)$; Reinforcement learning chỉ có phản hồi thưởng/phạt theo chuỗi hành động.`,
        String.raw`Classification trả về lớp rời rạc, Regression trả về số liên tục.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm lẫn bài toán dự đoán điểm số liên tục (Regression) với phân loại (Classification) chỉ vì nhãn là số — ví dụ mã lớp 0, 1, 2 (mèo, chó, chim) là Classification dù dùng số nguyên!`,
        String.raw`Quên rằng Reinforcement Learning biết hành động sai (qua phần thưởng thấp/âm) nhưng không có nhãn đáp án tối ưu trực tiếp ở từng bước như Supervised Learning.`,
      ],
    },
    {
      id: 'm01-s2',
      title: '2. Quy trình Học Máy, K-Fold Cross-Validation & Kiểm định thống kê',
      englishTerms: [
        'Training - Validation - Testing',
        'Data Leakage',
        'K-Fold Cross-Validation',
        'Statistical Significance Test',
        'Null Hypothesis',
      ],
      slidePages: '13–17 (Chapter 1 - Introduction.pdf)',
      whyItMatters: String.raw`Một sinh viên mới làm ML rất hay mắc lỗi đánh giá mô hình ngay trên tập dữ liệu đã dùng để học — kết quả đạt 99% nhưng ra thực tế lại đoán sai hoàn toàn. Quy trình chia tập Train/Validation/Test, K-Fold Cross-Validation và kiểm định ý nghĩa thống kê là "hàng rào khoa học" đảm bảo mô hình thật sự tổng quát hóa tốt chứ không học vẹt hay ăn may.`,
      intuition: String.raw`Hãy hình dung việc ôn thi:
- **Training set** là sách bài tập có lời giải để bạn học phương pháp.
- **Validation set** là bộ đề thi thử để bạn tự canh chỉnh chiến thuật (chọn siêu tham số như độ sâu cây, learning rate $\eta$, bậc đa thức $d$).
- **Test set** là đề thi thật được niêm phong tuyệt đối cho đến phút cuối: bạn chỉ được làm đúng một lần để đánh giá năng lực thực sự. Nếu bạn lén xem đề thi thật trong lúc ôn (data leakage), điểm thi không còn giá trị phản ánh năng lực!`,
      mathContent: String.raw`### 2.1 Ba pha của Học Máy (Slide trang 13–14)

Một quy trình Học Máy chuẩn gồm 3 pha tách biệt với 3 phần dữ liệu độc lập:
1. **Training (Huấn luyện):** Học các tham số mô hình (ví dụ trọng số $w, b$) trên tập Train.
2. **Validation / Development (Thẩm định):** Đánh giá các ứng viên mô hình khác nhau, tinh chỉnh **siêu tham số (hyperparameters)** và quyết định dừng sớm (early stopping).
3. **Testing (Kiểm thử):** Đánh giá lần cuối trên tập Test hoàn toàn chưa từng đụng tới trong hai pha trước để báo cáo hiệu năng khách quan.

### 2.2 K-Fold Cross-Validation (Slide trang 15)

Khi lượng dữ liệu nhỏ, việc trích riêng một tập Validation cố định làm lãng phí dữ liệu huấn luyện và kết quả dễ phụ thuộc may rủi vào cách chia. **K-Fold Cross-Validation** giải quyết bằng cách:
- Chia ngẫu nhiên tập dữ liệu (thường là phần Train+Val) thành $k$ phần bằng nhau (**folds**), phổ biến nhất là $k = 5$ hoặc $k = 10$.
- Lặp $k$ vòng: ở vòng thứ $i$, giữ fold $i$ làm tập kiểm định, dùng $k - 1$ fold còn lại để huấn luyện, thu được điểm số $P_i$.
- Lấy trung bình (và độ lệch chuẩn) qua cả $k$ lần chạy:

$$\bar{P}_{CV} = \frac{1}{k} \sum_{i=1}^{k} P_i$$

Ưu điểm: Mọi mẫu dữ liệu đều được làm kiểm định đúng 1 lần và tham gia huấn luyện $k-1$ lần.

### 2.3 Kiểm định ý nghĩa thống kê (Statistical Significance Test — Slide trang 16)

Giả sử Hệ thống A đạt Accuracy $86.2\%$ và Hệ thống B đạt $85.7\%$ trên tập Test. Liệu A có thật sự tốt hơn B, hay chỉ do ngẫu nhiên của cách chọn mẫu?

**Kiểm định ý nghĩa thống kê** đặt ra **giả thuyết không ($H_0$ — Null hypothesis):** *"Hai hệ thống được so sánh có hiệu năng tương đương nhau dù giá trị độ đo quan sát được có khác nhau."*
- Ta tính giá trị $p$-value (xác suất quan sát được độ chênh lệch lớn ít nhất bằng thực tế nếu $H_0$ đúng).
- Nếu $p < \alpha$ (thường ngưỡng $\alpha = 0.05$), ta **bác bỏ $H_0$** và kết luận sự cải thiện có ý nghĩa thống kê (ví dụ dùng Paired $t$-test trên kết quả $k$-fold CV hoặc McNemar's test trên tập Test).`,
      formulas: [
        {
          label: 'Điểm trung bình K-Fold Cross-Validation',
          latex: String.raw`\bar{P}_{\mathrm{CV}} = \frac{1}{k} \sum_{i=1}^{k} P_i`,
          meaning: String.raw`Ước lượng hiệu năng ổn định hơn nhờ trung bình hóa trên $k$ lần chia dữ liệu.`,
        },
        {
          label: 'Quy tắc bác bỏ giả thuyết không',
          latex: String.raw`p\text{-value} < \alpha \quad (\alpha = 0.05) \implies \text{Bác bỏ } H_0`,
          meaning: String.raw`Khẳng định sự khác biệt hiệu năng giữa hai mô hình không phải do may mắn ngẫu nhiên.`,
        },
      ],
      keyTakeaways: [
        String.raw`Luôn tách biệt rạch ròi 3 vai trò: Train (học tham số), Validation (chọn siêu tham số), Test (báo cáo kết quả cuối).`,
        String.raw`K-Fold Cross-Validation dùng $k-1$ fold để train và $1$ fold để validate/test trong $k$ lượt, giúp đánh giá tin cậy khi dữ liệu ít.`,
        String.raw`Chỉ dựa vào con số trung bình cao hơn 0.5% chưa đủ kết luận mô hình tốt hơn — cần kiểm định thống kê để bác bỏ $H_0$.`,
      ],
      commonPitfalls: [
        String.raw`**Rò rỉ dữ liệu (Data leakage):** chuẩn hóa (StandardScaler) hoặc chọn đặc trưng trên toàn bộ dữ liệu trước khi chia Train/Test hoặc trước khi vào vòng lặp K-Fold — thông tin phân bố của tập Test đã bị lọt vào quá trình huấn luyện!`,
        String.raw`Tinh chỉnh siêu tham số trực tiếp dựa trên điểm của tập Test nhiều lần: khi đó tập Test thực chất đã biến thành tập Validation và ước lượng cuối bị lạc quan giả tạo.`,
      ],
    },
    {
      id: 'm01-s3',
      title: '3. Overfitting, Phân rã Bias–Variance & Inductive Bias',
      englishTerms: [
        'Overfitting & Underfitting',
        'Bias-Variance Decomposition',
        'Irreducible Error',
        'Inductive Bias',
        'Occam Razor',
      ],
      slidePages: '18, 23–32 (Chapter 1 - Introduction.pdf)',
      whyItMatters: String.raw`Câu hỏi kinh điển nhất trong Học Máy là: tại sao mô hình càng phức tạp (ví dụ đa thức bậc 9 đi qua 100% điểm huấn luyện) lại dự đoán tệ hơn mô hình đơn giản trên dữ liệu mới? Công thức phân rã Bias–Variance cho lời giải đáp toán học tuyệt đẹp, còn Inductive Bias giải thích vì sao không có thuật toán nào học được nếu không mang sẵn giả định tiên nghiệm.`,
      intuition: String.raw`**Underfitting (High Bias)** giống như học sinh lười chỉ học thuộc đúng 1 công thức đơn giản nên làm bài tập ở nhà lẫn bài thi thật đều điểm thấp. **Overfitting (High Variance)** giống như học sinh học vẹt từng con số lẻ trong đề cương: bài tập ở nhà đạt 10/10, nhưng chỉ cần đổi số một chút trong đề thi thật là sai bét vì đã học nhầm cả "nhiễu" ngẫu nhiên. Còn **Inductive Bias** chính là "lăng kính mặc định" của người học — chẳng hạn tin rằng đường ranh giới thẳng là tốt hơn đường ngoằn ngoèo.`,
      mathContent: String.raw`### 3.1 Overfitting & Underfitting (Slide trang 18)

- **Underfitting (Kém khớp):** Mô hình quá đơn giản, không nắm bắt được quy luật thật của dữ liệu $\implies$ sai số cao trên cả Train và Test.
- **Overfitting (Quá khớp):** Mô hình quá phức tạp, bám sát cả những dao động ngẫu nhiên của tập Train $\implies$ sai số Train rất thấp nhưng sai số Test tăng vọt.

**Hai nguyên nhân gốc rễ của Overfitting trên slide (trang 18):**
1. **Có nhiễu trong dữ liệu (Noise):** Mô hình cố uốn lượn để khớp luôn các điểm nhiễu.
2. **Số lượng mẫu huấn luyện quá ít:** Tập mẫu không đủ đại diện cho khái niệm mục tiêu thật sự.

### 3.2 Phân rã Độ chệch – Phương sai (Bias–Variance Decomposition)

Giả sử đầu ra thật tuân theo $y = f(x) + \varepsilon$, trong đó nhiễu $\varepsilon$ có kỳ vọng $\mathbb{E}[\varepsilon] = 0$ và phương sai $\mathrm{Var}(\varepsilon) = \sigma^2$. Mô hình $\hat{f}(x)$ được huấn luyện trên một tập Train ngẫu nhiên $\mathcal{D}$. Kỳ vọng sai số bình phương tại một điểm $x$ cố định khi lấy trung bình qua nhiều tập huấn luyện khác nhau phân rã chính xác thành 3 thành phần:

$$\mathbb{E}_{\mathcal{D}, \varepsilon}\left[\left(y - \hat{f}(x)\right)^2\right] = \underbrace{\left(\mathbb{E}[\hat{f}(x)] - f(x)\right)^2}_{\mathrm{Bias}^2} + \underbrace{\mathbb{E}\left[\left(\hat{f}(x) - \mathbb{E}[\hat{f}(x)]\right)^2\right]}_{\mathrm{Variance}} + \underbrace{\sigma^2}_{\text{Nhiễu}}$$

- **$\mathrm{Bias}^2$ (Độ chệch bình phương):** Sai khác giữa dự đoán trung bình $\mathbb{E}[\hat{f}(x)]$ và giá trị thật $f(x)$. Mô hình càng đơn giản $\implies$ Bias cao.
- **$\mathrm{Variance}$ (Phương sai):** Độ dao động của $\hat{f}(x)$ khi thay đổi tập Train. Mô hình càng phức tạp $\implies$ Variance cao.
- **$\sigma^2$ (Irreducible Error):** Nhiễu tự nhiên của dữ liệu, không mô hình nào triệt tiêu được.

**Quy luật đánh đổi (Bias–Variance Tradeoff):** Khi tăng độ phức tạp mô hình (ví dụ tăng bậc đa thức $d$), $\mathrm{Bias}^2$ giảm nhưng $\mathrm{Variance}$ tăng. Điểm tối ưu nằm ở đáy chữ U của đường tổng lỗi trên tập Test!

### 3.3 Thiên kiến quy nạp (Inductive Bias — Slide trang 23–32)

Xét ví dụ bảng trên slide trang 23:
- Mẫu 1: (Quality = Good, Price = Low) $\to$ Buy = Yes
- Mẫu 2: (Quality = Bad, Price = High) $\to$ Buy = No
- Mẫu 3: (Quality = Good, Price = High) $\to$ Buy = **?**
- Mẫu 4: (Quality = Bad, Price = Low) $\to$ Buy = **?**

Nếu không đặt trước giả định nào, mọi câu trả lời Yes/No cho Mẫu 3 và 4 đều hợp lý với tập Train! Slide kết luận: **"Một bộ học không đưa ra giả định tiên nghiệm nào về khái niệm mục tiêu thì không có cơ sở hợp lý để phân loại các mẫu chưa từng gặp."** Tập các giả định đó gọi là **Inductive Bias**.

**6 Inductive Bias kinh điển trong ML (Slide trang 27–32):**
1. **Maximum conditional independence:** Giả sử các đặc trưng độc lập có điều kiện khi biết nhãn lớp (*Naive Bayes*).
2. **Minimum cross-validation error:** Trong các giả thuyết ứng viên, chọn giả thuyết có lỗi Cross-Validation nhỏ nhất.
3. **Maximum margin:** Khi vẽ biên phân cách hai lớp, tối đa hóa bề rộng lề an toàn giữa hai lớp (*SVM*).
4. **Minimum description length (Occam's Razor):** Giả thuyết mô tả càng ngắn gọn/đơn giản thì càng có khả năng đúng cao (*Decision Tree pruning, Regularization*).
5. **Minimum features:** Trừ khi có bằng chứng rõ ràng đặc trưng là hữu ích, hãy loại bỏ nó (*Feature selection*).
6. **Nearest neighbors:** Giả sử các điểm nằm gần nhau trong không gian đặc trưng thuộc cùng một lớp (*k-NN*).`,
      formulas: [
        {
          label: 'Phân rã Bias–Variance',
          latex: String.raw`\mathrm{Error}(x) = \mathrm{Bias}\big(\hat{f}(x)\big)^2 + \mathrm{Var}\big(\hat{f}(x)\big) + \sigma^2`,
          meaning: String.raw`Tổng lỗi kỳ vọng = Độ chệch bình phương + Phương sai + Nhiễu bất khả kháng.`,
        },
        {
          label: 'Công thức Bias & Variance trên K tập Train',
          latex: String.raw`\bar{f}(x) = \frac{1}{K}\sum_{k=1}^{K}\hat{f}_k(x), \quad \mathrm{Bias}^2 = (\bar{f}(x) - f(x))^2, \quad \mathrm{Var} = \frac{1}{K}\sum_{k=1}^{K}(\hat{f}_k(x) - \bar{f}(x))^2`,
          meaning: String.raw`Tính trực tiếp từ dự đoán của mô hình khi huấn luyện lại trên $K$ tập dữ liệu khác nhau.`,
        },
      ],
      keyTakeaways: [
        String.raw`Overfitting xảy ra do nhiễu trong dữ liệu và số mẫu huấn luyện quá ít so với độ phức tạp mô hình.`,
        String.raw`Bias đo độ lệch hệ thống (quá đơn giản), Variance đo độ nhạy với tập Train (quá phức tạp).`,
        String.raw`Không có Inductive Bias thì không thể tổng quát hóa sang mẫu chưa gặp — mỗi thuật toán ML tương ứng với một kiểu Inductive Bias đặc trưng.`,
      ],
      commonPitfalls: [
        String.raw`Quên bình phương $\mathrm{Bias}$ khi cộng vào tổng lỗi: công thức đúng là $\mathrm{Bias}^2 + \mathrm{Variance} + \sigma^2$, không phải $|\mathrm{Bias}| + \mathrm{Variance}$.`,
        String.raw`Nhầm "Inductive Bias" với định kiến xấu hay Bias trong Bias–Variance: Inductive Bias là giả định cần thiết giúp thuật toán suy luận được trên dữ liệu mới.`,
      ],
    },
    {
      id: 'm01-s4',
      title: '4. Độ đo Phân loại (Nhị phân, Đa lớp) & Đường cong ROC–AUC',
      englishTerms: [
        'Confusion Matrix',
        'Accuracy, Precision, Recall, F1-Score',
        'Macro / Weighted / Micro Average',
        'ROC Curve & AUC',
      ],
      slidePages: '19–22 (Chapter 1) & Q1, Q4, Q5 (Introduction_ML_HW_VN.pdf)',
      whyItMatters: String.raw`Nếu tập dữ liệu có 99% giao dịch hợp lệ và 1% gian lận thẻ, một mô hình ngốc nghếch luôn đoán "Hợp lệ" vẫn đạt Accuracy 99% nhưng hoàn toàn vô dụng! Đó là lý do mọi kỹ sư ML đều phải thành thạo Confusion Matrix, Precision, Recall, F1, các kiểu trung bình đa lớp và đường cong ROC–AUC để chọn đúng thước đo cho bài toán.`,
      intuition: String.raw`Hãy nhớ mẹo kinh điển để không bao giờ nhầm Precision và Recall:
- **Precision (Độ chuẩn xác)** hỏi: *"Trong tất cả những người hệ thống **báo là bệnh**, có bao nhiêu phần trăm thực sự bị bệnh?"* (tránh báo động giả FP — rất quan trọng khi lọc Spam, tránh xóa nhầm email quan trọng).
- **Recall (Độ nhạy)** hỏi: *"Trong tất cả những người **thực sự bị bệnh**, hệ thống phát hiện được bao nhiêu phần trăm?"* (tránh bỏ sót FN — tối quan trọng trong chẩn đoán ung thư hay phát hiện gian lận).
- **F1-Score** là trung bình điều hòa ép cả hai chỉ số cùng phải cao; chỉ cần một cái tụt về 0 là F1 kéo tụt theo ngay.`,
      mathContent: String.raw`### 4.1 Ma trận nhầm lẫn nhị phân & 4 chỉ số cốt lõi (Slide trang 20–22)

Quy ước ma trận nhầm lẫn (hàng = Nhãn thực tế, cột = Nhãn dự đoán):

| Thực tế \ Dự đoán | Dương tính Dự đoán ($\hat{y}=1$) | Âm tính Dự đoán ($\hat{y}=0$) |
| :--- | :---: | :---: |
| **Dương tính Thực tế ($y=1$)** | **TP** (True Positive) | **FN** (False Negative) |
| **Âm tính Thực tế ($y=0$)** | **FP** (False Positive) | **TN** (True Negative) |

Từ 4 ô này ta tính ngay 4 độ đo chuẩn:

$$\mathrm{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}$$

$$\mathrm{Precision}\,(P) = \frac{TP}{TP + FP}, \qquad \mathrm{Recall}\,(R) = \frac{TP}{TP + FN}$$

$$F_1 = \frac{2 \cdot P \cdot R}{P + R} = \frac{2TP}{2TP + FP + FN}$$

### 4.2 Độ đo Phân loại Đa lớp (Multiclass Metrics)

Cho bài toán $C$ lớp với ma trận nhầm lẫn $M \in \mathbb{R}^{C \times C}$, trong đó $M_{ij}$ là số mẫu thực tế thuộc lớp $i$ được dự đoán thành lớp $j$. Tổng mẫu $N = \sum_{i,j} M_{ij}$, số mẫu thực tế của lớp $c$ (support) là $N_c = \sum_j M_{cj}$.
- **Precision và Recall của từng lớp $c$:**

$$P_c = \frac{M_{cc}}{\sum_{i=1}^C M_{ic}} = \frac{\text{Ô chéo hàng } c}{\text{Tổng cột } c}, \qquad R_c = \frac{M_{cc}}{\sum_{j=1}^C M_{cj}} = \frac{\text{Ô chéo hàng } c}{\text{Tổng hàng } c}$$

- **Accuracy tổng thể:** $\mathrm{Accuracy} = \frac{\sum_{c=1}^C M_{cc}}{N}$.
- **Macro-average (Trung bình vĩ mô):** Chia đều cho $C$ lớp (mọi lớp quan trọng ngang nhau dù ít hay nhiều mẫu):

$$\mathrm{Macro\text{-}P} = \frac{1}{C}\sum_{c=1}^{C} P_c, \qquad \mathrm{Macro\text{-}R} = \frac{1}{C}\sum_{c=1}^{C} R_c$$

- **Weighted-average (Trung bình theo trọng số):** Nhân trọng số bằng tỷ lệ số mẫu thực tế $N_c / N$:

$$\mathrm{Weighted\text{-}R} = \sum_{c=1}^{C} \frac{N_c}{N} R_c = \frac{\sum_{c=1}^C M_{cc}}{N} = \mathrm{Accuracy}$$

- **Micro-average (Trung bình vi mô):** Cộng dồn $TP_{\text{all}} = \sum_c TP_c$, $FP_{\text{all}} = \sum_c FP_c$, $FN_{\text{all}} = \sum_c FN_c$ trước khi chia. Trong phân loại đơn nhãn đa lớp, mỗi mẫu sai gây ra đúng 1 FP và 1 FN nên $\mathrm{Micro\text{-}P} = \mathrm{Micro\text{-}R} = \mathrm{Micro\text{-}F1} = \mathrm{Accuracy}$.

### 4.3 Đường cong ROC & Diễn giải xác suất của AUC

Khi mô hình trả về điểm xác suất/độ tin cậy $s \in [0, 1]$, thay đổi ngưỡng quyết định $\tau$ (dự đoán Dương nếu $s \ge \tau$) sẽ tạo ra các cặp $(\mathrm{FPR}, \mathrm{TPR})$ khác nhau:

$$\mathrm{TPR} = \mathrm{Recall} = \frac{TP}{TP + FN}, \qquad \mathrm{FPR} = \frac{FP}{FP + TN}$$

Vẽ $\mathrm{TPR}$ theo $\mathrm{FPR}$ khi $\tau$ chạy từ $1 \to 0$ ta được **đường cong ROC**. Diện tích dưới đường cong là **AUC** ($\in [0, 1]$, mô hình ngẫu nhiên có $\mathrm{AUC} = 0.5$, mô hình hoàn hảo có $\mathrm{AUC} = 1.0$).

**Diễn giải xác suất cực kỳ trực quan của AUC:** Nếu bốc ngẫu nhiên 1 mẫu Dương ($s^+$) và 1 mẫu Âm ($s^-$), thì $\mathrm{AUC}$ chính là xác suất bộ phân loại chấm điểm mẫu Dương cao hơn mẫu Âm:

$$\mathrm{AUC} = P(s^+ > s^-) + 0.5\, P(s^+ = s^-)$$

Với tập có $m$ mẫu dương và $n$ mẫu âm, ta chỉ việc xét đủ $m \times n$ cặp $(s^+, s^-)$ và đếm số cặp thắng (cặp hòa tính $0.5$) rồi chia cho $m \times n$.`,
      formulas: [
        {
          label: 'Accuracy, Precision, Recall & F1',
          latex: String.raw`P = \frac{TP}{TP + FP}, \quad R = \frac{TP}{TP + FN}, \quad F_1 = \frac{2PR}{P + R}`,
          meaning: String.raw`Bộ tứ độ đo kinh điển cho phân loại nhị phân (đặc biệt F1 cho dữ liệu mất cân bằng).`,
        },
        {
          label: 'Macro vs Weighted Average (C lớp)',
          latex: String.raw`\mathrm{Macro} = \frac{1}{C}\sum_{c=1}^{C} M_c, \qquad \mathrm{Weighted} = \sum_{c=1}^{C} \frac{N_c}{N} M_c`,
          meaning: String.raw`Macro coi trọng mọi lớp như nhau; Weighted nhân trọng số theo số mẫu thực tế $N_c$.`,
        },
        {
          label: 'Xác suất ROC-AUC',
          latex: String.raw`\mathrm{AUC} = P(s^+ > s^-) = \frac{\text{Số cặp } (s^+ > s^-) + 0.5 \times \text{Số cặp } (s^+ = s^-)}{|S^+| \cdot |S^-|}`,
          meaning: String.raw`Cách tính tay chính xác AUC không cần vẽ tích phân đường cong ROC.`,
        },
      ],
      keyTakeaways: [
        String.raw`Precision chia theo tổng dự đoán Dương (cột 1); Recall chia theo tổng thực tế Dương (hàng 1).`,
        String.raw`Trong phân loại đơn nhãn đa lớp: Weighted-Recall luôn bằng chính xác Accuracy.`,
        String.raw`ROC-AUC bất biến theo ngưỡng $\tau$ và tương đương xác suất $P(s^+ > s^-)$ xếp hạng đúng một cặp Dương–Âm.`,
      ],
      commonPitfalls: [
        String.raw`Đảo nhầm hàng và cột của Confusion Matrix: luôn kiểm tra kỹ chú thích đề bài xem hàng là Thực tế hay Dự đoán trước khi xác định FP và FN.`,
        String.raw`Dùng trung bình cộng $\frac{P+R}{2}$ thay cho trung bình điều hòa $F_1 = \frac{2PR}{P+R}$: nếu $P=1.0, R=0.0$ thì trung bình cộng là $0.5$, còn $F_1 = 0$!`,
      ],
    },
    {
      id: 'm01-s5',
      title: '5. Độ đo Hồi quy (MAE, MSE, RMSE & R²)',
      englishTerms: [
        'Mean Absolute Error (MAE)',
        'Mean Squared Error (MSE)',
        'Root Mean Squared Error (RMSE)',
        'Coefficient of Determination (R2)',
      ],
      slidePages: 'Q2 (Introduction_ML_HW_VN.pdf)',
      whyItMatters: String.raw`Trong bài toán Hồi quy (dự đoán giá nhà, nhiệt độ, doanh số), mô hình không trả lời Đúng/Sai tuyệt đối mà lệch so với giá trị thật một khoảng $y_i - \hat{y}_i$. Ta cần biết độ lệch trung bình là bao nhiêu (MAE, RMSE), có nhạy với giá trị ngoại lai (outlier) hay không (MSE vs MAE), và mô hình có thật sự tốt hơn việc chỉ đoán bừa bằng giá trị trung bình hay không ($R^2$).`,
      intuition: String.raw`- **MAE** giống như bạn cộng thẳng số tiền bị lệch mỗi lần đoán giá nhà rồi chia đều — lỗi lệch 2 tỷ chỉ nặng gấp đôi lỗi lệch 1 tỷ.
- **MSE / RMSE** bình phương sai số lên trước khi lấy trung bình — lỗi lệch 2 tỷ sẽ bị phạt nặng gấp **4 lần** lỗi lệch 1 tỷ! Do đó MSE rất ghét những điểm dự đoán sai quá xa (outlier).
- **$R^2$ (Hệ số xác định)** trả lời câu hỏi: *"Mô hình của bạn giải thích được bao nhiêu phần trăm biến thiên của dữ liệu so với một người lười biếng lúc nào cũng đoán bằng con số trung bình $\bar{y}$?"*`,
      mathContent: String.raw`Cho tập gồm $n$ mẫu có giá trị thực tế $y_1, \dots, y_n$ (trung bình $\bar{y} = \frac{1}{n}\sum_{i=1}^n y_i$) và giá trị dự đoán $\hat{y}_1, \dots, \hat{y}_n$.

1. **Sai số tuyệt đối trung bình (MAE — Mean Absolute Error):**

$$\mathrm{MAE} = \frac{1}{n} \sum_{i=1}^{n} |y_i - \hat{y}_i|$$

Cùng đơn vị với $y$, bền vững trước nhiễu ngoại lai (outlier), nhưng hàm $|x|$ không khả vi tại $0$.

2. **Sai số bình phương trung bình (MSE — Mean Squared Error):**

$$\mathrm{MSE} = \frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2$$

Khả vi trơn khắp nơi (rất dễ tối ưu bằng Gradient Descent), phạt rất nặng các sai số lớn, đơn vị là bình phương đơn vị của $y$.

3. **Căn bậc hai của MSE (RMSE — Root Mean Squared Error):**

$$\mathrm{RMSE} = \sqrt{\mathrm{MSE}} = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2}$$

Đưa đơn vị đo quay về giống đơn vị gốc của $y$ để dễ diễn giải như MAE, nhưng vẫn giữ tính chất nhạy với sai số lớn (luôn có $\mathrm{RMSE} \ge \mathrm{MAE}$).

4. **Hệ số xác định ($R^2$ — Coefficient of Determination):**

$$R^2 = 1 - \frac{SS_{\mathrm{res}}}{SS_{\mathrm{tot}}} = 1 - \frac{\sum_{i=1}^{n} (y_i - \hat{y}_i)^2}{\sum_{i=1}^{n} (y_i - \bar{y})^2}$$

- $R^2 = 1$: mô hình dự đoán hoàn hảo ($\hat{y}_i = y_i$ mọi điểm).
- $R^2 = 0$: mô hình chỉ ngang ngửa việc luôn đoán bằng trung bình $\bar{y}$.
- $R^2 < 0$: mô hình còn tệ hơn cả đoán bằng $\bar{y}$!`,
      formulas: [
        {
          label: 'MAE, MSE & RMSE',
          latex: String.raw`\mathrm{MAE} = \frac{1}{n}\sum_{i=1}^n |y_i - \hat{y}_i|, \quad \mathrm{MSE} = \frac{1}{n}\sum_{i=1}^n (y_i - \hat{y}_i)^2, \quad \mathrm{RMSE} = \sqrt{\mathrm{MSE}}`,
          meaning: String.raw`Ba thước đo độ lớn sai số phổ biến nhất của bài toán Hồi quy.`,
        },
        {
          label: 'Hệ số xác định R²',
          latex: String.raw`R^2 = 1 - \frac{\sum_{i=1}^n (y_i - \hat{y}_i)^2}{\sum_{i=1}^n (y_i - \bar{y})^2}`,
          meaning: String.raw`Tỷ lệ phương sai của $y$ được mô hình giải thích được (càng gần 1 càng tốt).`,
        },
      ],
      keyTakeaways: [
        String.raw`Luôn có bất đẳng thức $\mathrm{MAE} \le \mathrm{RMSE}$ (dấu bằng khi mọi sai số $|y_i - \hat{y}_i|$ bằng nhau).`,
        String.raw`MAE ít nhạy với outlier; MSE/RMSE phạt nặng sai số lớn nhờ phép bình phương.`,
        String.raw`Mẹo tính nhanh $R^2$: mẫu số $SS_{\mathrm{tot}} = n \cdot \mathrm{Var}(y)$ và tử số $SS_{\mathrm{res}} = n \cdot \mathrm{MSE}$, nên $R^2 = 1 - \frac{\mathrm{MSE}}{\mathrm{Var}(y)}$.`,
      ],
      commonPitfalls: [
        String.raw`Tưởng rằng $R^2$ luôn nằm trong $[0, 1]$: thực tế trên tập Test hoặc với mô hình hồi quy phi tuyến, $R^2$ hoàn toàn có thể mang giá trị âm ($R^2 < 0$)!`,
        String.raw`Quên lấy căn bậc hai khi tính RMSE từ MSE, hoặc dùng nhầm $\bar{\hat{y}}$ thay cho $\bar{y}$ (trung bình giá trị thực tế) ở mẫu số của $R^2$.`,
      ],
    },
  ],
  homework: [
    {
      id: 'm01-hw1',
      title: '1. Tính toán Ma trận Nhầm lẫn',
      sourcePdf: 'Introduction_ML_HW_VN.pdf',
      statement: String.raw`Cho ma trận nhầm lẫn sau cho một bài toán phân loại nhị phân:

$$\begin{bmatrix} 80 & 10 \\ 5 & 105 \end{bmatrix}$$

trong đó các hàng đại diện cho Lớp Dương tính Thực tế và Lớp Âm tính Thực tế, các cột đại diện cho Lớp Dương tính Dự đoán và Lớp Âm tính Dự đoán. Hãy tính:`,
      subQuestions: [
        {
          id: 'm01-hw1-a',
          label: 'Accuracy',
          prompt: String.raw`Độ chính xác ($\mathrm{Accuracy}$)`,
          checkType: 'number',
          expectedValue: 0.925,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.925)',
          formulaHint: String.raw`$\mathrm{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}$`,
          stepByStepSolution: String.raw`Từ ma trận (hàng = Thực tế, cột = Dự đoán), ta đọc được:
- $TP = 80$, $FN = 10$
- $FP = 5$, $TN = 105$
- Tổng số mẫu: $N = 80 + 10 + 5 + 105 = 200$

$$\mathrm{Accuracy} = \frac{TP + TN}{N} = \frac{80 + 105}{200} = \frac{185}{200} = 0.925 \; (92.5\%)$$`,
        },
        {
          id: 'm01-hw1-b',
          label: 'Precision',
          prompt: String.raw`Độ chuẩn xác ($\mathrm{Precision}$)`,
          checkType: 'number',
          expectedValue: 0.9412,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.9412 hoặc 16/17)',
          formulaHint: String.raw`$\mathrm{Precision} = \frac{TP}{TP + FP}$`,
          stepByStepSolution: String.raw`$$\mathrm{Precision} = \frac{TP}{TP + FP} = \frac{80}{80 + 5} = \frac{80}{85} = \frac{16}{17} \approx 0.9412 \; (94.12\%)$$`,
        },
        {
          id: 'm01-hw1-c',
          label: 'Recall',
          prompt: String.raw`Độ nhạy ($\mathrm{Recall}$)`,
          checkType: 'number',
          expectedValue: 0.8889,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.8889 hoặc 8/9)',
          formulaHint: String.raw`$\mathrm{Recall} = \frac{TP}{TP + FN}$`,
          stepByStepSolution: String.raw`$$\mathrm{Recall} = \frac{TP}{TP + FN} = \frac{80}{80 + 10} = \frac{80}{90} = \frac{8}{9} \approx 0.8889 \; (88.89\%)$$`,
        },
        {
          id: 'm01-hw1-d',
          label: 'F1-Score',
          prompt: String.raw`Điểm F1 ($\mathrm{F1\text{-}Score}$)`,
          checkType: 'number',
          expectedValue: 0.9143,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.9143 hoặc 32/35)',
          formulaHint: String.raw`$F_1 = \frac{2 \cdot P \cdot R}{P + R} = \frac{2TP}{2TP + FP + FN}$`,
          stepByStepSolution: String.raw`Cách 1 (từ $P$ và $R$):
$$F_1 = \frac{2 \times \frac{16}{17} \times \frac{8}{9}}{\frac{16}{17} + \frac{8}{9}} = \frac{32}{35} \approx 0.9143$$

Cách 2 (tính trực tiếp cực nhanh không bị sai số làm tròn):
$$F_1 = \frac{2TP}{2TP + FP + FN} = \frac{2(80)}{2(80) + 5 + 10} = \frac{160}{175} = \frac{32}{35} \approx 0.9143 \; (91.43\%)$$`,
        },
      ],
    },
    {
      id: 'm01-hw2',
      title: '2. Các chỉ số Hồi quy',
      sourcePdf: 'Introduction_ML_HW_VN.pdf',
      statement: String.raw`Cho các giá trị thực tế $y = [2, 4, 6, 8]$ và các giá trị dự đoán $\hat{y} = [1.8, 3.9, 6.2, 8.1]$, hãy tính:`,
      subQuestions: [
        {
          id: 'm01-hw2-a',
          label: 'MAE',
          prompt: String.raw`Sai số tuyệt đối trung bình ($\mathrm{MAE}$)`,
          checkType: 'number',
          expectedValue: 0.15,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.15)',
          formulaHint: String.raw`$\mathrm{MAE} = \frac{1}{n}\sum_{i=1}^n |y_i - \hat{y}_i|$`,
          stepByStepSolution: String.raw`Tính trị tuyệt đối sai số từng mẫu:
- $|2 - 1.8| = 0.2$
- $|4 - 3.9| = 0.1$
- $|6 - 6.2| = 0.2$
- $|8 - 8.1| = 0.1$

$$\mathrm{MAE} = \frac{0.2 + 0.1 + 0.2 + 0.1}{4} = \frac{0.6}{4} = 0.15$$`,
        },
        {
          id: 'm01-hw2-b',
          label: 'MSE',
          prompt: String.raw`Sai số bình phương trung bình ($\mathrm{MSE}$)`,
          checkType: 'number',
          expectedValue: 0.025,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.025)',
          formulaHint: String.raw`$\mathrm{MSE} = \frac{1}{n}\sum_{i=1}^n (y_i - \hat{y}_i)^2$`,
          stepByStepSolution: String.raw`Bình phương các sai số rồi lấy trung bình:
- $(2 - 1.8)^2 = 0.2^2 = 0.04$
- $(4 - 3.9)^2 = 0.1^2 = 0.01$
- $(6 - 6.2)^2 = (-0.2)^2 = 0.04$
- $(8 - 8.1)^2 = (-0.1)^2 = 0.01$

Tổng bình phương sai số $SS_{\mathrm{res}} = 0.04 + 0.01 + 0.04 + 0.01 = 0.10$.

$$\mathrm{MSE} = \frac{0.10}{4} = 0.025$$`,
        },
        {
          id: 'm01-hw2-c',
          label: 'RMSE',
          prompt: String.raw`Căn bậc hai của sai số bình phương trung bình ($\mathrm{RMSE}$)`,
          checkType: 'number',
          expectedValue: 0.1581,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.1581)',
          formulaHint: String.raw`$\mathrm{RMSE} = \sqrt{\mathrm{MSE}}$`,
          stepByStepSolution: String.raw`Lấy căn bậc hai của MSE:
$$\mathrm{RMSE} = \sqrt{0.025} \approx 0.1581$$

(Nhận xét: $\mathrm{RMSE} \approx 0.1581 \ge \mathrm{MAE} = 0.15$, đúng theo lý thuyết!)`,
        },
        {
          id: 'm01-hw2-d',
          label: 'R²',
          prompt: String.raw`Hệ số xác định ($R^2$)`,
          checkType: 'number',
          expectedValue: 0.995,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.995)',
          formulaHint: String.raw`$R^2 = 1 - \frac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2}$`,
          stepByStepSolution: String.raw`Bước 1: Tính trung bình giá trị thực tế $\bar{y}$:
$$\bar{y} = \frac{2 + 4 + 6 + 8}{4} = 5$$

Bước 2: Tính tổng bình phương sai lệch quanh trung bình $SS_{\mathrm{tot}}$:
$$SS_{\mathrm{tot}} = (2 - 5)^2 + (4 - 5)^2 + (6 - 5)^2 + (8 - 5)^2 = 9 + 1 + 1 + 9 = 20$$

Bước 3: Thay $SS_{\mathrm{res}} = 0.10$ vào công thức $R^2$:
$$R^2 = 1 - \frac{0.10}{20} = 1 - 0.005 = 0.995$$`,
        },
      ],
    },
    {
      id: 'm01-hw3',
      title: '3. Phân rã Độ chệch - Phương sai',
      sourcePdf: 'Introduction_ML_HW_VN.pdf',
      statement: String.raw`Giả sử với một đầu vào $x$ cố định, hàm thực là $f(x) = 5$, và mô hình học được $\hat{f}(x)$ có các dự đoán sau trên 3 tập huấn luyện khác nhau:

$$\hat{f}_1(x) = 4.5, \qquad \hat{f}_2(x) = 5.5, \qquad \hat{f}_3(x) = 5.0$$

Giả sử không có nhiễu ($\sigma^2 = 0$). Hãy tính:`,
      subQuestions: [
        {
          id: 'm01-hw3-a',
          label: 'Bias²',
          prompt: String.raw`Độ chệch bình phương ($\mathrm{Bias}^2$)`,
          checkType: 'number',
          expectedValue: 0,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thực (vd: 0)',
          formulaHint: String.raw`$\mathrm{Bias}^2 = \left(\mathbb{E}[\hat{f}(x)] - f(x)\right)^2$`,
          stepByStepSolution: String.raw`Bước 1: Tính trung bình (kỳ vọng ước lượng) của 3 dự đoán:
$$\mathbb{E}[\hat{f}(x)] \approx \bar{f}(x) = \frac{4.5 + 5.5 + 5.0}{3} = \frac{15.0}{3} = 5.0$$

Bước 2: Tính $\mathrm{Bias}^2$:
$$\mathrm{Bias}^2 = (5.0 - 5)^2 = 0^2 = 0$$`,
        },
        {
          id: 'm01-hw3-b',
          label: 'Variance',
          prompt: String.raw`Phương sai ($\mathrm{Variance}$)`,
          checkType: 'number',
          expectedValue: 0.1667,
          alternateValues: [0.25],
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (0.1667 nếu chia N=3, hoặc 0.25 nếu chia N-1=2)',
          formulaHint: String.raw`$\mathrm{Var}(\hat{f}(x)) = \frac{1}{K}\sum_{k=1}^K (\hat{f}_k(x) - \bar{f}(x))^2$`,
          stepByStepSolution: String.raw`Tổng bình phương độ lệch quanh trung bình $\bar{f}(x) = 5.0$:
$$(4.5 - 5.0)^2 + (5.5 - 5.0)^2 + (5.0 - 5.0)^2 = 0.25 + 0.25 + 0 = 0.5$$

Có hai quy ước tính phương sai đều được chấp nhận ở đây:
- **Theo phương sai tổng thể / kỳ vọng thực nghiệm ($\frac{1}{N}$, chuẩn trong định nghĩa phân rã Bias–Variance):**
$$\mathrm{Variance}_{\mathrm{pop}} = \frac{0.5}{3} = \frac{1}{6} \approx 0.1667$$
- **Theo phương sai mẫu hiệu chỉnh ($\frac{1}{N-1}$):**
$$\mathrm{Variance}_{\mathrm{sample}} = \frac{0.5}{3 - 1} = \frac{0.5}{2} = 0.25$$`,
        },
        {
          id: 'm01-hw3-c',
          label: 'Total Error',
          prompt: String.raw`Tổng lỗi kỳ vọng ($\mathrm{Total\ Expected\ Error}$)`,
          checkType: 'number',
          expectedValue: 0.1667,
          alternateValues: [0.25],
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (0.1667 hoặc 0.25 tương ứng)',
          formulaHint: String.raw`$\mathrm{Total\ Error} = \mathrm{Bias}^2 + \mathrm{Variance} + \sigma^2$`,
          stepByStepSolution: String.raw`Áp dụng công thức phân rã Bias–Variance với $\sigma^2 = 0$:
$$\mathrm{Total\ Error} = \mathrm{Bias}^2 + \mathrm{Variance} + \sigma^2$$

- Nếu dùng phương sai tổng thể ($\frac{1}{3}$): $\mathrm{Total\ Error} = 0 + 0.1667 + 0 = 0.1667$ (tức $\frac{1}{6}$, trùng khớp với $\frac{1}{3}[(5-4.5)^2 + (5-5.5)^2 + (5-5.0)^2]$).
- Nếu dùng phương sai mẫu ($\frac{1}{2}$): $\mathrm{Total\ Error} = 0 + 0.25 + 0 = 0.25$.`,
        },
      ],
    },
    {
      id: 'm01-hw4',
      title: '4. Các chỉ số đa lớp',
      sourcePdf: 'Introduction_ML_HW_VN.pdf',
      statement: String.raw`Cho ma trận nhầm lẫn sau cho bài toán 3 lớp (hàng là lớp thực tế, cột là lớp dự đoán):

$$\begin{bmatrix} 10 & 2 & 1 \\ 1 & 15 & 0 \\ 0 & 1 & 20 \end{bmatrix}$$

Hãy tính:`,
      subQuestions: [
        {
          id: 'm01-hw4-a',
          label: 'Accuracy',
          prompt: String.raw`Độ chính xác ($\mathrm{Accuracy}$)`,
          checkType: 'number',
          expectedValue: 0.9,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.9)',
          formulaHint: String.raw`Tổng đường chéo chính chia tổng toàn bộ ma trận`,
          stepByStepSolution: String.raw`- Tổng số mẫu dự đoán đúng (đường chéo chính): $10 + 15 + 20 = 45$.
- Tổng số mẫu toàn bộ: $(10+2+1) + (1+15+0) + (0+1+20) = 13 + 16 + 21 = 50$.

$$\mathrm{Accuracy} = \frac{45}{50} = 0.90 \; (90\%)$$`,
        },
        {
          id: 'm01-hw4-b',
          label: 'Macro-Precision',
          prompt: String.raw`Độ chuẩn xác Vĩ mô ($\mathrm{Macro\text{-}Precision}$)`,
          checkType: 'number',
          expectedValue: 0.8983,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.8983)',
          formulaHint: String.raw`Tính $P_1, P_2, P_3$ theo từng cột rồi lấy trung bình cộng chia 3`,
          stepByStepSolution: String.raw`Tính Precision cho từng lớp (ô đường chéo chia tổng cột tương ứng):
- Lớp 1: $P_1 = \frac{10}{10 + 1 + 0} = \frac{10}{11} \approx 0.9091$
- Lớp 2: $P_2 = \frac{15}{2 + 15 + 1} = \frac{15}{18} = \frac{5}{6} \approx 0.8333$
- Lớp 3: $P_3 = \frac{20}{1 + 0 + 20} = \frac{20}{21} \approx 0.9524$

Lấy trung bình cộng đều 3 lớp:
$$\mathrm{Macro\text{-}Precision} = \frac{1}{3}\left(\frac{10}{11} + \frac{5}{6} + \frac{20}{21}\right) = \frac{415}{462} \approx 0.8983 \; (89.83\%)$$`,
        },
        {
          id: 'm01-hw4-c',
          label: 'Weighted-Recall',
          prompt: String.raw`Độ nhạy theo trọng số ($\mathrm{Weighted\text{-}Recall}$)`,
          checkType: 'number',
          expectedValue: 0.9,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.9)',
          formulaHint: String.raw`$\mathrm{Weighted\text{-}Recall} = \sum_{c=1}^3 \frac{N_c}{N} R_c$ với $N_c$ là tổng hàng $c$`,
          stepByStepSolution: String.raw`Tính số mẫu thực tế (support $N_c$) và Recall từng lớp (ô đường chéo chia tổng hàng $c$):
- Lớp 1: $N_1 = 10 + 2 + 1 = 13$, $R_1 = \frac{10}{13}$
- Lớp 2: $N_2 = 1 + 15 + 0 = 16$, $R_2 = \frac{15}{16}$
- Lớp 3: $N_3 = 0 + 1 + 20 = 21$, $R_3 = \frac{20}{21}$

Tính trung bình có trọng số với tổng $N = 50$:
$$\mathrm{Weighted\text{-}Recall} = \frac{13}{50} \cdot \frac{10}{13} + \frac{16}{50} \cdot \frac{15}{16} + \frac{21}{50} \cdot \frac{20}{21} = \frac{10 + 15 + 20}{50} = \frac{45}{50} = 0.90$$

(Nhận xét quan trọng: trong phân loại đơn nhãn đa lớp, $\mathrm{Weighted\text{-}Recall}$ luôn bằng chính xác $\mathrm{Accuracy}$!)`,
        },
      ],
    },
    {
      id: 'm01-hw5',
      title: '5. Xác suất ROC-AUC',
      sourcePdf: 'Introduction_ML_HW_VN.pdf',
      statement: String.raw`Giả sử chúng ta có hai tập điểm từ một bộ phân loại nhị phân:
- Điểm của lớp Dương tính: $[0.8, 0.6, 0.9]$
- Điểm của lớp Âm tính: $[0.3, 0.4, 0.2]$

Hãy ước tính $\mathrm{AUC}$ bằng cách diễn giải xác suất:

$$\mathrm{AUC} = P(s^+ > s^-)$$

bằng cách đếm số cặp mà $s^+ > s^-$.`,
      subQuestions: [
        {
          id: 'm01-hw5-a',
          label: 'Số cặp thắng',
          prompt: String.raw`Đếm tổng số cặp $(s^+, s^-)$ thỏa mãn $s^+ > s^-$.`,
          checkType: 'number',
          expectedValue: 9,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Liệt kê tất cả $3 \times 3 = 9$ cặp $(s^+, s^-)$ và so sánh từng cặp`,
          stepByStepSolution: String.raw`Có $|S^+| = 3$ mẫu dương và $|S^-| = 3$ mẫu âm, tạo thành tổng cộng $3 \times 3 = 9$ cặp $(s^+, s^-)$:
- Với $s^+ = 0.8$: lớn hơn cả $0.3, 0.4, 0.2 \implies 3$ cặp.
- Với $s^+ = 0.6$: lớn hơn cả $0.3, 0.4, 0.2 \implies 3$ cặp.
- Với $s^+ = 0.9$: lớn hơn cả $0.3, 0.4, 0.2 \implies 3$ cặp.

Tổng số cặp thỏa $s^+ > s^-$ là $3 + 3 + 3 = 9$ cặp.`,
        },
        {
          id: 'm01-hw5-b',
          label: 'AUC',
          prompt: String.raw`Tính giá trị ước lượng của $\mathrm{AUC} = P(s^+ > s^-)$.`,
          checkType: 'number',
          expectedValue: 1,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thực (vd: 1 hoặc 1.0)',
          formulaHint: String.raw`$\mathrm{AUC} = \frac{\text{Số cặp } (s^+ > s^-)}{|S^+| \times |S^-|}$`,
          stepByStepSolution: String.raw`$$\mathrm{AUC} = \frac{9}{3 \times 3} = \frac{9}{9} = 1.0$$

Vì mọi mẫu Dương đều có điểm số cao hơn hoàn toàn mọi mẫu Âm ($\min s^+ = 0.6 > \max s^- = 0.4$), bộ phân loại tách biệt hoàn hảo hai lớp trên tập điểm này!`,
        },
      ],
    },
  ],
};
