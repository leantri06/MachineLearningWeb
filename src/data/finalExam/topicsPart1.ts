import { FinalExamTopic } from '../../types/finalExam';

export const finalExamTopicsPart1: FinalExamTopic[] = [
  // =========================================================================
  // CHỦ ĐỀ 1: SUPPORT VECTOR MACHINES (SVM)
  // =========================================================================
  {
    id: 'fe-svm',
    order: 1,
    shortTitle: 'SVM',
    title: 'Support Vector Machines (SVM)',
    englishTitle: 'Maximum Margin, Dual Form, KKT, Soft-Margin & Kernel Trick',
    badge: 'Dạng 1',
    accentColor: 'indigo',
    relatedModuleIds: ['m07'],
    examWeightNote: 'Rất hay ra 1 câu riêng (4 ý): kết hợp hình học lề/đối ngẫu + Soft-Margin KKT + Kernel Trick',
    summary:
      'Bao trọn toàn bộ lý thuyết và bài tập tự luận SVM chuẩn slide HCMUT: khoảng cách có dấu/tuyệt đối, Hard-Margin Primal & Dual, điều kiện KKT & tính thưa (sparsity), Soft-Margin với biến bù ξ_n và siêu tham số C, cùng Kernel Trick.',
    examTips: [
      String.raw`Luôn kiểm tra điều kiện cân bằng đối ngẫu $\sum_{n=1}^N a_n t_n = 0$ trước khi tính $w = \sum a_n t_n x_n$.`,
      String.raw`Phân biệt rõ **lề một bên (margin)** là $\frac{1}{\|w\|}$ và **độ rộng toàn lề (total margin width)** giữa hai siêu phẳng biên $y=\pm 1$ là $\frac{2}{\|w\|}$.`,
      String.raw`Khi tìm $b$ từ các Support Vectors ($0 < a_n < C$), có thể tính $b = t_n - w\cdot x_n$ rồi lấy trung bình trên tập $S$ để tránh sai số số học.`,
      String.raw`Khi khai triển Kernel $K(u,v) = (1 + u\cdot v)^2$, đừng quên hệ số $\sqrt{2}$ trước các thành phần chéo $\sqrt{2}u_i$ và $\sqrt{2}u_i u_j$!`,
    ],
    commonTraps: [
      String.raw`Quên chia cho $\|w\|$ khi tính khoảng cách từ điểm đến siêu phẳng $y(x)=0$, hoặc nhầm **khoảng cách có dấu** $\frac{y(x)}{\|w\|}$ với **khoảng cách tuyệt đối** $\frac{|y(x)|}{\|w\|}$.`,
      String.raw`Trong Soft-Margin SVM, nhầm điểm có $0 < \xi_n < 1$ là bị phân lớp sai: thực tế điểm đó **nằm trong vùng biên nhưng vẫn phân lớp đúng** ($0 < t_n y(x_n) < 1$); chỉ khi $\xi_n > 1 \iff t_n y(x_n) < 0$ mới bị phân lớp sai!`,
      String.raw`Viết thiếu một trong hai điều kiện bù trừ KKT của Soft-Margin: vừa phải có $a_n(t_n y(x_n) - 1 + \xi_n) = 0$ vừa phải có $(C - a_n)\xi_n = 0$.`,
    ],
    theoryBlocks: [
      {
        id: 'fe-svm-t1',
        title: '1. Siêu phẳng, Lề (Margin), Support Vectors & Hard-Margin SVM là gì?',
        intuition: String.raw`Hãy tưởng tượng trên sân có 2 nhóm bóng: **bóng Xanh (nhãn $+1$)** và **bóng Đỏ (nhãn $-1$)**. Bạn muốn kẻ một **con đường thẳng** tách hai nhóm ra hai bên. Có hàng trăm cách kẻ không chạm quả bóng nào — nhưng nếu kẻ sát rạt vào một quả bóng Xanh, chỉ cần một quả bóng mới hơi lệch nhẹ là sẽ rơi nhầm sang bên Đỏ! Cách **an toàn nhất** là kẻ con đường **rộng hết cỡ có thể (lề lớn nhất)** nằm chính giữa hai nhóm. Những quả bóng nằm **sát hai mép đường nhất** — hễ đẩy đường đi chút xíu là đụng trúng chúng — chính là các **Support Vectors (Vector hỗ trợ)**!`,
        content: String.raw`### Bước 1: Giải mã các ký hiệu cơ bản của đường phân cách
Trong không gian 2D, đường phân cách chỉ đơn giản là một đường thẳng $w_1 x_1 + w_2 x_2 + b = 0$ (lên 3D là mặt phẳng, nhiều chiều gọi chung là **siêu phẳng**):
$$y(x) = w \cdot x + b = 0$$
- **$x$**: tọa độ điểm dữ liệu (vd $x = (x_1, x_2)$).
- **$w$**: vector pháp tuyến (vuông góc với đường phân cách, quyết định **độ nghiêng** của đường). Độ dài của nó là $\|w\| = \sqrt{w_1^2 + w_2^2 + \dots}$.
- **$b$**: hệ số dịch chuyển (bias, quyết định đường dịch lên/xuống).
- **$t_n \in \{+1, -1\}$**: nhãn đúng của mẫu thứ $n$.
- **Cách phân lớp điểm mới $x$:** Thay tọa độ $x$ vào $y(x)$: nếu $y(x) > 0$ thì đoán lớp **$+1$**; nếu $y(x) < 0$ thì đoán lớp **$-1$**.
- **Mẹo kiểm tra phân lớp đúng hay sai:** Chỉ cần nhân $t_n \cdot y(x_n)$! Vì cùng dấu nhân nhau luôn dương:
  - $t_n y(x_n) > 0 \implies$ **Đoán đúng!** (cả hai cùng dương hoặc cùng âm).
  - $t_n y(x_n) < 0 \implies$ **Đoán sai!** (trái dấu nhau).

### Bước 2: Công thức Khoảng cách & Tại sao cực đại hóa lề lại ra $\min \frac{1}{2}\|w\|^2$?
Theo hình học phổ thông (khoảng cách từ điểm đến đường thẳng $Ax + By + C = 0$ chia cho $\sqrt{A^2+B^2}$):
- **Khoảng cách có dấu** từ $x_n$ tới đường phân cách: $d_{\text{signed}}(x_n) = \dfrac{y(x_n)}{\|w\|}$ (dương ở phía $+1$, âm ở phía $-1$).
- **Khoảng cách tuyệt đối** (nếu đoán đúng): $d(x_n) = \dfrac{|y(x_n)|}{\|w\|} = \dfrac{t_n y(x_n)}{\|w\|}$.

Bây giờ hãy chú ý một mẹo toán học rất thông minh: phương trình $2x_1 + 4x_2 - 2 = 0$ và $x_1 + 2x_2 - 1 = 0$ vẽ ra **cùng một đường thẳng**! Tức ta có thể tự do co giãn $(w, b)$ mà không đổi đường phân cách. Do đó SVM **quy ước chọn thang đo** sao cho tại các điểm gần đường nhất (**Support Vectors**):
$$t_n(w \cdot x_n + b) = 1$$
và mọi điểm còn lại nằm xa hơn nên phải thỏa **$t_n(w \cdot x_n + b) \ge 1$**.

Nhờ quy ước đẹp này, khoảng cách từ đường phân cách tới biên lề (nơi đặt Support Vectors) trở thành cực gọn:
$$\text{Lề một bên (Margin)} = \frac{1}{\|w\|}, \qquad \text{Tổng bề rộng con đường (Total Width)} = \frac{2}{\|w\|}$$
Muốn con đường rộng nhất ($\max \frac{1}{\|w\|}$) thì mẫu số $\|w\|$ phải **nhỏ nhất** ($\min \|w\|$). Để tránh dấu căn khi lấy đạo hàm, người ta bình phương lên và thêm $\frac{1}{2}$ (lấy đạo hàm số $2$ rơi xuống triệt tiêu $\frac{1}{2}$!):
$$\min_{w, b} \; \frac{1}{2}\|w\|^2 \qquad \text{với điều kiện } t_n(w \cdot x_n + b) \ge 1 \;\; (\forall n = 1, \dots, N)$$
Đây chính là **Bài toán gốc (Primal) của Hard-Margin SVM**!`,
        miniExample: String.raw`Cho đường phân cách $y(x) = 3x_1 - 4x_2 + 5 = 0$, tức $w = (3, -4)^T$ và $b = 5$.
- Độ dài pháp tuyến: $\|w\| = \sqrt{3^2 + (-4)^2} = \sqrt{25} = 5$.
- Lề một bên $= \frac{1}{5} = 0.2$; toàn bộ bề rộng lề $= \frac{2}{5} = 0.4$.
- Xét điểm $A(2, 1)$: thay vào được $y(A) = 3(2) - 4(1) + 5 = +7 > 0 \implies$ dự đoán lớp **$+1$**, khoảng cách đến đường là $\frac{7}{5} = 1.4$. Vì $y(A) = 7 > 1$, điểm $A$ nằm an toàn ngoài lề!`,
        formulas: [
          {
            label: 'Khoảng cách & Lề hình học',
            latex: String.raw`d_{\text{signed}}(x) = \frac{w \cdot x + b}{\|w\|}, \qquad \text{Margin} = \frac{1}{\|w\|}, \qquad \text{Width} = \frac{2}{\|w\|}`,
            meaning: String.raw`Đừng bao giờ quên chia cho $\|w\|$ khi tính khoảng cách hình học!`,
          },
          {
            label: 'Bài toán gốc Hard-Margin SVM (Primal)',
            latex: String.raw`\min_{w, b} \; \frac{1}{2}\|w\|^2 \qquad \text{s.t.} \qquad t_n(w \cdot x_n + b) \ge 1`,
            meaning: String.raw`Cực đại hóa lề $\frac{1}{\|w\|}$ hoàn toàn tương đương với cực tiểu hóa $\frac{1}{2}\|w\|^2$.`,
          },
        ],
        examSummary: String.raw`Cần nhớ 3 ý: (1) $t_n y(x_n) > 0$ là đoán đúng, $\ge 1$ là nằm ngoài lề; (2) Margin $= \frac{1}{\|w\|}$, toàn lề $= \frac{2}{\|w\|}$; (3) Hard-Margin SVM cực tiểu hóa $\frac{1}{2}\|w\|^2$ với ràng buộc $t_n(w\cdot x_n + b) \ge 1$.`,
      },
      {
        id: 'fe-svm-t2',
        title: '2. Dạng Đối ngẫu (Dual), Điều kiện KKT & Tính Thưa (Sparsity)',
        intuition: String.raw`Tại sao thầy hay bắt ta đổi sang "dạng Đối ngẫu" với các ẩn $a_1, a_2, \dots, a_N$? Hãy hiểu $a_n \ge 0$ như **mức độ quan trọng (độ chịu lực)** của điểm dữ liệu thứ $n$ khi "đẩy" con đường phân cách vào vị trí tối ưu. Các điểm nằm tít xa ngoài lề chẳng hề đụng vào mép đường $\implies$ độ chịu lực **$a_n = 0$** (vô dụng, bỏ đi đường vẫn đứng im!). Chỉ vài điểm **Support Vectors** chạm đúng mép đường mới có **$a_n > 0$**! Tính chất "hầu hết $a_n = 0$" đó gọi là **Tính thưa (Sparsity)**.`,
        content: String.raw`### Cách chuyển từ bài toán gốc sang Đối ngẫu (Hiểu ý tưởng từng bước)
Để giải bài toán tối ưu có bất đẳng thức $t_n(w\cdot x_n + b) - 1 \ge 0$, ta gắn mỗi điểm dữ liệu $n$ một **nhân tử Lagrange $a_n \ge 0$** và gộp vào hàm Lagrange:
$$L(w, b, a) = \frac{1}{2}\|w\|^2 - \sum_{n=1}^N a_n \Big[t_n(w \cdot x_n + b) - 1\Big]$$

Lấy đạo hàm theo $w$ và theo $b$ rồi cho bằng $0$, ta lập tức thu được **2 công thức vàng để tính tay**:
1. $\dfrac{\partial L}{\partial w} = 0 \implies \mathbf{w = \sum_{n=1}^N a_n t_n x_n}$ *(Vector trọng số $w$ chính là tổng có trọng số của các điểm dữ liệu!)*
2. $\dfrac{\partial L}{\partial b} = 0 \implies \mathbf{\sum_{n=1}^N a_n t_n = 0}$ *(Tổng độ chịu lực của phe $+1$ luôn cân bằng với phe $-1$!)*

Thế $w$ ngược lại vào $L(w, b, a)$, ẩn $(w, b)$ biến mất và ta thu được **Bài toán đối ngẫu (chỉ còn ẩn $a_n$ và tích vô hướng $x_n \cdot x_m$)**:
$$\max_{a} \; \tilde{L}(a) = \sum_{n=1}^N a_n - \frac{1}{2}\sum_{n=1}^N \sum_{m=1}^N a_n a_m t_n t_m (x_n \cdot x_m) \qquad \text{s.t. } a_n \ge 0,\;\; \sum_{n=1}^N a_n t_n = 0$$

### Ba điều kiện KKT (Cách hiểu cực dễ)
Nghiệm tối ưu phải thỏa 3 điều kiện KKT:
1. $a_n \ge 0$ (độ chịu lực không âm).
2. $t_n y(x_n) - 1 \ge 0$ (mọi điểm nằm ngoài hoặc trên biên).
3. **Điều kiện bù trừ (quan trọng nhất!):** $a_n \cdot \big(t_n y(x_n) - 1\big) = 0$.
   - Tích 2 số bằng $0$ nghĩa là ít nhất 1 số phải bằng $0$!
   - Nếu điểm $x_n$ nằm **ngoài biên** ($t_n y(x_n) > 1$, thừa số sau $> 0$) $\implies$ bắt buộc **$a_n = 0$**.
   - Ngược lại, nếu **$a_n > 0$** (là Support Vector) $\implies$ bắt buộc **$t_n y(x_n) = 1$**! Từ phương trình này ta rút ngay ra công thức tính $b$:
     $$t_n(w \cdot x_n + b) = 1 \xrightarrow{\text{nhân } t_n,\; t_n^2 = 1} \mathbf{b = t_n - w \cdot x_n}$$`,
        miniExample: String.raw`Giả sử chỉ có 2 Support Vectors: $x_1 = (0, 0)$ nhãn $t_1 = -1$ với $a_1 = 0.5$, và $x_2 = (2, 0)$ nhãn $t_2 = +1$ với $a_2 = 0.5$.
- Kiểm tra cân bằng: $a_1 t_1 + a_2 t_2 = 0.5(-1) + 0.5(+1) = 0$ ✓.
- Tính $w$: $w = 0.5(-1)(0,0) + 0.5(+1)(2,0) = (1, 0)^T$.
- Tính $b$ từ $x_2$: $b = t_2 - w\cdot x_2 = 1 - (1\cdot 2 + 0\cdot 0) = -1$ (thử với $x_1$: $b = -1 - 0 = -1$ khớp!).
- Vậy đường phân cách là $y(x) = x_1 - 1 = 0$ (đường thẳng đứng $x_1 = 1$, nằm chính giữa $0$ và $2$!).`,
        formulas: [
          {
            label: 'Khôi phục w, b và hàm dự đoán từ Support Vectors (S)',
            latex: String.raw`w = \sum_{n \in S} a_n t_n x_n, \qquad b = \frac{1}{|S|} \sum_{n \in S}(t_n - w \cdot x_n), \qquad y(x) = \sum_{n \in S} a_n t_n (x_n \cdot x) + b`,
            meaning: String.raw`Chỉ cần cộng trên tập Support Vectors $S = \{n : a_n > 0\}$ — đó là tính thưa (sparsity).`,
          },
        ],
        examSummary: String.raw`Chuyển sang Đối ngẫu mang lại 2 lợi ích lớn: (1) **Tính thưa** ($a_n = 0$ cho điểm ngoài biên, chỉ Support Vectors quyết định đường phân cách); (2) Dữ liệu chỉ xuất hiện qua tích vô hướng $x_n \cdot x_m$ nên có thể áp dụng **Kernel Trick**!`,
      },
      {
        id: 'fe-svm-t3',
        title: '3. Soft-Margin SVM (Biên mềm) & Biến bù ξ_n (Nới lỏng cho dữ liệu nhiễu)',
        intuition: String.raw`Hard-Margin SVM rất "cứng nhắc": nó cấm tiệt không cho **bất kỳ** điểm nào vi phạm biên. Chỉ cần 1 quả bóng Đỏ bị ném lạc sang bãi Xanh (nhiễu / outlier), Hard-Margin sẽ **vô nghiệm** hoặc phải bóp méo con đường nhỏ xíu lại (overfit)! **Soft-Margin SVM** khôn ngoan hơn: cho phép một số điểm "đi quá vạch biên", nhưng đi lấn vào bao nhiêu thì bị **đóng tiền phạt $\xi_n$** bấy nhiêu! Tham số **$C$** chính là **mức giá phạt** (mức độ khó tính của giám thị).`,
        content: String.raw`### Cách đọc công thức Soft-Margin SVM thật đơn giản
Ta nới lỏng ràng buộc từ $t_n y(x_n) \ge 1$ thành $t_n y(x_n) \ge 1 - \xi_n$ (với $\xi_n \ge 0$ gọi là **biến bù / slack variable** — đo mức độ vi phạm lề của điểm $n$):
$$\min_{w, b, \xi} \; \underbrace{\frac{1}{2}\|w\|^2}_{\text{Muốn lề rộng}} \;+\; \underbrace{C \sum_{n=1}^N \xi_n}_{\text{Phạt vi phạm lề}} \qquad \text{s.t.} \qquad t_n y(x_n) \ge 1 - \xi_n, \quad \xi_n \ge 0$$

### Bảng tra cứu 5 vị trí của một điểm theo $\xi_n$ và $t_n y(x_n)$ (Rất hay ra thi!)
Hãy tưởng tượng biên đúng nằm ở vạch $1$, siêu phẳng nằm ở vạch $0$, và đi sâu vào bên sai là số âm:

| Vị trí hình học | Giá trị $t_n y(x_n)$ | Mức vi phạm $\xi_n$ | Nhân tử $a_n$ | Phân lớp đúng hay sai? |
| :--- | :---: | :---: | :---: | :--- |
| Ngoài lề an toàn | $> 1$ | $\xi_n = 0$ | $a_n = 0$ | **Đúng** (không phải SV) |
| Chạm đúng vạch biên | $= 1$ | $\xi_n = 0$ | $0 < a_n < C$ | **Đúng** (Free SV — dùng tính $b$) |
| Lấn vào trong lề | $0 < t_n y(x_n) < 1$ | $0 < \xi_n < 1$ | $a_n = C$ | **VẪN ĐÚNG** (nhưng bị phạt vi phạm lề) |
| Nằm đúng trên đường giữa | $= 0$ | $\xi_n = 1$ | $a_n = C$ | Nằm đúng ranh giới $50/50$ |
| Rơi sang bên kia đường | $< 0$ | $\xi_n > 1$ | $a_n = C$ | **BỊ PHÂN LỚP SAI!** |

### Hai điều kiện bù trừ KKT & Ảnh hưởng của tham số $C$
- Trong Soft-Margin, $a_n$ bị chặn trên bởi $C$: **$0 \le a_n \le C$**, và phải thỏa **cả 2 phương trình bằng 0**:
  1. $a_n\big(t_n y(x_n) - 1 + \xi_n\big) = 0$
  2. $(C - a_n)\xi_n = 0$ *(Dễ nhớ: hễ vi phạm lề $\xi_n > 0$ thì lập tức bị phạt kịch trần $a_n = C$!)*
- **Hiểu tham số $C$:**
  - **$C$ rất lớn ($C \to \infty$ — giám thị cực kỳ khó tính):** phạt rất nặng mọi $\xi_n > 0 \implies$ buộc $\xi_n \to 0$, giống Hard-Margin, lề hẹp, dễ **Overfitting**.
  - **$C$ nhỏ ($C \to 0$ — giám thị dễ tính):** chấp nhận nhiều điểm lấn lề để giữ con đường thật rộng ($\|w\|$ nhỏ) $\implies$ mượt hơn, nhưng quá nhỏ sẽ gây **Underfitting**.`,
        miniExample: String.raw`Xét $C = 0.5$. Nếu một điểm có $t_n y(x_n) = 0.7$:
- Vì $0 < 0.7 < 1$, điểm này lấn vào trong lề một đoạn $\xi_n = 1 - 0.7 = 0.3$, nhưng vẫn ở bên đúng của siêu phẳng nên **vẫn phân lớp đúng**!
- Vì $\xi_n = 0.3 > 0$, theo điều kiện $(C - a_n)\xi_n = 0$, bắt buộc $a_n = C = 0.5$.`,
        formulas: [
          {
            label: 'Mục tiêu & 2 điều kiện bù trừ KKT Soft-Margin',
            latex: String.raw`J = \frac{1}{2}\|w\|^2 + C\sum_{n=1}^N \xi_n, \quad a_n(t_n y(x_n) - 1 + \xi_n) = 0, \quad (C - a_n)\xi_n = 0`,
            meaning: String.raw`Nhớ mẹo: $0 < \xi_n < 1$ là trong lề nhưng VẪN ĐÚNG; $\xi_n > 1$ mới là PHÂN LỚP SAI!`,
          },
        ],
        examSummary: String.raw`Soft-Margin thêm biến bù $\xi_n \ge 0$ và tham số đánh đổi $C$: $C$ lớn giảm lỗi train nhưng hẹp lề (dễ overfit); $C$ nhỏ rộng lề nhưng tăng bias. Luôn nhớ đủ 2 điều kiện bù trừ KKT khi làm bài!`,
      },
      {
        id: 'fe-svm-t4',
        title: '4. Kernel Trick — Cách xử lý dữ liệu phi tuyến không cần tính chiều cao',
        intuition: String.raw`Giả sử trên mặt bàn 2D, các viên bi Đỏ xếp thành **vòng tròn ở giữa**, còn bi Xanh bao quanh **vòng ngoài** (hoặc bài toán **XOR**). Không thể nào vẽ một **đường thẳng** trên mặt bàn để tách Đỏ và Xanh! Nhưng nếu bạn **đập bàn một cái** làm các viên bi ở giữa bay bổng lên cao hơn (thêm chiều thứ 3: $z = x_1^2 + x_2^2$), bây giờ bạn dễ dàng luồn một **tấm bìa phẳng** nằm ngang ở giữa để cắt đôi bi Đỏ (ở dưới) và bi Xanh (ở trên)! **Ánh xạ $\Phi(x)$** chính là cú "đẩy lên chiều cao hơn", còn **Kernel Trick** là phép tính tắt giúp bạn KHÔNG cần nhấc từng viên bi lên thật mà vẫn tính ra kết quả y hệt!`,
        content: String.raw`### Tại sao lại gọi là "Thủ thuật (Trick)"?
Khi nâng dữ liệu lên chiều cao qua $\Phi(x)$, trong công thức đối ngẫu và công thức phân lớp của SVM, mọi thứ **chỉ phụ thuộc vào tích vô hướng $\Phi(x_n) \cdot \Phi(x_m)$**:
$$y(x) = \sum_{n \in S} a_n t_n \Big(\Phi(x_n) \cdot \Phi(x)\Big) + b$$
Vấn đề là nếu $x$ có 100 chiều và ta nâng lên đa thức bậc 3, vector $\Phi(x)$ sẽ phình to ra hàng trăm nghìn chiều — tính $\Phi(u) \cdot \Phi(v)$ cực kỳ chậm!

**Thủ thuật Kernel (Kernel Trick):** Tìm một hàm công thức gọn $K(u, v)$ tính ngay trên không gian gốc (chi phí rất rẻ) nhưng giá trị **bằng chính xác** tích vô hướng trong không gian chiều cao:
$$K(u, v) = \Phi(u) \cdot \Phi(v)$$

### 3 hàm Kernel bắt buộc thuộc
1. **Linear Kernel:** $K(u, v) = u \cdot v$ (không đổi không gian, SVM tuyến tính).
2. **Polynomial Kernel bậc $p$:** $K(u, v) = (1 + u \cdot v)^p$.
   - Với $x = (x_1, x_2) \in \mathbb{R}^2$ và bậc $p = 2$, khai triển $(1 + u_1 v_1 + u_2 v_2)^2$ sẽ thấy nó tương ứng ánh xạ sang **6 chiều**:
     $$\Phi(x_1, x_2) = \left(1,\; \sqrt{2}x_1,\; \sqrt{2}x_2,\; \sqrt{2}x_1 x_2,\; x_1^2,\; x_2^2\right)^T$$
   - *(Đừng sợ số $\sqrt{2}$! Chỉ là vì trong khai triển có $2 u_1 v_1$, nên mỗi bên lấy $\sqrt{2}$ để $\sqrt{2}u_1 \cdot \sqrt{2}v_1 = 2 u_1 v_1$ thôi!)*
3. **Gaussian RBF Kernel:** $K(u, v) = \exp\!\big(-\gamma \|u - v\|^2\big) \in (0, 1]$.
   - Đo **độ gần gũi** giữa hai điểm: nếu $u = v$ thì $K = e^0 = 1$ (giống hệt); càng xa nhau thì $K \to 0$.
   - Tương ứng không gian đặc trưng **vô hạn chiều** (bởi khai triển Taylor $e^z = \sum_{k=0}^\infty \frac{z^k}{k!}$), nhưng chỉ tốn 1 dòng phép tính trừ và mũ!`,
        miniExample: String.raw`Với $u = (1, 2),\; v = (3, 1)$ và $K(u, v) = (1 + u\cdot v)^2$:
- Dùng **Kernel Trick** (2 giây): $u\cdot v = 1(3) + 2(1) = 5 \implies K(u, v) = (1 + 5)^2 = \mathbf{36}$.
- Không cần phải tính vector 6 chiều $\Phi(u)$ và $\Phi(v)$ rồi nhân cộng 6 cặp số (dù làm vậy vẫn ra đúng $36$)!`,
        formulas: [
          {
            label: 'Hàm quyết định Kernel SVM & 2 Kernel kinh điển',
            latex: String.raw`y(x) = \sum_{n \in S} a_n t_n K(x_n, x) + b, \qquad K_{\text{poly}} = (1 + u\cdot v)^p, \qquad K_{\text{RBF}} = e^{-\gamma\|u - v\|^2}`,
            meaning: String.raw`Tính trực tiếp tích vô hướng trong không gian chiều cao mà không cần tính tường minh $\Phi(x)$.`,
          },
        ],
        examSummary: String.raw`Nhớ 3 ý: (1) Kernel $K(u,v) = \Phi(u)\cdot \Phi(v)$ tính tắt không cần dựng $\Phi(x)$; (2) Nhớ thuộc phép khai triển 6 thành phần của $(1 + u_1 v_1 + u_2 v_2)^2$ (có $\sqrt{2}$); (3) Ánh xạ $\Phi(x)$ không đảm bảo tách tuyến tính $100\%$ nếu có nhiễu nên thực tế luôn kết hợp Kernel với Soft-Margin!`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-svm-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Định nghĩa **lề (margin)** và **Support Vectors** trong SVM. Tại sao cực đại hóa lề giúp cải thiện khả năng tổng quát hóa (generalization) và tương đương với bài toán $\min \frac{1}{2}\|w\|^2$?`,
        modelAnswer: String.raw`- **Lề (Margin):** Là khoảng cách nhỏ nhất từ siêu phẳng phân cách $y(x) = w\cdot x + b = 0$ đến bất kỳ điểm dữ liệu huấn luyện nào.
- **Support Vectors:** Là các điểm dữ liệu nằm sát siêu phẳng nhất (đúng trên hai siêu phẳng biên $w\cdot x + b = \pm 1$), có nhân tử Lagrange $a_n > 0$.
- **Tại sao tốt cho tổng quát hóa:** Lề càng rộng thì "vùng đệm an toàn" giữa hai lớp càng lớn, giảm độ nhạy trước nhiễu và hạ độ phức tạp mô hình (VC dimension).
- **Quy về $\min \frac{1}{2}\|w\|^2$:** Vì quy chuẩn thang đo sao cho tại Support Vectors có $t_n(w\cdot x_n + b) = 1$, độ rộng lề bằng $\frac{1}{\|w\|}$. Do đó $\max \frac{1}{\|w\|} \iff \min \|w\| \iff \min \frac{1}{2}\|w\|^2$ (hàm toàn phương lồi, dễ lấy đạo hàm) với ràng buộc $t_n(w\cdot x_n + b) \ge 1$.`,
      },
      {
        id: 'fe-svm-qa2',
        tag: 'Hay ra ý b)',
        question: String.raw`Giải thích ý nghĩa của **tính thưa (sparsity)** trong nghiệm đối ngẫu SVM. Nếu xóa bỏ một điểm huấn luyện KHÔNG phải Support Vector thì siêu phẳng phân cách thay đổi thế nào?`,
        modelAnswer: String.raw`- Theo điều kiện bù trừ KKT $a_n\big(t_n(w\cdot x_n + b) - 1\big) = 0$, mọi điểm nằm nghiêm ngặt ngoài biên ($t_n y(x_n) > 1$) bắt buộc có **$a_n = 0$**.
- Vì $w = \sum_{n=1}^N a_n t_n x_n$ và $y(x) = \sum_{n\in S} a_n t_n K(x_n, x) + b$, chỉ tập con nhỏ các **Support Vectors** ($a_n > 0$) mới đóng góp vào nghiệm $\implies$ đây là **tính thưa (sparsity)**, giúp suy luận nhanh và tiết kiệm bộ nhớ.
- Nếu xóa bỏ (hoặc dịch chuyển nhẹ mà không xâm phạm biên) một điểm không phải Support Vector ($a_n = 0$), **siêu phẳng phân cách tối ưu hoàn toàn không thay đổi**!`,
      },
      {
        id: 'fe-svm-qa3',
        tag: 'Hay ra ý b)',
        question: String.raw`Tại sao cần **Soft-Margin SVM**? Nêu ý nghĩa của biến bù $\xi_n$ theo từng khoảng giá trị ($\xi_n = 0$, $0 < \xi_n < 1$, $\xi_n > 1$) và vai trò điều chỉnh Bias–Variance của tham số $C$.`,
        modelAnswer: String.raw`- **Lý do cần Soft-Margin:** Hard-Margin SVM vô nghiệm khi dữ liệu có nhiễu/chồng lấn không tách tuyến tính, và cực kỳ nhạy cảm với 1 điểm ngoại lai (outlier).
- **Ý nghĩa biến bù $\xi_n \ge 0$** trong ràng buộc $t_n y(x_n) \ge 1 - \xi_n$:
  - $\xi_n = 0$: điểm nằm ngoài hoặc đúng trên biên (phân lớp đúng).
  - $0 < \xi_n < 1$: điểm xâm phạm vào trong vùng biên nhưng **vẫn phân lớp đúng** ($0 < t_n y(x_n) < 1$).
  - $\xi_n = 1$: điểm nằm đúng trên siêu phẳng phân cách ($y(x_n) = 0$).
  - $\xi_n > 1$: điểm bị **phân lớp sai** ($t_n y(x_n) < 0$).
- **Vai trò của $C$:** $C \to \infty$ phạt cực nặng $\xi_n \implies$ tiến về Hard-Margin, lề hẹp, dễ **overfit** (Bias thấp, Variance cao); $C \to 0^+$ ưu tiên mở rộng lề, bỏ qua nhiều vi phạm $\implies$ dễ **underfit** (Bias cao, Variance thấp).`,
      },
      {
        id: 'fe-svm-qa4',
        tag: 'Chứng minh',
        question: String.raw`Trình bày ngắn gọn cách chuyển từ bài toán gốc (Primal) Hard-Margin SVM sang bài toán đối ngẫu (Dual) bằng nhân tử Lagrange và viết đủ 3 điều kiện KKT.`,
        modelAnswer: String.raw`1. **Lập hàm Lagrange** với $a_n \ge 0$: $L(w, b, a) = \frac{1}{2}\|w\|^2 - \sum_{n=1}^N a_n\big[t_n(w\cdot x_n + b) - 1\big]$.
2. **Đạo hàm bằng $0$:**
   - $\frac{\partial L}{\partial w} = 0 \implies w = \sum_{n=1}^N a_n t_n x_n$.
   - $\frac{\partial L}{\partial b} = 0 \implies \sum_{n=1}^N a_n t_n = 0$.
3. **Thế ngược vào $L$** thu được hàm đối ngẫu cực đại theo $a$: $\tilde{L}(a) = \sum_{n=1}^N a_n - \frac{1}{2}\sum_n \sum_m a_n a_m t_n t_m (x_n \cdot x_m)$ với ràng buộc $a_n \ge 0$ và $\sum a_n t_n = 0$.
4. **Ba điều kiện KKT:** (i) $a_n \ge 0$; (ii) $t_n y(x_n) - 1 \ge 0$; (iii) $a_n\big(t_n y(x_n) - 1\big) = 0$.`,
      },
      {
        id: 'fe-svm-qa5',
        tag: 'Hay ra ý b)',
        question: String.raw`Bản chất của **Kernel Trick** là gì? Tại sao dạng đối ngẫu SVM áp dụng được Kernel Trick còn dạng gốc thì không thuận tiện? Nêu ví dụ 2 hàm Kernel phổ biến.`,
        modelAnswer: String.raw`- **Bản chất Kernel Trick:** Thay vì ánh xạ tường minh dữ liệu sang không gian đặc trưng chiều rất cao (thậm chí vô hạn chiều) $x \mapsto \Phi(x)$ rồi tính tích vô hướng $\Phi(u)\cdot \Phi(v)$, ta dùng trực tiếp một hàm nhân $K(u, v) = \Phi(u)\cdot \Phi(v)$ tính ngay trên không gian gốc với chi phí thấp $O(d)$.
- **Tại sao cần dạng đối ngẫu:** Trong bài toán gốc, vector trọng số $w$ có cùng số chiều với $\Phi(x)$ (bất khả thi nếu vô hạn chiều). Trong dạng đối ngẫu và hàm dự đoán $y(x) = \sum_{n\in S} a_n t_n K(x_n, x) + b$, dữ liệu **chỉ xuất hiện dưới dạng tích vô hướng $\Phi(x_n)\cdot \Phi(x_m)$**, nên thay trực tiếp bằng $K(x_n, x_m)$!
- **Hai Kernel kinh điển:** Đa thức $K(u,v) = (1 + u\cdot v)^p$ và Gaussian RBF $K(u,v) = \exp(-\gamma \|u - v\|^2)$.`,
      },
    ],
    subTypes: [
      {
        id: 'fe-svm-st0',
        code: 'Dạng 1.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết → Ý c, d Tính toán',
        description:
          'Mô phỏng đúng cấu trúc đề tự luận hay ra nhất: 2 ý đầu hỏi khái niệm/thiết lập bài toán tối ưu & Soft-Margin, 2 ý sau tính lề, khoảng cách và biến bù ξ.',
        methodSteps: [
          String.raw`Ý a), b): Viết gọn, đủ ý theo đúng từ khóa toán học (siêu phẳng, công thức tối ưu, điều kiện KKT, vai trò $C$).`,
          String.raw`Ý c), d): Tính $\|w\|$, lề $\frac{1}{\|w\|}$, khoảng cách $\frac{y(M)}{\|w\|}$, dấu của $t_M y(M)$ và biến bù nhỏ nhất $\xi_M = \max(0,\; 1 - t_M y(M))$.`,
        ],
        exercises: [
          {
            id: 'fe-svm-ex4',
            code: 'SVM-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết SVM → c, d Tính khoảng cách & Biến bù ξ)',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Ý a,b Lý thuyết', 'Hard/Soft-Margin', 'Distance', 'Slack ξ'],
            statement: String.raw`Xét bài toán phân lớp nhị phân ($t_n \in \{-1, +1\}$) bằng mô hình Support Vector Machines (SVM). Trong các ý tính toán c) và d), cho siêu phẳng phân cách trong $\mathbb{R}^2$:
