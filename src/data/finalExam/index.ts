import { FinalExamExercise, FinalExamTopic, PresetMockExam } from '../../types/finalExam';
import { finalExamTopicsPart1 } from './topicsPart1';
import { finalExamTopicsPart2 } from './topicsPart2';
import { finalExamTopicsPart3 } from './topicsPart3';

export const finalExamTopics: FinalExamTopic[] = [
  ...finalExamTopicsPart1,
  ...finalExamTopicsPart2,
  ...finalExamTopicsPart3,
];

export interface ExerciseWithTopic {
  topic: FinalExamTopic;
  subTypeCode: string;
  subTypeTitle: string;
  exercise: FinalExamExercise;
}

export const allFinalExamExercises: ExerciseWithTopic[] = finalExamTopics.flatMap((topic) =>
  topic.subTypes.flatMap((st) =>
    st.exercises.map((exercise) => ({
      topic,
      subTypeCode: st.code,
      subTypeTitle: st.title,
      exercise,
    }))
  )
);

export const finalExamExerciseMap: Record<string, ExerciseWithTopic> = Object.fromEntries(
  allFinalExamExercises.map((item) => [item.exercise.id, item])
);

/**
 * 3 Đề thi thử tự luận chuẩn cấu trúc thầy báo: 5 câu lớn × 4 ý nhỏ (20 ý, 90 phút).
 */
export const presetMockExams: PresetMockExam[] = [
  {
    id: 'mock-final-1',
    title: 'Đề Thi Thử Số 1 — Trọng Tâm Xác Suất, SVM, MaxEnt, PCA/LDA & AdaBoost',
    subtitle: '5 câu × 4 ý nhỏ (20 ý) • 90 phút • Độ khó chuẩn cuối kỳ HCMUT',
    durationMinutes: 90,
    description:
      'Phủ 5 chuyên đề có xác suất ra thi cực cao: SVM (Đối ngẫu & Khoảng cách), Logistic/MaxEnt (Feature Functions & Constraints), MAP Tung Đồng Xu (Bernoulli–Beta), LDA Fisher 2 lớp và Mạng Bayes Student (nhiều tính toán).',
    exerciseIds: ['fe-svm-ex1', 'fe-lrme-ex3', 'fe-map-ex1', 'fe-ldpca-ex2', 'fe-bn-ex1'],
  },
  {
    id: 'mock-final-2',
    title: 'Đề Thi Thử Số 2 — Soft-Margin SVM, Ensemble, PCA, Generative HMM & AdaBoost',
    subtitle: '5 câu × 4 ý nhỏ (20 ý) • 90 phút • Kết hợp tính tay & chứng minh',
    durationMinutes: 90,
    description:
      'Thử sức với 5 dạng còn lại: Soft-Margin SVM & KKT, Ensemble Learning (Giảm phương sai Bagging & Random Forest), PCA (Lagrange, Trị riêng & Khôi phục), HMM Forward–Viterbi và Chạy tay 2 vòng lặp AdaBoost.',
    exerciseIds: ['fe-svm-ex2', 'fe-ens-ex2', 'fe-ldpca-ex1', 'fe-gen-ex3', 'fe-ada-ex1'],
  },
  {
    id: 'mock-final-3',
    title: 'Đề Thi Thử Số 3 — Thử Thách Toàn Diện (Variable Elimination, CRF, Sequential MAP)',
    subtitle: '5 câu × 4 ý nhỏ (20 ý) • 90 phút • Mức vận dụng cao (ăn điểm 9–10)',
    durationMinutes: 90,
    description:
      'Đề khó chuyên luyện tốc độ bấm máy & trình bày tự luận sâu: Logistic Regression (Gradient + Hessian), Cập nhật Bayes Tuần tự (Tung đồng xu), Linear-Chain CRF tính Z(x), Variable Elimination bằng Factors trên Mạng Ung thư Phổi, và AdaBoost Decision Stump 1D.',
    exerciseIds: ['fe-lrme-ex1', 'fe-map-ex2', 'fe-dis-ex1', 'fe-bn-ex2', 'fe-ada-ex2'],
  },
  {
    id: 'mock-final-4',
    title: 'Đề Thi Thử Số 4 — Chuẩn Cấu Trúc Ý a, b Lý Thuyết → Ý c, d Tính Toán',
    subtitle: '5 câu × 4 ý nhỏ (20 ý) • 90 phút • Sát thực tế đề tự luận nhất',
    durationMinutes: 90,
    description:
      'Mô phỏng đúng nhịp đề thi thật mà thầy gợi ý (ý a, b hỏi lý thuyết + chứng minh; ý c, d áp dụng tính toán): SVM, Logistic & MaxEnt, MAP Tung đồng xu, PCA & LDA, và Mạng Bayes.',
    exerciseIds: ['fe-svm-ex4', 'fe-lrme-ex4', 'fe-map-ex4', 'fe-ldpca-ex4', 'fe-bn-ex4'],
  },
];
