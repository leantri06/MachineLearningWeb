# Introduction_ML_HW_VN.pdf

- Pages: 2
- Type: homework

--- PAGE 1 ---
Giới thiệu vềHọc Máy (Bài tập vềnhà)
TS. Trương Vĩnh Lân
1. Tính toán Ma trận Nhầm lẫn
Cho ma trận nhầm lẫn sau cho một bài toán phân loại nhịphân:
80  10 
5  105
trong đó các hàng đại diện cho Lớp Dương tính Thực tếvà Lớp Âm
tính Thực tế, các cột đại diện cho Lớp Dương tính Dựđoán và Lớp
Âm tính Dựđoán.
Hãy tính:
• Độchính xác (Accuracy)
• Độchuẩn xác (Precision)
• Độnhạy (Recall)
• Điểm F1 (F1-Score)
2. Các chỉsốHồi quy
Cho các giá trịthực tế y = [2, 4, 6, 8] và các giá trịdựđoán yˆ =
[1.8, 3.9, 6.2, 8.1], hãy tính:
• Sai sốtuyệt đối trung bình (MAE)
• Sai sốbình phương trung bình (MSE)
• Căn bậc hai của sai sốbình phương trung bình (RMSE)
• Hệsốxác định (R2)
3. Phân rã Độchệch - Phương sai
Giảsửvới một đầu vào x cốđịnh, hàm thực là f(x) = 5, và mô hình
học được fˆ(x) có các dựđoán sau trên 3 tập huấn luyện khác nhau:
fˆ (x) = 4.5,  fˆ (x) = 5.5,  fˆ (x) = 5.0
1  2  3
1

--- PAGE 2 ---
Giảsửkhông có nhiễu (σ2 = 0).
Hãy tính:
• Độchệch bình phương (Bias²)
• Phương sai (Variance)
• Tổng lỗi kỳvọng (Total Expected Error)
4. Các chỉsốđa lớp
Cho ma trận nhầm lẫn sau cho bài toán 3 lớp:
10  2  1 
1  15  0
  
0  1  20
Hãy tính:
• Độchính xác (Accuracy)
• Độchuẩn xác Vĩ mô (Macro-Precision)
• Độnhạy theo trọng số(Weighted-Recall)
5. Xác suất ROC-AUC
Giảsửchúng ta có hai tập điểm từmột bộphân loại nhịphân:
Điểm của lớp Dương tính: [0.8, 0.6, 0.9]
Điểm của lớp Âm tính: [0.3, 0.4, 0.2]
Hãy ước tính AUC bằng cách diễn giải xác suất:
AUC = P(s+ > s−)
bằng cách đếm sốcặp mà s+ > s−.
2

