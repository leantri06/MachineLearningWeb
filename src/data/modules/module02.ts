import { CourseModule } from '../../types/course';

export const module02: CourseModule = {
  id: 'm02',
  number: 2,
  part: 'classical',
  title: 'Cây Quyết Định (Decision Trees)',
  englishTitle: 'Decision Trees',
  subtitle:
    'Từ thuật toán TDIDT và ID3 (Entropy, Information Gain), C4.5 (Gain Ratio, thuộc tính liên tục & giá trị khuyết), CART (Gini Index), đến các kỹ thuật cắt tỉa (Pruning) chống overfitting và cây hồi quy (Regression Trees).',
  estimatedMinutes: 95,
  prerequisites: ['m01'],
  pdfResources: [
    {
      title: 'Slide Bài Giảng: Chapter 2 - Decision Tree',
      filename: 'Chapter 2 - Decision Tree.pdf',
      type: 'slide',
      pageCount: 41,
    },
    {
      title: 'Bài Tập: Decision Trees (HW)',
      filename: 'DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf',
      type: 'homework',
      pageCount: 2,
    },
  ],
  sections: [
    {
      id: 'sec-tdidt-id3',
      title: 'Cấu Trúc Cây Quyết Định & Thuật Toán TDIDT / ID3',
      englishTerms: ['Decision Tree', 'TDIDT (Top-Down Induction of Decision Trees)', 'ID3', 'Divide-and-Conquer'],
      slidePages: 'tr. 3–12',
      whyItMatters:
        'Cây quyết định là một trong những mô hình học có giám sát dễ diễn giải nhất (white-box model): bác sĩ, ngân hàng hay kỹ sư đều có thể đọc trực tiếp các điều kiện rẽ nhánh thành luật IF–THEN. Ngoài ra, cây quyết định còn là viên gạch nền tảng cho các mô hình mạnh nhất trên dữ liệu bảng như Random Forest và Gradient Boosted Trees.',
      intuition:
        'Hãy tưởng tượng trò chơi đoán nhân vật "20 câu hỏi": ở mỗi lượt, bạn muốn đặt câu hỏi giúp chia nhóm ứng viên còn lại sao cho rõ ràng nhất (giảm sự mơ hồ nhanh nhất). Cây quyết định làm y hệt như vậy: mỗi **nút trong (internal node)** là một câu hỏi kiểm tra giá trị của một thuộc tính, mỗi **cạnh (edge)** ứng với một kết quả trả lời, và mỗi **nút lá (leaf)** đưa ra dự đoán cuối cùng.',
      mathContent: String.raw`Một cây quyết định (Decision Tree) gồm 3 thành phần:
- **Nút (Nodes):** kiểm tra giá trị của một thuộc tính $A$.
- **Cạnh (Edges):** ứng với một giá trị (hoặc khoảng giá trị) đầu ra của phép kiểm tra, nối tới nút con hoặc lá.
- **Lá (Leaves):** nút tận cùng đưa ra nhãn lớp dự đoán (hoặc giá trị số trong hồi quy).

Họ thuật toán kinh điển để học cây là **TDIDT (Top-Down Induction of Decision Trees)** theo chiến lược **chia để trị (Divide-and-Conquer)**: chia bài toán lớn thành các bài toán con trên tập dữ liệu nhỏ hơn và giải đệ quy.

**Thuật toán ID3 (Iterative Dichotomiser 3):**
Đầu vào: Tập mẫu huấn luyện $S$. Đầu ra: Cây quyết định $DT$.
1. Nếu tất cả mẫu trong $S$ đều thuộc **cùng một lớp** $c$: trả về một nút lá mới gán nhãn $c$ (điều kiện dừng thuần khiết).
2. Ngược lại:
   - Chọn thuộc tính $A$ tốt nhất theo một **hàm heuristic** (ở ID3 là **Information Gain**).
   - Tạo nút gốc mới cho cây con với phép kiểm tra trên thuộc tính $A$.
   - Với mỗi giá trị $v_i$ của $A$, lấy tập con $S_i = \{x \in S \mid A(x) = v_i\}$. Gọi đệ quy $\text{ID3}(S_i)$ để xây cây con $DT_i$ và nối bằng cạnh mang nhãn $v_i$.

*(Lưu ý thực tế: nếu $S_i$ rỗng hoặc không còn thuộc tính nào để tách, nút lá sẽ dự đoán theo **lớp đa số** của nút cha hoặc nút hiện tại).*`,
      formulas: [
        {
          label: 'Phân hoạch tập dữ liệu tại nút',
          latex: String.raw`S = \bigcup_{i=1}^{k} S_i, \quad S_i = \{x \in S \mid A(x) = v_i\}`,
          meaning: 'Tách tập mẫu $S$ thành các tập con rời nhau $S_i$ ứng với từng giá trị $v_i$ của thuộc tính $A$.',
        },
      ],
      keyTakeaways: [
        'TDIDT xây cây từ trên xuống (top-down) bằng cách chia để trị đệ quy trên các tập con dữ liệu.',
        'ID3 là thuật toán tham lam (greedy): ở mỗi bước chỉ chọn thuộc tính tốt nhất tại thời điểm hiện tại mà không quay lui (backtrack).',
        'Khi tất cả mẫu trong một nút thuộc cùng một lớp (pure node), đệ quy dừng và tạo nút lá.',
      ],
      commonPitfalls: [
        'Nhầm lẫn rằng ID3 tìm ra cây nhỏ nhất toàn cục: vì là thuật toán tham lam (greedy heuristic), ID3 không đảm bảo cây tối ưu toàn cục về kích thước.',
        String.raw`Quên trường hợp tập con $S_i = \emptyset$ hoặc hết thuộc tính khi các mẫu có thuộc tính giống nhau nhưng khác nhãn (nhiễu): cần gán nhãn theo lớp đa số.`,
      ],
    },
    {
      id: 'sec-entropy-ig',
      title: 'Entropy, Average Entropy & Information Gain',
      englishTerms: ['Entropy', 'Average Entropy', 'Information Gain (IG)', 'Multistage Property'],
      slidePages: 'tr. 13–19',
      whyItMatters:
        'Để ID3 biết thuộc tính nào "tốt" khi rẽ nhánh, ta cần một thước đo toán học định lượng mức độ hỗn loạn (impurity) của một tập dữ liệu. Entropy và Information Gain là nền tảng lý thuyết thông tin được dùng xuyên suốt từ ID3, C4.5 cho đến các hàm mất mát Cross-Entropy trong Deep Learning.',
      intuition:
        String.raw`Một giỏ chỉ toàn táo (100% táo) có độ hỗn loạn bằng 0: bạn nhắm mắt bốc lên chắc chắn được táo. Một giỏ có 50% táo và 50% cam là hỗn loạn cực đại: độ bất định khi đoán là cao nhất. **Entropy** đo độ bất ngờ/hỗn loạn trung bình đó bằng đơn vị **bit** ($\log_2$). **Information Gain** đo lượng bất định giảm đi được sau khi biết giá trị của một thuộc tính.`,
      mathContent: String.raw`### 1. Entropy cho bài toán 2 lớp và $n$ lớp
Với tập mẫu $S$ có 2 lớp (tỉ lệ lớp dương $p_{\oplus}$ và lớp âm $p_{\ominus} = 1 - p_{\oplus}$):

$$E(S) = -p_{\oplus}\log_2 p_{\oplus} - p_{\ominus}\log_2 p_{\ominus}$$

Tổng quát cho $n > 2$ lớp với $p_i$ là tỉ lệ mẫu thuộc lớp thứ $i$ (quy ước $0\log_2 0 = 0$):

$$E(S) = -\sum_{i=1}^{n} p_i \log_2 p_i$$

### 2. Ba tính chất đặc trưng của Entropy (Slide tr. 19)
Entropy là hàm **duy nhất** thỏa mãn đồng thời 3 tính chất sau:
1. Khi nút **thuần khiết** (pure, một lớp có $p_k = 1$), độ đo bằng **0**.
2. Khi độ hỗn loạn **cực đại** (mọi lớp đồng xác suất $p_i = 1/n$), độ đo đạt **cực đại** (bằng $\log_2 n$, với 2 lớp là $1$ bit).
3. Thỏa mãn **tính chất đa tầng (multistage property)**: việc tính entropy của một phân hoạch nhiều nhánh có thể tách thành các bước phân hoạch lồng nhau có trọng số kích thước tập con.

### 3. Average Entropy (Information) & Information Gain
Vì $E(S)$ chỉ đo một tập đơn lẻ, khi thuộc tính $A$ chia $S$ thành các tập con $S_i$, ta tính **trung bình có trọng số** của Entropy sau khi tách:

$$I(S, A) = \sum_{i} \frac{|S_i|}{|S|} E(S_i)$$

**Information Gain** là phần Entropy giảm được nhờ biết thuộc tính $A$:

$$\text{Gain}(S, A) = E(S) - I(S, A) = E(S) - \sum_{i} \frac{|S_i|}{|S|} E(S_i)$$

ID3 chọn thuộc tính $A$ giúp **cực đại hóa** $\text{Gain}(S, A)$ (tương đương cực tiểu hóa $I(S, A)$).`,
      formulas: [
        {
          label: 'Entropy tổng quát (n lớp)',
          latex: String.raw`H(S) = E(S) = -\sum_{i=1}^{n} p_i \log_2 p_i`,
          meaning: String.raw`Đơn vị bit ($\log_2$). Bằng $0$ khi thuần khiết, bằng $1$ với 2 lớp cân bằng $50/50$.`,
        },
        {
          label: 'Information Gain',
          latex: String.raw`\text{IG}(S, A) = H(S) - \sum_{i} \frac{|S_i|}{|S|} H(S_i)`,
          meaning: String.raw`Độ giảm Entropy sau khi tách theo thuộc tính $A$. Luôn $\ge 0$.`,
        },
      ],
      keyTakeaways: [
        String.raw`Entropy đo độ hỗn loạn: $H(S) = 0$ khi tất cả mẫu cùng 1 lớp, $H(S) = 1$ khi 2 lớp bằng nhau $50\%-50\%$.`,
        String.raw`Khi tính logarit với $p_i = 0$, luôn quy ước $0\log_2 0 = 0$.`,
        String.raw`Information Gain luôn không âm ($\text{IG} \ge 0$) và ID3 chọn thuộc tính có $\text{IG}$ lớn nhất.`,
      ],
      commonPitfalls: [
        String.raw`Dùng nhầm $\ln$ (logarit tự nhiên) hoặc $\log_{10}$ thay vì $\log_2$: trong cây quyết định và bài tập Bách Khoa, Entropy và SplitInfo luôn dùng $\log_2$.`,
        String.raw`Quên nhân trọng số $\frac{|S_i|}{|S|}$ khi tính $I(S, A)$ mà lại lấy trung bình cộng đơn thuần của các $H(S_i)$.`,
      ],
    },
    {
      id: 'sec-gain-ratio-gini',
      title: 'C4.5 Gain Ratio & CART Gini Index',
      englishTerms: ['Intrinsic Information', 'SplitInfo', 'Gain Ratio', 'Gini Index', 'C4.5', 'CART'],
      slidePages: 'tr. 20–24',
      whyItMatters:
        String.raw`Information Gain có một điểm yếu chí mạng: nó thiên vị các thuộc tính có quá nhiều giá trị rời rạc (ví dụ: Mã Sinh Viên, Ngày Tháng). Nếu tách theo Ngày Tháng (mỗi ngày 1 mẫu), mỗi nhánh con đều thuần khiết 100%, khiến $\text{IG}$ đạt cực đại dù cây học vẹt hoàn toàn vô dụng! C4.5 khắc phục bằng Gain Ratio, còn CART dùng Gini Index.`,
      intuition:
        String.raw`Hãy nghĩ đến việc phân loại học sinh giỏi hay khá: nếu bạn chia theo "Số báo danh", mỗi em ngồi một phòng riêng nên phòng nào cũng "thuần khiết" 100%, nhưng quy tắc đó chẳng dự đoán được gì cho học sinh mới! **Intrinsic Information (SplitInfo)** phạt những phép tách chia dữ liệu ra quá nhiều mảnh vụn, còn **Gain Ratio** lấy $\text{IG}$ chia cho mức phạt đó.`,
      mathContent: String.raw`### 1. Thiên vị thuộc tính nhiều giá trị & Giải pháp của C4.5
Thuộc tính nhiều giá trị gây ra:
- **Overfitting:** chọn nhầm thuộc tính nhận dạng (như ID, Day) không có khả năng tổng quát.
- **Fragmentation:** dữ liệu bị xé thành quá nhiều mảnh nhỏ khó thống kê.

Để khắc phục, thuật toán **C4.5** định nghĩa **Intrinsic Information (SplitInfo)** đo lượng thông tin sinh ra từ chính việc phân mảnh kích thước các nhánh (không quan tâm nhãn lớp):

$$\text{IntI}(S, A) = \text{SplitInfo}(S, A) = -\sum_{i} \frac{|S_i|}{|S|} \log_2 \frac{|S_i|}{|S|}$$

Từ đó tính **Gain Ratio**:

$$\text{GR}(S, A) = \frac{\text{Gain}(S, A)}{\text{SplitInfo}(S, A)}$$

*Ví dụ:* Chia 14 mẫu thành 14 nhánh (mỗi nhánh 1 mẫu) cho $\text{SplitInfo} = \log_2 14 \approx 3.807$, làm giảm mạnh $\text{GR}$ so với chia 2–3 nhánh cân đối.

### 2. Gini Index trong CART
Thuật toán **CART (Classification and Regression Trees)** thay Entropy bằng **Gini Index** (không cần tính logarit nên nhanh hơn):

$$\text{Gini}(S) = 1 - \sum_{i=1}^{n} p_i^2$$

Gini trung bình có trọng số sau khi tách theo $A$:

$$\text{Gini}(S, A) = \sum_{i} \frac{|S_i|}{|S|} \text{Gini}(S_i)$$

Độ giảm Gini Impurity:

$$\Delta\text{Gini}(S, A) = \text{Gini}(S) - \text{Gini}(S, A)$$

CART chọn thuộc tính **cực tiểu hóa** $\text{Gini}(S, A)$ (tương đương **cực đại hóa** $\Delta\text{Gini}$).

### 3. So sánh các tiêu chuẩn tách nhánh
| Tiêu chuẩn | Thuật toán | Công thức nút thuần khiết | Giá trị cực đại (2 lớp cân bằng) | Đặc điểm chính |
| :--- | :--- | :--- | :--- | :--- |
| Information Gain | ID3 | $H(S)=0$ | $1.0$ | Thiên vị thuộc tính nhiều giá trị |
| Gain Ratio | C4.5 | $H(S)=0$ | $1.0$ (ở tử số) | Chuẩn hóa bằng SplitInfo, giảm bias |
| Gini Index | CART | $\text{Gini}(S)=0$ | $0.5$ | Không dùng $\log_2$, tính nhanh, luôn tách nhị phân |`,
      formulas: [
        {
          label: 'Intrinsic Information (SplitInfo)',
          latex: String.raw`\text{SplitInfo}(S, A) = -\sum_{i} \frac{|S_i|}{|S|} \log_2 \frac{|S_i|}{|S|}`,
          meaning: 'Đo độ phân mảnh của phép tách dựa trên tỉ lệ kích thước các nhánh $|S_i|/|S|$.',
        },
        {
          label: 'Gain Ratio (C4.5)',
          latex: String.raw`\text{GR}(S, A) = \frac{\text{IG}(S, A)}{\text{SplitInfo}(S, A)}`,
          meaning: 'Cân bằng giữa độ lợi thông tin và số lượng/kích thước các nhánh con.',
        },
        {
          label: 'Gini Index & Độ giảm Gini (CART)',
          latex: String.raw`\text{Gini}(S) = 1 - \sum_{i=1}^{n} p_i^2, \quad \Delta\text{Gini} = \text{Gini}(S) - \sum_{i} \frac{|S_i|}{|S|}\text{Gini}(S_i)`,
          meaning: 'Xác suất phân loại sai nếu gán nhãn ngẫu nhiên theo phân phối lớp tại nút. Giá trị 2 lớp nằm trong $[0, 0.5]$.',
        },
      ],
      keyTakeaways: [
        'Information Gain thiên vị thuộc tính có nhiều giá trị khác nhau (dễ gây overfitting và fragmentation).',
        'Gain Ratio chia IG cho SplitInfo để phạt các thuộc tính tách quá nhiều nhánh vụn.',
        'Gini Index trong bài toán 2 lớp có giá trị cực đại là $0.5$ (khi $50/50$), bằng $0$ khi thuần khiết, và không dùng logarit.',
      ],
      commonPitfalls: [
        String.raw`Nhầm giá trị cực đại của Gini (2 lớp) là $1.0$: thực tế $1 - (0.5^2 + 0.5^2) = 0.5$ (chỉ tiệm cận $1$ khi số lớp $n \to \infty$).`,
        String.raw`Quên rằng nếu một thuộc tính có $\text{SplitInfo} \approx 0$ (ví dụ 999 mẫu vào 1 nhánh, 1 mẫu vào nhánh kia), Gain Ratio có thể vọt lên bất thường; thực tế C4.5 chỉ xét các thuộc tính có IG trên mức trung bình.`,
      ],
    },
    {
      id: 'sec-continuous-missing',
      title: 'Thuộc Tính Liên Tục, Giá Trị Khuyết & Chia Nhị Phân vs Đa Nhánh',
      englishTerms: ['Numeric Attributes', 'Midpoint Threshold', 'One-Scan Computation', 'Missing Values', 'Fractional Instances'],
      slidePages: 'tr. 25–29',
      whyItMatters:
        'Dữ liệu thực tế (industrial-strength) hiếm khi chỉ có biến phân loại sạch đẹp: nhiệt độ là số thực liên tục, và nhiều ô trong bảng dữ liệu bị bỏ trống (missing values). C4.5 biến ID3 từ thuật toán đồ chơi thành thuật toán công nghiệp nhờ xử lý mượt mà cả hai bài toán này.',
      intuition:
        String.raw`Với thuộc tính số như Nhiệt độ ($64, 65, 68, \dots$), ta đặt một "lằn ranh" ngưỡng $T$ để chia đôi: $\le T$ đi sang trái, $> T$ đi sang phải. Còn nếu một mẫu bị thiếu thông tin (ví dụ quên đo Độ ẩm), thay vì vứt bỏ cả dòng dữ liệu quý giá, ta cho mẫu đó "phân thân" thành các phần nhỏ đi theo tất cả các nhánh theo tỉ lệ độ phổ biến của từng nhánh!`,
      mathContent: String.raw`### 1. Xử lý thuộc tính số (Numeric Attributes) bằng ngưỡng nhị phân
Với thuộc tính liên tục $X$:
1. **Sắp xếp** các mẫu theo thứ tự tăng dần giá trị của $X$: $v_1 \le v_2 \le \dots \le v_N$.
2. Xác định các **ngưỡng tiềm năng (candidate thresholds)** là trung bình cộng giữa hai giá trị liên tiếp khác nhau:

$$T_j = \frac{v_j + v_{j+1}}{2}$$

*(Mẹo tối ưu Fayyad & Irani: thực chất chỉ cần xét các điểm trung điểm nơi **nhãn lớp thay đổi** giữa hai giá trị liên tiếp).*
3. Đánh giá $\text{IG}$ (hoặc $\Delta\text{Gini}$) cho mỗi ngưỡng chia nhị phân $X \le T$ và $X > T$; $\text{IG}$ của ngưỡng tốt nhất chính là $\text{IG}$ của thuộc tính $X$.

**Tính toán hiệu quả chỉ 1 lượt quét (One-Scan, $O(N \log N)$):**
Sau khi sắp xếp dữ liệu một lần, ta chỉ cần **quét tuyến tính một lượt** từ trái sang phải, cập nhật bảng đếm số lượng từng lớp bên trái và bên phải sau mỗi bước rồi tính ngay $\text{IG}$, thay vì quét lại toàn bộ $N$ mẫu cho mỗi ngưỡng ($O(N^2)$).

### 2. Chia nhị phân (Binary) vs Chia đa nhánh (Multiway Splits)
- Tách đa nhánh trên thuộc tính rời rạc **khai thác cạn** thuộc tính đó: thuộc tính không bao giờ cần kiểm tra lại ở các tầng dưới.
- Tách nhị phân trên thuộc tính liên tục **không** khai thác cạn trong một lần: cùng một thuộc tính số (ví dụ **Temperature**) có thể được kiểm tra **nhiều lần** dọc theo một đường đi từ gốc tới lá (ví dụ $T \le 80$ rồi xuống dưới lại $T \le 70$).
- Nhược điểm: cây khó đọc hơn; cách khắc phục là rời rạc hóa trước (pre-discretize) hoặc tách đa khoảng.

### 3. Xử lý giá trị khuyết (Missing Values) bằng Fractional Instances
Khi mẫu $x$ thiếu giá trị của thuộc tính đang kiểm tra tại nút:
- Tách mẫu $x$ thành nhiều **phần phân số (fractional instances)** đi xuống **tất cả** các nhánh ra khỏi nút đó.
- Phần đi vào nhánh $i$ nhận trọng số tỉ lệ với độ phổ biến của nhánh $i$ (trên các mẫu không bị khuyết ở nút này):

$$w_i = \frac{|S_i|}{\sum_j |S_j|}, \quad \sum_i w_i = 1$$

- Khi tính $\text{IG}$ hoặc $\text{Gain Ratio}$, dùng **tổng trọng số** thay cho số đếm nguyên.
- Lúc **dự đoán (classification)** trên mẫu test có giá trị khuyết: mẫu cũng đi xuống các nhánh theo trọng số tương ứng, rồi **trộn phân phối xác suất** ở các lá theo trọng số đó để ra dự đoán cuối cùng.`,
      formulas: [
        {
          label: 'Ngưỡng trung điểm ứng viên',
          latex: String.raw`T_j = \frac{v_j + v_{j+1}}{2}`,
          meaning: String.raw`Điểm cắt chia tập dữ liệu thành $X \le T_j$ và $X > T_j$.`,
        },
        {
          label: 'Trọng số mẫu phân mảnh (Missing Value)',
          latex: String.raw`w_i = \frac{|S_i|}{\sum_j |S_j|}, \quad \sum_i w_i = 1`,
          meaning: 'Mẫu bị khuyết giá trị được chia thành các mảnh có tổng trọng số bằng $1$.',
        },
      ],
      keyTakeaways: [
        'Thuộc tính liên tục được sắp xếp tăng dần, tìm trung điểm $(v_j + v_{j+1})/2$ và có thể tính IG tối ưu chỉ với một lượt quét tuyến tính sau khi sắp xếp.',
        'Khác với thuộc tính rời rạc, thuộc tính liên tục chia nhị phân có thể xuất hiện lại nhiều lần trên cùng một đường đi của cây.',
        'Giá trị khuyết được xử lý bằng cách phân mảnh trọng số (fractional instances) cả lúc huấn luyện lẫn lúc dự đoán.',
      ],
      commonPitfalls: [
        String.raw`Đánh giá sai khi hai ngưỡng $T_1, T_2$ nằm trong khoảng không chứa mẫu nào hoặc tạo ra cùng một phân hoạch trái/phải: chúng sẽ cho $\text{IG}$ bằng hệt nhau.`,
        String.raw`Quên dùng tổng trọng số (fractional weights) khi tính $\text{SplitInfo}$ và $H(S_i)$ trong bài toán có missing values.`,
      ],
    },
    {
      id: 'sec-pruning-overfitting',
      title: 'Overfitting & Các Kỹ Thuật Cắt Tỉa (Pruning)',
      englishTerms: ['Pre-pruning', 'Post-pruning', 'Subtree Replacement', 'Subtree Raising', 'Reduced Error Pruning', 'Pessimistic Error Pruning', 'Cost-Complexity Pruning'],
      slidePages: 'tr. 30–37',
      whyItMatters:
        'Nếu cứ tách mãi cho đến khi mọi lá đều thuần khiết 100%, cây quyết định sẽ học thuộc luôn cả nhiễu (noise) trên tập huấn luyện — đây là **overfitting**. Nguyên lý Occam’s Razor cho thấy khái niệm càng đơn giản thì nguy cơ overfitting càng thấp. Cắt tỉa (Pruning) là vũ khí quan trọng nhất để cây tổng quát hóa tốt trên dữ liệu mới.',
      intuition:
        'Hãy nghĩ đến việc học ôn thi: học vẹt từng câu trắc nghiệm kèm cả lỗi đánh máy của đề cũ sẽ đạt 10/10 trên đề cũ nhưng rớt thảm khi đổi số. **Pre-pruning** giống như đặt giới hạn thời gian dừng học sớm; **Post-pruning** giống như học hết rồi rà soát, gạch bỏ các tiểu tiết rườm rà không giúp cải thiện điểm thi thử.',
      mathContent: String.raw`### 1. Pre-pruning (Cắt tỉa trước / Dừng sớm)
Dừng mở rộng nút ngay trong lúc xây cây nếu phép tách không đạt ý nghĩa thống kê (phổ biến nhất là kiểm định **Chi-squared $\chi^2$**: chỉ cho phép tách nếu mối liên hệ giữa thuộc tính và lớp có ý nghĩa thống kê).
- **Nhược điểm:** có thể dừng quá sớm (**early stopping**), bỏ lỡ những tổ hợp thuộc tính chỉ bộc lộ sức mạnh khi tách sâu hơn (ví dụ bài toán XOR).

### 2. Post-pruning (Cắt tỉa sau)
Xây dựng trước một cây đầy đủ (hoàn chỉnh và khớp dữ liệu huấn luyện), sau đó cắt tỉa từ dưới lên bằng hai toán tử:
- **Subtree replacement (Thay thế cây con):** thay cả một cây con bằng **một nút lá duy nhất** (gán nhãn đa số).
- **Subtree raising (Nâng cây con):** thay nút cha bằng một trong các nhánh con phổ biến nhất của nó (ít dùng hơn vì phức tạp và tốn chi phí phân loại lại mẫu).

### 3. Ba phương pháp ước lượng lỗi để quyết định cắt tỉa
**a) Reduced Error Pruning (REP):**
Chia dữ liệu thành **tập xây cây (growing set)** và **tập kiểm định cắt tỉa (pruning / hold-out set)**. Thử thay từng nút bằng một lá; chỉ giữ phép thay thế nếu lỗi trên tập pruning **không tăng** (chọn phép thay thế giảm lỗi nhiều nhất).

**b) Pessimistic Error Pruning (PEP - C4.5):**
Không cần tách tập hold-out riêng; tự cộng thêm một lượng **phạt lạc quan (pessimistic penalty)** vào lỗi quan sát trên tập train (vì lỗi trên train luôn bị đánh giá thấp hơn lỗi thực tế). Dạng đơn giản hóa thường gặp trong bài tập:

$$\text{Lỗi Pessimistic} = \text{Lỗi quan sát được} + 0.5 \times (\text{Số lá})$$

*(Một số bài tập đơn giản hóa cộng trực tiếp $+0.5$ cho cả cây con khi quy về công thức tóm tắt; phần bài tập sẽ giải thích rõ cả hai quy ước).* Nếu lỗi pessimistic sau khi gộp thành 1 lá $\le$ lỗi pessimistic của cây con trước khi cắt, ta **nên cắt tỉa**.

**c) Cost-Complexity Pruning (CART - Minimal Cost-Complexity):**
Cân bằng giữa lỗi huấn luyện $R(T)$ và độ phức tạp (số lượng lá $|T|$) thông qua tham số phạt $\alpha \ge 0$:

$$R_{\alpha}(T) = R(T) + \alpha |T|$$

- Khi $\alpha = 0$: chọn cây đầy đủ lớn nhất (chỉ quan tâm lỗi huấn luyện).
- Khi **tăng $\alpha$**: mức phạt cho mỗi nút lá tăng lên $\implies$ ưu tiên các cây **nhỏ gọn, ít lá hơn**, chấp nhận tăng nhẹ lỗi huấn luyện để giảm variance và tránh overfitting.`,
      formulas: [
        {
          label: 'Cost-Complexity Pruning (CART)',
          latex: String.raw`R_{\alpha}(T) = R(T) + \alpha |T|`,
          meaning: String.raw`$R(T)$ là lỗi tổng thể trên tập train, $|T|$ là số nút lá, $\alpha \ge 0$ là hệ số phạt độ phức tạp.`,
        },
        {
          label: 'Pessimistic Error (dạng đơn giản hóa)',
          latex: String.raw`\text{Pessimistic Error} = e_{\text{obs}} + 0.5 \cdot |\text{Leaves}|`,
          meaning: 'Cộng thêm hệ số phạt $0.5$ cho mỗi nút lá để bù cho sự lạc quan của lỗi huấn luyện.',
        },
      ],
      keyTakeaways: [
        String.raw`Pre-pruning dùng kiểm định thống kê (như $\chi^2$) để dừng sớm, nhưng dễ bị early stopping.`,
        'Post-pruning xây cây đầy đủ rồi dùng Subtree replacement hoặc Subtree raising để rút gọn.',
        String.raw`Reduced Error Pruning cần tập hold-out; Pessimistic Error Pruning cộng phạt vào lỗi train; Cost-Complexity Pruning tối thiểu hóa $R_\alpha(T) = R(T) + \alpha|T|$.`,
      ],
      commonPitfalls: [
        String.raw`Nhầm lẫn chiều của tham số $\alpha$ trong CART: $\alpha$ càng lớn thì cây bị cắt tỉa càng mạnh (càng ít lá), KHÔNG phải cây càng sâu.`,
        'Khi số lỗi quan sát trước và sau cắt tỉa bằng nhau (ví dụ đều bằng $7$), vẫn nên cắt tỉa nếu lỗi Pessimistic giảm (hoặc bằng nhau nhưng cây đơn giản hơn theo Occam’s Razor).',
      ],
    },
    {
      id: 'sec-rules-regression',
      title: 'Từ Cây Sang Luật (Rules vs Trees) & Cây Hồi Quy (Regression Trees)',
      englishTerms: ['Decision Lists', 'Decision Graphs', 'Covering Approach', 'Regression Trees', 'Variance Reduction'],
      slidePages: 'tr. 38–41',
      whyItMatters:
        'Cây quyết định không chỉ dừng lại ở bài toán phân lớp: bằng cách thay đổi hàm tiêu chuẩn ở nút và giá trị dự đoán ở lá, ta có thể giải quyết bài toán hồi quy (dự đoán giá nhà, nhiệt độ) và chuyển đổi cây thành tập luật dễ bảo trì trong hệ thống nghiệp vụ.',
      intuition:
        'Mỗi đường đi từ gốc tới lá của một cây quyết định chính là một câu luật `IF ... AND ... THEN ...`. Còn khi chuyển sang dự đoán số thực (hồi quy), thay vì tìm cách tách sao cho các nhãn lớp thuần nhất, ta tách sao cho các con số trong cùng một lá **gần nhau nhất** (phương sai nhỏ nhất), rồi lấy **trung bình cộng** làm kết quả dự đoán.',
      mathContent: String.raw`### 1. Decision Lists, Decision Graphs & Rules vs. Trees
- **Decision Lists:** một danh sách có thứ tự các luật **IF điều_kiện THEN lớp**. Luật đầu tiên thỏa mãn sẽ đưa ra dự đoán (thường học bằng chiến lược *covering approach*).
- **Decision Graphs:** tương tự cây quyết định nhưng một nút có thể có nhiều nút cha (hợp nhất các nhánh con giống nhau).
- **Chuyển đổi Cây $\leftrightarrow$ Tập luật:**
  - Mọi cây quyết định đều chuyển thẳng được thành một tập **luật không chồng lấn (non-overlapping rules)** — mỗi lá ứng với đúng 1 luật.
  - Ngược lại, chuyển từ tập luật hoặc decision list sang cây khó hơn nhiều (có thể gây nổ kích thước vì vấn đề cây con lặp lại - *replicated subtree problem*).
  - Nhiều khái niệm có biểu diễn ngắn gọn hơn dưới dạng tập luật; các decision list độ phức tạp thấp có sức biểu đạt lớn hơn cây cùng độ phức tạp (trừ trường hợp có thuộc tính quan trọng chung cho mọi mẫu).

### 2. Cây Hồi Quy (Regression Trees)
Khi biến mục tiêu $y \in \mathbb{R}$ là số liên tục, có hai hướng: rời rạc hóa $y$ rồi phân lớp, hoặc cải biên trực tiếp thuật toán cây thành **Regression Tree** với 4 khác biệt cốt lõi (Slide tr. 41):
1. **Nút lá (Leaf Nodes):** dự đoán **giá trị trung bình** $\bar{y}_L = \frac{1}{|S_L|}\sum_{i \in S_L} y_i$ của các mẫu rơi vào lá đó.
2. **Tiêu chuẩn tách nhánh (Splitting criterion):** cực tiểu hóa **phương sai** (hoặc tổng bình phương sai số SSE / MSE) có trọng số trong các tập con:

$$\min_{A, T} \left( \frac{|S_L|}{|S|}\text{Var}(S_L) + \frac{|S_R|}{|S|}\text{Var}(S_R) \right)$$

3. **Điều kiện dừng (Termination criteria):** đặt ngưỡng dưới cho **độ lệch chuẩn** trong nút và ngưỡng dưới cho **số lượng mẫu tối thiểu** trong nút.
4. **Tiêu chuẩn cắt tỉa (Pruning criterion):** dùng các độ đo lỗi số thực, ví dụ **Mean-Squared Error (MSE)**.`,
      formulas: [
        {
          label: 'Dự đoán tại lá (Regression Tree)',
          latex: String.raw`\hat{y}(S_L) = \frac{1}{|S_L|} \sum_{i \in S_L} y_i`,
          meaning: 'Giá trị dự đoán tối ưu theo chuẩn bình phương sai số MSE chính là trung bình cộng các nhãn trong lá.',
        },
        {
          label: 'Tiêu chuẩn tách nhánh Regression Tree',
          latex: String.raw`\text{SDR} = \text{Var}(S) - \sum_{k \in \{L, R\}} \frac{|S_k|}{|S|} \text{Var}(S_k)`,
          meaning: 'Chọn thuộc tính và ngưỡng làm giảm phương sai (Standard Deviation / Variance Reduction) nhiều nhất.',
        },
      ],
      keyTakeaways: [
        'Mọi cây quyết định đều có thể đọc trực tiếp thành một tập luật không chồng lấn (mỗi lá là một luật).',
        'Regression Tree dự đoán trung bình cộng tại lá, tách nhánh bằng cực tiểu hóa phương sai (hoặc MSE) và cắt tỉa bằng lỗi số như MSE.',
      ],
      commonPitfalls: [
        'Nhầm rằng cây hồi quy dự đoán một đường thẳng tuyến tính tại lá: Regression Tree chuẩn dự đoán hằng số (trung bình cộng), tạo ra hàm bậc thang. (Nếu lá chứa hàm tuyến tính, đó là **Model Tree** như M5).',
      ],
    },
  ],
  homework: [
    {
      id: 'dt-hw1',
      title: 'Bài Tập 1: Tính Toán Information Gain và Gain Ratio',
      sourcePdf: 'DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf',
      statement: String.raw`Cho tập dữ liệu huấn luyện 14 mẫu (dữ liệu Play Tennis / Play Golf trong *Chapter 2 - Decision Tree.pdf*, trang 8) để dự đoán việc đi chơi tennis (**Play**) dựa trên hai thuộc tính: **Outlook** (Sunny, Overcast, Rain) và **Humidity** (High, Normal).

| Day | Temperature | Outlook | Humidity | Windy | Play |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 07-05 | hot | sunny | high | false | No |
| 07-06 | hot | sunny | high | true | No |
| 07-07 | hot | overcast | high | false | Yes |
| 07-09 | cool | rain | normal | false | Yes |
| 07-10 | cool | overcast | normal | true | Yes |
| 07-12 | mild | sunny | high | false | No |
| 07-14 | cool | sunny | normal | false | Yes |
| 07-15 | mild | rain | normal | false | Yes |
| 07-20 | mild | sunny | normal | true | Yes |
| 07-21 | mild | overcast | high | true | Yes |
| 07-22 | hot | overcast | normal | false | Yes |
| 07-23 | mild | rain | high | true | No |
| 07-26 | cool | rain | normal | true | No |
| 07-30 | mild | rain | high | false | Yes |`,
      subQuestions: [
        {
          id: 'dt-hw1-a',
          label: '(a)',
          prompt: String.raw`Tính Entropy ban đầu $H(S)$ của tập dữ liệu (14 mẫu).`,
          checkType: 'number',
          expectedValue: 0.9402859586706311,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (làm tròn 3-4 chữ số, vd: 0.9403)',
          formulaHint: String.raw`Đếm số mẫu Yes và No trong 14 mẫu, rồi áp dụng $H(S) = -p_{\text{Yes}}\log_2 p_{\text{Yes}} - p_{\text{No}}\log_2 p_{\text{No}}$.`,
          stepByStepSolution: String.raw`Trong 14 mẫu: có **9 mẫu Yes** (07-07, 07-09, 07-10, 07-14, 07-15, 07-20, 07-21, 07-22, 07-30) và **5 mẫu No** (07-05, 07-06, 07-12, 07-23, 07-26).

$$H(S) = -\frac{9}{14}\log_2\left(\frac{9}{14}\right) - \frac{5}{14}\log_2\left(\frac{5}{14}\right) \approx 0.4098 + 0.5305 = \mathbf{0.9403}$$`,
        },
        {
          id: 'dt-hw1-b',
          label: '(b)',
          prompt: String.raw`Tính Information Gain $\text{IG}(S, \text{Outlook})$.`,
          checkType: 'number',
          expectedValue: 0.24674981977443933,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.2467)',
          formulaHint: String.raw`$\text{IG}(S, \text{Outlook}) = H(S) - \left[\frac{5}{14}H(S_{\text{sunny}}) + \frac{4}{14}H(S_{\text{overcast}}) + \frac{5}{14}H(S_{\text{rain}})\right]$.`,
          stepByStepSolution: String.raw`Phân hoạch theo **Outlook**:
- **Sunny** (5 mẫu: 2 Yes, 3 No): $H(S_{\text{sunny}}) = -\frac{2}{5}\log_2\frac{2}{5} - \frac{3}{5}\log_2\frac{3}{5} \approx 0.9710$
- **Overcast** (4 mẫu: 4 Yes, 0 No): $H(S_{\text{overcast}}) = 0$
- **Rain** (5 mẫu: 3 Yes, 2 No): $H(S_{\text{rain}}) = -\frac{3}{5}\log_2\frac{3}{5} - \frac{2}{5}\log_2\frac{2}{5} \approx 0.9710$

Average Entropy:
$$I(S, \text{Outlook}) = \frac{5}{14}(0.9710) + \frac{4}{14}(0) + \frac{5}{14}(0.9710) \approx 0.6935$$

Information Gain:
$$\text{IG}(S, \text{Outlook}) = 0.9403 - 0.6935 = \mathbf{0.2467}$$`,
        },
        {
          id: 'dt-hw1-c',
          label: '(c)',
          prompt: String.raw`Tính Information Gain $\text{IG}(S, \text{Humidity})$.`,
          checkType: 'number',
          expectedValue: 0.15183550136234159,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.1518)',
          formulaHint: String.raw`$\text{IG}(S, \text{Humidity}) = H(S) - \left[\frac{7}{14}H(S_{\text{high}}) + \frac{7}{14}H(S_{\text{normal}})\right]$.`,
          stepByStepSolution: String.raw`Phân hoạch theo **Humidity**:
- **High** (7 mẫu: 3 Yes, 4 No): $H(S_{\text{high}}) = -\frac{3}{7}\log_2\frac{3}{7} - \frac{4}{7}\log_2\frac{4}{7} \approx 0.9852$
- **Normal** (7 mẫu: 6 Yes, 1 No): $H(S_{\text{normal}}) = -\frac{6}{7}\log_2\frac{6}{7} - \frac{1}{7}\log_2\frac{1}{7} \approx 0.5917$

Average Entropy:
$$I(S, \text{Humidity}) = \frac{7}{14}(0.9852) + \frac{7}{14}(0.5917) \approx 0.7885$$

Information Gain:
$$\text{IG}(S, \text{Humidity}) = 0.9403 - 0.7885 = \mathbf{0.1518}$$`,
        },
        {
          id: 'dt-hw1-d1',
          label: '(d1)',
          prompt: String.raw`Tính $\text{SplitInfo}(S, \text{Outlook})$.`,
          checkType: 'number',
          expectedValue: 1.5774062828523454,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 1.5774)',
          formulaHint: String.raw`$\text{SplitInfo}(S, \text{Outlook}) = -\frac{5}{14}\log_2\frac{5}{14} - \frac{4}{14}\log_2\frac{4}{14} - \frac{5}{14}\log_2\frac{5}{14}$.`,
          stepByStepSolution: String.raw`Kích thước các nhánh của **Outlook** là $5, 4, 5$ trên tổng $14$:

$$\text{SplitInfo}(S, \text{Outlook}) = -\frac{5}{14}\log_2\frac{5}{14} - \frac{4}{14}\log_2\frac{4}{14} - \frac{5}{14}\log_2\frac{5}{14} \approx 0.5305 + 0.5164 + 0.5305 = \mathbf{1.5774}$$`,
        },
        {
          id: 'dt-hw1-d2',
          label: '(d2)',
          prompt: String.raw`Tính Gain Ratio $\text{GR}(S, \text{Outlook})$.`,
          checkType: 'number',
          expectedValue: 0.15642756242117528,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.1564)',
          formulaHint: String.raw`$\text{GR}(S, \text{Outlook}) = \frac{\text{IG}(S, \text{Outlook})}{\text{SplitInfo}(S, \text{Outlook})}$.`,
          stepByStepSolution: String.raw`Áp dụng công thức Gain Ratio:

$$\text{GR}(S, \text{Outlook}) = \frac{0.24675}{1.57741} \approx \mathbf{0.1564}$$`,
        },
        {
          id: 'dt-hw1-e',
          label: '(e)',
          prompt: String.raw`Dựa trên Gain Ratio, thuộc tính nào (**Outlook** hay **Humidity**) nên được chọn để tách nút gốc? Giải thích ngắn gọn.`,
          checkType: 'text',
          expectedText: 'Outlook',
          unitOrFormatHint: 'Nhập tên thuộc tính: Outlook hoặc Humidity',
          formulaHint: String.raw`Tính thêm $\text{SplitInfo}(S, \text{Humidity}) = 1.0$ rồi so sánh $\text{GR}(S, \text{Outlook})$ và $\text{GR}(S, \text{Humidity})$.`,
          stepByStepSolution: String.raw`Ta tính cho **Humidity** (hai nhánh đều 7/14):
$$\text{SplitInfo}(S, \text{Humidity}) = -\frac{7}{14}\log_2\frac{7}{14} - \frac{7}{14}\log_2\frac{7}{14} = 1.0$$
$$\text{GR}(S, \text{Humidity}) = \frac{0.1518}{1.0} = 0.1518$$

So sánh: $\text{GR}(S, \text{Outlook}) \approx 0.1564 > \text{GR}(S, \text{Humidity}) \approx 0.1518$.
Vậy nên chọn **Outlook** để tách nút gốc (dù bị SplitInfo phạt do có 3 nhánh, Gain Ratio của Outlook vẫn cao hơn Humidity).`,
        },
      ],
    },
    {
      id: 'dt-hw2',
      title: 'Bài Tập 2: Xác định Ngưỡng Tối Ưu cho Thuộc Tính Liên Tục',
      sourcePdf: 'DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf',
      statement: String.raw`Giả sử bạn có một thuộc tính liên tục **Temperature** với các giá trị và nhãn lớp tương ứng như sau cho bài toán phân lớp nhị phân:

| Temperature | Play | Temperature | Play |
| :--- | :--- | :--- | :--- |
| 64 | No | 75 | Yes |
| 65 | No | 80 | Yes |
| 68 | Yes | 81 | Yes |
| 69 | Yes | 83 | No |
| 70 | Yes | 85 | Yes |
| 71 | Yes | 86 | No |
| 72 | No | 90 | No |`,
      subQuestions: [
        {
          id: 'dt-hw2-a',
          label: '(a)',
          prompt: String.raw`Sắp xếp dữ liệu và liệt kê các ngưỡng tiềm năng (trung bình cộng giữa hai giá trị liên tiếp).`,
          checkType: 'self_check',
          formulaHint: String.raw`Sắp xếp 14 giá trị Temperature tăng dần, sau đó tính $(v_i + v_{i+1})/2$ cho 13 cặp kề nhau.`,
          stepByStepSolution: String.raw`Dữ liệu sau khi sắp xếp tăng dần (tổng 14 mẫu: **8 Yes**, **6 No**, suy ra $H(S) = -\frac{8}{14}\log_2\frac{8}{14} - \frac{6}{14}\log_2\frac{6}{14} \approx 0.9852$):

$$(64, \text{No}), (65, \text{No}), (68, \text{Yes}), (69, \text{Yes}), (70, \text{Yes}), (71, \text{Yes}), (72, \text{No}), (75, \text{Yes}), (80, \text{Yes}), (81, \text{Yes}), (83, \text{No}), (85, \text{Yes}), (86, \text{No}), (90, \text{No})$$

13 ngưỡng trung điểm tiềm năng:
$$64.5,\; 66.5,\; 68.5,\; 69.5,\; 70.5,\; 71.5,\; 73.5,\; 77.5,\; 80.5,\; 82.0,\; 84.0,\; 85.5,\; 88.0$$

*(Ghi chú tối ưu hóa: nếu chỉ xét các ngưỡng tại vị trí đổi nhãn lớp thì có 6 ứng viên: $66.5, 71.5, 73.5, 82.0, 84.0, 85.5$).*`,
        },
        {
          id: 'dt-hw2-b',
          label: '(b)',
          prompt: String.raw`Tính Information Gain cho ngưỡng $T = 75$ (tức phân hoạch $\text{Temperature} \le 75$ và $\text{Temperature} > 75$).`,
          checkType: 'number',
          expectedValue: 0.01126584864855723,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.0113)',
          formulaHint: String.raw`Tính $H(S)$ với 8 Yes, 6 No; rồi tính $H(S_{\le 75})$ (5 Yes, 3 No) và $H(S_{> 75})$ (3 Yes, 3 No).`,
          stepByStepSolution: String.raw`1. Entropy gốc (8 Yes, 6 No):
$$H(S) = -\frac{8}{14}\log_2\frac{8}{14} - \frac{6}{14}\log_2\frac{6}{14} \approx 0.98523$$

2. Chia tại $T = 75$:
- Nhánh trái ($\le 75$, gồm 8 mẫu: 64, 65, 68, 69, 70, 71, 72, 75 $\to$ **5 Yes, 3 No**):
$$H(S_{\le 75}) = -\frac{5}{8}\log_2\frac{5}{8} - \frac{3}{8}\log_2\frac{3}{8} \approx 0.95443$$
- Nhánh phải ($> 75$, gồm 6 mẫu: 80, 81, 83, 85, 86, 90 $\to$ **3 Yes, 3 No**):
$$H(S_{> 75}) = -\frac{3}{6}\log_2\frac{3}{6} - \frac{3}{6}\log_2\frac{3}{6} = 1.0$$

3. Average Entropy & Information Gain:
$$I(S, T=75) = \frac{8}{14}(0.95443) + \frac{6}{14}(1.0) \approx 0.97396$$
$$\text{IG}(S, T=75) = 0.98523 - 0.97396 = \mathbf{0.01127}$$`,
        },
        {
          id: 'dt-hw2-c',
          label: '(c)',
          prompt: String.raw`Ngưỡng nào trong hai ngưỡng $T = 72.5$ và $T = 77.5$ sẽ cho $\text{IG}$ cao hơn? Nhập ngưỡng đó và giải thích dựa trên sự phân bố dữ liệu (không cần tính đầy đủ).`,
          checkType: 'number',
          expectedValue: 77.5,
          tolerance: 0.1,
          unitOrFormatHint: 'Nhập 72.5 hoặc 77.5',
          formulaHint: String.raw`Đếm tỉ lệ Yes/No ở hai nhánh của $T=72.5$ so với tỉ lệ $8:6$ của tập gốc.`,
          stepByStepSolution: String.raw`Ngưỡng **$T = 77.5$** cho $\text{IG}$ cao hơn:
- Với $T = 72.5$: nhánh $\le 72.5$ có 7 mẫu (4 Yes, 3 No) và nhánh $> 72.5$ có 7 mẫu (4 Yes, 3 No). Cả hai nhánh có **đúng tỉ lệ $4/7$ Yes, $3/7$ No giống hệt tập gốc $8/14$ Yes, $6/14$ No**! Do đó phép tách không làm giảm bất kỳ độ hỗn loạn nào: $\text{IG}(72.5) = \mathbf{0}$.
- Với $T = 77.5$: vì không có mẫu nào nằm giữa $75$ và $80$, phân hoạch của $T=77.5$ giống hệt $T=75$ (nhánh trái 5 Yes/3 No, nhánh phải 3 Yes/3 No), nên $\text{IG}(77.5) = \text{IG}(75) \approx 0.01127 > 0$.`,
        },
        {
          id: 'dt-hw2-d',
          label: '(d)',
          prompt: String.raw`Giả sử bạn tính được $\text{SplitInfo}(S, \text{Temperature}@T = 75) = 0.8$. Hãy tính Gain Ratio cho ngưỡng này.`,
          checkType: 'number',
          expectedValue: 0.014082310810696538,
          tolerance: 0.002,
          unitOrFormatHint: 'Số thập phân (vd: 0.0141)',
          formulaHint: String.raw`$\text{GR} = \frac{\text{IG}(S, T=75)}{\text{SplitInfo}}$.`,
          stepByStepSolution: String.raw`Sử dụng kết quả $\text{IG}(S, T=75) \approx 0.011266$ ở câu (b) và $\text{SplitInfo} = 0.8$ theo giả thiết đề bài:

$$\text{GR}(S, \text{Temperature}@T=75) = \frac{0.011266}{0.8} \approx \mathbf{0.0141}$$`,
        },
      ],
    },
    {
      id: 'dt-hw3',
      title: 'Bài Tập 3: Phân tích Rẽ nhánh và Tính toán Gini Index',
      sourcePdf: 'DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf',
      statement: String.raw`Xét một nút trong cây quyết định chứa **20 samples** với phân phối lớp $[5, 15]$ (5 mẫu lớp 0, 15 mẫu lớp 1). Bạn đang xem xét một phép tách nhị phân tạo ra hai nút con:
- **Nút con trái:** 8 samples, phân phối $[4, 4]$
- **Nút con phải:** 12 samples, phân phối $[1, 11]$`,
      subQuestions: [
        {
          id: 'dt-hw3-a',
          label: '(a)',
          prompt: String.raw`Tính Gini Index của nút cha.`,
          checkType: 'number',
          expectedValue: 0.375,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân hoặc phân số (vd: 0.375 hoặc 3/8)',
          formulaHint: String.raw`$\text{Gini}(S) = 1 - (p_0^2 + p_1^2)$.`,
          stepByStepSolution: String.raw`Nút cha có $p_0 = \frac{5}{20} = 0.25$ và $p_1 = \frac{15}{20} = 0.75$:

$$\text{Gini}_{\text{parent}} = 1 - \left(0.25^2 + 0.75^2\right) = 1 - (0.0625 + 0.5625) = \mathbf{0.375}$$`,
        },
        {
          id: 'dt-hw3-b1',
          label: '(b1)',
          prompt: String.raw`Tính Gini Index của **nút con trái** $[4, 4]$.`,
          checkType: 'number',
          expectedValue: 0.5,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân (vd: 0.5)',
          formulaHint: String.raw`Nút con trái có $p_0 = 4/8 = 0.5, p_1 = 4/8 = 0.5$.`,
          stepByStepSolution: String.raw`Nút con trái cân bằng $50/50$:

$$\text{Gini}_{\text{left}} = 1 - \left(0.5^2 + 0.5^2\right) = 1 - 0.5 = \mathbf{0.5}$$`,
        },
        {
          id: 'dt-hw3-b2',
          label: '(b2)',
          prompt: String.raw`Tính Gini Index của **nút con phải** $[1, 11]$.`,
          checkType: 'number',
          expectedValue: 0.1527777777777779,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân hoặc phân số (vd: 0.1528 hoặc 11/72)',
          formulaHint: String.raw`$\text{Gini}_{\text{right}} = 1 - \left((1/12)^2 + (11/12)^2\right)$.`,
          stepByStepSolution: String.raw`Nút con phải có $p_0 = \frac{1}{12}$ và $p_1 = \frac{11}{12}$:

$$\text{Gini}_{\text{right}} = 1 - \left(\left(\frac{1}{12}\right)^2 + \left(\frac{11}{12}\right)^2\right) = 1 - \frac{1 + 121}{144} = \frac{22}{144} = \frac{11}{72} \approx \mathbf{0.1528}$$`,
        },
        {
          id: 'dt-hw3-c',
          label: '(c)',
          prompt: String.raw`Tính mức độ giảm Gini Impurity ($\Delta\text{Gini}$) do phép tách này mang lại.`,
          checkType: 'number',
          expectedValue: 0.08333333333333325,
          tolerance: 0.005,
          unitOrFormatHint: 'Số thập phân hoặc phân số (vd: 0.0833 hoặc 1/12)',
          formulaHint: String.raw`$\Delta\text{Gini} = \text{Gini}_{\text{parent}} - \left(\frac{8}{20}\text{Gini}_{\text{left}} + \frac{12}{20}\text{Gini}_{\text{right}}\right)$.`,
          stepByStepSolution: String.raw`Gini trung bình có trọng số sau tách:

$$\text{Gini}_{\text{split}} = \frac{8}{20}(0.5) + \frac{12}{20}\left(\frac{11}{72}\right) = 0.2 + \frac{11}{120} = \frac{35}{120} = \frac{7}{24} \approx 0.2917$$

Độ giảm Gini Impurity:

$$\Delta\text{Gini} = 0.375 - \frac{7}{24} = \frac{9}{24} - \frac{7}{24} = \frac{2}{24} = \frac{1}{12} \approx \mathbf{0.0833}$$`,
        },
        {
          id: 'dt-hw3-d',
          label: '(d)',
          prompt: String.raw`Dựa trên $\Delta\text{Gini}$, đánh giá xem đây có phải là một phép tách tốt không? Giải thích.`,
          checkType: 'self_check',
          formulaHint: String.raw`Xem xét $\Delta\text{Gini} > 0$ và độ thuần khiết của hai nút con.`,
          stepByStepSolution: String.raw`Đây là một **phép tách có ích (chấp nhận được nếu chưa có lựa chọn tốt hơn)** vì $\Delta\text{Gini} \approx 0.0833 > 0$, giảm được $22.2\%$ độ hỗn loạn so với nút cha ($0.375 \to 0.2917$).
- **Điểm mạnh:** nút con phải rất thuần khiết ($11/12$ thuộc lớp 1, $\text{Gini} \approx 0.1528$).
- **Điểm yếu:** nút con trái bị hỗn loạn tối đa ($[4,4]$, $\text{Gini} = 0.5$) nên chắc chắn cần tiếp tục tách sâu hơn ở nhánh trái.`,
        },
      ],
    },
    {
      id: 'dt-hw4',
      title: 'Bài Tập 4: Đánh giá Pruning sử dụng Lỗi Pessimistic',
      sourcePdf: 'DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf',
      statement: String.raw`Một nút $t$ có **20 samples**, với phân phối lớp $[13, 7]$ (Lớp A, Lớp B). Cây con dưới nút $t$ có hai lá:
- **Lá 1:** 10 samples, phân phối $[8, 2]$
- **Lá 2:** 10 samples, phân phối $[5, 5]$

Giả sử công thức ước tính lỗi pessimistic được đơn giản hóa là:
$$\text{Lỗi pessimistic} = \text{Lỗi quan sát được} + 0.5$$`,
      subQuestions: [
        {
          id: 'dt-hw4-a',
          label: '(a)',
          prompt: String.raw`Tính số lỗi quan sát được nếu **không cắt tỉa** (giữ cây con gồm 2 lá).`,
          checkType: 'number',
          expectedValue: 7,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Ở mỗi lá, lớp dự đoán là lớp đa số, số lỗi là số mẫu của lớp thiểu số.`,
          stepByStepSolution: String.raw`- Lá 1 $[8, 2]$: gán nhãn lớp A (8 mẫu) $\implies$ sai **2 mẫu**.
- Lá 2 $[5, 5]$: hòa $5-5$, gán nhãn bất kỳ (A hoặc B) $\implies$ sai **5 mẫu**.

Tổng lỗi quan sát được nếu giữ cây con: $2 + 5 = \mathbf{7}$.`,
        },
        {
          id: 'dt-hw4-b',
          label: '(b)',
          prompt: String.raw`Tính số lỗi quan sát được nếu **có cắt tỉa** (thay thế cây con bằng một lá duy nhất tại nút $t$).`,
          checkType: 'number',
          expectedValue: 7,
          tolerance: 0.01,
          unitOrFormatHint: 'Số nguyên',
          formulaHint: String.raw`Nút $t$ có $[13, 7]$, chọn lớp đa số là A.`,
          stepByStepSolution: String.raw`Tại nút $t$ có $[13, 7]$, lớp đa số là A (13 mẫu) $\implies$ dự đoán A làm sai **7 mẫu** lớp B.

Vậy số lỗi quan sát được nếu cắt tỉa cũng là $\mathbf{7}$.`,
        },
        {
          id: 'dt-hw4-c1',
          label: '(c1)',
          prompt: String.raw`Áp dụng ước tính pessimistic cho kịch bản **không cắt tỉa** (tính theo quy tắc cộng $0.5$ trên mỗi lá; hệ thống cũng chấp nhận cách tính cộng phẳng $+0.5$).`,
          checkType: 'number',
          expectedValue: 8.0,
          alternateValues: [7.5],
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd: 8.0 hoặc 7.5)',
          formulaHint: String.raw`Cộng phạt $+0.5$ cho mỗi lá ($7 + 0.5 \times 2$) theo chuẩn Quinlan, hoặc cộng phẳng $+0.5$ ($7 + 0.5$).`,
          stepByStepSolution: String.raw`- **Theo quy tắc chuẩn trên mỗi lá (per-leaf penalty, khuyến nghị):** cây con không cắt tỉa có $2$ lá, nên:
$$\text{Lỗi Pessimistic (không cắt)} = 7 + 0.5 \times 2 = \mathbf{8.0}$$
- **Theo cách đọc cộng phẳng trên toàn cây con (flat penalty):**
$$\text{Lỗi Pessimistic (không cắt)} = 7 + 0.5 = \mathbf{7.5}$$`,
        },
        {
          id: 'dt-hw4-c2',
          label: '(c2)',
          prompt: String.raw`Áp dụng ước tính pessimistic cho kịch bản **có cắt tỉa** (1 lá duy nhất).`,
          checkType: 'number',
          expectedValue: 7.5,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thập phân (vd: 7.5)',
          formulaHint: String.raw`Cây sau khi cắt tỉa chỉ còn 1 lá: $7 + 0.5 \times 1$.`,
          stepByStepSolution: String.raw`Sau khi cắt tỉa, nút $t$ trở thành $1$ lá duy nhất:

$$\text{Lỗi Pessimistic (có cắt)} = 7 + 0.5 \times 1 = \mathbf{7.5}$$`,
        },
        {
          id: 'dt-hw4-d',
          label: '(d)',
          prompt: String.raw`Dựa trên ước tính pessimistic, nên quyết định cắt tỉa hay không? Giải thích.`,
          checkType: 'self_check',
          formulaHint: String.raw`So sánh lỗi Pessimistic ở hai kịch bản và áp dụng nguyên lý Occam's Razor.`,
          stepByStepSolution: String.raw`**Quyết định: NÊN CẮT TỈA!**
- Theo chuẩn cộng phạt từng lá: lỗi Pessimistic **giảm** từ $8.0$ xuống $7.5$ khi cắt tỉa $\implies$ cắt tỉa rõ ràng tốt hơn.
- Ngay cả theo cách cộng phẳng ($7.5 = 7.5$): lỗi ước tính không tăng mà cây lại **đơn giản hơn hẳn** (1 lá thay vì 2 lá, đặc biệt Lá 2 vốn đang đoán mò $50/50$). Theo nguyên lý Occam’s Razor, ta luôn ưu tiên cắt tỉa.`,
        },
      ],
    },
    {
      id: 'dt-hw5',
      title: 'Bài Tập 5: Tính Toán Cost-Complexity Pruning (CART)',
      sourcePdf: 'DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf',
      statement: String.raw`Cho một cây quyết định $T$. Giả sử lỗi tổng thể của toàn bộ cây trên dữ liệu huấn luyện là $R(T) = 25$, và cây có $|T| = 10$ lá.`,
      subQuestions: [
        {
          id: 'dt-hw5-a',
          label: '(a)',
          prompt: String.raw`Viết biểu thức tính $R_{\alpha}(T)$.`,
          checkType: 'self_check',
          formulaHint: String.raw`Tổng hợp lỗi huấn luyện $R(T)$ và phần phạt $\alpha |T|$.`,
          stepByStepSolution: String.raw`Biểu thức Cost-Complexity của cây $T$:

$$R_{\alpha}(T) = R(T) + \alpha |T|$$

Trong đó $R(T)$ là tổng lỗi huấn luyện, $|T|$ là số lượng nút lá, và $\alpha \ge 0$ là hệ số phạt độ phức tạp.`,
        },
        {
          id: 'dt-hw5-b1',
          label: '(b1)',
          prompt: String.raw`Tính $R_{\alpha}(T)$ cho $\alpha = 0.5$.`,
          checkType: 'number',
          expectedValue: 30.0,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 30)',
          formulaHint: String.raw`Thay $R(T)=25, |T|=10, \alpha=0.5$ vào $R(T) + \alpha |T|$.`,
          stepByStepSolution: String.raw`$$R_{0.5}(T) = 25 + 0.5 \times 10 = 25 + 5 = \mathbf{30.0}$$`,
        },
        {
          id: 'dt-hw5-b2',
          label: '(b2)',
          prompt: String.raw`Tính $R_{\alpha}(T)$ cho $\alpha = 2.0$.`,
          checkType: 'number',
          expectedValue: 45.0,
          tolerance: 0.01,
          unitOrFormatHint: 'Số thực (vd: 45)',
          formulaHint: String.raw`Thay $R(T)=25, |T|=10, \alpha=2.0$ vào $R(T) + \alpha |T|$.`,
          stepByStepSolution: String.raw`$$R_{2.0}(T) = 25 + 2.0 \times 10 = 25 + 20 = \mathbf{45.0}$$`,
        },
        {
          id: 'dt-hw5-c',
          label: '(c)',
          prompt: String.raw`Giả sử cắt tỉa cây này tạo ra một cây $T'$ nhỏ hơn với $R(T') = 30$ và $|T'| = 4$ lá. Hãy tính $R_{2.0}(T')$ (với $\alpha = 2.0$) để quyết định nên giữ cây gốc $T$ hay cây đã cắt tỉa $T'$.`,
          checkType: 'number',
          expectedValue: 38.0,
          tolerance: 0.01,
          unitOrFormatHint: 'Nhập giá trị R_alpha(T\')',
          formulaHint: String.raw`Tính $R_{2.0}(T') = 30 + 2.0 \times 4$ và so sánh với $R_{2.0}(T) = 45$.`,
          stepByStepSolution: String.raw`Tính Cost-Complexity của cây đã cắt tỉa $T'$ tại $\alpha = 2.0$:

$$R_{2.0}(T') = 30 + 2.0 \times 4 = 30 + 8 = \mathbf{38.0}$$

So sánh: $R_{2.0}(T') = 38.0 < R_{2.0}(T) = 45.0$.
Do đó ta **nên chọn cây đã cắt tỉa $T'$**.`,
        },
        {
          id: 'dt-hw5-d',
          label: '(d)',
          prompt: String.raw`Ý nghĩa của việc tăng giá trị $\alpha$ là gì?`,
          checkType: 'self_check',
          formulaHint: String.raw`Xét vai trò của số hạng $\alpha |T|$ trong bài toán cân bằng Bias–Variance.`,
          stepByStepSolution: String.raw`Việc tăng $\alpha$ làm **tăng mức phạt đối với độ phức tạp (số lá $|T|$)** của cây:
- Hệ quả trực tiếp: thuật toán cắt tỉa mạnh tay hơn, ưu tiên các cây nhỏ gọn, ít lá hơn.
- Ý nghĩa ML: chấp nhận tăng nhẹ lỗi trên tập huấn luyện (tăng nhẹ bias) để giảm mạnh phương sai (variance), giúp chống **overfitting** và tổng quát hóa tốt hơn trên dữ liệu mới.`,
        },
      ],
    },
  ],
};