$$y(x) = 3x_1 - 4x_2 + 5 = 0$$
và điểm dữ liệu $M(3, 4)$ có nhãn thực $t_M = +1$.`,
            parts: [
              {
                id: 'fe-svm-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Trình bày khái niệm **lề (margin)** và **Support Vectors** trong Hard-Margin SVM. Viết bài toán tối ưu gốc (Primal) kèm ràng buộc và giải thích vì sao cực đại hóa lề tương đương với tối thiểu hóa $\frac{1}{2}\|w\|^2$.`,
                checkType: 'self_check',
                hint: String.raw`Nêu định nghĩa margin, quy chuẩn $t_n(w\cdot x_n + b) = 1$ tại các Support Vectors $\implies \text{margin} = \frac{1}{\|w\|}$.`,
                solution: String.raw`- **Lề (Margin):** Khoảng cách nhỏ nhất từ siêu phẳng $y(x) = w\cdot x + b = 0$ đến các điểm dữ liệu huấn luyện.
- **Support Vectors:** Các điểm dữ liệu nằm gần siêu phẳng nhất (nằm đúng trên 2 đường biên song song $y(x) = \pm 1$).
- **Quy chuẩn & Quy về $\min \frac{1}{2}\|w\|^2$:** Vì nhân $w, b$ cùng một hằng số dương không làm đổi siêu phẳng $y(x)=0$, ta luôn có thể co giãn thang đo sao cho tại Support Vectors có $t_n(w\cdot x_n + b) = 1$, và mọi điểm khác thỏa $t_n(w\cdot x_n + b) \ge 1$. Khi đó khoảng cách từ siêu phẳng tới biên lề bằng $\frac{1}{\|w\|}$. Do vậy cực đại hóa $\frac{1}{\|w\|}$ tương đương với tối thiểu hóa $\|w\|$, hay tối thiểu hóa $\frac{1}{2}\|w\|^2$ (hàm lồi, khả vi đẹp):
$$\min_{w, b} \; \frac{1}{2}\|w\|^2 \qquad \text{s.t.} \qquad t_n(w \cdot x_n + b) \ge 1, \quad \forall n = 1, \dots, N$$`,
              },
              {
                id: 'fe-svm-ex4-b',
                label: 'b)',
                kind: 'theory',
                prompt: String.raw`Giải thích vì sao trong thực tế cần mở rộng sang **Soft-Margin SVM** và chuyển sang **dạng Đối ngẫu (Dual)**? Nêu rõ hàm mục tiêu Soft-Margin, vai trò tham số $C$ và hai điều kiện bù trừ KKT.`,
                checkType: 'self_check',
                hint: String.raw`Soft-Margin xử lý dữ liệu không tách tuyến tính/nhiễu; Đối ngẫu mang lại tính thưa và cho phép áp dụng Kernel Trick.`,
                solution: String.raw`1. **Lý do mở rộng sang Soft-Margin SVM:** Dữ liệu thực tế thường có nhiễu hoặc chồng lấn giữa hai lớp khiến ràng buộc cứng $t_n y(x_n) \ge 1$ vô nghiệm hoặc tạo lề cực hẹp (overfit). Soft-Margin thêm biến bù $\xi_n \ge 0$:
   $$\min_{w, b, \xi} \; \frac{1}{2}\|w\|^2 + C\sum_{n=1}^N \xi_n \qquad \text{s.t.} \qquad t_n y(x_n) \ge 1 - \xi_n,\;\; \xi_n \ge 0$$
   - Tham số $C > 0$ kiểm soát đánh đổi giữa mở rộng lề và phạt lỗi ($C$ lớn $\to$ ít lỗi train, dễ overfit; $C$ nhỏ $\to$ lề rộng, tăng bias).
   - Hai điều kiện bù trừ KKT: $a_n(t_n y(x_n) - 1 + \xi_n) = 0$ và $(C - a_n)\xi_n = 0$ (với $0 \le a_n \le C$).
2. **Lý do chuyển sang dạng Đối ngẫu (Dual):**
   - Khai thác **tính thưa (sparsity)** ($a_n = 0$ với mọi điểm ngoài biên).
   - Dữ liệu chỉ xuất hiện dưới dạng tích vô hướng $x_n \cdot x_m$, cho phép thay trực tiếp bằng **Kernel Trick** $K(x_n, x_m)$ để phân tách dữ liệu phi tuyến trong không gian chiều cao/vô hạn.`,
              },
              {
                id: 'fe-svm-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Với siêu phẳng $y(x) = 3x_1 - 4x_2 + 5 = 0$, tính lề hình học ($\frac{1}{\|w\|}$ và bề rộng toàn lề $\frac{2}{\|w\|}$), đồng thời tính **khoảng cách có dấu** và **khoảng cách tuyệt đối** từ điểm $M(3, 4)$ đến siêu phẳng.`,
                checkType: 'number',
                expectedValue: 0.4,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập khoảng cách tuyệt đối từ M(3, 4) đến siêu phẳng (vd: 0.4)',
                hint: String.raw`$w = (3, -4)^T \implies \|w\| = \sqrt{3^2 + (-4)^2} = 5$; tính $y(3, 4) = 3(3) - 4(4) + 5$.`,
                solution: String.raw`1. **Độ dài vector pháp tuyến & Lề hình học:**
$$w = (3, -4)^T \implies \|w\| = \sqrt{3^2 + (-4)^2} = \sqrt{25} = 5$$
- Lề một bên: $\dfrac{1}{\|w\|} = \dfrac{1}{5} = \mathbf{0.2}$.
- Bề rộng toàn lề: $\dfrac{2}{\|w\|} = \dfrac{2}{5} = \mathbf{0.4}$.

2. **Khoảng cách từ $M(3, 4)$ đến siêu phẳng:**
- Giá trị hàm quyết định: $y(M) = 3(3) - 4(4) + 5 = 9 - 16 + 5 = -2$.
- **Khoảng cách có dấu:** $d_{\text{signed}}(M) = \dfrac{y(M)}{\|w\|} = \dfrac{-2}{5} = \mathbf{-0.4}$.
- **Khoảng cách tuyệt đối:** $d_{\text{abs}}(M) = \dfrac{|y(M)|}{\|w\|} = \dfrac{2}{5} = \mathbf{0.4}$.`,
              },
              {
                id: 'fe-svm-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Biết điểm $M(3, 4)$ có nhãn thực $t_M = +1$. Hỏi điểm $M$ được phân lớp đúng hay sai? Tính $t_M y(M)$ và xác định giá trị **biến bù tối thiểu $\xi_M$** để điểm $M$ thỏa ràng buộc Soft-Margin SVM.`,
                checkType: 'number',
                expectedValue: 3.0,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị biến bù tối thiểu ξ_M (số nguyên)',
                hint: String.raw`Từ ràng buộc $t_M y(M) \ge 1 - \xi_M$ và $\xi_M \ge 0$, suy ra $\xi_M^{\min} = \max\big(0,\; 1 - t_M y(M)\big)$.`,
                solution: String.raw`1. **Kiểm tra phân lớp:**
$$t_M y(M) = (+1)(-2) = \mathbf{-2} < 0$$
Vì $y(M) = -2 < 0$ (mô hình dự đoán $-1$) trái dấu với nhãn thực $t_M = +1$, điểm $M$ **bị phân lớp sai**.

2. **Biến bù tối thiểu $\xi_M$ trong Soft-Margin SVM:**
Từ ràng buộc $t_M y(M) \ge 1 - \xi_M \iff \xi_M \ge 1 - t_M y(M)$ kết hợp $\xi_M \ge 0$:
$$\xi_M^{\min} = \max\big(0,\; 1 - (-2)\big) = \mathbf{3.0}$$
*(Kiểm chứng: $\xi_M = 3.0 > 1$, đúng quy tắc phân lớp sai trong Soft-Margin SVM!)*`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-svm-st1',
        code: 'Dạng 1.1',
        title: 'Hình học siêu phẳng, Hard-Margin & Biểu diễn đối ngẫu',
        description:
          'Từ tập Support Vectors và nhân tử Lagrange a_n, tính w, b, bề rộng lề, khoảng cách có dấu/tuyệt đối và phân lớp điểm mới.',
        methodSteps: [
          String.raw`Kiểm tra điều kiện $\sum a_n t_n = 0$, sau đó tính $w = \sum a_n t_n x_n$.`,
          String.raw`Tính $b = t_n - w\cdot x_n$ trên từng Support Vector (kiểm tra khớp nhau hoặc lấy trung bình).`,
          String.raw`Tính $\|w\|$, lề $\frac{1}{\|w\|}$, khoảng cách có dấu $\frac{y(x)}{\|w\|}$ và phân lớp theo $\text{sign}(y(x))$.`,
        ],
        exercises: [
          {
            id: 'fe-svm-ex1',
            code: 'SVM-01',
            title: 'Tái dựng siêu phẳng phân cách từ Biểu diễn Đối ngẫu & Tính khoảng cách',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Hard-Margin', 'Dual Form', 'Margin', 'Distance'],
            statement: String.raw`Cho bài toán Hard-Margin SVM nhị phân trong không gian $\mathbb{R}^2$ với 3 Support Vectors sau giải bài toán đối ngẫu:

| Support Vector | Tọa độ $x_n$ | Nhãn $t_n$ | Nhân tử Lagrange $a_n$ |
| :--- | :---: | :---: | :---: |
| $x_1$ | $(0, 2)$ | $+1$ | $0.5$ |
| $x_2$ | $(2, 4)$ | $+1$ | $0.5$ |
| $x_3$ | $(2, 2)$ | $-1$ | $1.0$ |

Các điểm huấn luyện khác đều có $a_n = 0$. Cho thêm hai điểm kiểm tra $P(3, 1)$ và $Q(1, 4)$.`,
            parts: [
              {
                id: 'fe-svm-ex1-a',
                label: 'a)',
                prompt: String.raw`Kiểm tra điều kiện ràng buộc đối ngẫu $\sum_{n=1}^3 a_n t_n = 0$ và tính vector trọng số $w = (w_1, w_2)^T$ cùng độ dài $\|w\|$.`,
                checkType: 'number',
                expectedValue: 1.4142,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập giá trị ||w|| (vd: 1.4142)',
                hint: String.raw`Dùng $w = \sum_{n=1}^3 a_n t_n x_n$ và $\|w\| = \sqrt{w_1^2 + w_2^2}$.`,
                solution: String.raw`1. **Kiểm tra điều kiện cân bằng đối ngẫu:**
$$\sum_{n=1}^3 a_n t_n = (0.5)(+1) + (0.5)(+1) + (1.0)(-1) = 0.5 + 0.5 - 1.0 = 0 \quad (\text{Thỏa mãn!})$$

2. **Tính vector trọng số $w$:**
$$w = \sum_{n=1}^3 a_n t_n x_n = 0.5(+1)\begin{pmatrix}0\\2\end{pmatrix} + 0.5(+1)\begin{pmatrix}2\\4\end{pmatrix} + 1.0(-1)\begin{pmatrix}2\\2\end{pmatrix}$$
$$w = \begin{pmatrix}0 + 1 - 2 \\ 1 + 2 - 2\end{pmatrix} = \mathbf{\begin{pmatrix}-1 \\ 1\end{pmatrix}}$$

3. **Độ dài vector trọng số:**
$$\|w\| = \sqrt{(-1)^2 + 1^2} = \sqrt{2} \approx \mathbf{1.4142}$$`,
              },
              {
                id: 'fe-svm-ex1-b',
                label: 'b)',
                prompt: String.raw`Tính hệ số độ lệch $b$ từ các Support Vectors và viết phương trình siêu phẳng phân cách $y(x) = 0$.`,
                checkType: 'number',
                expectedValue: -1,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị b (số nguyên)',
                hint: String.raw`Với mỗi Support Vector trong Hard-Margin SVM: $t_n(w \cdot x_n + b) = 1 \implies b = t_n - w\cdot x_n$.`,
                solution: String.raw`Vì $a_n > 0$ tại cả 3 điểm, theo điều kiện bù trừ KKT $t_n(w\cdot x_n + b) = 1 \iff b = t_n - w\cdot x_n$:
- Tại $x_1 = (0, 2),\; t_1 = +1$: $b = 1 - \big((-1)(0) + (1)(2)\big) = 1 - 2 = -1$.
- Tại $x_2 = (2, 4),\; t_2 = +1$: $b = 1 - \big((-1)(2) + (1)(4)\big) = 1 - 2 = -1$.
- Tại $x_3 = (2, 2),\; t_3 = -1$: $b = -1 - \big((-1)(2) + (1)(2)\big) = -1 - 0 = -1$.

Cả 3 Support Vectors đều cho kết quả khớp tuyệt đối:
$$b = \mathbf{-1}$$

**Phương trình siêu phẳng phân cách:**
$$y(x) = -x_1 + x_2 - 1 = 0 \iff x_2 = x_1 + 1$$`,
              },
              {
                id: 'fe-svm-ex1-c',
                label: 'c)',
                prompt: String.raw`Tính lề hình học (margin $\frac{1}{\|w\|}$), bề rộng toàn lề ($\frac{2}{\|w\|}$), và tính **khoảng cách có dấu** cùng **khoảng cách tuyệt đối** từ điểm $P(3, 1)$ đến siêu phẳng.`,
                checkType: 'number',
                expectedValue: 2.1213,
                tolerance: 0.01,
                unitOrFormatHint: 'Nhập khoảng cách tuyệt đối từ P(3,1) đến siêu phẳng (vd: 2.1213)',
                hint: String.raw`Tính $y(P) = -3 + 1 - 1$, rồi chia cho $\|w\| = \sqrt{2}$.`,
                solution: String.raw`1. **Lề hình học của mô hình SVM:**
- Lề một bên (Margin): $M = \dfrac{1}{\|w\|} = \dfrac{1}{\sqrt{2}} \approx \mathbf{0.7071}$.
- Bề rộng toàn lề giữa hai siêu phẳng biên $y(x) = \pm 1$: $\text{Width} = \dfrac{2}{\|w\|} = \sqrt{2} \approx \mathbf{1.4142}$.

2. **Khoảng cách từ $P(3, 1)$ đến siêu phẳng:**
- Giá trị hàm quyết định: $y(P) = (-1)(3) + (1)(1) - 1 = -3$.
- **Khoảng cách có dấu:**
$$d_{\text{signed}}(P) = \frac{y(P)}{\|w\|} = \frac{-3}{\sqrt{2}} = -\frac{3\sqrt{2}}{2} \approx \mathbf{-2.1213}$$
- **Khoảng cách tuyệt đối:**
$$d_{\text{abs}}(P) = \frac{|y(P)|}{\|w\|} = \frac{3}{\sqrt{2}} \approx \mathbf{2.1213}$$`,
              },
              {
                id: 'fe-svm-ex1-d',
                label: 'd)',
                prompt: String.raw`Phân lớp hai điểm $P(3, 1)$ và $Q(1, 4)$. Giải thích ý nghĩa **tính thưa (sparsity)** của nghiệm đối ngẫu SVM đối với tốc độ suy luận và độ bền trước điểm dữ liệu mới.`,
                checkType: 'self_check',
                hint: String.raw`Xét dấu của $y(P)$ và $y(Q)$. Liên hệ điều kiện KKT $a_n(t_n y(x_n) - 1) = 0$.`,
                solution: String.raw`1. **Phân lớp hai điểm kiểm tra:**
- Với $P(3, 1)$: $y(P) = -3 < 0 \implies$ dự đoán nhãn $\mathbf{-1}$.
- Với $Q(1, 4)$: $y(Q) = (-1)(1) + (1)(4) - 1 = +2 > 0 \implies$ dự đoán nhãn $\mathbf{+1}$ (khoảng cách đến siêu phẳng là $\frac{2}{\sqrt{2}} = \sqrt{2} \approx 1.4142$).

2. **Ý nghĩa tính thưa (Sparsity) của SVM:**
- Theo điều kiện KKT $a_n(t_n y(x_n) - 1) = 0$, mọi mẫu huấn luyện nằm sâu bên đúng lề ($t_n y(x_n) > 1$) bắt buộc có $a_n = 0$.
- Trong hàm quyết định $y(x) = \sum_{n \in S} a_n t_n (x_n \cdot x) + b$, ta **chỉ cần lưu và tính tích vô hướng/kernel với tập Support Vectors $S$** (thường chiếm tỷ lệ rất nhỏ so với $N$), giúp suy luận nhanh và tiết kiệm bộ nhớ.
- Ngoài ra, nếu ta xóa bỏ hoặc dịch chuyển nhẹ các điểm không phải Support Vector (miễn không xâm phạm biên lề), siêu phẳng tối ưu hoàn toàn **không thay đổi**.`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-svm-st2',
        code: 'Dạng 1.2',
        title: 'Soft-Margin SVM, Biến bù ξ_n & Kiểm tra điều kiện KKT',
        description:
          'Phân loại vị trí từng điểm dữ liệu theo t_n y(x_n) và ξ_n, tính hàm mục tiêu biên mềm, kiểm tra đủ 2 điều kiện bù trừ KKT và phân tích siêu tham số C.',
        methodSteps: [
          String.raw`Đối chiếu từng điểm với ngưỡng: $\xi_n = 0$ (ngoài/trên biên), $0 < \xi_n < 1$ (trong lề đúng), $\xi_n > 1$ (phân lớp sai).`,
          String.raw`Tính $J = \frac{1}{2}\|w\|^2 + C\sum \xi_n$.`,
          String.raw`Kiểm tra cả $a_n(t_n y(x_n) - 1 + \xi_n) = 0$ lẫn $(C - a_n)\xi_n = 0$ và ràng buộc $0 \le a_n \le C$.`,
        ],
        exercises: [
          {
            id: 'fe-svm-ex2',
            code: 'SVM-02',
            title: 'Phân tích Soft-Margin SVM, Kiểm tra KKT & Vai trò tham số phạt C',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Soft-Margin', 'Slack Variables', 'KKT', 'Hyperparameter C'],
            statement: String.raw`Xét bài toán **Soft-Margin SVM** với tham số phạt $C = 0.5$ và $\|w\|^2 = 2.0$. Bảng sau ghi nhận trạng thái tối ưu của 4 điểm huấn luyện:

| Điểm $n$ | $t_n y(x_n)$ | Biến bù $\xi_n$ | Nhân tử $a_n$ |
| :---: | :---: | :---: | :---: |
| 1 | $1.6$ | $0.0$ | $0.00$ |
| 2 | $1.0$ | $0.0$ | $0.25$ |
| 3 | $0.6$ | $0.4$ | $0.50$ |
| 4 | $-0.3$ | $1.3$ | $0.50$ |`,
            parts: [
              {
                id: 'fe-svm-ex2-a',
                label: 'a)',
                prompt: String.raw`Xác định vị trí hình học so với siêu phẳng/lề và tình trạng phân lớp (đúng hay sai) của cả 4 điểm. Điểm nào là Support Vector?`,
                checkType: 'self_check',
                hint: String.raw`So sánh $t_n y(x_n)$ với $0$ và $1$; so sánh $\xi_n$ với $0$ và $1$; Support Vector là điểm có $a_n > 0$.`,
                solution: String.raw`- **Điểm 1** ($t_1 y(x_1) = 1.6 > 1,\; \xi_1 = 0,\; a_1 = 0$): Nằm **ngoài lề** phía đúng, phân lớp **đúng**, **không** phải Support Vector.
- **Điểm 2** ($t_2 y(x_2) = 1.0,\; \xi_2 = 0,\; 0 < a_2 = 0.25 < C$): Nằm **chính xác trên đường biên lề**, phân lớp **đúng**, là **Free Support Vector** (có thể dùng trực tiếp để tìm $b$).
- **Điểm 3** ($0 < t_3 y(x_3) = 0.6 < 1,\; \xi_3 = 0.4 \in (0,1),\; a_3 = C$): Nằm **trong vùng biên (vi phạm lề)** nhưng vẫn nằm đúng phía siêu phẳng nên vẫn phân lớp **đúng**, là **Bounded Support Vector**.
- **Điểm 4** ($t_4 y(x_4) = -0.3 < 0,\; \xi_4 = 1.3 > 1,\; a_4 = C$): Nằm bên sai siêu phẳng, **bị phân lớp sai**, là **Bounded Support Vector**.

$\Rightarrow$ Tập Support Vectors gồm **3 điểm: $\{2, 3, 4\}$** (các điểm có $a_n > 0$).`,
              },
              {
                id: 'fe-svm-ex2-b',
                label: 'b)',
                prompt: String.raw`Tính giá trị hàm mục tiêu gốc $J(w, \xi) = \frac{1}{2}\|w\|^2 + C\sum_{n=1}^4 \xi_n$.`,
                checkType: 'number',
                expectedValue: 1.85,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập số thập phân (vd: 1.85)',
                hint: String.raw`Thay $\|w\|^2 = 2.0$, $C = 0.5$ và tổng $\sum \xi_n = 0 + 0 + 0.4 + 1.3$.`,
                solution: String.raw`Tổng các biến bù:
$$\sum_{n=1}^4 \xi_n = 0.0 + 0.0 + 0.4 + 1.3 = 1.7$$

Giá trị hàm mục tiêu gốc:
$$J(w, \xi) = \frac{1}{2}\|w\|^2 + C \sum_{n=1}^4 \xi_n = \frac{1}{2}(2.0) + 0.5(1.7) = 1.0 + 0.85 = \mathbf{1.85}$$`,
              },
              {
                id: 'fe-svm-ex2-c',
                label: 'c)',
                prompt: String.raw`Kiểm tra đầy đủ cả hai điều kiện bù trừ KKT: (1) $a_n(t_n y(x_n) - 1 + \xi_n) = 0$ và (2) $(C - a_n)\xi_n = 0$ cho từng điểm trong 4 điểm trên.`,
                checkType: 'self_check',
                hint: String.raw`Thay trực tiếp từng bộ $(t_n y(x_n), \xi_n, a_n)$ với $C = 0.5$ vào cả hai biểu thức.`,
                solution: String.raw`Kiểm tra ràng buộc miền: $0 \le a_n \le C = 0.5$, $\xi_n \ge 0$, và $t_n y(x_n) \ge 1 - \xi_n$ đều thỏa mãn ở cả 4 điểm.

**Kiểm tra hai điều kiện bù trừ KKT:**
1. **Điểm 1:**
   - $a_1(t_1 y(x_1) - 1 + \xi_1) = 0 \cdot (1.6 - 1 + 0) = 0$ ✓
   - $(C - a_1)\xi_1 = (0.5 - 0) \cdot 0 = 0$ ✓
2. **Điểm 2:**
   - $a_2(t_2 y(x_2) - 1 + \xi_2) = 0.25 \cdot (1.0 - 1 + 0) = 0.25 \cdot 0 = 0$ ✓
   - $(C - a_2)\xi_2 = (0.5 - 0.25) \cdot 0 = 0$ ✓
3. **Điểm 3:**
   - $a_3(t_3 y(x_3) - 1 + \xi_3) = 0.5 \cdot (0.6 - 1 + 0.4) = 0.5 \cdot 0 = 0$ ✓
   - $(C - a_3)\xi_3 = (0.5 - 0.5) \cdot 0.4 = 0$ ✓
4. **Điểm 4:**
   - $a_4(t_4 y(x_4) - 1 + \xi_4) = 0.5 \cdot (-0.3 - 1 + 1.3) = 0.5 \cdot 0 = 0$ ✓
   - $(C - a_4)\xi_4 = (0.5 - 0.5) \cdot 1.3 = 0$ ✓

$\Rightarrow$ **Tất cả 4 điểm đều thỏa mãn chặt chẽ điều kiện tối ưu KKT.**`,
              },
              {
                id: 'fe-svm-ex2-d',
                label: 'd)',
                prompt: String.raw`Phân tích tác động của siêu tham số $C$ trong bài toán Soft-Margin SVM: điều gì xảy ra với độ rộng lề, số điểm vi phạm và cân bằng Bias–Variance khi $C \to \infty$ và khi $C \to 0^+$?`,
                checkType: 'self_check',
                hint: String.raw`Nhìn vào đánh đổi giữa $\frac{1}{2}\|w\|^2$ (điều khiển lề lớn) và $C\sum \xi_n$ (phạt lỗi huấn luyện).`,
                solution: String.raw`Tham số $C > 0$ kiểm soát sự đánh đổi (trade-off) giữa **độ rộng lề** (tối thiểu $\frac{1}{2}\|w\|^2$) và **hình phạt cho vi phạm/phân lớp sai** ($C\sum \xi_n$):

- **Khi $C$ rất lớn ($C \to \infty$):**
  - Mọi biến bù $\xi_n > 0$ bị phạt cực nặng, buộc mô hình phải đẩy $\xi_n \to 0$ (tiến về **Hard-Margin SVM**).
  - **Hệ quả:** Lỗi huấn luyện giảm thấp, **lề bị thu hẹp**, ranh giới bị kéo lệch mạnh bởi các điểm nhiễu/outlier $\implies$ **Bias thấp nhưng Variance cao (dễ Overfitting)**.
- **Khi $C$ rất nhỏ ($C \to 0^+$):**
  - Trọng số phạt lỗi nhỏ nên mô hình ưu tiên tối thiểu $\|w\|^2$ để mở rộng **lề thật lớn**, chấp nhận nhiều điểm nằm trong lề hoặc bị phân lớp sai.
  - **Hệ quả:** Mô hình mượt, bền trước nhiễu hơn, nhưng nếu $C$ quá nhỏ sẽ gây **Bias cao, Variance thấp (Underfitting)**.`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-svm-st3',
        code: 'Dạng 1.3',
        title: 'Kernel Trick & Ánh xạ không gian đặc trưng',
        description:
          'Khai triển hàm nhân đa thức để tìm ánh xạ tường minh Φ(x), tính giá trị Kernel đa thức & RBF và giải thích bản chất toán học của Kernel Trick.',
        methodSteps: [
          String.raw`Khai triển đại số $K(u, v) = (1 + u_1 v_1 + u_2 v_2)^2$ và gom thành từng cặp tích dạng $\phi_j(u)\phi_j(v)$.`,
          String.raw`Rút ra vector $\Phi(x)$ (nhớ tách hệ số $2$ thành $\sqrt{2}\cdot \sqrt{2}$).`,
          String.raw`Tính $K_{\text{RBF}}(u, v) = \exp(-\gamma \|u - v\|^2)$ và đối chiếu độ phức tạp tính toán.`,
        ],
        exercises: [
          {
            id: 'fe-svm-ex3',
            code: 'SVM-03',
            title: 'Khai triển Kernel Đa thức bậc 2, RBF Kernel & Bản chất Kernel Trick',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Kernel Trick', 'Polynomial Kernel', 'RBF', 'Feature Mapping'],
            statement: String.raw`Xét bài toán SVM phi tuyến trong $\mathbb{R}^2$ với hai vector $u = (1, 2)^T$ và $v = (2, 1)^T$. Ta xét hai hàm nhân:
- Kernel đa thức bậc 2: $K_{\text{poly}}(u, v) = (1 + u \cdot v)^2$
- Kernel Gaussian RBF với $\gamma = 0.5$: $K_{\text{RBF}}(u, v) = \exp\!\left(-\gamma \|u - v\|^2\right)$`,
            parts: [
              {
                id: 'fe-svm-ex3-a',
                label: 'a)',
                prompt: String.raw`Khai triển $K_{\text{poly}}(u, v) = (1 + u_1 v_1 + u_2 v_2)^2$ thành tổng các tích và xác định ánh xạ đặc trưng $\Phi(x) \in \mathbb{R}^6$ tương ứng sao cho $K_{\text{poly}}(u, v) = \Phi(u) \cdot \Phi(v)$.`,
                checkType: 'self_check',
                hint: String.raw`Dùng hằng đẳng thức $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ rồi tách $2 = \sqrt{2}\cdot \sqrt{2}$.`,
                solution: String.raw`Khai triển trực tiếp:
$$\begin{aligned}
K_{\text{poly}}(u, v) &= (1 + u_1 v_1 + u_2 v_2)^2 \\
&= 1 + 2 u_1 v_1 + 2 u_2 v_2 + 2 u_1 u_2 v_1 v_2 + u_1^2 v_1^2 + u_2^2 v_2^2 \\
&= (1)(1) + (\sqrt{2}u_1)(\sqrt{2}v_1) + (\sqrt{2}u_2)(\sqrt{2}v_2) + (\sqrt{2}u_1 u_2)(\sqrt{2}v_1 v_2) + (u_1^2)(v_1^2) + (u_2^2)(v_2^2)
\end{aligned}$$

Vậy ánh xạ đặc trưng từ $\mathbb{R}^2 \to \mathbb{R}^6$ là:
$$\Phi(x) = \Phi(x_1, x_2) = \left(1,\; \sqrt{2}x_1,\; \sqrt{2}x_2,\; \sqrt{2}x_1 x_2,\; x_1^2,\; x_2^2\right)^T$$`,
              },
              {
                id: 'fe-svm-ex3-b',
                label: 'b)',
                prompt: String.raw`Tính $K_{\text{poly}}(u, v)$ cho $u = (1, 2)^T, v = (2, 1)^T$ bằng cả hai cách: trực tiếp và thông qua $\Phi(u) \cdot \Phi(v)$.`,
                checkType: 'number',
                expectedValue: 25,
                tolerance: 0.001,
                unitOrFormatHint: 'Nhập giá trị K_poly(u, v) (số nguyên)',
                hint: String.raw`Tính $u \cdot v = (1)(2) + (2)(1) = 4$, rồi bình phương $(1 + 4)^2$.`,
                solution: String.raw`**Cách 1 (dùng trực tiếp hàm Kernel trong $\mathbb{R}^2$):**
$$u \cdot v = 1 \cdot 2 + 2 \cdot 1 = 4 \implies K_{\text{poly}}(u, v) = (1 + 4)^2 = 5^2 = \mathbf{25}$$

**Cách 2 (tính tường minh trong không gian $\mathbb{R}^6$ để kiểm chứng):**
- $\Phi(u) = \Phi(1, 2) = (1,\; \sqrt{2},\; 2\sqrt{2},\; 2\sqrt{2},\; 1,\; 4)^T$
- $\Phi(v) = \Phi(2, 1) = (1,\; 2\sqrt{2},\; \sqrt{2},\; 2\sqrt{2},\; 4,\; 1)^T$
$$\Phi(u) \cdot \Phi(v) = 1\cdot 1 + (\sqrt{2})(2\sqrt{2}) + (2\sqrt{2})(\sqrt{2}) + (2\sqrt{2})(2\sqrt{2}) + 1\cdot 4 + 4\cdot 1 = 1 + 4 + 4 + 8 + 4 + 4 = \mathbf{25}$$

Hai cách cho kết quả hoàn toàn bằng nhau!`,
              },
              {
                id: 'fe-svm-ex3-c',
                label: 'c)',
                prompt: String.raw`Tính $K_{\text{RBF}}(u, v)$ với $\gamma = 0.5$ và giải thích ý nghĩa trực quan của $K_{\text{RBF}}$ khi hai điểm trùng nhau vs cách rất xa nhau.`,
                checkType: 'number',
                expectedValue: 0.3679,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập số thập phân (vd: 0.3679)',
                hint: String.raw`Tính $\|u - v\|^2 = (1-2)^2 + (2-1)^2 = 2$, rồi tính $e^{-0.5 \times 2}$.`,
                solution: String.raw`1. **Tính bình phương khoảng cách Euclid:**
$$\|u - v\|^2 = (1 - 2)^2 + (2 - 1)^2 = 1 + 1 = 2$$

2. **Tính giá trị RBF Kernel:**
$$K_{\text{RBF}}(u, v) = \exp(-0.5 \times 2) = e^{-1} \approx \mathbf{0.3679}$$

3. **Ý nghĩa trực quan:**
- Khi $u = v$: $\|u-v\|^2 = 0 \implies K_{\text{RBF}}(u, u) = e^0 = 1$ (độ tương đồng tối đa).
- Khi $\|u - v\| \to \infty$: $K_{\text{RBF}}(u, v) \to 0$ (độ tương đồng giảm theo hàm mũ).
- Tham số $\gamma$ càng lớn thì bán kính ảnh hưởng của mỗi support vector càng hẹp (ranh giới càng uốn lượn phức tạp, dễ overfit); $\gamma$ nhỏ cho ranh giới mượt hơn.`,
              },
              {
                id: 'fe-svm-ex3-d',
                label: 'd)',
                prompt: String.raw`Giải thích vì sao dạng **đối ngẫu (Dual)** của SVM cho phép áp dụng Kernel Trick mà không cần tính tường minh $\Phi(x)$? Sau khi ánh xạ qua $\Phi(x)$, dữ liệu có chắc chắn tách tuyến tính $100\%$ không?`,
                checkType: 'self_check',
                hint: String.raw`Quan sát nơi dữ liệu $x_n$ xuất hiện trong $\tilde{L}(a)$ và $y(x)$; nhớ câu hỏi trên Slide SVM trang 33–36!`,
                solution: String.raw`1. **Tại sao dạng đối ngẫu cho phép Kernel Trick?**
- Trong cả hàm mục tiêu đối ngẫu $\tilde{L}(a) = \sum a_n - \frac{1}{2}\sum\sum a_n a_m t_n t_m \big(\Phi(x_n)\cdot \Phi(x_m)\big)$ lẫn hàm phân lớp $y(x) = \sum_{n\in S} a_n t_n \big(\Phi(x_n)\cdot \Phi(x)\big) + b$, các vector $\Phi(x)$ **không bao giờ xuất hiện đơn lẻ** mà chỉ xuất hiện qua **tích vô hướng $\Phi(x_n)\cdot \Phi(x_m)$**.
- Do đó, ta thay trực tiếp $\Phi(x_n)\cdot \Phi(x_m)$ bằng $K(x_n, x_m)$ với chi phí tính trong không gian gốc $O(d)$ thay vì phải xây dựng không gian chiều $O(d^p)$ hoặc **vô hạn chiều** (như RBF).

2. **Sau khi ánh xạ $\Phi(x)$, dữ liệu có chắc chắn tách tuyến tính không?**
- **KHÔNG đảm bảo 100%!** Ví dụ nếu tồn tại hai điểm trùng tọa độ nhưng bị gán nhiễu nhãn trái ngược nhau (label noise), hoặc không gian $\Phi$ chưa đủ giàu để tách mọi cấu hình nhiễu.
- Vì lý do này (Slide SVM trang 33–36), thực tế ta luôn **kết hợp Kernel Trick với Soft-Margin SVM** để vừa xử lý biên phi tuyến vừa chịu lỗi tốt trước dữ liệu nhiễu.`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHỦ ĐỀ 2: LOGISTIC REGRESSION & MAXIMUM ENTROPY (MAXENT)
  // =========================================================================
  {
    id: 'fe-lrme',
    order: 2,
    shortTitle: 'Logistic & MaxEnt',
    title: 'Logistic Regression & Maximum Entropy (MaxEnt)',
    englishTitle: 'Sigmoid, Cross-Entropy, Gradient/Hessian, Feature Functions & MaxEnt Principle',
    badge: 'Dạng 2',
    accentColor: 'violet',
    relatedModuleIds: ['m13', 'm08'],
    examWeightNote: 'Thường hỏi kết hợp tính tay Logistic (Sigmoid, Loss, Gradient, Hessian) và MaxEnt (Feature functions, ràng buộc kỳ vọng, Exponential model)',
    summary:
      'Kết nối chặt chẽ giữa Logistic Regression (Slide C3-LogisticRegression) và Mô hình Maximum Entropy (Slide Graphical Models & HW.pdf): chứng minh đạo hàm Cross-Entropy, Hessian IRLS, thiết lập bài toán tối đa hóa Entropy và sự tương đương toán học giữa hai mô hình.',
    examTips: [
      String.raw`Thuộc lòng bộ 3 đạo hàm chuỗi của Logistic Regression: $\frac{dL}{d\hat{y}} = \frac{\hat{y}-y}{\hat{y}(1-\hat{y})}$, $\frac{d\hat{y}}{dz} = \hat{y}(1-\hat{y})$, $\frac{\partial z}{\partial w} = x \implies \nabla_w L = (\hat{y}-y)x$.`,
      String.raw`Cẩn thận 2 quy ước nhãn: trong **Logistic Regression chuẩn**, $y \in \{0, 1\}$ và $\hat{y} = \sigma(w^T x)$; trong **Feature-based Logistic / MaxEnt (HW.pdf)**, nhãn có thể là $y \in \{-1, +1\}$ hoặc $\{A, B, \dots\}$ và tính qua $p(y|x) = \frac{1}{Z(x)}\exp(\sum \lambda_k f_k(y,x))$!`,
      String.raw`Trong bài toán MaxEnt, kỳ vọng thực nghiệm luôn chia cho tổng số mẫu $N$: $\hat{E}[f_k] = \frac{1}{N}\sum_{i=1}^N f_k(y^{(i)}, x^{(i)})$.`,
    ],
    commonTraps: [
      String.raw`Nhầm dấu trong công thức cập nhật Gradient Descent: $w \leftarrow w - \eta \nabla L(w)$ với $\nabla L(w) = X^T(\hat{y} - y)$ (nếu viết theo $y - \hat{y}$ thì phải đổi dấu thành $+$).`,
      String.raw`Khi dùng nhãn $y \in \{-1, +1\}$ với $f_k(y,x) = y\cdot x_k$: $S(+1,x) = +s$ và $S(-1,x) = -s$, suy ra $p(y=+1|x) = \frac{e^s}{e^s + e^{-s}} = \frac{1}{1+e^{-2s}} = \sigma(2s)$ (chú ý hệ số **2** trong số mũ!).`,
      String.raw`Quên ràng buộc chuẩn hóa $\sum_y p(y \mid x) = 1$ khi viết đầy đủ các ràng buộc của bài toán tối ưu Maximum Entropy.`,
    ],
    theoryBlocks: [
      {
        id: 'fe-lrme-t1',
        title: '1. Logistic Regression: Từ Điểm số Tuyến tính đến Xác suất Sigmoid',
        intuition: String.raw`Dù tên có chữ "Regression" (hồi quy), **Logistic Regression thực chất là mô hình PHÂN LỚP** (vd đoán Email là **Spam = 1** hay **Không Spam = 0**)! Thay vì đoán ra một con số bất kỳ như Linear Regression (có thể ra $-5$ hay $+200$, chẳng giống xác suất chút nào!), Logistic Regression làm đúng 2 bước cực kỳ tự nhiên:
1. Chấm một **điểm số thô** $z = w_0 + w_1 x_1 + w_2 x_2 + \dots$ (giống chấm điểm tín dụng: điểm càng dương càng giống lớp $1$, càng âm càng giống lớp $0$).
2. Đưa điểm $z$ qua "cái phễu ép xác suất" gọi là **hàm Sigmoid $\sigma(z)$** để ép mọi số từ $(-\infty, +\infty)$ vào đẹp trong khoảng $(0, 1)$ — ra thẳng xác suất $\hat{y}$!`,
        content: String.raw`### Hai bước dự đoán của Logistic Regression
Quy ước nhãn $y \in \{0, 1\}$ và bổ sung $x_0 = 1$ để gom hệ số bias $w_0$ vào vector trọng số $w$:
1. **Tính điểm tuyến tính:** $z = w^T x = w_0 + w_1 x_1 + \dots + w_{M-1} x_{M-1}$.
2. **Ép thành xác suất thuộc lớp $1$ qua Sigmoid:**
$$\hat{y} = p(y = 1 \mid x, w) = \sigma(z) = \frac{1}{1 + e^{-z}}, \qquad p(y = 0 \mid x, w) = 1 - \hat{y}$$

### Hiểu hành vi của hàm Sigmoid (nhẩm nhanh không cần máy tính!)
- Khi $z = 0$: $\sigma(0) = \frac{1}{1 + 1} = \mathbf{0.5}$ (lưỡng lự $50/50$ $\implies$ **ranh giới quyết định** là siêu phẳng tuyến tính $w^T x = 0$!).
- Khi $z > 0$ (càng lớn): $e^{-z} \to 0 \implies \sigma(z) \to \mathbf{1}$ (chắc chắn thuộc lớp $1$).
- Khi $z < 0$ (càng âm): $e^{-z} \to +\infty \implies \sigma(z) \to \mathbf{0}$ (chắc chắn thuộc lớp $0$).
- **Tính đối xứng tiện lợi:** $\sigma(-z) = 1 - \sigma(z)$ (tính $\sigma(1) \approx 0.7311$ là biết ngay $\sigma(-1) \approx 0.2689$!).
- **Đạo hàm siêu đẹp:** $\sigma'(z) = \sigma(z)\big(1 - \sigma(z)\big) = \hat{y}(1 - \hat{y})$.
- **Ý nghĩa Log-odds (Logit):** Rút ngược $z$ từ $\hat{y}$ ta có $\ln\dfrac{\hat{y}}{1 - \hat{y}} = w^T x$. Tức mỗi khi tăng $x_j$ lên 1 đơn vị, **log của tỷ lệ cược (odds)** lớp $1$ so với lớp $0$ tăng thêm đúng $w_j$!`,
        miniExample: String.raw`Giả sử mô hình dự đoán đậu môn học là $z = -2 + 0.5 \times (\text{số giờ học})$.
- Bạn A học $4$ giờ: $z = -2 + 0.5(4) = 0 \implies \hat{y} = \sigma(0) = 50\%$ (đúng ranh giới đậu/rớt).
- Bạn B học $6$ giờ: $z = -2 + 0.5(6) = +1 \implies \hat{y} = \sigma(1) = \frac{1}{1 + e^{-1}} \approx \mathbf{73.1\%} \ge 0.5 \implies$ dự đoán **Đậu ($1$)**.`,
        formulas: [
          {
            label: 'Hàm Sigmoid, Đạo hàm & Quy tắc phân lớp',
            latex: String.raw`\hat{y} = \sigma(w^T x) = \frac{1}{1 + e^{-w^T x}}, \qquad \sigma'(z) = \hat{y}(1 - \hat{y})`,
            meaning: String.raw`Với ngưỡng chuẩn $\lambda = 0.5$: dự đoán lớp $1$ nếu $\hat{y} \ge 0.5 \iff w^T x \ge 0$.`,
          },
        ],
        examSummary: String.raw`Logistic Regression gồm 2 bước: tính điểm $z = w^T x$ rồi ép qua Sigmoid $\hat{y} = \frac{1}{1+e^{-z}}$. Dù Sigmoid là đường cong chữ S, **biên quyết định** ($w^T x = 0$) vẫn là đường/siêu phẳng tuyến tính!`,
      },
      {
        id: 'fe-lrme-t2',
        title: '2. Học trọng số bằng Cross-Entropy Loss, Gradient Descent & Ma trận Hessian',
        intuition: String.raw`Làm sao máy tự tìm ra trọng số $w$ tốt nhất? Ý tưởng cực kỳ hợp lý: với những mẫu thật sự thuộc lớp $1$ ($y=1$), ta muốn máy dự đoán $\hat{y}$ càng gần $1$ càng tốt; nếu máy đoán sai bét ($\hat{y} \approx 0.01$) thì phải **phạt thật nặng**! Hàm $-\ln(\hat{y})$ làm đúng việc đó: đoán đúng $\hat{y} = 1$ thì phạt $-\ln(1) = 0$; đoán sai $\hat{y} \to 0$ thì phạt $-\ln(\hat{y}) \to +\infty$! Gộp chung cả lớp $y=1$ và $y=0$ lại thành 1 công thức duy nhất chính là **Cross-Entropy Loss**!`,
        content: String.raw`### Vì sao công thức Cross-Entropy trông có 2 số hạng?
Cho 1 mẫu $(x, y)$ với $y \in \{0, 1\}$, xác suất máy dự đoán trúng nhãn thật $y$ viết gọn thành:
$$p(y \mid x, w) = \hat{y}^{y}(1 - \hat{y})^{1 - y}$$
*(Kiểm tra thử: nếu $y=1$ thì $p = \hat{y}^1 (1-\hat{y})^0 = \hat{y}$; nếu $y=0$ thì $p = \hat{y}^0 (1-\hat{y})^1 = 1 - \hat{y}$ — quá gọn!)*

Với $N$ mẫu độc lập (i.i.d.), ta muốn **cực đại hóa xác suất đoán đúng toàn bộ tập dữ liệu** (nguyên lý MLE: $\max \prod_{n=1}^N \hat{y}_n^{y_n}(1-\hat{y}_n)^{1-y_n}$). Lấy $-\ln$ để biến phép nhân thành phép cộng và đổi bài toán $\max$ thành $\min$, ta được **Cross-Entropy Loss (Negative Log-Likelihood)**:
$$L(w) = -\sum_{n=1}^N \Big[\underbrace{y_n \ln \hat{y}_n}_{\text{chỉ bật khi } y_n = 1} + \underbrace{(1 - y_n) \ln(1 - \hat{y}_n)}_{\text{chỉ bật khi } y_n = 0}\Big]$$

### Cách tìm $w$ tối ưu (Gradient bậc 1 & Hessian bậc 2)
Vì trong $\nabla L(w) = 0$ có hàm Sigmoid phi tuyến nên **không có công thức nghiệm đóng** như Linear Regression — ta phải bước từng bước xuống dốc:
1. **Gradient bậc 1 (rút gọn thần kỳ!):**
   Nhờ đạo hàm $\frac{dL}{d\hat{y}} = \frac{\hat{y}-y}{\hat{y}(1-\hat{y})}$ triệt tiêu hoàn toàn với $\sigma'(z) = \hat{y}(1-\hat{y})$, ta được công thức siêu ngắn:
   $$\nabla_w L(w; x, y) = (\hat{y} - y)x \implies \nabla_w L(w) = \sum_{n=1}^N (\hat{y}_n - y_n)x_n = X^T(\hat{y} - y)$$
   - **Cập nhật Gradient Descent:** $w_{\text{mới}} = w_{\text{cũ}} - \eta \, X^T(\hat{y} - y)$ (với $\eta > 0$ là tốc độ học).
   - *Hiểu trực giác:* Nếu $y=1$ mà máy đoán thấp $\hat{y} = 0.2 \implies \hat{y} - y = -0.8 < 0 \implies$ trừ đi số âm tức là **cộng thêm** vào $w$ để kéo $\hat{y}$ tăng lên!
2. **Ma trận Hessian bậc 2 (Newton–Raphson / IRLS) & Chứng minh tính lồi:**
   $$H(w) = \nabla\nabla L(w) = \sum_{n=1}^N \hat{y}_n(1 - \hat{y}_n) x_n x_n^T = X^T R X, \qquad R_{nn} = \hat{y}_n(1 - \hat{y}_n)$$
   Với mọi vector $v$: $v^T H v = \sum_{n=1}^N \underbrace{\hat{y}_n(1-\hat{y}_n)}_{>0} \underbrace{(v^T x_n)^2}_{\ge 0} \ge 0 \implies H$ **nửa xác định dương** $\implies$ mặt cong $L(w)$ hình **cái bát lồi**, chỉ có đúng 1 đáy toàn cục duy nhất (không sợ kẹt đáy giả)!`,
        miniExample: String.raw`Xét 1 mẫu có nhãn thật $y = 1$, $x = (1, 2)^T$ và hiện tại máy đoán $\hat{y} = 0.6$:
- Mất mát: $L = -\ln(0.6) \approx 0.511$ (vì $y=1$ nên bỏ luôn phần $(1-y)$!).
- Gradient: $\nabla L = (\hat{y} - y)x = (0.6 - 1)\begin{pmatrix}1\\2\end{pmatrix} = \begin{pmatrix}-0.4 \\ -0.8\end{pmatrix}$.
- Với $\eta = 0.5$, bước cập nhật cộng thêm $+0.5(0.4, 0.8)^T = (+0.2, +0.4)^T$ vào $w$, giúp lần sau $\hat{y}$ tăng gần về $1$ hơn!`,
        formulas: [
          {
            label: 'Cross-Entropy, Gradient & Hessian',
            latex: String.raw`\nabla L(w) = X^T(\hat{y} - y), \qquad H(w) = X^T R X \succeq 0, \quad R_{nn} = \hat{y}_n(1 - \hat{y}_n)`,
            meaning: String.raw`Bậc 1 (GD): $w \leftarrow w - \eta \nabla L$; Bậc 2 (Newton / IRLS): $w \leftarrow w - H^{-1}\nabla L$.`,
          },
        ],
        examSummary: String.raw`Thuộc lòng bộ 3: Cross-Entropy $L(w)$, Gradient cực gọn $X^T(\hat{y}-y)$ (do $\hat{y}(1-\hat{y})$ triệt tiêu!) và Hessian $X^T R X \succeq 0$ chứng minh $L(w)$ lồi toàn cục.`,
      },
      {
        id: 'fe-lrme-t3',
        title: '3. Mô hình Maximum Entropy (MaxEnt) — Hiểu bản chất thật dễ!',
        intuition: String.raw`Nghe cụm từ "Maximum Entropy" có vẻ cao siêu, nhưng ý tưởng đời thường lại cực kỳ dễ thương: **Đừng bịa thêm thông tin mà dữ liệu không hề nói!**
Ví dụ: Giả sử bạn biết 1 con xúc xắc có 4 mặt $A, B, C, D$, nhưng bạn **không biết gì thêm** — bạn nên gán xác suất là $(25\%, 25\%, 25\%, 25\%)$ (đều nhất = **Entropy lớn nhất**!). Bây giờ giả sử có người mách cho bạn đúng 1 sự thật từ dữ liệu: "Mặt $A$ và $B$ cộng lại chiếm $80\%$". Lúc này, nguyên lý Maximum Entropy bảo: hãy chia đều $80\%$ cho $A, B$ (mỗi mặt $40\%$) và chia đều $20\%$ còn lại cho $C, D$ (mỗi mặt $10\%$) — tức là **vừa tôn trọng đúng ràng buộc dữ liệu, vừa giữ phần còn lại phẳng/đều nhất có thể**!`,
        content: String.raw`### Bước 1: Feature Function $f_k(y, x)$ là gì?
Để máy hiểu được bài toán phân lớp có nhiều nhãn $y \in \mathcal{Y}$ (vd $y \in \{A, B, C\}$ hoặc $\{-1, +1\}$), ta định nghĩa các **"câu hỏi kiểm tra" (Feature Functions)** $f_k(y, x)$ nhìn vào cả đầu vào $x$ lẫn nhãn $y$.
- Ví dụ: $f_1(y, x) = \mathbf{1}(y = \text{SPAM}) \cdot \mathbf{1}(x \text{ chứa chữ "Free"})$ (bằng $1$ nếu cả hai điều kiện đúng, ngược lại bằng $0$).
- Hoặc dạng số trong Logistic Regression: $f_1(y, x) = y \cdot x_1$ (với $y \in \{-1, +1\}$).

### Bước 2: Hai loại kỳ vọng cần phân biệt (Rất hay ra bài tập!)
1. **Kỳ vọng thực nghiệm $\hat{E}[f_k]$ (Đo trực tiếp trên tập dữ liệu huấn luyện $N$ mẫu):**
   Chỉ đơn giản là tính giá trị $f_k(y^{(i)}, x^{(i)})$ cho từng mẫu trong bảng dữ liệu rồi **lấy trung bình cộng (chia $N$)**:
   $$\hat{E}[f_k] = \frac{1}{N}\sum_{i=1}^N f_k\big(y^{(i)}, x^{(i)}\big)$$
2. **Kỳ vọng theo mô hình $E_p[f_k]$ (Tính bằng xác suất $p(y \mid x)$ mà mô hình dự đoán):**
   $$E_p[f_k] = \sum_{x} \tilde{p}(x) \sum_{y \in \mathcal{Y}} p(y \mid x)\, f_k(y, x)$$
   *(Trong đó $\tilde{p}(x)$ là tỷ lệ xuất hiện của $x$ trong tập dữ liệu).*

### Bước 3: Bài toán tối ưu MaxEnt & Nghiệm Exponential Model
**Bài toán MaxEnt:** Tìm phân phối $p(y \mid x)$ sao cho **Entropy có điều kiện lớn nhất**:
$$\max_p \; H(p) = -\sum_{x, y} \tilde{p}(x)\, p(y \mid x) \ln p(y \mid x)$$
thỏa mãn 2 nhóm ràng buộc:
- **Ràng buộc 1 (Khớp dữ liệu):** $E_p[f_k] = \hat{E}[f_k]$ cho mọi đặc trưng $k = 1, \dots, K$.
- **Ràng buộc 2 (Xác suất hợp lệ):** $\sum_{y \in \mathcal{Y}} p(y \mid x) = 1$ và $p(y \mid x) \ge 0$ với mọi $x$.

Giải bài toán Lagrange trên (gắn mỗi ràng buộc đặc trưng $k$ một trọng số $\lambda_k$) luôn cho ra **1 nghiệm duy nhất dạng hàm mũ (Exponential / Softmax Model)**:
$$p(y \mid x) = \frac{1}{Z(x)} \exp\!\left(\sum_{k=1}^K \lambda_k f_k(y, x)\right), \qquad Z(x) = \sum_{y' \in \mathcal{Y}} \exp\!\left(\sum_{k=1}^K \lambda_k f_k(y', x)\right)$$
- **Hiểu $Z(x)$ cực dễ:** Mỗi nhãn $y$ nhận một điểm số $S(y, x) = \sum \lambda_k f_k(y, x)$, đưa qua hàm mũ $e^{S(y,x)}$ để đảm bảo số dương, rồi chia cho tổng $Z(x)$ của tất cả các nhãn để tổng xác suất bằng đúng $1$!
- **Cầu nối vàng với Logistic Regression:** Cực đại hóa **Entropy** dưới ràng buộc kỳ vọng là **bài toán đối ngẫu hoàn toàn tương đương** với cực đại hóa **Log-Likelihood (MLE)** của mô hình hàm mũ $p_\lambda(y \mid x)$ — mà mô hình hàm mũ đó chính là **Logistic Regression đa lớp (Softmax)** (và với 2 lớp rút gọn thành Sigmoid)!`,
        miniExample: String.raw`Cho 2 mẫu $(x=1, y=A)$ và $(x=2, y=B)$, đặc trưng $f_1 = \mathbf{1}(y=A)\cdot x$ và $f_2 = \mathbf{1}(y=B)\cdot x$.
- Tính kỳ vọng thực nghiệm (chia $N=2$):
  - Mẫu 1: $f_1 = 1, f_2 = 0$; Mẫu 2: $f_1 = 0, f_2 = 2$.
  - Vậy $\hat{E}[f_1] = \frac{1+0}{2} = 0.5$ và $\hat{E}[f_2] = \frac{0+2}{2} = 1.0$.
- Giả sử có trọng số $\lambda_1 = 1, \lambda_2 = 0$ và muốn dự đoán tại $x = 1$: điểm lớp $A$ là $1(1)=1$, điểm lớp $B$ là $0(1)=0 \implies Z(1) = e^1 + e^0 \approx 3.718 \implies p(A \mid 1) = \frac{2.718}{3.718} \approx 73.1\%$.`,
        formulas: [
          {
            label: 'Nghiệm Exponential Model của MaxEnt (= Softmax / Logistic)',
            latex: String.raw`p(y \mid x) = \frac{\exp\!\left(\sum_{k} \lambda_k f_k(y, x)\right)}{\sum_{y'} \exp\!\left(\sum_{k} \lambda_k f_k(y', x)\right)}, \qquad \hat{E}[f_k] = \frac{1}{N}\sum_{i=1}^N f_k(y^{(i)}, x^{(i)})`,
            meaning: String.raw`Tối đa hóa Entropy với ràng buộc kỳ vọng $\iff$ Tối đa hóa Conditional Log-Likelihood của Logistic Regression!`,
          },
        ],
        examSummary: String.raw`MaxEnt chọn phân phối phẳng nhất ($H(p)$ lớn nhất) khớp kỳ vọng thực nghiệm $\hat{E}[f_k] = E_p[f_k]$. Nghiệm duy nhất có dạng hàm mũ $\frac{1}{Z(x)}\exp(\sum \lambda_k f_k)$ và đối ngẫu hoàn toàn với Logistic Regression!`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-lrme-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Tại sao không nên dùng **Linear Regression (và hàm mất mát MSE)** cho bài toán phân lớp nhị phân mà dùng **Logistic Regression** với hàm Sigmoid và Cross-Entropy?`,
        modelAnswer: String.raw`1. **Đầu ra của Linear Regression không bị chặn trong $[0, 1]$:** $w^T x \in (-\infty, +\infty)$ nên không thể diễn giải thành xác suất, đồng thời biên phân lớp bị kéo lệch nghiêm trọng bởi các điểm đúng nhưng nằm quá xa biên (outliers).
2. **Sigmoid ép đầu ra về xác suất hợp lệ:** $\sigma(z) = \frac{1}{1+e^{-z}} \in (0, 1)$, có đạo hàm rất gọn $\sigma'(z) = \sigma(z)(1-\sigma(z))$ và biên quyết định vẫn tuyến tính ($w^T x = 0$).
3. **Tại sao dùng Cross-Entropy thay MSE cho Sigmoid:** Nếu ghép MSE với Sigmoid sẽ tạo ra hàm mất mát **không lồi (non-convex)** nhiều cực tiểu địa phương và đạo hàm bị triệt tiêu (vanishing gradient) khi dự đoán sai hoàn toàn. Ngược lại, **Cross-Entropy (NLL)** cho hàm mất mát **lồi toàn cục** (Hessian $X^T R X \succeq 0$) và gradient cực gọn $(\hat{y} - y)x$, sai càng nặng thì gradient sửa sai càng lớn!`,
      },
      {
        id: 'fe-lrme-qa2',
        tag: 'Chứng minh',
        question: String.raw`Chứng minh công thức đạo hàm bậc 1 $\nabla_w L(w) = X^T(\hat{y} - y)$ và chứng minh hàm mất mát Cross-Entropy $L(w)$ của Logistic Regression là **hàm lồi (convex)**.`,
        modelAnswer: String.raw`1. **Đạo hàm cho 1 mẫu $(x, y)$** với $L = -[y\ln\hat{y} + (1-y)\ln(1-\hat{y})]$ và $\hat{y} = \sigma(z),\; z = w^T x$:
   - $\dfrac{dL}{d\hat{y}} = -\dfrac{y}{\hat{y}} + \dfrac{1-y}{1-\hat{y}} = \dfrac{\hat{y}-y}{\hat{y}(1-\hat{y})}$.
   - $\dfrac{d\hat{y}}{dz} = \hat{y}(1-\hat{y})$, $\quad \dfrac{\partial z}{\partial w} = x$.
   - Nhân theo quy tắc dây chuyền: $\dfrac{\partial L}{\partial w} = \dfrac{\hat{y}-y}{\hat{y}(1-\hat{y})} \cdot \hat{y}(1-\hat{y}) \cdot x = (\hat{y} - y)x$.
   - Cộng trên $N$ mẫu: $\nabla_w L(w) = \sum_{n=1}^N (\hat{y}_n - y_n)x_n = X^T(\hat{y} - y)$.
2. **Chứng minh tính lồi qua Hessian:**
   $H(w) = \sum_{n=1}^N \hat{y}_n(1-\hat{y}_n) x_n x_n^T = X^T R X$. Với mọi $v \in \mathbb{R}^M$:
   $$v^T H(w) v = \sum_{n=1}^N \underbrace{\hat{y}_n(1-\hat{y}_n)}_{>0}\underbrace{(v^T x_n)^2}_{\ge 0} \ge 0 \implies H(w) \succeq 0 \implies L(w) \text{ là hàm lồi!}$$`,
      },
      {
        id: 'fe-lrme-qa3',
        tag: 'Hay ra ý a)',
        question: String.raw`Trình bày **Nguyên lý Maximum Entropy (MaxEnt)** (ý nghĩa trực giác, công thức hàm mục tiêu $H(p)$, các ràng buộc) và dạng nghiệm tổng quát của mô hình.`,
        modelAnswer: String.raw`- **Ý tưởng trực giác:** Trong số tất cả các phân phối xác suất $p(y \mid x)$ thỏa mãn đúng những thông tin đã quan sát từ dữ liệu huấn luyện (ràng buộc kỳ vọng đặc trưng), hãy chọn phân phối **phẳng nhất / đều nhất / ít thêm giả định chủ quan nhất** — tức có entropy lớn nhất.
- **Bài toán tối ưu:**
  $$\max_p \; H(p) = -\sum_{x, y} \tilde{p}(x)\, p(y \mid x) \ln p(y \mid x)$$
  với ràng buộc: (1) $E_p[f_k] = \hat{E}[f_k] = \frac{1}{N}\sum_{i=1}^N f_k(y^{(i)}, x^{(i)})$ ($\forall k$) và (2) $\sum_y p(y\mid x) = 1,\; p(y\mid x) \ge 0$.
- **Nghiệm duy nhất (Exponential Model):**
  $$p_\lambda(y \mid x) = \frac{1}{Z(x)} \exp\!\left(\sum_{k=1}^K \lambda_k f_k(y, x)\right), \qquad Z(x) = \sum_{y'} \exp\!\left(\sum_{k=1}^K \lambda_k f_k(y', x)\right)$$`,
      },
      {
        id: 'fe-lrme-qa4',
        tag: 'So sánh',
        question: String.raw`Giải thích mối quan hệ tương đương giữa **Mô hình Maximum Entropy (MaxEnt)** và **Logistic Regression** (nhị phân & đa lớp / Softmax Regression).`,
        modelAnswer: String.raw`- Về **dạng hàm dự đoán:** Khi chọn các feature functions tuyến tính cho $K$ lớp, nghiệm Exponential Model của MaxEnt $p(y\mid x) = \frac{\exp(\sum \lambda_k f_k(y,x))}{\sum_{y'}\exp(\sum \lambda_k f_k(y',x))}$ chính là **Softmax Regression** (và với 2 lớp rút gọn thành **Sigmoid** của Binary Logistic Regression).
- Về **bài toán tối ưu (Đối ngẫu Lagrange):** Bài toán đối ngẫu của việc cực đại hóa Conditional Entropy $H(p)$ dưới ràng buộc kỳ vọng $E_p[f_k] = \hat{E}[f_k]$ **tương đương hoàn toàn** với việc tìm $\lambda$ cực đại hóa **Conditional Log-Likelihood (MLE)** của họ mô hình hàm mũ $p_\lambda(y \mid x)$ — tức tối thiểu hóa Cross-Entropy Loss trong Logistic Regression!`,
      },
      {
        id: 'fe-lrme-qa5',
        tag: 'Hay ra ý b)',
        question: String.raw`Tại sao Logistic Regression **không có nghiệm giải tích đóng** như Linear Regression (Normal Equation)? Kể tên 2 nhóm thuật toán tối ưu lặp chính dùng để học trọng số $w$.`,
        modelAnswer: String.raw`- Trong Linear Regression, $\nabla L(w) = 0$ là hệ phương trình tuyến tính theo $w$ nên giải đóng ra $w = (X^T X)^{-1} X^T y$.
- Trong Logistic Regression, phương trình $\nabla L(w) = \sum_{n=1}^N \big(\sigma(w^T x_n) - y_n\big) x_n = 0$ chứa hàm **Sigmoid phi tuyến** theo $w$, không thể tách đại số thành nghiệm đóng.
- **Hai nhóm thuật toán tối ưu lặp (Slide C3-LogisticRegression tr. 12, 17, 24):**
  1. **Phương pháp bậc 1:** Gradient Descent / Stochastic Gradient Descent ($w \leftarrow w - \eta \nabla L$).
  2. **Phương pháp bậc 2:** Newton–Raphson / **IRLS (Iterative Re-Weighted Least Squares)** dùng ma trận Hessian $H = X^T R X$ ($w \leftarrow w - H^{-1}\nabla L$), hội tụ nhanh hơn rất nhiều khi số chiều $M$ vừa phải.`,
      },
    ],
    subTypes: [
      {
        id: 'fe-lrme-st0',
        code: 'Dạng 2.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết Logistic & MaxEnt → Ý c, d Tính toán',
        description:
          'Cấu trúc chuẩn 4 ý: a) Lý do chọn Logistic + Cross-Entropy; b) Nguyên lý MaxEnt & sự tương đương; c), d) Tính Sigmoid, Loss, Gradient và cập nhật 1 bước GD.',
        methodSteps: [
          String.raw`Ý a), b): Nêu rõ hạn chế của Linear Regression cho phân lớp, phát biểu hàm mục tiêu + ràng buộc MaxEnt và tính đối ngẫu với MLE.`,
          String.raw`Ý c), d): Tính $z = w^T x$, $\hat{y} = \sigma(z)$, $L = -\ln \hat{y}$ (khi $y=1$), $\nabla L = (\hat{y}-y)x_{\text{aug}}$ và $w^{(1)} = w^{(0)} - \eta \nabla L$.`,
        ],
        exercises: [
          {
            id: 'fe-lrme-ex4',
            code: 'LRME-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết Logistic & MaxEnt → c, d Tính Sigmoid, Loss & GD)',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Ý a,b Lý thuyết', 'Cross-Entropy', 'MaxEnt', 'Gradient Descent'],
            statement: String.raw`Xét bài toán phân lớp nhị phân ($y \in \{0, 1\}$) bằng **Logistic Regression** và mối liên hệ với **Maximum Entropy (MaxEnt)**.
Cho các ý tính toán c) và d): mô hình có vector trọng số hiện tại $w^{(0)} = (w_0, w_1, w_2)^T = (-1.0,\; 0.8,\; -0.4)^T$ và một mẫu huấn luyện $x = (x_1, x_2)^T = (2, 1)^T$ (vector mở rộng kèm bias là $x_{\text{aug}} = (1, 2, 1)^T$) có nhãn thực $y = 1$.`,
            parts: [
              {
                id: 'fe-lrme-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Giải thích vì sao không nên dùng **Linear Regression + MSE** cho bài toán phân lớp nhị phân mà dùng **Logistic Regression** (hàm Sigmoid + Cross-Entropy Loss). Viết công thức mô hình và hàm mất mát $L(w)$ cho $N$ mẫu.`,
                checkType: 'self_check',
                hint: String.raw`Nêu 3 ý: miền giá trị xác suất $[0, 1]$, nhạy cảm outlier của MSE, và tính lồi của Cross-Entropy.`,
                solution: String.raw`1. **Hạn chế của Linear Regression + MSE cho phân lớp:**
   - Đầu ra $w^T x \in (-\infty, +\infty)$ không nằm trong $[0, 1]$ nên không biểu diễn được xác suất; các mẫu đúng nhưng nằm rất xa biên bị phạt bình phương lớn làm kéo lệch đường phân cách.
   - Nếu chỉ dùng Sigmoid kèm MSE thì hàm mất mát trở nên **không lồi** (dễ kẹt cực tiểu địa phương và bão hòa gradient).
2. **Mô hình Logistic Regression & Cross-Entropy Loss:**
   - Xác suất dự đoán: $\hat{y}_n = p(C_1 \mid x_n, w) = \sigma(w^T x_n) = \dfrac{1}{1 + e^{-w^T x_n}}$.
   - Hàm mất mát Negative Log-Likelihood (Cross-Entropy) cho $N$ mẫu i.i.d.:
     $$L(w) = -\sum_{n=1}^N \Big[ y_n \ln \hat{y}_n + (1 - y_n) \ln(1 - \hat{y}_n) \Big]$$
   - Hàm $L(w)$ **lồi toàn cục** và phạt rất mạnh khi mô hình tự tin sai.`,
              },
              {
                id: 'fe-lrme-ex4-b',
                label: 'b)',
                kind: 'theory',
                prompt: String.raw`Trình bày **Nguyên lý Maximum Entropy (MaxEnt)** (ý tưởng, hàm mục tiêu $H(p)$, hai nhóm ràng buộc) và nêu sự tương đương toán học giữa MaxEnt với Logistic Regression.`,
                checkType: 'self_check',
                hint: String.raw`Cực đại hóa $H(p)$ với ràng buộc khớp kỳ vọng thực nghiệm $E_p[f_k] = \hat{E}[f_k]$ và $\sum_y p(y|x)=1$.`,
                solution: String.raw`1. **Nguyên lý Maximum Entropy:** Trong mọi phân phối $p(y \mid x)$ khớp với các thống kê đặc trưng quan sát được trên tập huấn luyện, chọn phân phối có **độ bất định (entropy) lớn nhất** (không đưa thêm giả định vô căn cứ):
   $$\max_p \; H(p) = -\sum_{x, y} \tilde{p}(x)\, p(y \mid x) \ln p(y \mid x)$$
   thỏa mãn:
   - Ràng buộc kỳ vọng: $E_p[f_k] = \hat{E}[f_k] = \frac{1}{N}\sum_{i=1}^N f_k(y^{(i)}, x^{(i)})$ với mọi $k$.
   - Ràng buộc xác suất: $\sum_{y \in \mathcal{Y}} p(y \mid x) = 1$ và $p(y \mid x) \ge 0$.
2. **Sự tương đương với Logistic Regression:** Giải bài toán Lagrange cho nghiệm duy nhất dạng **Exponential Model** $p_\lambda(y\mid x) = \frac{1}{Z(x)}\exp(\sum_k \lambda_k f_k(y,x))$ — chính là Softmax/Logistic Regression; đồng thời bài toán đối ngẫu của MaxEnt tương đương chính xác với **MLE (cực tiểu hóa Cross-Entropy)** của Logistic Regression!`,
              },
              {
                id: 'fe-lrme-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Tính điểm tuyến tính $z = (w^{(0)})^T x_{\text{aug}}$, xác suất dự đoán $\hat{y} = \sigma(z)$ và giá trị hàm mất mát Cross-Entropy $L(w^{(0)}; x, y)$ tại mẫu $x = (2, 1)^T,\; y = 1$.`,
                checkType: 'number',
                expectedValue: 0.5981,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị hàm mất mát Cross-Entropy L (vd: 0.5981)',
                hint: String.raw`$z = -1.0 + 0.8(2) - 0.4(1) = 0.2$; với $y=1$ thì $L = -\ln(\hat{y})$.`,
                solution: String.raw`1. **Điểm tuyến tính $z$:**
$$z = w_0 + w_1 x_1 + w_2 x_2 = -1.0 + 0.8(2) + (-0.4)(1) = -1.0 + 1.6 - 0.4 = \mathbf{0.2}$$

2. **Xác suất dự đoán $\hat{y} = \sigma(0.2)$:**
$$\hat{y} = \frac{1}{1 + e^{-0.2}} \approx \frac{1}{1 + 0.81873} \approx \mathbf{0.5498}$$

3. **Hàm mất mát Cross-Entropy (vì $y = 1$):**
$$L(w^{(0)}; x, y) = -\big[1\cdot \ln(\hat{y}) + 0\big] = -\ln(0.54983) \approx \mathbf{0.5981}$$`,
              },
              {
                id: 'fe-lrme-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Tính vector gradient $\nabla_w L = (\hat{y} - y)\,x_{\text{aug}}$ và cập nhật trọng số mới $w^{(1)} = w^{(0)} - \eta \nabla_w L$ với tốc độ học $\eta = 1.0$.`,
                checkType: 'number',
                expectedValue: 1.7003,
                tolerance: 0.006,
                unitOrFormatHint: 'Nhập giá trị w_1 mới trong w^(1) (vd: 1.7003)',
                hint: String.raw`$\hat{y} - y = 0.54983 - 1 = -0.45017$; nhân với $(1, 2, 1)^T$ rồi trừ khỏi $w^{(0)}$.`,
                solution: String.raw`1. **Sai số dự đoán & Gradient:**
$$\hat{y} - y = 0.54983 - 1 = -0.45017$$
$$\nabla_w L = (\hat{y} - y)\, x_{\text{aug}} = -0.45017 \begin{pmatrix}1 \\ 2 \\ 1\end{pmatrix} = \begin{pmatrix}-0.4502 \\ -0.9003 \\ -0.4502\end{pmatrix}$$

2. **Cập nhật trọng số sau 1 bước Gradient Descent ($\eta = 1.0$):**
$$w^{(1)} = w^{(0)} - 1.0 \cdot \nabla_w L = \begin{pmatrix}-1.0 \\ 0.8 \\ -0.4\end{pmatrix} - \begin{pmatrix}-0.4502 \\ -0.9003 \\ -0.4502\end{pmatrix} = \mathbf{\begin{pmatrix}-0.5498 \\ 1.7003 \\ 0.0502\end{pmatrix}}$$`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-lrme-st1',
        code: 'Dạng 2.1',
        title: 'Logistic Regression chuẩn: Sigmoid, Cross-Entropy, Gradient & Hessian',
        description:
          'Tính xác suất dự đoán, hàm mất mát Cross-Entropy, thực hiện 1 bước Gradient Descent và lập ma trận Hessian để chứng minh tính lồi.',
        methodSteps: [
          String.raw`Tính $z_n = w^T x^{(n)}$ và $\hat{y}_n = \frac{1}{1+e^{-z_n}}$.`,
          String.raw`Tính Cross-Entropy $L(w) = -\sum [y_n \ln \hat{y}_n + (1-y_n)\ln(1-\hat{y}_n)]$.`,
          String.raw`Tính $\nabla L(w) = X^T(\hat{y}-y)$, cập nhật $w^{(1)} = w^{(0)} - \eta \nabla L$, và lập $H = X^T R X$.`,
        ],
        exercises: [
          {
            id: 'fe-lrme-ex1',
            code: 'LRME-01',
            title: 'Tính toán trọn quy trình Logistic Regression (Forward, Loss, GD & Hessian)',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['Logistic Regression', 'Sigmoid', 'Cross-Entropy', 'Gradient Descent', 'Hessian'],
            statement: String.raw`Xét mô hình Logistic Regression nhị phân ($y \in \{0, 1\}$) với vector trọng số khởi tạo $w^{(0)} = (w_0, w_1, w_2)^T = (0,\; 0.5,\; -0.5)^T$ và 2 mẫu huấn luyện (đã bổ sung đặc trưng bias $x_0 = 1$):

| Mẫu $n$ | $x_0$ | $x_1$ | $x_2$ | Nhãn $y_n$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | $1$ | $2$ | $0$ | $1$ |
| 2 | $1$ | $0$ | $2$ | $0$ |`,
            parts: [
              {
                id: 'fe-lrme-ex1-a',
                label: 'a)',
                prompt: String.raw`Tính điểm tuyến tính $z_n = (w^{(0)})^T x^{(n)}$ và xác suất dự đoán $\hat{y}_n = \sigma(z_n)$ cho cả hai mẫu $n=1, 2$.`,
                checkType: 'number',
                expectedValue: 0.7311,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất y_hat_1 (vd: 0.7311)',
                hint: String.raw`Tính $z_1 = 0(1)+0.5(2)-0.5(0) = 1$, rồi $\sigma(1) = \frac{1}{1+e^{-1}}$; chú ý $\sigma(-z) = 1 - \sigma(z)$.`,
                solution: String.raw`- **Mẫu 1:** $x^{(1)} = (1, 2, 0)^T$
  $$z_1 = 0(1) + 0.5(2) + (-0.5)(0) = 1$$
  $$\hat{y}_1 = \sigma(1) = \frac{1}{1 + e^{-1}} \approx \frac{1}{1 + 0.36788} \approx \mathbf{0.7311}$$

- **Mẫu 2:** $x^{(2)} = (1, 0, 2)^T$
  $$z_2 = 0(1) + 0.5(0) + (-0.5)(2) = -1$$
  $$\hat{y}_2 = \sigma(-1) = 1 - \sigma(1) \approx \mathbf{0.2689}$$`,
              },
              {
                id: 'fe-lrme-ex1-b',
                label: 'b)',
                prompt: String.raw`Tính giá trị hàm mất mát Cross-Entropy (Negative Log-Likelihood) $L(w^{(0)}) = -\sum_{n=1}^2 \big[y_n \ln \hat{y}_n + (1 - y_n)\ln(1 - \hat{y}_n)\big]$.`,
                checkType: 'number',
                expectedValue: 0.6265,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị L(w^(0)) (vd: 0.6265)',
                hint: String.raw`Chú ý $1 - \hat{y}_2 = \hat{y}_1 \approx 0.7311$, nên $L = -2 \ln(0.7311)$.`,
                solution: String.raw`Thay $y_1 = 1, y_2 = 0$ và $\hat{y}_1 = 0.73106,\; 1 - \hat{y}_2 = 0.73106$:

$$\begin{aligned}
L(w^{(0)}) &= -\big[1 \cdot \ln(0.73106) + 0\big] - \big[0 + 1 \cdot \ln(1 - 0.26894)\big] \\
&= -\ln(0.73106) - \ln(0.73106) = -2\ln\left(\frac{1}{1+e^{-1}}\right) \\
&= 2\ln(1 + e^{-1}) \approx 2 \times 0.31326 \approx \mathbf{0.6265}
\end{aligned}$$`,
              },
              {
                id: 'fe-lrme-ex1-c',
                label: 'c)',
                prompt: String.raw`Tính vector gradient $\nabla L(w^{(0)}) = X^T(\hat{y} - y)$ và cập nhật trọng số $w^{(1)} = w^{(0)} - \eta \nabla L(w^{(0)})$ với tốc độ học $\eta = 0.5$.`,
                checkType: 'number',
                expectedValue: 0.7689,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị w1 mới (thành phần thứ 2 của w^(1), vd: 0.7689)',
                hint: String.raw`Vector sai số $\hat{y} - y = (-0.26894,\; +0.26894)^T$. Nhân với $X^T$.`,
                solution: String.raw`1. **Vector sai số dự đoán:**
$$\hat{y} - y = \begin{pmatrix} 0.73106 - 1 \\ 0.26894 - 0 \end{pmatrix} = \begin{pmatrix} -0.26894 \\ +0.26894 \end{pmatrix}$$

2. **Tính Gradient $\nabla L(w^{(0)}) = X^T(\hat{y} - y)$:**
$$\nabla L(w^{(0)}) = \begin{pmatrix} 1 & 1 \\ 2 & 0 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} -0.26894 \\ 0.26894 \end{pmatrix} = \begin{pmatrix} 0 \\ -0.53788 \\ +0.53788 \end{pmatrix}$$

3. **Cập nhật 1 bước Gradient Descent với $\eta = 0.5$:**
$$w^{(1)} = \begin{pmatrix} 0 \\ 0.5 \\ -0.5 \end{pmatrix} - 0.5 \begin{pmatrix} 0 \\ -0.53788 \\ 0.53788 \end{pmatrix} = \mathbf{\begin{pmatrix} 0 \\ 0.7689 \\ -0.7689 \end{pmatrix}}$$

*(Nhận xét: $w_1$ tăng lên và $w_2$ giảm sâu hơn, giúp $\hat{y}_1$ tiến gần $1$ và $\hat{y}_2$ tiến gần $0$ hơn!)*`,
              },
              {
                id: 'fe-lrme-ex1-d',
                label: 'd)',
                prompt: String.raw`Tính ma trận đường chéo $R$ và ma trận Hessian $H(w^{(0)}) = X^T R X$. Từ biểu thức $H(w)$, chứng minh $L(w)$ là hàm lồi theo $w$.`,
                checkType: 'number',
                expectedValue: 0.3932,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập phần tử H_00 của ma trận Hessian (vd: 0.3932)',
                hint: String.raw`$R_{11} = \hat{y}_1(1-\hat{y}_1)$ và $R_{22} = \hat{y}_2(1-\hat{y}_2)$; chứng minh $v^T H v \ge 0 \; \forall v$.`,
                solution: String.raw`1. **Tính ma trận $R$:**
$$R_{11} = \hat{y}_1(1 - \hat{y}_1) = 0.73106 \times 0.26894 \approx 0.19661$$
$$R_{22} = \hat{y}_2(1 - \hat{y}_2) = 0.26894 \times 0.73106 \approx 0.19661$$

2. **Tính ma trận Hessian $H = X^T R X = \sum_{n=1}^2 R_{nn} x^{(n)} (x^{(n)})^T$:**
$$H = 0.19661 \begin{pmatrix} 1 & 2 & 0 \\ 2 & 4 & 0 \\ 0 & 0 & 0 \end{pmatrix} + 0.19661 \begin{pmatrix} 1 & 0 & 2 \\ 0 & 0 & 0 \\ 2 & 0 & 4 \end{pmatrix} \approx \begin{pmatrix} \mathbf{0.3932} & 0.3932 & 0.3932 \\ 0.3932 & 0.7864 & 0 \\ 0.3932 & 0 & 0.7864 \end{pmatrix}$$

3. **Chứng minh tính lồi:**
Với mọi vector $v \in \mathbb{R}^M$:
$$v^T H(w) v = v^T X^T R X v = \sum_{n=1}^N \underbrace{\hat{y}_n(1 - \hat{y}_n)}_{> 0} \underbrace{(v^T x^{(n)})^2}_{\ge 0} \ge 0$$
Suy ra $H(w)$ là ma trận **nửa xác định dương (positive semi-definite)** với mọi $w \implies L(w)$ là **hàm lồi (convex)**, không có cực tiểu địa phương giả!`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-lrme-st2',
        code: 'Dạng 2.2',
        title: 'Feature Functions, Maximum Entropy (MaxEnt) & Exponential Model',
        description:
          'Tính xác suất từ feature functions, lập kỳ vọng thực nghiệm E_hat[f_k], viết hệ ràng buộc MaxEnt và chứng minh mối liên hệ với Logistic Regression.',
        methodSteps: [
          String.raw`Tính kỳ vọng thực nghiệm $\hat{E}[f_k] = \frac{1}{N}\sum_{i=1}^N f_k(y^{(i)}, x^{(i)})$.`,
          String.raw`Viết đầy đủ ràng buộc khớp kỳ vọng $E_p[f_k] = \hat{E}[f_k]$ và ràng buộc chuẩn hóa $\sum_y p(y|x)=1$.`,
          String.raw`Tính điểm $S(y,x) = \sum \lambda_k f_k(y,x)$, tính $Z(x) = \sum_{y'} e^{S(y',x)}$ và $p(y|x) = \frac{e^{S(y,x)}}{Z(x)}$.`,
        ],
        exercises: [
          {
            id: 'fe-lrme-ex2',
            code: 'LRME-02',
            title: 'Logistic Regression với Feature Functions & Liên hệ Sigmoid – MaxEnt',
            difficulty: 'medium',
            estimatedMinutes: 14,
            tags: ['Feature Functions', 'Exponential Model', 'MaxEnt', 'Sigmoid'],
            statement: String.raw`Xét mô hình phân lớp nhị phân $\mathcal{Y} = \{-1, +1\}$ sử dụng biểu diễn Feature Functions:
$$f_1(y, x) = y \cdot x_1, \qquad f_2(y, x) = y \cdot x_2, \qquad f_3(y, x) = y$$
với bộ trọng số $\lambda_1 = 0.4,\; \lambda_2 = -0.3,\; \lambda_3 = 0.2$ và điểm dữ liệu $x = (3, 2)$.`,
            parts: [
              {
                id: 'fe-lrme-ex2-a',
                label: 'a)',
                prompt: String.raw`Tính điểm số $S(y, x) = \sum_{k=1}^3 \lambda_k f_k(y, x)$ cho cả hai nhãn $y = +1$ và $y = -1$.`,
                checkType: 'number',
                expectedValue: 0.8,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập điểm số S(+1, x) (vd: 0.8)',
                hint: String.raw`Thay $y=+1$ và $y=-1$ vào $0.4(y x_1) - 0.3(y x_2) + 0.2 y$.`,
                solution: String.raw`- Với $y = +1$:
  $$S(+1, x) = 0.4(+1)(3) + (-0.3)(+1)(2) + 0.2(+1) = 1.2 - 0.6 + 0.2 = \mathbf{0.8}$$
- Với $y = -1$:
  $$S(-1, x) = 0.4(-1)(3) + (-0.3)(-1)(2) + 0.2(-1) = -1.2 + 0.6 - 0.2 = \mathbf{-0.8}$$`,
              },
              {
                id: 'fe-lrme-ex2-b',
                label: 'b)',
                prompt: String.raw`Tính hàm phân hoạch $Z(x)$ và hai xác suất hậu nghiệm $p(y = +1 \mid x)$, $p(y = -1 \mid x)$.`,
                checkType: 'number',
                expectedValue: 0.8320,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất p(y = +1 | x) (vd: 0.8320)',
                hint: String.raw`$Z(x) = e^{0.8} + e^{-0.8}$ và $p(+1 \mid x) = \frac{e^{0.8}}{Z(x)}$.`,
                solution: String.raw`Tính các lũy thừa mũ:
$$e^{0.8} \approx 2.22554, \qquad e^{-0.8} \approx 0.44933$$
$$Z(x) = e^{0.8} + e^{-0.8} \approx 2.22554 + 0.44933 = \mathbf{2.67487}$$

Suy ra các xác suất có điều kiện:
$$p(y = +1 \mid x) = \frac{2.22554}{2.67487} \approx \mathbf{0.8320}$$
$$p(y = -1 \mid x) = 1 - 0.8320 = \mathbf{0.1680}$$`,
              },
              {
                id: 'fe-lrme-ex2-c',
                label: 'c)',
                prompt: String.raw`Phân lớp điểm $x$ và chứng minh tổng quát rằng biểu diễn hàm mũ $p(y = +1 \mid x) = \frac{e^{S(+1,x)}}{e^{S(+1,x)} + e^{S(-1,x)}}$ chính là hàm Sigmoid $\sigma\big(2(\lambda_1 x_1 + \lambda_2 x_2 + \lambda_3)\big)$.`,
                checkType: 'self_check',
                hint: String.raw`Chia cả tử và mẫu của $\frac{e^{s}}{e^{s} + e^{-s}}$ cho $e^s$.`,
                solution: String.raw`1. **Phân lớp:** Vì $p(y = +1 \mid x) = 0.8320 > 0.5 > p(y = -1 \mid x)$, mô hình dự đoán nhãn $\hat{y} = \mathbf{+1}$.

2. **Chứng minh tương đương với Sigmoid:**
Đặt $s = \lambda_1 x_1 + \lambda_2 x_2 + \lambda_3$. Khi đó $S(+1, x) = +s$ và $S(-1, x) = -s$. Chia cả tử và mẫu cho $e^s$:
$$p(y = +1 \mid x) = \frac{e^s}{e^s + e^{-s}} = \frac{1}{1 + e^{-2s}} = \sigma(2s) = \sigma\!\big(2(\lambda_1 x_1 + \lambda_2 x_2 + \lambda_3)\big)$$
Nếu đặt $w = 2\lambda$, mô hình hàm mũ hai lớp trùng khớp hoàn toàn với Binary Logistic Regression! Kiểm tra lại với $s = 0.8$: $\sigma(1.6) = \frac{1}{1 + e^{-1.6}} \approx 0.8320$ ✓.`,
              },
              {
                id: 'fe-lrme-ex2-d',
                label: 'd)',
                prompt: String.raw`Phát biểu bài toán tối ưu của mô hình Maximum Entropy (hàm mục tiêu và các ràng buộc) và giải thích vì sao MaxEnt là sự tổng quát hóa tự nhiên của Logistic Regression cho bài toán đa lớp.`,
                checkType: 'self_check',
                hint: String.raw`Nêu cực đại hóa $H(p)$ kèm ràng buộc kỳ vọng $E_p[f_k] = \hat{E}[f_k]$ và tính đối ngẫu với MLE của Softmax/Logistic Regression.`,
                solution: String.raw`**1. Bài toán tối ưu Maximum Entropy (MaxEnt):**
- **Mục tiêu:** Cực đại hóa entropy có điều kiện:
  $$\max_p \; H(p) = -\sum_{x, y} \tilde{p}(x)\, p(y \mid x) \ln p(y \mid x)$$
- **Ràng buộc:**
  1. Khớp kỳ vọng đặc trưng: $E_p[f_k] = \hat{E}[f_k]$ với mọi $k = 1, \dots, K$.
  2. Tính hợp lệ xác suất: $\sum_{y \in \mathcal{Y}} p(y \mid x) = 1,\; p(y \mid x) \ge 0$ với mọi $x$.

**2. Sự tương đương với Logistic Regression đa lớp:**
- Giải bài toán Lagrange cho nghiệm duy nhất có dạng **Exponential / Softmax**:
  $$p_\lambda(y \mid x) = \frac{\exp\big(\sum_k \lambda_k f_k(y, x)\big)}{\sum_{y'\in\mathcal{Y}} \exp\big(\sum_k \lambda_k f_k(y', x)\big)}$$
- Hơn nữa, bài toán đối ngẫu của MaxEnt tương đương chính xác với việc tìm $\lambda$ cực đại hóa **Conditional Log-Likelihood** $\sum_{i=1}^N \ln p_\lambda(y^{(i)} \mid x^{(i)})$ — đây chính là hàm mục tiêu của **Multinomial Logistic Regression (Softmax Regression)**!`,
              },
            ],
          },
          {
            id: 'fe-lrme-ex3',
            code: 'LRME-03',
            title: 'Thiết lập Ràng buộc Kỳ vọng & Suy luận Mô hình Maximum Entropy',
            difficulty: 'hard',
            estimatedMinutes: 16,
            tags: ['MaxEnt', 'Empirical Expectation', 'Constraints', 'Exponential Model'],
            statement: String.raw`Cho tập dữ liệu huấn luyện gồm $N = 4$ mẫu với đầu vào $x \in \{1, 2\}$ và nhãn $y \in \{A, B\}$:
$$(x^{(1)}, y^{(1)}) = (1, A), \quad (x^{(2)}, y^{(2)}) = (1, A), \quad (x^{(3)}, y^{(3)}) = (2, B), \quad (x^{(4)}, y^{(4)}) = (2, A)$$
Xét hai hàm đặc trưng chỉ thị:
$$f_1(y, x) = \mathbf{1}(y = A) \cdot x, \qquad f_2(y, x) = \mathbf{1}(y = B) \cdot x$$`,
            parts: [
              {
                id: 'fe-lrme-ex3-a',
                label: 'a)',
                prompt: String.raw`Tính kỳ vọng thực nghiệm $\hat{E}[f_1]$ và $\hat{E}[f_2]$ trên tập dữ liệu huấn luyện.`,
                checkType: 'number',
                expectedValue: 1.0,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị E_hat[f_1] (vd: 1.0)',
                hint: String.raw`Tính $f_1, f_2$ cho từng mẫu trong 4 mẫu rồi lấy trung bình cộng (chia cho $N = 4$).`,
                solution: String.raw`Lập bảng giá trị các feature functions trên $N = 4$ mẫu:

| Mẫu $i$ | $(x^{(i)}, y^{(i)})$ | $f_1 = \mathbf{1}(y=A)\cdot x$ | $f_2 = \mathbf{1}(y=B)\cdot x$ |
| :---: | :---: | :---: | :---: |
| 1 | $(1, A)$ | $1$ | $0$ |
| 2 | $(1, A)$ | $1$ | $0$ |
| 3 | $(2, B)$ | $0$ | $2$ |
| 4 | $(2, A)$ | $2$ | $0$ |

Suy ra kỳ vọng thực nghiệm:
$$\hat{E}[f_1] = \frac{1 + 1 + 0 + 2}{4} = \frac{4}{4} = \mathbf{1.0}$$
$$\hat{E}[f_2] = \frac{0 + 0 + 2 + 0}{4} = \frac{2}{4} = \mathbf{0.5}$$`,
              },
              {
                id: 'fe-lrme-ex3-b',
                label: 'b)',
                prompt: String.raw`Viết tường minh phân phối thực nghiệm $\tilde{p}(x)$ và đầy đủ hệ ràng buộc (kỳ vọng & chuẩn hóa) cho mô hình Maximum Entropy trên tập dữ liệu này.`,
                checkType: 'self_check',
                hint: String.raw`Trong 4 mẫu có 2 mẫu $x=1$ và 2 mẫu $x=2 \implies \tilde{p}(x=1) = \tilde{p}(x=2) = 0.5$. Viết $E_p[f_k] = \sum_x \tilde{p}(x) \sum_y p(y|x) f_k(y,x)$.`,
                solution: String.raw`1. **Phân phối biên thực nghiệm của $x$:**
$$\tilde{p}(x=1) = \frac{2}{4} = 0.5, \qquad \tilde{p}(x=2) = \frac{2}{4} = 0.5$$

2. **Ràng buộc khớp kỳ vọng $E_p[f_k] = \hat{E}[f_k]$:**
- Với $f_1$ (chỉ khác $0$ khi $y = A$):
  $$E_p[f_1] = \tilde{p}(1)\, p(A \mid 1)\cdot 1 + \tilde{p}(2)\, p(A \mid 2)\cdot 2 = 0.5\,p(A \mid 1) + 1.0\,p(A \mid 2) = 1.0$$
- Với $f_2$ (chỉ khác $0$ khi $y = B$):
  $$E_p[f_2] = \tilde{p}(1)\, p(B \mid 1)\cdot 1 + \tilde{p}(2)\, p(B \mid 2)\cdot 2 = 0.5\,p(B \mid 1) + 1.0\,p(B \mid 2) = 0.5$$

3. **Ràng buộc chuẩn hóa xác suất:**
$$p(A \mid 1) + p(B \mid 1) = 1, \qquad p(A \mid 2) + p(B \mid 2) = 1, \qquad p(y \mid x) \ge 0$$`,
              },
              {
                id: 'fe-lrme-ex3-c',
                label: 'c)',
                prompt: String.raw`Viết công thức phân phối có điều kiện $p(y \mid x)$ dưới dạng **Exponential Model** theo tham số $(\lambda_1, \lambda_2)$, ghi rõ biểu thức tường minh cho $p(A \mid x)$, $p(B \mid x)$ và $Z(x)$.`,
                checkType: 'self_check',
                hint: String.raw`Thay $f_1(A,x)=x, f_2(A,x)=0$ và $f_1(B,x)=0, f_2(B,x)=x$ vào công thức $\frac{1}{Z(x)}\exp(\lambda_1 f_1 + \lambda_2 f_2)$.`,
                solution: String.raw`Theo nghiệm của bài toán Maximum Entropy:
$$p(y \mid x) = \frac{1}{Z(x)} \exp\!\big(\lambda_1 f_1(y, x) + \lambda_2 f_2(y, x)\big)$$

Thay từng nhãn $y \in \{A, B\}$:
- Khi $y = A$: $\lambda_1 f_1(A,x) + \lambda_2 f_2(A,x) = \lambda_1 x$.
- Khi $y = B$: $\lambda_1 f_1(B,x) + \lambda_2 f_2(B,x) = \lambda_2 x$.

Do đó:
$$Z(x) = e^{\lambda_1 x} + e^{\lambda_2 x}$$
$$p(y = A \mid x) = \frac{e^{\lambda_1 x}}{e^{\lambda_1 x} + e^{\lambda_2 x}}, \qquad p(y = B \mid x) = \frac{e^{\lambda_2 x}}{e^{\lambda_1 x} + e^{\lambda_2 x}}$$`,
              },
              {
                id: 'fe-lrme-ex3-d',
                label: 'd)',
                prompt: String.raw`Giả sử bộ trọng số tối ưu thu được là $\lambda_1 = 0.5$ và $\lambda_2 = -0.2$. Tính $Z(2)$, $p(y = A \mid x = 2)$, $p(y = B \mid x = 2)$ và phân lớp cho đầu vào $x = 2$.`,
                checkType: 'number',
                expectedValue: 0.8022,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất p(y = A | x = 2) (vd: 0.8022)',
                hint: String.raw`Tính $e^{0.5 \times 2} = e^1$ và $e^{-0.2 \times 2} = e^{-0.4}$.`,
                solution: String.raw`Thay $x = 2,\; \lambda_1 = 0.5,\; \lambda_2 = -0.2$:
- $\exp(\lambda_1 \cdot 2) = e^{1.0} \approx 2.71828$
- $\exp(\lambda_2 \cdot 2) = e^{-0.4} \approx 0.67032$
- Hàm phân hoạch: $Z(2) = 2.71828 + 0.67032 = \mathbf{3.38860}$

Suy ra xác suất dự đoán:
$$p(y = A \mid x = 2) = \frac{2.71828}{3.38860} \approx \mathbf{0.8022}$$
$$p(y = B \mid x = 2) = \frac{0.67032}{3.38860} \approx \mathbf{0.1978}$$

**Kết luận phân lớp:** Vì $p(A \mid 2) > p(B \mid 2)$, mô hình dự đoán nhãn $\hat{y} = \mathbf{A}$.`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHỦ ĐỀ 3: MÔ HÌNH XÁC SUẤT MAP (TRỌNG TÂM: TUNG ĐỒNG XU)
  // =========================================================================
  {
    id: 'fe-map',
    order: 3,
    shortTitle: 'MAP (Tung đồng xu)',
    title: 'Mô Hình Xác Suất MAP (Trọng tâm: Tung Đồng Xu)',
    englishTitle: 'Bayes Rule, MLE vs MAP, Beta-Binomial Conjugacy & Sequential Updating',
    badge: 'Dạng 3',
    accentColor: 'emerald',
    relatedModuleIds: ['m04'],
    examWeightNote: 'Thầy nhấn mạnh cụ thể bài toán TUNG ĐỒNG XU (Bernoulli–Beta MAP): phải thuộc chứng minh đạo hàm log-posterior, so sánh MLE/MAP/Posterior Mean và cập nhật tuần tự!',
    summary:
      'Chuyên đề trọng tâm về ước lượng tham số xác suất: từ Định lý Bayes, MLE, MAP với tiên nghiệm liên hợp Beta(α, β) cho bài toán tung đồng xu đến kỳ vọng hậu nghiệm (Posterior Predictive), cập nhật Bayes tuần tự, và chọn đồng xu rời rạc (MAP vs Bayes Optimal).',
    examTips: [
      String.raw`Trong câu tự luận tung đồng xu, thầy rất hay yêu cầu **chứng minh công thức từ đạo hàm log-likelihood / log-posterior** rồi mới thay số — hãy viết đủ bước lấy log, đạo hàm bậc 1 cho $=0$, và kiểm tra đạo hàm bậc 2 $< 0$ (cực đại)!`,
      String.raw`Phân biệt 3 con số rất dễ nhầm: **MLE** $= \frac{h}{h+t}$, **MAP (Mode của Beta hậu nghiệm)** $= \frac{h+\alpha-1}{h+t+\alpha+\beta-2}$, và **Posterior Mean / Dự đoán lần tung tiếp theo** $= \frac{h+\alpha}{h+t+\alpha+\beta}$.`,
      String.raw`Nhớ điều kiện áp dụng công thức MAP nội bộ: $\alpha + h > 1$ và $\beta + t > 1$ (trong slide ghi ngắn gọn $\alpha > 1, \beta > 1$); nếu $\alpha = \beta = 1$ (Uniform prior) thì MAP trùng hệt MLE!`,
    ],
    commonTraps: [
      String.raw`Lẫn lộn giữa **$\hat{p}_{\text{MAP}}$** (trừ $1$ ở tử, trừ $2$ ở mẫu) với **$\mathbb{E}[p \mid D]$** (không trừ $1$ và $2$)! Hãy nhớ trực giác: $\text{Beta}(\alpha, \beta)$ tương đương với $(\alpha-1)$ lần Ngửa ảo và $(\beta-1)$ lần Sấp ảo cho MAP.`,
      String.raw`Quên hệ số tổ hợp $\binom{N}{h}$ khi đề hỏi xác suất quan sát được $h$ mặt Ngửa trong $N$ lần tung (không quan tâm thứ tự) — chú ý trong bài toán **tối ưu theo $p$** thì $\binom{N}{h}$ là hằng số có thể bỏ, nhưng khi tính **xác suất $P(D \mid C_i)$** ở bài toán 2 đồng xu rời rạc, nếu tính đúng theo tổ hợp phải có $\binom{N}{h}$ (dù nó vẫn triệt tiêu khi chuẩn hóa Bayes).`,
      String.raw`Khi cập nhật tuần tự 2 đợt tung, lấy nhầm $\hat{p}_{\text{MAP}}$ làm tiên nghiệm thay vì lấy cả phân phối hậu nghiệm $\text{Beta}(\alpha + h_1, \beta + t_1)$ làm tiên nghiệm mới!`,
    ],
    theoryBlocks: [
      {
        id: 'fe-map-t1',
        title: '1. MLE vs MAP là gì? Hiểu siêu dễ qua câu chuyện Tung Đồng Xu!',
        intuition: String.raw`Bạn nhặt được một đồng xu trên đường và muốn đoán xác suất ra mặt Ngửa ($p$) của nó. Bạn tung thử **3 lần** và cả 3 lần đều ra **Ngửa** ($h=3, t=0$)!
- **Người theo trường phái MLE** (chỉ tin mù quáng vào 3 lần tung vừa thấy): kết luận ngay $p = \frac{3}{3} = 100\%$ — nghĩa là đồng xu này *không bao giờ* ra mặt Sấp! Rõ ràng quá cực đoan vì mới tung có 3 lần!
- **Người theo trường phái MAP** (kết hợp thêm **kinh nghiệm sống ban đầu — Prior**): *"Khoan đã, bình thường đồng xu ngoài đời hay cân bằng quanh $50/50$. Coi như trước khi tung 3 lần này, trong đầu tôi đã có sẵn $2$ lần Ngửa ảo và $2$ lần Sấp ảo!"* Cộng gộp lại thành $3+2=5$ Ngửa và $0+2=2$ Sấp $\implies$ đoán $p = \frac{5}{7} \approx 71.4\%$ — hợp lý hơn rất nhiều!

Đó chính là **TOÀN BỘ BẢN CHẤT** của công thức MAP trong bài toán tung đồng xu!`,
        content: String.raw`### Giải mã 4 thành phần trong Định lý Bayes
Khi ước lượng một tham số chưa biết $p$ từ dữ liệu quan sát $D$ ($h$ lần Ngửa, $t$ lần Sấp, tổng $N = h + t$):
$$P(p \mid D) = \frac{P(D \mid p)\, P(p)}{P(D)} \propto P(D \mid p)\, P(p)$$
- **$P(p)$ — Tiên nghiệm (Prior):** Niềm tin ban đầu của bạn về đồng xu *trước khi* tung.
- **$P(D \mid p)$ — Khả năng (Likelihood):** Nếu đồng xu thật sự có xác suất Ngửa là $p$, thì xác suất nó tung ra đúng kết quả $D$ là bao nhiêu? Chính là $p^h(1-p)^t$ (bỏ hệ số tổ hợp $\binom{N}{h}$ vì không phụ thuộc $p$).
- **$P(p \mid D)$ — Hậu nghiệm (Posterior):** Niềm tin đã được **cập nhật** *sau khi* thấy dữ liệu $D$.
- **$P(D)$ — Bằng chứng (Evidence):** Hằng số chuẩn hóa không phụ thuộc $p$, nên khi tìm $p$ lớn nhất ta được phép bỏ qua!

### So sánh nhanh 2 cách ước lượng điểm
1. **MLE (Maximum Likelihood — Cực đại khả năng):** Bỏ qua $P(p)$, chỉ chọn $p$ làm **Likelihood lớn nhất**:
   $$\hat{p}_{\text{MLE}} = \arg\max_p P(D \mid p) \implies \mathbf{\hat{p}_{\text{MLE}} = \frac{h}{h + t}}$$
2. **MAP (Maximum A Posteriori — Cực đại hậu nghiệm):** Chọn $p$ làm **tích Likelihood × Prior lớn nhất**:
   $$\hat{p}_{\text{MAP}} = \arg\max_p P(D \mid p)\, P(p) = \arg\max_p \Big[\ln P(D \mid p) + \ln P(p)\Big]$$`,
        miniExample: String.raw`Tung đồng xu $N = 10$ lần ra $h = 7$ Ngửa, $t = 3$ Sấp:
- **MLE** chỉ lấy tỷ lệ đếm được: $\hat{p}_{\text{MLE}} = \frac{7}{10} = \mathbf{0.70}$.
- Nếu dùng **MAP** với tiên nghiệm "công bằng nhẹ" $\text{Beta}(2, 2)$ (tương đương cộng thêm $1$ Ngửa ảo và $1$ Sấp ảo): $\hat{p}_{\text{MAP}} = \frac{7 + 1}{10 + 2} = \frac{8}{12} \approx \mathbf{0.67}$ (kéo nhẹ từ $0.70$ về phía $0.50$!).`,
        formulas: [
          {
            label: 'Định nghĩa MLE và MAP từ Định lý Bayes',
            latex: String.raw`\hat{p}_{\text{MLE}} = \arg\max_p P(D \mid p), \qquad \hat{p}_{\text{MAP}} = \arg\max_p P(D \mid p)\, P(p)`,
            meaning: String.raw`MLE thực chất chỉ là trường hợp đặc biệt của MAP khi tiên nghiệm $P(p)$ là phân phối đều (Uniform)!`,
          },
        ],
        examSummary: String.raw`Ghi nhớ câu cửa miệng: **Hậu nghiệm $\propto$ Likelihood $\times$ Tiên nghiệm**. MLE chỉ nhìn dữ liệu ($\frac{h}{N}$); MAP kết hợp thêm tri thức tiên nghiệm nên ổn định hơn hẳn khi $N$ nhỏ!`,
      },
      {
        id: 'fe-map-t2',
        title: '2. Phân phối Beta(α, β), Chứng minh Công thức MAP & Đừng nhầm 3 Con số!',
        intuition: String.raw`Vì xác suất $p$ nằm trong đoạn $[0, 1]$, ta cần một phân phối xác suất sống gọn trong $[0, 1]$ để làm Tiên nghiệm — đó là **phân phối $\text{Beta}(\alpha, \beta)$**! Điều kỳ diệu nhất của $\text{Beta}(\alpha, \beta)$ là nó có **hình dạng toán học giống hệt Likelihood $p^h(1-p)^t$**: khi nhân vào nhau ta chỉ cần **cộng thẳng số lần Ngửa $h$ vào $\alpha$, và cộng thẳng số lần Sấp $t$ vào $\beta$**! Tính chất "nhân xong vẫn ra cùng họ phân phối" đó gọi là **Tiên nghiệm liên hợp (Conjugate Prior)**.`,
        content: String.raw`### Đọc hiểu tham số $(\alpha, \beta)$ của $\text{Beta}(\alpha, \beta)$ trong 5 giây
Mật độ của $\text{Beta}(\alpha, \beta)$ có dạng: $P(p) \propto p^{\alpha - 1}(1 - p)^{\beta - 1}$.
Hãy nhớ mẹo **"số lần tung ảo (pseudo-counts)"**:
- **$\text{Beta}(1, 1)$:** $p^0(1-p)^0 = 1$ (đường thẳng nằm ngang = **Uniform prior**, không biết gì trước $\implies$ MAP = MLE!).
- **$\text{Beta}(2, 2)$ hoặc $\text{Beta}(5, 5)$:** $\alpha = \beta > 1$ $\implies$ hình quả chuông đối xứng đỉnh tại $0.5$ (tin đồng xu cân bằng; số càng lớn niềm tin càng "cứng đầu"!).
- **$\text{Beta}(2, 5)$:** $\beta > \alpha \implies$ tin trước đồng xu thiên về mặt Sấp!

### Chứng minh từng bước ra 2 công thức (Hay bắt làm ở ý a, b, c!)
1. **Nhân Likelihood với Beta Prior để ra Hậu nghiệm:**
   $$P(p \mid D) \propto \underbrace{p^h (1-p)^t}_{\text{Likelihood}} \cdot \underbrace{p^{\alpha - 1}(1-p)^{\beta - 1}}_{\text{Beta}(\alpha, \beta)} = p^{(h + \alpha) - 1}(1 - p)^{(t + \beta) - 1}$$
   $\implies$ Hậu nghiệm chính là **$\mathbf{p \mid D \sim \text{Beta}(\alpha + h,\; \beta + t)}$**!
2. **Tìm đỉnh (Mode = $\hat{p}_{\text{MAP}}$) bằng đạo hàm:**
   Lấy $\ln$ để tách lũy thừa xuống thành phép cộng:
   $$\ln P(p \mid D) = (h + \alpha - 1)\ln p + (t + \beta - 1)\ln(1 - p) + \text{const}$$
   Đạo hàm theo $p$ (nhớ $(\ln p)' = \frac{1}{p}$ và $(\ln(1-p))' = \frac{-1}{1-p}$) rồi cho bằng $0$:
   $$\frac{h + \alpha - 1}{p} - \frac{t + \beta - 1}{1 - p} = 0 \iff (h + \alpha - 1)(1 - p) = (t + \beta - 1)p$$
   Chuyển vế gom $p$ lại:
   $$\mathbf{\hat{p}_{\text{MAP}} = \frac{h + \alpha - 1}{(h + \alpha - 1) + (t + \beta - 1)} = \frac{h + \alpha - 1}{h + t + \alpha + \beta - 2}}$$
   *(Lưu ý điều kiện: công thức đỉnh nội bộ này hợp lệ khi $\alpha + h > 1$ và $\beta + t > 1$; nếu không, đỉnh rơi ra biên $0$ hoặc $1$!)*

### PHÂN BIỆT 3 CON SỐ CỰC DỄ NHẦM TRONG PHÒNG THI
| Đại lượng | Công thức | Cách nhớ cực nhanh |
| :--- | :---: | :--- |
| **1. $\hat{p}_{\text{MLE}}$** | $\dfrac{h}{h + t}$ | Chỉ đếm dữ liệu thật, không cộng gì thêm |
| **2. $\hat{p}_{\text{MAP}}$** *(Mode)* | $\dfrac{h + \alpha - 1}{h + t + \alpha + \beta - 2}$ | Cộng thêm $(\alpha - 1)$ Ngửa ảo và $(\beta - 1)$ Sấp ảo |
| **3. $\mathbb{E}[p \mid D]$** *(Posterior Mean / Dự đoán lần tung tiếp theo)* | $\dfrac{h + \alpha}{h + t + \alpha + \beta}$ | Cộng nguyên $\alpha$ Ngửa và $\beta$ Sấp (**không trừ $1$, không trừ $2$!**) |`,
        miniExample: String.raw`Tung $10$ lần được $h=7, t=3$ với tiên nghiệm $\text{Beta}(2, 2) \implies$ hậu nghiệm là $\text{Beta}(2+7,\; 2+3) = \text{Beta}(9, 5)$:
- $\hat{p}_{\text{MLE}} = \frac{7}{10} = 0.700$
- $\hat{p}_{\text{MAP}} = \frac{9 - 1}{9 + 5 - 2} = \frac{8}{12} \approx 0.667$ (trừ $1$ ở tử, trừ $2$ ở mẫu!)
- $\mathbb{E}[p \mid D] = P(X_{11} = H \mid D) = \frac{9}{9 + 5} = \frac{9}{14} \approx 0.643$ (không trừ!).`,
        formulas: [
          {
            label: 'Bộ 3 công thức Tung Đồng Xu Bernoulli–Beta',
            latex: String.raw`\hat{p}_{\text{MLE}} = \frac{h}{h + t}, \qquad \hat{p}_{\text{MAP}} = \frac{h + \alpha - 1}{h + t + \alpha + \beta - 2}, \qquad \mathbb{E}[p \mid D] = \frac{h + \alpha}{h + t + \alpha + \beta}`,
            meaning: String.raw`Hậu nghiệm luôn là $p \mid D \sim \text{Beta}(\alpha + h,\; \beta + t)$.`,
          },
        ],
        examSummary: String.raw`Cách viết chứng minh ăn trọn điểm: (1) Viết $P(p\mid D) \propto p^{h+\alpha-1}(1-p)^{t+\beta-1}$; (2) Lấy $\ln$ và đạo hàm theo $p$ cho bằng $0$; (3) Kiểm tra đạo hàm bậc 2 âm ($< 0$) để khẳng định cực đại!`,
      },
      {
        id: 'fe-map-t3',
        title: '3. Cập nhật Tuần tự, Khi N lớn & Liên hệ Prior với Regularization',
        intuition: String.raw`Ba quy luật thực tế cực kỳ hay được hỏi ở ý cuối d):
1. **Học tuần tự (Online):** Hôm nay tung 5 lần xong bạn cất phân phối hậu nghiệm $\text{Beta}(\alpha_1, \beta_1)$ vào túi; ngày mai tung tiếp 10 lần, bạn chỉ việc lấy $\text{Beta}(\alpha_1, \beta_1)$ làm tiên nghiệm mới và cộng tiếp $(h_2, t_2)$ — kết quả **y hệt** tung 15 lần một lúc!
2. **Dữ liệu càng nhiều, định kiến ban đầu càng mờ dần:** Dù ban đầu bạn có thiên vị đồng xu đến mấy ($\alpha=2, \beta=5$), nếu tung $10{,}000$ lần mà ra $7{,}000$ Ngửa thì $\frac{7000 + 1}{10000 + 5} \approx 0.700 \approx \hat{p}_{\text{MLE}}$!
3. **Prior chính là Regularization (phạt chống overfit):** Trong Hồi quy tuyến tính, tin trước rằng trọng số $w$ nhỏ quanh $0$ ($w \sim \mathcal{N}(0, \tau^2 I)$) khi lấy $-\ln P(w\mid D)$ sẽ tự sinh ra đúng số hạng phạt **L2 (Ridge Regression)** $\lambda \|w\|_2^2$ với $\lambda = \frac{\sigma^2}{\tau^2}$!`,
        content: String.raw`### Tóm tắt 4 tình huống biến thiên hay hỏi trong đề tự luận
| Tình huống | Điều gì xảy ra với $\hat{p}_{\text{MAP}}$? |
| :--- | :--- |
| **Tiên nghiệm $\text{Beta}(1, 1)$** (Uniform) | $\hat{p}_{\text{MAP}} = \frac{h+0}{N+0} = \hat{p}_{\text{MLE}}$ (MAP trùng hệt MLE) |
| **Cỡ mẫu rất nhỏ** (vd $h=3, t=0$) | MLE cực đoan ($= 1$), còn MAP kéo về phía tiên nghiệm (tránh xác suất $0$ tuyệt đối) |
| **Cỡ mẫu cực lớn** ($N \to \infty$) | Các hằng số $\alpha, \beta$ trở nên nhỏ bé so với $N \implies \hat{p}_{\text{MAP}} \to \hat{p}_{\text{MLE}}$ |
| **Cập nhật 2 đợt** $(h_1, t_1)$ rồi $(h_2, t_2)$ | $\text{Beta}(\alpha, \beta) \xrightarrow{D_1} \text{Beta}(\alpha+h_1, \beta+t_1) \xrightarrow{D_2} \text{Beta}(\alpha+h_1+h_2, \beta+t_1+t_2)$ |

### Mở rộng: Bài toán Chọn đồng xu rời rạc (MAP vs Bayes Optimal)
Đôi khi đề không cho $p$ liên tục mà cho 2–3 đồng xu cụ thể trong hộp (vd đồng xu thật $C_1: p_1=0.5$ và đồng xu bịp $C_2: p_2=0.8$) kèm xác suất chọn trước $P(C_1), P(C_2)$:
- **MLE** chỉ so sánh $P(D \mid C_1)$ vs $P(D \mid C_2)$ (bỏ qua $P(C_i)$).
- **MAP** so sánh $P(D \mid C_1)P(C_1)$ vs $P(D \mid C_2)P(C_2)$ (nếu $C_1$ phổ biến hơn nhiều trong hộp, MAP có thể chọn $C_1$ dù MLE chọn $C_2$!).
- **Bayes Optimal Predictor** cho lần tung tiếp theo: không vứt bỏ đồng xu nào mà lấy trung bình có trọng số hậu nghiệm:
  $$P(H_{\text{next}} \mid D) = \sum_{i} P(H_{\text{next}} \mid C_i)\, P(C_i \mid D)$$`,
        examSummary: String.raw`Nhớ 3 điểm cộng điểm tự luận: (1) Hậu nghiệm hôm nay = Tiên nghiệm ngày mai; (2) $N \to \infty \implies \text{MAP} \to \text{MLE}$; (3) Gaussian prior $\leftrightarrow$ L2/Ridge ($\lambda = \sigma^2/\tau^2$), Laplace prior $\leftrightarrow$ L1/Lasso.`,
      },
    ],
    theoryQA: [
      {
        id: 'fe-map-qa1',
        tag: 'Hay ra ý a)',
        question: String.raw`Phát biểu Định lý Bayes trong ước lượng tham số và **so sánh MLE với MAP**. Khi nào MAP suy biến thành MLE và điều gì xảy ra khi kích thước dữ liệu $N \to \infty$?`,
        modelAnswer: String.raw`- **Định lý Bayes cho tham số $\theta$:** $P(\theta \mid D) = \dfrac{P(D \mid \theta)\, P(\theta)}{P(D)} \propto P(D \mid \theta)\, P(\theta)$.
- **MLE:** $\hat{\theta}_{\text{MLE}} = \arg\max_\theta P(D \mid \theta)$ — chỉ dựa vào dữ liệu quan sát, dễ bị overfit / cực đoan khi dữ liệu ít.
- **MAP:** $\hat{\theta}_{\text{MAP}} = \arg\max_\theta P(D \mid \theta)\, P(\theta)$ — kết hợp dữ liệu với tri thức tiên nghiệm $P(\theta)$, ổn định hơn khi dữ liệu ít hoặc nhiễu.
- **Hai trường hợp đặc biệt:**
  1. Khi tiên nghiệm là **phân phối đều (Uniform prior)** ($P(\theta) = \text{const}$, ví dụ $\text{Beta}(1, 1)$), MAP **trùng hệt MLE**.
  2. Khi **$N \to \infty$**, độ đóng góp của Likelihood tăng tỉ lệ theo $N$ và áp đảo Prior cố định $\implies \hat{\theta}_{\text{MAP}} \to \hat{\theta}_{\text{MLE}}$.`,
      },
      {
        id: 'fe-map-qa2',
        tag: 'Hay ra ý b)',
        question: String.raw`Thế nào là **Phân phối tiên nghiệm liên hợp (Conjugate Prior)**? Trong bài toán tung đồng xu Bernoulli/Binomial, tại sao chọn **$\text{Beta}(\alpha, \beta)$** và ý nghĩa trực quan của hai tham số $\alpha, \beta$ là gì?`,
        modelAnswer: String.raw`- **Định nghĩa Conjugate Prior:** Là phân phối tiên nghiệm $P(\theta)$ sao cho sau khi nhân với hàm Likelihood $P(D \mid \theta)$, phân phối hậu nghiệm $P(\theta \mid D)$ vẫn thuộc **cùng họ phân phối** với tiên nghiệm — giúp tính hậu nghiệm và cập nhật tuần tự hoàn toàn bằng công thức đóng mà không cần tính tích phân chuẩn hóa phức tạp.
- **Trong bài tung đồng xu:** Likelihood $p^h(1-p)^t$ có cùng dạng tích lũy thừa với $\text{Beta}(\alpha, \beta) \propto p^{\alpha-1}(1-p)^{\beta-1}$, nên hậu nghiệm là $\text{Beta}(\alpha + h,\; \beta + t)$.
- **Ý nghĩa trực quan của $(\alpha, \beta)$:** Đóng vai trò **số lần tung giả định trước (pseudo-counts)**: $(\alpha - 1)$ lần Ngửa ảo và $(\beta - 1)$ lần Sấp ảo (khi tính MAP). Tổng $\alpha + \beta$ càng lớn thì niềm tin tiên nghiệm càng mạnh (càng khó bị kéo lệch bởi ít dữ liệu).`,
      },
      {
        id: 'fe-map-qa3',
        tag: 'So sánh',
        question: String.raw`Phân biệt 3 đại lượng trong bài toán tung đồng xu Beta–Binomial: **$\hat{p}_{\text{MLE}}$**, **$\hat{p}_{\text{MAP}}$** và **Kỳ vọng hậu nghiệm $\mathbb{E}[p \mid D]$** (Posterior Predictive). Khi nào công thức nội bộ của $\hat{p}_{\text{MAP}}$ không dùng được?`,
        modelAnswer: String.raw`- **$\hat{p}_{\text{MLE}} = \dfrac{h}{h+t}$:** Tỉ lệ thực nghiệm thuần túy từ dữ liệu.
- **$\hat{p}_{\text{MAP}} = \dfrac{h + \alpha - 1}{h + t + \alpha + \beta - 2}$:** Là **mode (đỉnh mật độ)** của hậu nghiệm $\text{Beta}(\alpha+h, \beta+t)$, cho ước lượng điểm có mật độ hậu nghiệm cao nhất.
- **$\mathbb{E}[p \mid D] = \dfrac{h + \alpha}{h + t + \alpha + \beta}$:** Là **trung bình toàn phân phối hậu nghiệm**, đồng thời chính là xác suất dự đoán lần tung kế tiếp ra mặt Ngửa $P(X_{N+1} = H \mid D) = \int_0^1 p\, P(p \mid D)\, dp$ (tính đến toàn bộ độ bất định của $p$).
- **Điều kiện áp dụng MAP nội bộ:** Công thức $\frac{h+\alpha-1}{h+t+\alpha+\beta-2}$ chỉ đúng khi $\alpha + h > 1$ và $\beta + t > 1$ (trong slide ghi $\alpha > 1, \beta > 1$); nếu $\alpha + h \le 1$ hoặc $\beta + t \le 1$ thì mật độ tiến ra cực đại tại **biên $p = 0$ hoặc $p = 1$**!`,
      },
      {
        id: 'fe-map-qa4',
        tag: 'Chứng minh',
        question: String.raw`Giải thích mối liên hệ giữa **Prior trong ước lượng MAP** và **Regularization trong Machine Learning** (chứng minh ngắn gọn cho Ridge Regression với Gaussian prior).`,
        modelAnswer: String.raw`- Trong MAP: $\hat{w}_{\text{MAP}} = \arg\max_w \big[\ln P(D \mid w) + \ln P(w)\big] = \arg\min_w \big[-\ln P(D \mid w) - \ln P(w)\big]$.
- Số hạng $-\ln P(D \mid w)$ đóng vai trò **hàm mất mát dữ liệu (data loss)**, còn $-\ln P(w)$ đóng vai trò **số hạng phạt chính quy hóa (regularization penalty)**!
- **Chứng minh cho Hồi quy tuyến tính với nhiễu $\epsilon \sim \mathcal{N}(0, \sigma^2)$ và tiên nghiệm $w \sim \mathcal{N}(0, \tau^2 I)$:**
  $$-\ln P(w \mid D) = \frac{1}{2\sigma^2}\sum_{i=1}^N (y_i - w^T x_i)^2 + \frac{1}{2\tau^2}\|w\|_2^2 + \text{const}$$
  Nhân hai vế với $2\sigma^2$ thu được đúng hàm mất mát **Ridge Regression (L2)**: $\sum_{i=1}^N (y_i - w^T x_i)^2 + \lambda \|w\|_2^2$ với $\lambda = \frac{\sigma^2}{\tau^2}$! *(Tương tự: Laplace prior $\leftrightarrow$ L1 / Lasso; $\tau^2 \to \infty \implies \lambda \to 0$, MAP về OLS/MLE).*`,
      },
      {
        id: 'fe-map-qa5',
        tag: 'Hay ra ý b)',
        question: String.raw`Trình bày ưu điểm **cập nhật tuần tự (Sequential / Online Learning)** của Học Bayes và giải thích sự khác biệt giữa **MAP Classifier** với **Bayes Optimal Classifier** trên tập giả thuyết rời rạc.`,
        modelAnswer: String.raw`- **Cập nhật tuần tự:** Nhờ định lý Bayes, khi dữ liệu mới $D_2$ xuất hiện sau $D_1$, ta chỉ cần dùng hậu nghiệm $P(\theta \mid D_1)$ làm tiên nghiệm mới cho $D_2$ mà không cần lưu hay duyệt lại $D_1$, kết quả $P(\theta \mid D_1, D_2)$ vẫn hoàn toàn trùng khớp với học gộp một lần.
- **MAP vs Bayes Optimal Classifier:**
  - **MAP** chỉ chọn **duy nhất 1 giả thuyết** $h_{\text{MAP}} = \arg\max_h P(h \mid D)$ rồi dùng nó dự đoán $\implies$ bỏ qua các giả thuyết có hậu nghiệm cao thứ hai, thứ ba.
  - **Bayes Optimal** kết hợp dự đoán của **tất cả các giả thuyết** theo trọng số hậu nghiệm: $\arg\max_c \sum_{h\in H} P(c \mid h)\, P(h \mid D)$, đạt tỷ lệ sai số kỳ vọng nhỏ nhất về mặt lý thuyết!`,
      },
    ],
    subTypes: [
      {
        id: 'fe-map-st0',
        code: 'Dạng 3.0',
        title: 'Chuẩn đề thi kết hợp: Ý a, b Lý thuyết Bayes/MAP → Ý c, d Tung Đồng Xu',
        description:
          'Dạng cực sát cấu trúc đề thi tự luận thầy báo: a, b hỏi lý thuyết MLE vs MAP & Conjugate Prior Beta, c, d tính trực tiếp trên bài toán tung đồng xu.',
        methodSteps: [
          String.raw`Ý a), b): Viết chuẩn công thức Bayes, định nghĩa MLE/MAP, tính liên hợp Beta–Binomial và liên hệ Regularization.`,
          String.raw`Ý c), d): Tính lần lượt $\hat{p}_{\text{MLE}} = \frac{h}{N}$, hậu nghiệm $\text{Beta}(\alpha+h, \beta+t)$, $\hat{p}_{\text{MAP}}$ và $\mathbb{E}[p \mid D]$ rồi so sánh thứ tự 3 giá trị.`,
        ],
        exercises: [
          {
            id: 'fe-map-ex4',
            code: 'MAP-04',
            title: 'Đề chuẩn 4 ý (a, b Lý thuyết MLE/MAP & Beta Prior → c, d Bài toán Tung Đồng Xu)',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Ý a,b Lý thuyết', 'Coin Flip', 'Conjugate Prior', 'MLE vs MAP'],
            statement: String.raw`Xét bài toán ước lượng xác suất ra mặt Ngửa $p \in (0, 1)$ của một đồng xu theo khung Học Bayes.
Trong các ý tính toán c) và d): ta tung đồng xu $N = 6$ lần độc lập và thu được **$h = 5$ mặt Ngửa (H)** và **$t = 1$ mặt Sấp (T)**, với phân phối tiên nghiệm cân bằng $p \sim \text{Beta}(\alpha = 4,\; \beta = 4)$.`,
            parts: [
              {
                id: 'fe-map-ex4-a',
                label: 'a)',
                kind: 'theory',
                prompt: String.raw`Phát biểu Định lý Bayes và trình bày sự khác biệt bản chất giữa **MLE** và **MAP**. Chỉ ra điều kiện để MAP suy biến thành MLE và hành vi tiệm cận giữa hai ước lượng khi số lần tung $N \to \infty$.`,
                checkType: 'self_check',
                hint: String.raw`So sánh công thức $\arg\max P(D|p)$ vs $\arg\max P(D|p)P(p)$, xét Uniform prior và giới hạn $N \to \infty$.`,
                solution: String.raw`- **Định lý Bayes:** $P(p \mid D) = \dfrac{P(D \mid p)\, P(p)}{P(D)} \propto P(D \mid p)\, P(p)$.
- **MLE ($\hat{p}_{\text{MLE}} = \arg\max_p P(D \mid p)$):** Chỉ dựa vào dữ liệu quan sát, không dùng kiến thức tiên nghiệm; dễ cho ước lượng cực đoan (overfit) khi $N$ nhỏ.
- **MAP ($\hat{p}_{\text{MAP}} = \arg\max_p P(D \mid p)\, P(p)$):** Kết hợp cả dữ liệu và tiên nghiệm $P(p)$ giúp ổn định ước lượng khi $N$ nhỏ hoặc nhiễu.
- **Hai mối liên hệ quan trọng:**
  1. Khi $P(p)$ là **phân phối đều (Uniform prior)** ($\text{Beta}(1,1)$), $P(p) = \text{const} \implies \hat{p}_{\text{MAP}} \equiv \hat{p}_{\text{MLE}}$.
  2. Khi $N \to \infty$, dữ liệu (Likelihood) áp đảo Prior hữu hạn nên $\hat{p}_{\text{MAP}} \to \hat{p}_{\text{MLE}}$.`,
              },
              {
                id: 'fe-map-ex4-b',
                label: 'b)',
                kind: 'theory',
                prompt: String.raw`Giải thích khái niệm **Phân phối tiên nghiệm liên hợp (Conjugate Prior)** cho mô hình Bernoulli/Binomial. Nêu ý nghĩa trực quan của cặp tham số $(\alpha, \beta)$ và vai trò của Prior giống như **Regularization** trong học máy.`,
                checkType: 'self_check',
                hint: String.raw`Liên hợp nghĩa là Posterior cùng họ Beta với Prior; $(\alpha-1, \beta-1)$ là số Ngửa/Sấp ảo; $-\ln P(\theta)$ tương đương số hạng phạt chính quy hóa.`,
                solution: String.raw`- **Tiên nghiệm liên hợp (Conjugate Prior):** Khi Likelihood là Bernoulli/Binomial $\propto p^h(1-p)^t$ và chọn Prior $p \sim \text{Beta}(\alpha, \beta) \propto p^{\alpha-1}(1-p)^{\beta-1}$, phân phối hậu nghiệm $P(p \mid D) \propto p^{(h+\alpha)-1}(1-p)^{(t+\beta)-1}$ **vẫn thuộc họ Beta** ($\text{Beta}(\alpha+h, \beta+t)$), giúp tính toán và cập nhật trực tuyến đơn giản.
- **Ý nghĩa $(\alpha, \beta)$:** Tương đương các quan sát giả định trước (*pseudo-counts*): trong công thức MAP, $\alpha - 1$ là số mặt Ngửa ảo và $\beta - 1$ là số mặt Sấp ảo. Ví dụ $\text{Beta}(4, 4)$ thể hiện niềm tin ban đầu khá mạnh rằng đồng xu cân bằng ($3$ Ngửa ảo, $3$ Sấp ảo).
- **Liên hệ Regularization:** Tối đa hóa $\ln P(D \mid \theta) + \ln P(\theta)$ tương đương tối thiểu hóa $-\ln P(D \mid \theta) - \ln P(\theta)$, trong đó $-\ln P(\theta)$ chính là thành phần phạt chống overfitting (tương tự L2 penalty từ Gaussian prior).`,
              },
              {
                id: 'fe-map-ex4-c',
                label: 'c)',
                kind: 'calculation',
                prompt: String.raw`Với dữ liệu $h = 5$ Ngửa, $t = 1$ Sấp và tiên nghiệm $\text{Beta}(4, 4)$, tính $\hat{p}_{\text{MLE}}$, xác định phân phối hậu nghiệm $P(p \mid D)$ và tính $\hat{p}_{\text{MAP}}$.`,
                checkType: 'number',
                expectedValue: 0.6667,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị p_MAP (vd: 0.6667 hoặc 2/3)',
                hint: String.raw`Hậu nghiệm là $\text{Beta}(4+5, 4+1) = \text{Beta}(9, 5)$; $\hat{p}_{\text{MAP}} = \frac{9-1}{9+5-2}$.`,
                solution: String.raw`1. **Ước lượng MLE:**
$$\hat{p}_{\text{MLE}} = \frac{h}{h + t} = \frac{5}{6} \approx \mathbf{0.8333}$$

2. **Phân phối hậu nghiệm:**
$$p \mid D \sim \text{Beta}(\alpha + h,\; \beta + t) = \text{Beta}(4 + 5,\; 4 + 1) = \mathbf{\text{Beta}(9, 5)}$$

3. **Ước lượng MAP (vì $\alpha, \beta > 1$):**
$$\hat{p}_{\text{MAP}} = \frac{h + \alpha - 1}{h + t + \alpha + \beta - 2} = \frac{5 + 4 - 1}{6 + 4 + 4 - 2} = \frac{8}{12} = \frac{2}{3} \approx \mathbf{0.6667}$$`,
              },
              {
                id: 'fe-map-ex4-d',
                label: 'd)',
                kind: 'calculation',
                prompt: String.raw`Tính xác suất dự đoán lần tung thứ 7 ra mặt Ngửa theo kỳ vọng hậu nghiệm $\mathbb{E}[p \mid D]$ và giải thích vì sao ta có thứ tự $\mathbb{E}[p \mid D] < \hat{p}_{\text{MAP}} < \hat{p}_{\text{MLE}}$.`,
                checkType: 'number',
                expectedValue: 0.6429,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập kỳ vọng hậu nghiệm E[p | D] (vd: 0.6429 hoặc 9/14)',
                hint: String.raw`Kỳ vọng của $\text{Beta}(9, 5)$ là $\frac{9}{9+5}$.`,
                solution: String.raw`1. **Kỳ vọng hậu nghiệm (Posterior Predictive cho lần tung thứ 7):**
$$P(X_7 = H \mid D) = \mathbb{E}[p \mid D] = \frac{\alpha + h}{\alpha + \beta + h + t} = \frac{9}{9 + 5} = \frac{9}{14} \approx \mathbf{0.6429}$$

2. **Giải thích thứ tự $0.6429 < 0.6667 < 0.8333$:**
- $\hat{p}_{\text{MLE}} = 0.8333$ tin hoàn toàn vào 6 lần tung nhỏ, bị kéo sát về $1$.
- $\hat{p}_{\text{MAP}} = 0.6667$ kết hợp $3$ Ngửa ảo và $3$ Sấp ảo từ $\text{Beta}(4,4)$ nên kéo ước lượng mạnh về phía $0.5$.
- $\mathbb{E}[p \mid D] = 0.6429$ lấy trung bình toàn phân phối $\text{Beta}(9, 5)$ (bị lệch trái vì đuôi kéo dài về phía $0$), tương đương thêm $4$ Ngửa ảo và $4$ Sấp ảo, nên kéo về $0.5$ nhiều hơn cả MAP!`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-map-st1',
        code: 'Dạng 3.1',
        title: 'Chứng minh & Tính toán MLE, MAP, Posterior Mean (Bernoulli–Beta)',
        description:
          'Dạng bài chuẩn nhất từ Slide & HW: chứng minh công thức MLE và MAP từ đạo hàm, chứng minh tính liên hợp Beta-Binomial và so sánh 3 ước lượng.',
        methodSteps: [
          String.raw`Viết $P(D \mid p) \propto p^h (1-p)^t$, lấy log và giải $\frac{d\ell}{dp} = 0$ để tìm $\hat{p}_{\text{MLE}}$.`,
          String.raw`Nhân Likelihood với Prior $p^{\alpha-1}(1-p)^{\beta-1}$ để chứng minh hậu nghiệm $\text{Beta}(\alpha+h, \beta+t)$.`,
          String.raw`Đạo hàm $\ln P(p \mid D)$ giải ra $\hat{p}_{\text{MAP}}$, rồi tính $\mathbb{E}[p \mid D] = \frac{\alpha+h}{\alpha+\beta+h+t}$ và bình luận sự khác biệt.`,
        ],
        exercises: [
          {
            id: 'fe-map-ex1',
            code: 'MAP-01',
            title: 'Bài toán Tung Đồng Xu chuẩn: Chứng minh & So sánh MLE, MAP, Posterior Mean',
            difficulty: 'medium',
            estimatedMinutes: 15,
            tags: ['Coin Flip', 'Bernoulli-Beta', 'MLE', 'MAP', 'Posterior Predictive'],
            statement: String.raw`Một đồng xu có xác suất ra mặt Ngửa chưa biết là $p \in (0, 1)$. Ta thực hiện tung đồng xu $N = 10$ lần độc lập và thu được dữ liệu $D$ gồm **$h = 8$ mặt Ngửa (H)** và **$t = 2$ mặt Sấp (T)**.

Giả sử trước khi thí nghiệm, ta đặt phân phối tiên nghiệm liên hợp $p \sim \text{Beta}(\alpha = 3,\; \beta = 3)$ (phản ánh niềm tin ban đầu rằng đồng xu có xu hướng cân bằng quanh $0.5$).`,
            parts: [
              {
                id: 'fe-map-ex1-a',
                label: 'a)',
                prompt: String.raw`Viết hàm likelihood $P(D \mid p)$, lập hàm log-likelihood $\ell(p)$ và dùng đạo hàm chứng minh công thức $\hat{p}_{\text{MLE}}$, sau đó tính $\hat{p}_{\text{MLE}}$ cho dữ liệu $D$.`,
                checkType: 'number',
                expectedValue: 0.8,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị p_MLE (vd: 0.8)',
                hint: String.raw`Viết $\ell(p) = h\ln p + t\ln(1-p) + \text{const}$, giải $\ell'(p) = 0$ và kiểm tra $\ell''(p) < 0$.`,
                solution: String.raw`1. **Hàm Likelihood & Log-Likelihood:**
$$P(D \mid p) \propto p^h(1 - p)^t \implies \ell(p) = \ln P(D \mid p) = h\ln p + t\ln(1 - p) + \text{const}$$

2. **Giải phương trình đạo hàm bậc 1:**
$$\frac{d\ell}{dp} = \frac{h}{p} - \frac{t}{1 - p} = 0 \iff h(1 - p) = t p \iff p(h + t) = h \implies \hat{p}_{\text{MLE}} = \frac{h}{h + t}$$

3. **Kiểm tra đạo hàm bậc 2 (đảm bảo cực đại):**
$$\frac{d^2\ell}{dp^2} = -\frac{h}{p^2} - \frac{t}{(1-p)^2} < 0 \quad \forall p \in (0, 1)$$

4. **Thay số ($h = 8, t = 2$):**
$$\hat{p}_{\text{MLE}} = \frac{8}{8 + 2} = \mathbf{0.80}$$`,
              },
              {
                id: 'fe-map-ex1-b',
                label: 'b)',
                prompt: String.raw`Áp dụng Định lý Bayes để chứng minh phân phối hậu nghiệm $P(p \mid D)$ vẫn là phân phối Beta (tính chất liên hợp) và xác định cặp tham số $(\alpha', \beta')$ cụ thể.`,
                checkType: 'self_check',
                hint: String.raw`Nhân $P(D \mid p) \propto p^h(1-p)^t$ với $P(p) \propto p^{\alpha-1}(1-p)^{\beta-1}$ rồi gom số mũ.`,
                solution: String.raw`Theo Định lý Bayes, bỏ qua mẫu số $P(D)$ không phụ thuộc vào $p$:
$$\begin{aligned}
P(p \mid D) &\propto P(D \mid p)\, P(p) \\
&\propto \Big[p^h (1 - p)^t\Big] \cdot \Big[p^{\alpha - 1}(1 - p)^{\beta - 1}\Big] \\
&= p^{(h + \alpha) - 1} (1 - p)^{(t + \beta) - 1}
\end{aligned}$$

Biểu thức trên có đúng dạng hạt nhân mật độ của phân phối $\text{Beta}(\alpha', \beta')$ với:
$$\alpha' = \alpha + h = 3 + 8 = \mathbf{11}, \qquad \beta' = \beta + t = 3 + 2 = \mathbf{5}$$

Vậy phân phối hậu nghiệm là: $\mathbf{p \mid D \sim \text{Beta}(11, 5)}$.`,
              },
              {
                id: 'fe-map-ex1-c',
                label: 'c)',
                prompt: String.raw`Lấy đạo hàm log-posterior $\ln P(p \mid D)$ để chứng minh công thức $\hat{p}_{\text{MAP}}$ và tính giá trị $\hat{p}_{\text{MAP}}$ cho bài toán này.`,
                checkType: 'number',
                expectedValue: 0.7143,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị p_MAP (vd: 0.7143 hoặc 10/14)',
                hint: String.raw`$\ln P(p \mid D) = (h+\alpha-1)\ln p + (t+\beta-1)\ln(1-p) + \text{const}$; lấy đạo hàm theo $p$ cho bằng $0$.`,
                solution: String.raw`1. **Lập log-posterior:**
$$\ln P(p \mid D) = (h + \alpha - 1)\ln p + (t + \beta - 1)\ln(1 - p) + \text{const}$$

2. **Đạo hàm theo $p$ và cho bằng $0$** (với $\alpha + h > 1, \beta + t > 1$):
$$\frac{d}{dp}\ln P(p \mid D) = \frac{h + \alpha - 1}{p} - \frac{t + \beta - 1}{1 - p} = 0$$
$$\implies \hat{p}_{\text{MAP}} = \frac{h + \alpha - 1}{h + t + \alpha + \beta - 2}$$
(Đạo hàm bậc 2 âm nên đây là cực đại toàn cục trên $(0,1)$).

3. **Thay số ($h = 8, t = 2, \alpha = 3, \beta = 3$):**
$$\hat{p}_{\text{MAP}} = \frac{8 + 3 - 1}{8 + 2 + 3 + 3 - 2} = \frac{10}{14} = \frac{5}{7} \approx \mathbf{0.7143}$$`,
              },
              {
                id: 'fe-map-ex1-d',
                label: 'd)',
                prompt: String.raw`Tính kỳ vọng hậu nghiệm $\mathbb{E}[p \mid D]$ (cũng chính là xác suất dự đoán lần tung thứ 11 ra mặt Ngửa $P(X_{11} = H \mid D)$). So sánh và giải thích sự khác biệt giữa $\hat{p}_{\text{MLE}}$, $\hat{p}_{\text{MAP}}$ và $\mathbb{E}[p \mid D]$.`,
                checkType: 'number',
                expectedValue: 0.6875,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị E[p | D] (vd: 0.6875 hoặc 11/16)',
                hint: String.raw`Kỳ vọng của $\text{Beta}(\alpha', \beta')$ là $\frac{\alpha'}{\alpha' + \beta'}$.`,
                solution: String.raw`1. **Kỳ vọng hậu nghiệm & Xác suất dự đoán lần tung thứ 11:**
$$P(X_{11} = H \mid D) = \int_0^1 p\, P(p \mid D)\, dp = \mathbb{E}[p \mid D] = \frac{\alpha + h}{\alpha + \beta + h + t} = \frac{11}{11 + 5} = \frac{11}{16} = \mathbf{0.6875}$$

2. **So sánh 3 giá trị:** $\hat{p}_{\text{MLE}} = 0.8000 \;>\; \hat{p}_{\text{MAP}} = 0.7143 \;>\; \mathbb{E}[p \mid D] = 0.6875$.
- **$\hat{p}_{\text{MLE}} = 0.80$:** Hoàn toàn tin vào 10 lần tung quan sát được, không tính đến niềm tin tiên nghiệm $\text{Beta}(3, 3)$, dễ bị biến động mạnh khi cỡ mẫu nhỏ.
- **$\hat{p}_{\text{MAP}} = 0.7143$:** Là **đỉnh (mode)** của hậu nghiệm $\text{Beta}(11, 5)$; tương đương việc cộng thêm $(\alpha-1)=2$ lần Ngửa ảo và $(\beta-1)=2$ lần Sấp ảo, giúp **kéo ước lượng về gần $0.5$** (hiệu ứng co cụm / shrinkage).
- **$\mathbb{E}[p \mid D] = 0.6875$:** Là **trung bình toàn phân phối hậu nghiệm** (tích phân trên mọi giá trị $p$ khả dĩ thay vì chỉ chọn 1 điểm đỉnh). Vì $\text{Beta}(11, 5)$ lệch trái (đuôi kéo dài về phía $0$), trung bình nhỏ hơn mode và thể hiện sự thận trọng cao hơn nữa trước cỡ mẫu nhỏ.`,
              },
            ],
          },
        ],
      },
      {
        id: 'fe-map-st2',
        code: 'Dạng 3.2',
        title: 'Cập nhật Bayes Tuần tự, Ảnh hưởng Prior & Chọn Đồng Xu Rời Rạc',
        description:
          'Cập nhật hậu nghiệm qua nhiều đợt tung, phân tích các trường hợp biên/tiệm cận của Prior, và bài toán chọn đồng xu theo MLE vs MAP vs Bayes Optimal.',
        methodSteps: [
          String.raw`Với cập nhật tuần tự: hậu nghiệm Đợt 1 $\text{Beta}(\alpha_1, \beta_1)$ trở thành tiên nghiệm cho Đợt 2.`,
          String.raw`Với chọn đồng xu rời rạc: tính Likelihood $P(D \mid C_i) = \binom{N}{h} p_i^h (1-p_i)^t$, nhân với Prior $P(C_i)$ rồi chuẩn hóa.`,
          String.raw`Dự đoán Bayes Optimal lấy trung bình có trọng số theo hậu nghiệm: $\sum_i P(H_{\text{next}} \mid C_i) P(C_i \mid D)$.`,
        ],
        exercises: [
          {
            id: 'fe-map-ex2',
            code: 'MAP-02',
            title: 'Cập nhật Bayes Tuần tự Qua 2 Đợt Tung & Phân tích Tác động Prior',
            difficulty: 'medium',
            estimatedMinutes: 16,
            tags: ['Sequential Bayes', 'Beta Prior', 'Asymptotic Behavior'],
            statement: String.raw`Một chuyên gia nghi ngờ một đồng xu bị thiên lệch về mặt Sấp nên đặt phân phối tiên nghiệm $p \sim \text{Beta}(\alpha_0 = 2,\; \beta_0 = 5)$, với $p$ là xác suất ra mặt Ngửa.
- **Đợt tung 1 ($D_1$):** Tung 5 lần, thu được **4 Ngửa, 1 Sấp**.
- **Đợt tung 2 ($D_2$):** Tung tiếp 15 lần, thu được **9 Ngửa, 6 Sấp**.`,
            parts: [
              {
                id: 'fe-map-ex2-a',
                label: 'a)',
                prompt: String.raw`Tính kỳ vọng tiên nghiệm $\mathbb{E}[p]$ và mode tiên nghiệm $p_{\text{mode}}$ của $\text{Beta}(2, 5)$ để giải thích ý nghĩa trực quan của tiên nghiệm này.`,
                checkType: 'number',
                expectedValue: 0.2,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập mode tiên nghiệm p_mode (vd: 0.2)',
                hint: String.raw`Với $\text{Beta}(\alpha_0, \beta_0)$: $\mathbb{E}[p] = \frac{\alpha_0}{\alpha_0+\beta_0}$ và $\text{mode} = \frac{\alpha_0 - 1}{\alpha_0 + \beta_0 - 2}$.`,
                solution: String.raw`- **Kỳ vọng tiên nghiệm:**
  $$\mathbb{E}[p] = \frac{\alpha_0}{\alpha_0 + \beta_0} = \frac{2}{2 + 5} = \frac{2}{7} \approx \mathbf{0.2857}$$
- **Mode tiên nghiệm (đỉnh mật độ):**
  $$p_{\text{mode}} = \frac{\alpha_0 - 1}{\alpha_0 + \beta_0 - 2} = \frac{2 - 1}{2 + 5 - 2} = \frac{1}{5} = \mathbf{0.20}$$

**Ý nghĩa:** Tiên nghiệm $\text{Beta}(2, 5)$ tương đương với việc đã từng quan sát trước $(\alpha_0-1) = 1$ mặt Ngửa và $(\beta_0-1) = 4$ mặt Sấp — thể hiện niềm tin ban đầu khá rõ rằng đồng xu nghiêng về mặt Sấp ($p \approx 0.2 \text{–} 0.29$).`,
              },
              {
                id: 'fe-map-ex2-b',
                label: 'b)',
                prompt: String.raw`Sau Đợt 1 ($D_1$: 4 Ngửa, 1 Sấp), xác định phân phối hậu nghiệm $P(p \mid D_1)$ và tính $\hat{p}_{\text{MLE}}^{(1)}$ cùng $\hat{p}_{\text{MAP}}^{(1)}$.`,
                checkType: 'number',
                expectedValue: 0.5,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị p_MAP sau Đợt 1 (vd: 0.5)',
                hint: String.raw`$\alpha_1 = \alpha_0 + 4,\; \beta_1 = \beta_0 + 1$.`,
                solution: String.raw`- **Phân phối hậu nghiệm sau Đợt 1:**
  $$p \mid D_1 \sim \text{Beta}(2 + 4,\; 5 + 1) = \mathbf{\text{Beta}(6, 6)}$$
- **Ước lượng MLE sau Đợt 1:**
  $$\hat{p}_{\text{MLE}}^{(1)} = \frac{4}{5} = \mathbf{0.80}$$
- **Ước lượng MAP sau Đợt 1:**
  $$\hat{p}_{\text{MAP}}^{(1)} = \frac{6 - 1}{6 + 6 - 2} = \frac{5}{10} = \mathbf{0.50}$$

*(Nhận xét thú vị: Dữ liệu đợt 1 nghiêng mạnh về Ngửa $0.80$, trong khi tiên nghiệm nghiêng về Sấp $0.20$; sau khi kết hợp hai nguồn thông tin, MAP cân bằng lại đúng ở mức $0.50$!)*`,
              },
              {
                id: 'fe-map-ex2-c',
                label: 'c)',
                prompt: String.raw`Dùng hậu nghiệm Đợt 1 làm tiên nghiệm mới cho Đợt 2 ($D_2$: 9 Ngửa, 6 Sấp), xác định $P(p \mid D_1, D_2)$ và tính $\hat{p}_{\text{MLE}}^{(1+2)}$, $\hat{p}_{\text{MAP}}^{(1+2)}$. Chứng minh kết quả trùng khớp với việc gộp chung 20 lần tung.`,
                checkType: 'number',
                expectedValue: 0.56,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị p_MAP sau cả 2 đợt (vd: 0.56)',
                hint: String.raw`Lấy $\text{Beta}(6, 6)$ cộng thêm $(9, 6)$ thành $\text{Beta}(15, 12)$.`,
                solution: String.raw`1. **Cập nhật tuần tự (Sequential Update):**
Lấy $P(p \mid D_1) = \text{Beta}(6, 6)$ làm tiên nghiệm cho Đợt 2 ($h_2 = 9, t_2 = 6$):
$$p \mid D_1, D_2 \sim \text{Beta}(6 + 9,\; 6 + 6) = \mathbf{\text{Beta}(15, 12)}$$

2. **Kiểm chứng học gộp 1 lần (Batch Update):**
Tổng cả 2 đợt có $h = 4 + 9 = 13$ Ngửa, $t = 1 + 6 = 7$ Sấp ($N = 20$). Cập nhật từ tiên nghiệm gốc $\text{Beta}(2, 5)$:
$$\text{Beta}(2 + 13,\; 5 + 7) = \text{Beta}(15, 12) \quad (\text{Trùng khớp hoàn toàn!})$$

3. **Các ước lượng sau 20 lần tung:**
$$\hat{p}_{\text{MLE}}^{(1+2)} = \frac{13}{20} = \mathbf{0.65}$$
$$\hat{p}_{\text{MAP}}^{(1+2)} = \frac{15 - 1}{15 + 12 - 2} = \frac{14}{25} = \mathbf{0.56}$$`,
              },
              {
                id: 'fe-map-ex2-d',
                label: 'd)',
                prompt: String.raw`Phân tích điều gì xảy ra với $\hat{p}_{\text{MAP}}$ trong 3 tình huống: (i) đổi tiên nghiệm thành Uniform $\text{Beta}(1, 1)$; (ii) số lần tung $N \to \infty$ với tỷ lệ Ngửa thực tế tiến về $0.65$; (iii) chỉ có $N = 3$ lần tung và cả 3 lần đều ra Ngửa ($h=3, t=0$).`,
                checkType: 'self_check',
                hint: String.raw`Thay các điều kiện trực tiếp vào $\frac{h + \alpha_0 - 1}{N + \alpha_0 + \beta_0 - 2}$.`,
                solution: String.raw`1. **Tiên nghiệm Uniform $\text{Beta}(1, 1)$:**
   $$\hat{p}_{\text{MAP}} = \frac{h + 1 - 1}{N + 1 + 1 - 2} = \frac{h}{N} = \hat{p}_{\text{MLE}}$$
   $\Rightarrow$ Khi không có thông tin tiên nghiệm (mọi giá trị $p \in [0,1]$ đồng khả năng), **MAP suy biến hoàn toàn về MLE**.

2. **Khi $N \to \infty$ với $\frac{h}{N} \to 0.65$:**
   $$\lim_{N \to \infty} \hat{p}_{\text{MAP}} = \lim_{N \to \infty} \frac{\frac{h}{N} + \frac{\alpha_0 - 1}{N}}{1 + \frac{\alpha_0 + \beta_0 - 2}{N}} = \lim_{N \to \infty} \frac{h}{N} = 0.65 = \hat{p}_{\text{MLE}}$$
   $\Rightarrow$ Khi dữ liệu đủ lớn, **Likelihood áp đảo Prior** và MAP hội tụ về MLE (dù ban đầu chuyên gia chọn tiên nghiệm $\text{Beta}(2,5)$ thiên lệch!).

3. **Khi dữ liệu cực ít ($h = 3, t = 0$):**
   - $\hat{p}_{\text{MLE}} = \frac{3}{3} = 1.0$ (kết luận cực đoan đồng xu *không bao giờ* ra mặt Sấp — lỗi overfitting điển hình!).
   - Với $\text{Beta}(2, 5)$: $\hat{p}_{\text{MAP}} = \frac{3 + 1}{3 + 5} = 0.50$ (vẫn giữ ước lượng hợp lý, tránh xác suất $0$ tuyệt đối cho mặt Sấp).`,
              },
            ],
          },
          {
            id: 'fe-map-ex3',
            code: 'MAP-03',
            title: 'Chọn Đồng Xu Rời Rạc: Đảo Ngược Giữa MLE & MAP và Bayes Optimal Predictor',
            difficulty: 'hard',
            estimatedMinutes: 15,
            tags: ['Discrete Hypotheses', 'MLE vs MAP', 'Bayes Optimal Classifier'],
            statement: String.raw`Trong một chiếc hộp có 2 loại đồng xu:
- **Đồng xu công bằng $C_1$:** xác suất Ngửa $p_1 = 0.5$, tỷ lệ xuất hiện trong hộp $P(C_1) = 0.7$.
- **Đồng xu thiên lệch $C_2$:** xác suất Ngửa $p_2 = 0.8$, tỷ lệ xuất hiện trong hộp $P(C_2) = 0.3$.

Rút ngẫu nhiên 1 đồng xu từ hộp và tung $4$ lần, quan sát được sự kiện $D$: **đúng 3 mặt Ngửa và 1 mặt Sấp**.`,
            parts: [
              {
                id: 'fe-map-ex3-a',
                label: 'a)',
                prompt: String.raw`Tính xác suất khả năng (Likelihood) $P(D \mid C_1)$ và $P(D \mid C_2)$ theo phân phối Nhị thức.`,
                checkType: 'number',
                expectedValue: 0.4096,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập giá trị P(D | C2) (vd: 0.4096)',
                hint: String.raw`$P(D \mid C_i) = \binom{4}{3} p_i^3 (1 - p_i)^1$.`,
                solution: String.raw`Vì có $\binom{4}{3} = 4$ thứ tự xuất hiện 3 Ngửa và 1 Sấp:
- Với $C_1$ ($p_1 = 0.5$):
  $$P(D \mid C_1) = \binom{4}{3} (0.5)^3 (0.5)^1 = 4 \times 0.0625 = \mathbf{0.2500}$$
- Với $C_2$ ($p_2 = 0.8$):
  $$P(D \mid C_2) = \binom{4}{3} (0.8)^3 (0.2)^1 = 4 \times 0.512 \times 0.2 = \mathbf{0.4096}$$`,
              },
              {
                id: 'fe-map-ex3-b',
                label: 'b)',
                prompt: String.raw`Áp dụng Định lý Bayes tính xác suất hậu nghiệm chính xác $P(C_1 \mid D)$ và $P(C_2 \mid D)$.`,
                checkType: 'number',
                expectedValue: 0.5875,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất hậu nghiệm P(C1 | D) (vd: 0.5875)',
                hint: String.raw`Tính tử số chưa chuẩn hóa $P(D \mid C_i)P(C_i)$ rồi chia cho $P(D) = P(D|C_1)P(C_1) + P(D|C_2)P(C_2)$.`,
                solution: String.raw`1. **Tính hậu nghiệm chưa chuẩn hóa:**
- $P(D \mid C_1) P(C_1) = 0.2500 \times 0.7 = 0.17500$
- $P(D \mid C_2) P(C_2) = 0.4096 \times 0.3 = 0.12288$

2. **Tính xác suất toàn phần (Evidence):**
$$P(D) = 0.17500 + 0.12288 = 0.29788$$

3. **Chuẩn hóa hậu nghiệm:**
$$P(C_1 \mid D) = \frac{0.17500}{0.29788} \approx \mathbf{0.5875}$$
$$P(C_2 \mid D) = \frac{0.12288}{0.29788} \approx \mathbf{0.4125}$$`,
              },
              {
                id: 'fe-map-ex3-c',
                label: 'c)',
                prompt: String.raw`Xác định giả thuyết được chọn theo quy tắc **MLE ($h_{\text{ML}}$)** và theo quy tắc **MAP ($h_{\text{MAP}}$)**. Giải thích nguyên nhân dẫn đến sự trái ngược giữa hai kết luận.`,
                checkType: 'self_check',
                hint: String.raw`So sánh $P(D \mid C_1)$ vs $P(D \mid C_2)$ cho MLE; so sánh $P(C_1 \mid D)$ vs $P(C_2 \mid D)$ cho MAP.`,
                solution: String.raw`- **Theo quy tắc MLE:** Vì $P(D \mid C_2) = 0.4096 > P(D \mid C_1) = 0.2500$, ta chọn **$h_{\text{ML}} = C_2$** (đồng xu thiên lệch).
- **Theo quy tắc MAP:** Vì $P(C_1 \mid D) = 0.5875 > P(C_2 \mid D) = 0.4125$, ta chọn **$h_{\text{MAP}} = C_1$** (đồng xu công bằng).

**Giải thích sự trái ngược:**
Dữ liệu 3 Ngửa / 1 Sấp có tỷ lệ Ngửa $75\%$ gần với $p_2 = 0.8$ hơn nên **Likelihood ủng hộ $C_2$**. Tuy nhiên, cỡ mẫu $N = 4$ còn nhỏ chưa đủ bằng chứng áp đảo **xác suất tiên nghiệm $P(C_1) = 0.7$ cao hơn gấp $2.33$ lần $P(C_2) = 0.3$**, do đó sau khi kết hợp tiên nghiệm, **MAP vẫn ưu tiên $C_1$**.`,
              },
              {
                id: 'fe-map-ex3-d',
                label: 'd)',
                prompt: String.raw`Tính xác suất dự đoán lần tung thứ 5 ra mặt Ngửa theo **Bayes Optimal Predictor** $P(H_5 \mid D) = \sum_{i=1}^2 P(H_5 \mid C_i)\, P(C_i \mid D)$ và so sánh với việc chỉ dùng duy nhất giả thuyết $h_{\text{MAP}}$.`,
                checkType: 'number',
                expectedValue: 0.6238,
                tolerance: 0.005,
                unitOrFormatHint: 'Nhập xác suất P(H_5 | D) theo Bayes Optimal (vd: 0.6238)',
                hint: String.raw`Thay $P(H_5 \mid C_1) = 0.5$ và $P(H_5 \mid C_2) = 0.8$ cùng các hậu nghiệm từ câu b).`,
                solution: String.raw`1. **Dự đoán theo Bayes Optimal Predictor (kết hợp mọi giả thuyết có trọng số hậu nghiệm):**
$$\begin{aligned}
P(H_5 \mid D) &= P(H_5 \mid C_1)\, P(C_1 \mid D) + P(H_5 \mid C_2)\, P(C_2 \mid D) \\
&= (0.5)(0.587485) + (0.8)(0.412515) \\
&= 0.29374 + 0.33001 \approx \mathbf{0.6238}
\end{aligned}$$

2. **So sánh với dự đoán chỉ dùng $h_{\text{MAP}} = C_1$:**
- Nếu chỉ chọn $h_{\text{MAP}} = C_1$, ta dự đoán $P(H_5 \mid C_1) = 0.50$, hoàn toàn vứt bỏ khả năng $41.25\%$ rằng đồng xu thực sự là $C_2$!
- **Bayes Optimal Predictor** tận dụng toàn bộ phân phối hậu nghiệm thay vì chọn 1 điểm cực đại duy nhất, cho dự đoán $0.6238$ tối ưu về mặt xác suất sai số kỳ vọng (Slide Chapter 3 trang 20–21).`,
              },
            ],
          },
        ],
      },
    ],
  },
];
