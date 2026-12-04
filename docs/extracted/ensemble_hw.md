# Ensemble_HW.pdf

- Pages: 2
- Type: homework

--- PAGE 1 ---
Bài tập: Ensemble Learning
Câu 1: Bootstrap sampling (Bagging)
Cho tập dữliệu gốc:
X = {x1, x2, x3, x4, x5}
Thực hiện bootstrap sampling 3 lần (mỗi lần lấy 5 mẫu có hoàn lại) và thu được 3 tập bootstrap:
XB1 = {x1, x2, x2, x4, x5}
XB2 = {x1, x3, x3, x4, x5}
XB3 = {x2, x3, x4, x5, x5}
a) Tính xác suất đểmột mẫu bất kỳtừtập gốc không xuất hiện trong một tập bootstrap bất kỳ.
b) Giảsửmỗi mô hình học trên từng tập bootstrap dựđoán cho mẫu x1 lần lượt là:
y1(x1) = 3.2, y2(x1) = 3.5, y3(x1) = 3.0
Tính dựđoán hợp nhất (committee prediction) của mô hình bagging.
Câu 2: Tính giảm sai sốtrong Bagging
Giảsửcó 5 mô hình độc lập với sai sốkhông tương quan và có phương sai sai sốnhư sau:
E [ϵ2] = 4, E [ϵ2] = 9, E [ϵ2] = 1, E [ϵ2] = 16, E [ϵ2] = 4
x 1  x 2  x 3  x 4  x 5
a) Tính sai sốtrung bình EAV .
b) Tính sai sốcủa hợp nhất (committee error) ECOM giảsửcác sai sốkhông tương quan và có trung
bình bằng 0.
Câu 3: Cập nhật trọng sốtrong AdaBoost
Cho bài toán phân lớp nhịphân với 4 mẫu huấn luyện, trọng sốban đầu là:
w(1) = 0.25, n = 1, 2, 3, 4
n
Ởvòng lặp đầu tiên (m = 1), mô hình phân lớp sai 2 mẫu: mẫu 1 và mẫu 3.
a) Tính trọng sốsai số ϵ1 của mô hình ởvòng này.
b) Tính α1 theo công thức:
1 − ϵ1
α1 = ln
ϵ1
c) Cập nhật trọng sốcho vòng tiếp theo w(2) với n = 1, 2, 3, 4 theo công thức:
n
w(m+1) = w(m) exp (α I(y (x )̸ = t ))
n  n  m  m n  n
và chuẩn hóa sao cho tổng trọng sốbằng 1.
1

--- PAGE 2 ---
Câu 4: Dựđoán cuối cùng trong AdaBoost
Sau 3 vòng lặp AdaBoost, ta có các giá trị αm và dựđoán ym(x) cho một mẫu kiểm tra x như sau:
α1 = 0.8, y1(x) = +1
α2 = 0.5, y2(x) = −1
α3 = 0.3, y3(x) = +1
a) Tính tổng có trọng số:
3
H(x) = X α y (x)
m m
m=1
b) Dựđoán lớp cuối cùng YM(x) bằng quy tắc:
YM(x) = sign(H(x))
Câu 5: Xác suất đúng của hợp nhất theo phân phối nhịthức
Cho một hệthống ensemble gồm T = 7 bộphân loại cơ sở, mỗi bộcó xác suất phân lớp đúng là p = 0.6.
a) Tính xác suất đểhợp nhất phân lớp đúng nếu quyết định theo đa số(hơn nửa sốbộđồng ý).
b) Nếu tăng sốbộlên T = 15, xác suất đúng của hợp nhất thay đổi như thếnào? Giải thích xu hướng
khi T →∞.
2

