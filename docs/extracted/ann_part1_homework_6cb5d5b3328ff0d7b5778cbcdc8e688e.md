# ANN_Part1_Homework_6cb5d5b3328ff0d7b5778cbcdc8e688e.pdf

- Pages: 2
- Type: homework

--- PAGE 1 ---
Bài tập: Mạng neuron nhân tạo
Câu 1: Hiểu vềcông thức nghiệm hồi quy tuyến tính
Cho tập dữliệu nhỏvới 3 mẫu và 2 đặc trưng (không tính bias):
1 2 1  4
X = 1 3 2 , t = 6
     
1 1 1  2
a) Tính ma trận XTX và giải thích ý nghĩa của từng phần tửtrong ma trận này
b) Tính định thức của XTX và giải thích tại sao ma trận này phải khảnghịch
c) Tìm vector trọng số w sửdụng công thức nghiệm
Câu 2: Phân tích hàm mất mát trong hồi quy logistic
Cho 2 điểm dữliệu với nhãn nhịphân:
x = [1, 2]T, y = 1; x = [1, 1]T, y = 0
1  1  2  2
Vector trọng sốhiện tại: w = [0.5, −0.5]T
a) Tính xác suất dựđoán yˆ1 và yˆ2 cho cảhai điểm
b) Tính hàm cross-entropy loss cho từng điểm dữliệu
c) Giải thích tại sao hàm cross-entropy phù hợp cho bài toán phân loại nhịphân
Câu 3: So sánh Ridge và LASSO regularization
Cho hàm mất mát hồi quy tuyến tính với regularization:
1 N
L(w) =  X(t  − wTx )2 + λR(w)
2  n  n
n=1
 w   |
Với R(w) = 1wT  (Ridge) hoặc R(w) = P w | (LASSO)
2  i
a) Tính đạo hàm của R(w) cho cảhai trường hợp
b) Giải thích tại sao LASSO có xu hướng tạo ra các trọng sốbằng 0
c) Cho λ = 0.1, so sánh mức độpenalty của hai phương pháp khi w = [0.1, 0.5, −0.3]T
1

--- PAGE 2 ---
Câu 4: Phân tích lan truyền thuận trong MLP
Xét MLP 2 lớp với các tham số:
0.5 −0.2   0.1 
W(1) =  , b(1) =
0.3  0.1  −0.1
W(2) = 0.4 −0.3, b(2) = 0.2
Đầu vào: x = [1.0, 0.5]T, sửdụng hàm kích hoạt ReLU
a) Tính đầu ra của lớp ẩn đầu tiên
b) Tính đầu ra cuối cùng của mạng
c) Giải thích vai trò của hàm kích hoạt ReLU trong việc tạo tính phi tuyến
Câu 5: Universal Approximation Theorem trong thực tế
Xét bài toán XOR - bài toán không thểgiải được bằng mô hình tuyến tính:
x1  x2  y
0  0  0
0  1  1
1  0  1
1  1  0
a) Chứng minh tại sao không tồn tại đường thẳng phân tách hoàn hảo cho bài toán này
b) Thiết kếMLP đơn giản nhất (ít neuron nhất) có thểgiải bài toán XOR
c) Tính đầu ra của MLP bạn thiết kếcho cả4 trường hợp đầu vào
2

