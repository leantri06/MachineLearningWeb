# DecisionTree_HW_aac86366eaed8af62d48fc3e7fe9d26d.pdf

- Pages: 2
- Type: homework

--- PAGE 1 ---
Bài Tập: Decision Trees
Bài Tập 1: Tính Toán Information Gain và Gain Ratio
Cho tập dữliệu huấn luyện nhỏsau đây đểdựđoán việc đi chơi tennis (Play) dựa trên hai thuộc tính:
Outlook (Sunny, Overcast, Rain) và Humidity (High, Normal). (Dữliệu giống slide, 14 mẫu).
Yêu cầu:
(a) Tính Entropy ban đầu H(S) của tập dữliệu.
(b) Tính Information Gain IG(S, Outlook).
(c) Tính Information Gain IG(S, Humidity).
(d) Tính SplitInfo và Gain Ratio cho thuộc tính Outlook.
(e) Dựa trên Gain Ratio, thuộc tính nào (Outlook hay Humidity) nên được chọn đểtách nút gốc? Giải
thích ngắn gọn.
Bài Tập 2: Xác định Ngưỡng Tối Ưu cho Thuộc Tính Liên Tục
Giảsửbạn có một thuộc tính liên tục Temperature với các giá trịvà nhãn lớp tương ứng như sau cho bài
toán phân lớp nhịphân:
Temperature Play  Temperature Play
64  No  75  Yes
65  No  80  Yes
68  Yes  81  Yes
69  Yes  83  No
70  Yes  85  Yes
71  Yes  86  No
72  No  90  No
Yêu cầu:
(a) Sắp xếp dữliệu và liệt kê các ngưỡng tiềm năng (trung bình cộng giữa hai giá trịliên tiếp).
(b) Tính Information Gain cho ngưỡng T = 75.
(c) Ngưỡng nào trong hai ngưỡng T = 72.5 và T = 77.5 sẽcho IG cao hơn? Giải thích mà không cần tính
toán đầy đủ, dựa trên sựphân bốcủa dữliệu.
(d) Giảsửbạn tính được SplitInfo(S, Temperature@T = 75) = 0.8. Hãy tính Gain Ratio cho ngưỡng này.
1

--- PAGE 2 ---
Bài Tập 3: Phân tích Rẽnhánh và Tính toán Gini Index
Xét một nút trong cây quyết định chứa 20 samples với phân phối lớp: [5, 15] (lớp 0, lớp 1). Bạn đang xem
xét một phép tách nhịphân tạo ra hai nút con:
• Nút con trái: 8 samples, phân phối [4, 4]
• Nút con phải: 12 samples, phân phối [1, 11]
Yêu cầu:
(a) Tính Gini Index của nút cha.
(b) Tính Gini Index của nút con trái và nút con phải.
(c) Tính mức độgiảm Gini Impurity (∆Gini) do phép tách này mang lại.
(d) Dựa trên ∆Gini, đánh giá xem đây có phải là một phép tách tốt không? Giải thích.
Bài Tập 4: Đánh giá Pruning sửdụng Lỗi Pessimistic
Một nút t có 20 samples, với phân phối lớp [13, 7] (Lớp A, Lớp B). Cây con dưới nút t có hai lá:
• Lá 1: 10 samples, phân phối [8, 2]
• Lá 2: 10 samples, phân phối [5, 5]
Giảsửcông thức ước tính lỗi pessimistic được đơn giản hóa là:
Lỗi pessimistic = Lỗi quan sát được + 0.5
Yêu cầu:
(a) Tính sốlỗi quan sát được nếu không cắt tỉa (giữcây con).
(b) Tính sốlỗi quan sát được nếu có cắt tỉa (thay thếcây con bằng một lá duy nhất).
(c) Áp dụng ước tính pessimistic vào cảhai kịch bản trên.
(d) Dựa trên ước tính pessimistic, nên quyết định cắt tỉa hay không? Giải thích.
Bài Tập 5: Tính Toán Cost-Complexity Pruning (CART)
Cho một cây quyết định T. Giảsửlỗi tổng thểcủa toàn bộcây trên dữliệu huấn luyện là R(T) = 25, và
cây có |T| = 10 lá. Yêu cầu:
(a) Viết biểu thức tính Rα(T).
(b) Tính Rα(T) cho α = 0.5 và α = 2.0.
(c) Giảsửcắt tỉa cây này tạo ra một cây T′ nhỏhơn với R(T′) = 30 và |T′| = 4 lá. Với α = 2.0, nên giữ
cây gốc T hay cây đã cắt tỉa T′?
(d) Ý nghĩa của việc tăng giá trị α là gì?
2

