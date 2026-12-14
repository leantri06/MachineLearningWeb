import { GeneratedField, GeneratedProblem, ModuleId } from '../types/course';

export interface GeneratorTypeInfo {
  id: string;
  name: string;
  shortName: string;
  moduleId: ModuleId;
  description: string;
}

export const generatorTypes: GeneratorTypeInfo[] = [
  {
    id: 'confusion_matrix',
    name: 'Ma trận nhầm lẫn & Độ đo phân lớp',
    shortName: 'Confusion Matrix',
    moduleId: 'm01',
    description: 'Tính Accuracy, Precision, Recall và F1-score từ TP, FP, FN, TN.',
  },
  {
    id: 'decision_tree_split',
    name: 'Chia nút Cây quyết định (ID3 / C4.5 / CART)',
    shortName: 'Decision Tree Split',
    moduleId: 'm02',
    description: 'Tính Entropy H(S), Information Gain, Gain Ratio và ΔGini.',
  },
  {
    id: 'bayes_beta',
    name: 'Bayes Y khoa & Ước lượng Beta-Bernoulli',
    shortName: 'Bayes & Beta MAP',
    moduleId: 'm04',
    description: 'Tính xác suất hậu nghiệm P(D|T+) và ước lượng p_MLE, p_MAP.',
  },
  {
    id: 'ga_selection_crossover',
    name: 'Chọn lọc & Lai ghép trong Giải thuật Di truyền',
    shortName: 'GA Selection & Crossover',
    moduleId: 'm05',
    description: 'Tính xác suất chọn lọc Pr(h_i), kỳ vọng chọn và chuỗi con lai ghép.',
  },
  {
    id: 'adaboost_round',
    name: 'Một vòng cập nhật AdaBoost (chuẩn Bishop)',
    shortName: 'AdaBoost 1-Round',
    moduleId: 'm03',
    description: 'Tính lỗi có trọng số ε_m, α_m = ln((1-ε_m)/ε_m) và trọng số chuẩn hóa mới.',
  },
  {
    id: 'svm_margin',
    name: 'Khoảng cách Siêu phẳng & Soft-Margin SVM',
    shortName: 'SVM Distance & Slack',
    moduleId: 'm07',
    description: 'Tính chuẩn ||w||, khoảng cách có dấu/tuyệt đối và hàm mục tiêu Soft-Margin.',
  },
  {
    id: 'mlp_momentum',
    name: 'Lan truyền thẳng MLP ReLU & Cập nhật Momentum',
    shortName: 'MLP Forward & Momentum',
    moduleId: 'm09',
    description: 'Tính đầu ra mạng 1 lớp ẩn ReLU và 1 bước tối ưu Momentum.',
  },
  {
    id: 'conv2d_params',
    name: 'Kích thước đầu ra & Tham số lớp Conv2D',
    shortName: 'Conv2D Size & Params',
    moduleId: 'm12',
    description: 'Tính H_out, W_out, số tham số 1 bộ lọc và tổng tham số (gồm bias).',
  },
  {
    id: 'linear_logistic_reg',
    name: 'Hồi quy Ridge 1D & Bước cập nhật Logistic / IRLS',
    shortName: 'Ridge & Logistic IRLS',
    moduleId: 'm13',
    description: 'Tính nghiệm đóng w_ridge, xác suất Sigmoid ŷ, gradient (ŷ-y)x và trọng số R_nn.',
  },
  {
    id: 'hmm_forward_viterbi',
    name: 'Chuỗi Quan Sát HMM: Forward & Viterbi (2 Bước)',
    shortName: 'HMM Forward & Viterbi',
    moduleId: 'm08',
    description: 'Tính α₁(1), α₁(2), xác suất chuỗi quan sát P(O|λ) và xác suất đường đi Viterbi P*.',
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function roundTo(val: number, decimals = 4): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

function binaryEntropy(a: number, b: number): number {
  const n = a + b;
  if (n === 0 || a === 0 || b === 0) return 0;
  const pa = a / n;
  const pb = b / n;
  return -pa * Math.log2(pa) - pb * Math.log2(pb);
}

function binaryGini(a: number, b: number): number {
  const n = a + b;
  if (n === 0) return 0;
  const pa = a / n;
  const pb = b / n;
  return 1 - pa * pa - pb * pb;
}

function genConfusionMatrix(): GeneratedProblem {
  const tp = pick([16, 18, 20, 24, 27, 30, 32, 36, 40, 42]);
  const fp = pick([2, 3, 4, 5, 6, 8, 9, 10]);
  const fn = pick([2, 3, 4, 5, 6, 8, 10]);
  const partial = tp + fp + fn;
  const targetTotal = partial < 45 ? 50 : partial < 75 ? 80 : 100;
  const tn = targetTotal - partial;

  const accuracy = (tp + tn) / targetTotal;
  const precision = tp / (tp + fp);
  const recall = tp / (tp + fn);
  const f1 = (2 * tp) / (2 * tp + fp + fn);

  const fields: GeneratedField[] = [
    {
      id: 'accuracy',
      label: 'Accuracy',
      expectedValue: roundTo(accuracy, 4),
      tolerance: 0.005,
      hint: 'Số thập phân hoặc phân số (ví dụ: 0.86)',
    },
    {
      id: 'precision',
      label: 'Precision (lớp Positive)',
      expectedValue: roundTo(precision, 4),
      tolerance: 0.005,
      hint: 'TP / (TP + FP)',
    },
    {
      id: 'recall',
      label: 'Recall (lớp Positive)',
      expectedValue: roundTo(recall, 4),
      tolerance: 0.005,
      hint: 'TP / (TP + FN)',
    },
    {
      id: 'f1',
      label: 'F1-score',
      expectedValue: roundTo(f1, 4),
      tolerance: 0.005,
      hint: '2 * Precision * Recall / (Precision + Recall)',
    },
  ];

  const prompt = `Một mô hình phân lớp nhị phân được đánh giá trên $N = ${targetTotal}$ mẫu kiểm thử với ma trận nhầm lẫn:

| | Dự đoán Positive ($\\hat{y}=1$) | Dự đoán Negative ($\\hat{y}=0$) |
|---|---|---|
| **Thực tế Positive ($y=1$)** | $TP = ${tp}$ | $FN = ${fn}$ |
| **Thực tế Negative ($y=0$)** | $FP = ${fp}$ | $TN = ${tn}$ |

Hãy tính các độ đo **Accuracy**, **Precision**, **Recall**, và **F1-score** (nhập số thập phân làm tròn tối thiểu 3 chữ số hoặc phân số dạng \`a/b\`).`;

  const solution = `**Bước 1: Accuracy**
$$\\text{Accuracy} = \\frac{TP + TN}{TP + FP + FN + TN} = \\frac{${tp} + ${tn}}{${targetTotal}} = \\frac{${tp + tn}}{${targetTotal}} = ${roundTo(accuracy, 4)}$$

**Bước 2: Precision (Độ chính xác dương)**
$$\\text{Precision} = \\frac{TP}{TP + FP} = \\frac{${tp}}{${tp} + ${fp}} = \\frac{${tp}}{${tp + fp}} \\approx ${roundTo(precision, 4)}$$

**Bước 3: Recall (Độ phủ / Sensitivity)**
$$\\text{Recall} = \\frac{TP}{TP + FN} = \\frac{${tp}}{${tp} + ${fn}} = \\frac{${tp}}{${tp + fn}} \\approx ${roundTo(recall, 4)}$$

**Bước 4: F1-score (Trung bình điều hòa)**
$$F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}} = \\frac{2 \\cdot TP}{2 \\cdot TP + FP + FN} = \\frac{${2 * tp}}{${2 * tp + fp + fn}} \\approx ${roundTo(f1, 4)}$$`;

  return {
    typeId: 'confusion_matrix',
    typeName: 'Ma trận nhầm lẫn & Độ đo phân lớp',
    moduleId: 'm01',
    prompt,
    fields,
    solution,
  };
}

function genDecisionTreeSplit(): GeneratedProblem {
  const N = pick([10, 12, 16, 20]);
  let p = 0;
  let n = 0;
  let p1 = 0;
  let n1 = 0;
  let p2 = 0;
  let n2 = 0;

  // Pick a non-trivial balanced split where p1/N1 != p2/N2
  for (let attempt = 0; attempt < 50; attempt++) {
    p = randInt(Math.floor(N * 0.3), Math.ceil(N * 0.7));
    n = N - p;
    const N1 = randInt(Math.floor(N * 0.3), Math.ceil(N * 0.7));
    const minP1 = Math.max(0, N1 - n);
    const maxP1 = Math.min(N1, p);
    p1 = randInt(minP1, maxP1);
    n1 = N1 - p1;
    p2 = p - p1;
    n2 = n - n1;
    const N2 = p2 + n2;
    if (N1 > 0 && N2 > 0 && Math.abs(p1 / N1 - p2 / N2) > 0.15) {
      break;
    }
  }

  const N1 = p1 + n1;
  const N2 = p2 + n2;
  const hS = binaryEntropy(p, n);
  const h1 = binaryEntropy(p1, n1);
  const h2 = binaryEntropy(p2, n2);
  const ig = hS - (N1 / N) * h1 - (N2 / N) * h2;
  const splitInfo = binaryEntropy(N1, N2);
  const gainRatio = ig / splitInfo;

  const gS = binaryGini(p, n);
  const g1 = binaryGini(p1, n1);
  const g2 = binaryGini(p2, n2);
  const deltaGini = gS - (N1 / N) * g1 - (N2 / N) * g2;

  const fields: GeneratedField[] = [
    {
      id: 'h_s',
      label: 'Entropy nút cha H(S)',
      expectedValue: roundTo(hS, 4),
      tolerance: 0.008,
      hint: 'Dùng log cơ số 2 (bit)',
    },
    {
      id: 'ig',
      label: 'Information Gain IG(S, A)',
      expectedValue: roundTo(ig, 4),
      tolerance: 0.008,
      hint: 'H(S) - Σ (|S_v|/|S|) H(S_v)',
    },
    {
      id: 'gain_ratio',
      label: 'Gain Ratio GR(S, A)',
      expectedValue: roundTo(gainRatio, 4),
      tolerance: 0.008,
      hint: 'IG(S, A) / SplitInfo(S, A)',
    },
    {
      id: 'delta_gini',
      label: 'Độ giảm Gini (ΔGini)',
      expectedValue: roundTo(deltaGini, 4),
      tolerance: 0.008,
      hint: 'Gini(S) - Σ (|S_v|/|S|) Gini(S_v)',
    },
  ];

  const prompt = `Xét nút cha $S$ gồm $N = ${N}$ mẫu (${p} mẫu **Yes**, ${n} mẫu **No**). Khi chia theo thuộc tính nhị phân $A$, tập $S$ tách thành 2 nhánh con:
- **Nhánh trái $S_1$** ($N_1 = ${N1}$): ${p1} Yes, ${n1} No
- **Nhánh phải $S_2$** ($N_2 = ${N2}$): ${p2} Yes, ${n2} No

Hãy tính: $H(S)$, $IG(S, A)$, $\\text{GainRatio}(S, A)$ và $\\Delta\\text{Gini}(S, A)$.`;

  const solution = `**Bước 1: Entropy nút cha $H(S)$**
$$H(S) = -\\frac{${p}}{${N}}\\log_2\\frac{${p}}{${N}} - \\frac{${n}}{${N}}\\log_2\\frac{${n}}{${N}} \\approx ${roundTo(hS, 4)}\\text{ bits}$$

**Bước 2: Entropy các nhánh con và Information Gain**
- $H(S_1) = ${p1 === 0 || n1 === 0 ? '0' : `-${p1}/${N1}\\log_2(${p1}/${N1}) - ${n1}/${N1}\\log_2(${n1}/${N1})`} \\approx ${roundTo(h1, 4)}$
- $H(S_2) = ${p2 === 0 || n2 === 0 ? '0' : `-${p2}/${N2}\\log_2(${p2}/${N2}) - ${n2}/${N2}\\log_2(${n2}/${N2})`} \\approx ${roundTo(h2, 4)}$
$$IG(S, A) = ${roundTo(hS, 4)} - \\left(\\frac{${N1}}{${N}} \\cdot ${roundTo(h1, 4)} + \\frac{${N2}}{${N}} \\cdot ${roundTo(h2, 4)}\\right) \\approx ${roundTo(ig, 4)}$$

**Bước 3: SplitInfo và Gain Ratio (C4.5)**
$$\\text{SplitInfo}(S, A) = -\\frac{${N1}}{${N}}\\log_2\\frac{${N1}}{${N}} - \\frac{${N2}}{${N}}\\log_2\\frac{${N2}}{${N}} \\approx ${roundTo(splitInfo, 4)}$$
$$\\text{GainRatio}(S, A) = \\frac{IG(S, A)}{\\text{SplitInfo}(S, A)} = \\frac{${roundTo(ig, 4)}}{${roundTo(splitInfo, 4)}} \\approx ${roundTo(gainRatio, 4)}$$

**Bước 4: Chỉ số Gini và $\\Delta\\text{Gini}$ (CART)**
- $\\text{Gini}(S) = 1 - \\left(\\frac{${p}}{${N}}\\right)^2 - \\left(\\frac{${n}}{${N}}\\right)^2 \\approx ${roundTo(gS, 4)}$
- $\\text{Gini}(S_1) \\approx ${roundTo(g1, 4)}, \\quad \\text{Gini}(S_2) \\approx ${roundTo(g2, 4)}$
$$\\Delta\\text{Gini} = ${roundTo(gS, 4)} - \\left(\\frac{${N1}}{${N}} \\cdot ${roundTo(g1, 4)} + \\frac{${N2}}{${N}} \\cdot ${roundTo(g2, 4)}\\right) \\approx ${roundTo(deltaGini, 4)}$$`;

  return {
    typeId: 'decision_tree_split',
    typeName: 'Chia nút Cây quyết định (ID3 / C4.5 / CART)',
    moduleId: 'm02',
    prompt,
    fields,
    solution,
  };
}

function genBayesBeta(): GeneratedProblem {
  const pD = pick([0.01, 0.02, 0.04, 0.05, 0.1]);
  const sens = pick([0.85, 0.9, 0.92, 0.95, 0.98]);
  const fpr = pick([0.02, 0.04, 0.05, 0.08, 0.1]);
  const pNotD = roundTo(1 - pD, 4);
  const pTpos = sens * pD + fpr * pNotD;
  const pDgivenTpos = (sens * pD) / pTpos;

  const nTrials = pick([10, 12, 15, 16, 20]);
  const kSucc = randInt(Math.floor(nTrials * 0.5), nTrials - 2);
  const alpha = pick([2, 3, 4]);
  const beta = pick([2, 3, 4]);
  const pMle = kSucc / nTrials;
  const pMap = (kSucc + alpha - 1) / (nTrials + alpha + beta - 2);

  const fields: GeneratedField[] = [
    {
      id: 'p_tpos',
      label: 'Xác suất dương tính P(T+)',
      expectedValue: roundTo(pTpos, 5),
      tolerance: 0.002,
      hint: 'Định lý xác suất toàn phần',
    },
    {
      id: 'p_d_tpos',
      label: 'Xác suất mắc bệnh P(D | T+)',
      expectedValue: roundTo(pDgivenTpos, 4),
      tolerance: 0.005,
      hint: 'Định lý Bayes',
    },
    {
      id: 'p_mle',
      label: 'Ước lượng hợp lý cực đại p_MLE',
      expectedValue: roundTo(pMle, 4),
      tolerance: 0.005,
      hint: 'k / N',
    },
    {
      id: 'p_map',
      label: 'Ước lượng hậu nghiệm cực đại p_MAP',
      expectedValue: roundTo(pMap, 4),
      tolerance: 0.005,
      hint: '(k + α - 1) / (N + α + β - 2)',
    },
  ];

  const prompt = `**Phần A (Bayes Y khoa):** Tỷ lệ mắc bệnh $D$ trong dân số là $P(D) = ${pD}$. Một xét nghiệm có độ nhạy $P(T^+ \\mid D) = ${sens}$ và tỷ lệ dương tính giả $P(T^+ \\mid \\neg D) = ${fpr}$. Hãy tính $P(T^+)$ và $P(D \\mid T^+)$.

**Phần B (Beta-Bernoulli):** Tung một đồng xu $N = ${nTrials}$ lần thu được $k = ${kSucc}$ mặt ngửa. Giả sử tiên nghiệm là phân phối $p \\sim \\text{Beta}(\\alpha=${alpha}, \\beta=${beta})$. Hãy tính $\\hat{p}_{\\text{MLE}}$ và $\\hat{p}_{\\text{MAP}}$.`;

  const solution = `**Phần A: Định lý xác suất toàn phần & Định lý Bayes**
$$P(T^+) = P(T^+ \\mid D)P(D) + P(T^+ \\mid \\neg D)P(\\neg D) = (${sens})(${pD}) + (${fpr})(${pNotD}) = ${roundTo(pTpos, 5)}$$
$$P(D \\mid T^+) = \\frac{P(T^+ \\mid D)P(D)}{P(T^+)} = \\frac{${roundTo(sens * pD, 5)}}{${roundTo(pTpos, 5)}} \\approx ${roundTo(pDgivenTpos, 4)}$$

**Phần B: Ước lượng điểm MLE & MAP cho Beta-Bernoulli**
- Ước lượng hợp lý cực đại (chỉ phụ thuộc dữ liệu):
$$\\hat{p}_{\\text{MLE}} = \\frac{k}{N} = \\frac{${kSucc}}{${nTrials}} = ${roundTo(pMle, 4)}$$
- Hậu nghiệm liên hợp là $\\text{Beta}(k + \\alpha, N - k + \\beta) = \\text{Beta}(${kSucc + alpha}, ${nTrials - kSucc + beta})$, suy ra mode (MAP):
$$\\hat{p}_{\\text{MAP}} = \\frac{k + \\alpha - 1}{N + \\alpha + \\beta - 2} = \\frac{${kSucc} + ${alpha} - 1}{${nTrials} + ${alpha} + ${beta} - 2} = \\frac{${kSucc + alpha - 1}}{${nTrials + alpha + beta - 2}} \\approx ${roundTo(pMap, 4)}$$`;

  return {
    typeId: 'bayes_beta',
    typeName: 'Bayes Y khoa & Ước lượng Beta-Bernoulli',
    moduleId: 'm04',
    prompt,
    fields,
    solution,
  };
}

function genGaSelectionCrossover(): GeneratedProblem {
  const targetSum = pick([20, 25, 40, 50]);
  const f1 = randInt(2, Math.floor(targetSum * 0.4));
  const f2 = randInt(2, Math.floor(targetSum * 0.4));
  const remain = targetSum - f1 - f2;
  const f3 = randInt(1, remain - 1);
  const f4 = remain - f3;

  const pr1 = f1 / targetSum;
  const pr2 = f2 / targetSum;
  const exp1 = 4 * pr1;

  // Ensure p1 starts with '1' so offspring c1 also starts with '1' (no leading-zero loss)
  const randBits = (len: number) =>
    Array.from({ length: len }, () => (Math.random() < 0.5 ? '0' : '1')).join('');
  const p1 = '1' + randBits(5);
  const p2 = randBits(6);

  const isSingle = Math.random() < 0.5;
  let c1 = '';
  let crossDesc = '';
  let crossExplain = '';

  if (isSingle) {
    const cut = pick([2, 3, 4]);
    c1 = p1.slice(0, cut) + p2.slice(cut);
    crossDesc = `lai ghép **một điểm (Single-point crossover)** sau bit thứ ${cut} (tính từ trái sang phải, lấy ${cut} bit đầu của $P_1$ ghép với ${6 - cut} bit cuối của $P_2$)`;
    crossExplain = `Lấy ${cut} bit đầu của $P_1$ (\`${p1.slice(0, cut)}\`) + ${6 - cut} bit cuối của $P_2$ (\`${p2.slice(cut)}\`) $\\implies C_1 = \\texttt{${c1}}$`;
  } else {
    const mask = '1' + randBits(5);
    c1 = Array.from({ length: 6 }, (_, i) => (mask[i] === '1' ? p1[i] : p2[i])).join('');
    crossDesc = `lai ghép **đồng nhất (Uniform crossover)** với mặt nạ bit $M = \\texttt{${mask}}$ (nếu $M_i = 1$ lấy bit của $P_1$, nếu $M_i = 0$ lấy bit của $P_2$)`;
    crossExplain = `Đối chiếu từng vị trí theo mặt nạ $M = \\texttt{${mask}}$ ($1 \\to P_1, \\ 0 \\to P_2$) $\\implies C_1 = \\texttt{${c1}}$`;
  }

  const fields: GeneratedField[] = [
    {
      id: 'pr_h1',
      label: 'Xác suất chọn lọc Pr(h₁)',
      expectedValue: roundTo(pr1, 4),
      tolerance: 0.005,
      hint: 'f(h₁) / Σ f(h_j)',
    },
    {
      id: 'pr_h2',
      label: 'Xác suất chọn lọc Pr(h₂)',
      expectedValue: roundTo(pr2, 4),
      tolerance: 0.005,
      hint: 'f(h₂) / Σ f(h_j)',
    },
    {
      id: 'exp_h1',
      label: 'Số lượng kỳ vọng E[n(h₁)] khi chọn 4 cá thể',
      expectedValue: roundTo(exp1, 4),
      tolerance: 0.005,
      hint: '4 * Pr(h₁)',
    },
    {
      id: 'c1',
      label: 'Chuỗi 6 bit con C₁',
      expectedValue: Number(c1),
      tolerance: 0,
      hint: 'Nhập đúng 6 bit liền nhau (ví dụ: 101101)',
    },
  ];

  const prompt = `**Phần A (Chọn lọc bánh xe Roulette):** Một quần thể gồm 4 giả thuyết có độ thích nghi lần lượt là $f(h_1)=${f1}, \\ f(h_2)=${f2}, \\ f(h_3)=${f3}, \\ f(h_4)=${f4}$. Hãy tính xác suất chọn lọc $Pr(h_1)$, $Pr(h_2)$ theo tỷ lệ độ thích nghi (Fitness-Proportionate) và số bản sao kỳ vọng của $h_1$ nếu chọn $N=4$ cá thể.

**Phần B (Lai ghép):** Cho hai chuỗi cha mẹ 6 bit $P_1 = \\texttt{${p1}}$ và $P_2 = \\texttt{${p2}}$. Hãy thực hiện ${crossDesc} để tìm chuỗi con thứ nhất $C_1$.`;

  const solution = `**Phần A: Fitness-Proportionate Selection**
Tổng độ thích nghi của quần thể:
$$\\sum_{j=1}^4 f(h_j) = ${f1} + ${f2} + ${f3} + ${f4} = ${targetSum}$$
- $Pr(h_1) = \\frac{${f1}}{${targetSum}} = ${roundTo(pr1, 4)}$
- $Pr(h_2) = \\frac{${f2}}{${targetSum}} = ${roundTo(pr2, 4)}$
- Số bản sao kỳ vọng của $h_1$ khi chọn 4 cá thể: $E[n(h_1)] = 4 \\cdot Pr(h_1) = 4 \\cdot ${roundTo(pr1, 4)} = ${roundTo(exp1, 4)}$

**Phần B: Lai ghép chuỗi bit**
- $P_1 = \\texttt{${p1}}$
- $P_2 = \\texttt{${p2}}$
- ${crossExplain}`;

  return {
    typeId: 'ga_selection_crossover',
    typeName: 'Chọn lọc & Lai ghép trong Giải thuật Di truyền',
    moduleId: 'm05',
    prompt,
    fields,
    solution,
  };
}

function genAdaboostRound(): GeneratedProblem {
  const weightPresets = [
    [0.25, 0.25, 0.25, 0.25],
    [0.2, 0.2, 0.2, 0.2, 0.2],
    [0.1, 0.2, 0.3, 0.4],
    [0.1, 0.15, 0.25, 0.25, 0.25],
  ];
  const weights = pick(weightPresets);
  const n = weights.length;

  // Choose 1 or 2 misclassified indices so 0 < eps < 0.5
  let missMask: boolean[] = Array(n).fill(false);
  let eps = 0;
  for (let attempt = 0; attempt < 30; attempt++) {
    const idx1 = randInt(0, n - 1);
    const idx2 = Math.random() < 0.5 ? randInt(0, n - 1) : -1;
    const candMask = weights.map((_, i) => i === idx1 || i === idx2);
    const candEps = weights.reduce((acc, w, i) => (candMask[i] ? acc + w : acc), 0);
    if (candEps >= 0.1 && candEps <= 0.45) {
      missMask = candMask;
      eps = roundTo(candEps, 4);
      break;
    }
  }
  if (eps === 0) {
    missMask = weights.map((_, i) => i === 0);
    eps = weights[0];
  }

  const alpha = Math.log((1 - eps) / eps);
  const missIdx = missMask.findIndex((m) => m);
  const okIdx = missMask.findIndex((m) => !m);

  // Bishop unnormalized: miss -> w * exp(alpha) = w * (1 - eps) / eps; ok -> w * 1
  const unnorm = weights.map((w, i) => (missMask[i] ? w * ((1 - eps) / eps) : w));
  const Z = unnorm.reduce((a, b) => a + b, 0); // equals 2 * (1 - eps)
  const wNew = unnorm.map((u) => u / Z);

  const fields: GeneratedField[] = [
    {
      id: 'eps_m',
      label: 'Sai số có trọng số ε_m',
      expectedValue: roundTo(eps, 4),
      tolerance: 0.005,
      hint: 'Tổng trọng số các mẫu bị đoán sai',
    },
    {
      id: 'alpha_m',
      label: 'Trọng số mô hình α_m (chuẩn Bishop)',
      expectedValue: roundTo(alpha, 4),
      tolerance: 0.01,
      hint: 'ln((1 - ε_m) / ε_m)',
    },
    {
      id: 'w_miss_new',
      label: `Trọng số chuẩn hóa mới mẫu x_${missIdx + 1} (đoán sai)`,
      expectedValue: roundTo(wNew[missIdx], 4),
      tolerance: 0.005,
      hint: 'w / (2 * ε_m)',
    },
    {
      id: 'w_ok_new',
      label: `Trọng số chuẩn hóa mới mẫu x_${okIdx + 1} (đoán đúng)`,
      expectedValue: roundTo(wNew[okIdx], 4),
      tolerance: 0.005,
      hint: 'w / (2 * (1 - ε_m))',
    },
  ];

  const rows = weights
    .map((w, i) => {
      const y = i % 2 === 0 ? '+1' : '-1';
      const pred = missMask[i] ? (y === '+1' ? '-1' : '+1') : y;
      const status = missMask[i] ? 'Sai' : 'Đúng';
      return `| $x_${i + 1}$ | ${w} | $${y}$ | $${pred}$ | ${status} |`;
    })
    .join('\n');

  const prompt = `Trong một vòng AdaBoost (quy ước **Bishop PRML**: $\\alpha_m = \\ln\\frac{1-\\epsilon_m}{\\epsilon_m}$), xét ${n} mẫu huấn luyện với trọng số hiện tại $w^{(m)}$ và dự đoán của bộ học yếu $h_m$:

| Mẫu | Trọng số $w_n^{(m)}$ | Nhãn thật $t_n$ | Dự đoán $h_m(x_n)$ | Kết quả |
|---|---|---|---|---|
${rows}

Hãy tính $\\epsilon_m$, $\\alpha_m$, và trọng số sau khi chuẩn hóa $w_{${missIdx + 1}}^{(m+1)}$ (mẫu đoán sai), $w_{${okIdx + 1}}^{(m+1)}$ (mẫu đoán đúng).`;

  const missTerms = weights
    .map((w, i) => (missMask[i] ? `${w}` : null))
    .filter(Boolean)
    .join(' + ');

  const solution = `**Bước 1: Sai số có trọng số $\\epsilon_m$**
$$\\epsilon_m = \\sum_{n: h_m(x_n) \\neq t_n} w_n^{(m)} = ${missTerms} = ${roundTo(eps, 4)}$$

**Bước 2: Hệ số bỏ phiếu $\\alpha_m$ (Bishop)**
$$\\alpha_m = \\ln\\left(\\frac{1 - \\epsilon_m}{\\epsilon_m}\\right) = \\ln\\left(\\frac{${roundTo(1 - eps, 4)}}{${roundTo(eps, 4)}}\\right) \\approx ${roundTo(alpha, 4)}$$

**Bước 3: Cập nhật chưa chuẩn hóa & Chuẩn hóa**
Theo công thức $\\tilde{w}_n^{(m+1)} = w_n^{(m)} \\exp\\big(\\alpha_m \\mathbb{I}(h_m(x_n) \\neq t_n)\\big)$:
- Với mẫu đoán **sai**: nhân với $e^{\\alpha_m} = \\frac{1-\\epsilon_m}{\\epsilon_m} = ${roundTo((1 - eps) / eps, 4)}$.
- Với mẫu đoán **đúng**: giữ nguyên ($e^0 = 1$).
Tổng chuẩn hóa $Z_m = \\sum_{n} \\tilde{w}_n^{(m+1)} = 2(1 - \\epsilon_m) = ${roundTo(Z, 4)}$.
- Mẫu $x_{${missIdx + 1}}$ (đoán sai):
$$w_{${missIdx + 1}}^{(m+1)} = \\frac{${weights[missIdx]} \\cdot ${roundTo((1 - eps) / eps, 4)}}{${roundTo(Z, 4)}} = \\frac{${weights[missIdx]}}{2 \\cdot ${roundTo(eps, 4)}} \\approx ${roundTo(wNew[missIdx], 4)}$$
- Mẫu $x_{${okIdx + 1}}$ (đoán đúng):
$$w_{${okIdx + 1}}^{(m+1)} = \\frac{${weights[okIdx]}}{${roundTo(Z, 4)}} = \\frac{${weights[okIdx]}}{2 \\cdot ${roundTo(1 - eps, 4)}} \\approx ${roundTo(wNew[okIdx], 4)}$$`;

  return {
    typeId: 'adaboost_round',
    typeName: 'Một vòng cập nhật AdaBoost (chuẩn Bishop)',
    moduleId: 'm03',
    prompt,
    fields,
    solution,
  };
}

function genSvmMargin(): GeneratedProblem {
  const triples: [number, number, number][] = [
    [3, 4, 5],
    [4, 3, 5],
    [-3, 4, 5],
    [3, -4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [-5, 12, 13],
  ];
  const [w1, w2, normW] = pick(triples);
  const b = randInt(-5, 5);
  let x1 = randInt(-3, 4);
  let x2 = randInt(-3, 4);
  let val = w1 * x1 + w2 * x2 + b;
  if (val === 0) {
    x1 += 1;
    val = w1 * x1 + w2 * x2 + b;
  }

  const signedDist = val / normW;
  const absDist = Math.abs(val) / normW;

  const C = pick([0.5, 1, 2, 5]);
  const xi1 = pick([0, 0.2, 0.4, 0.5, 1.0]);
  const xi2 = pick([0.2, 0.5, 0.8, 1.2, 1.5]);
  const softObj = 0.5 * normW * normW + C * (xi1 + xi2);

  const fields: GeneratedField[] = [
    {
      id: 'norm_w',
      label: 'Chuẩn Euclidean ||w||',
      expectedValue: normW,
      tolerance: 0.005,
      hint: '√(w₁² + w₂²)',
    },
    {
      id: 'signed_dist',
      label: 'Khoảng cách có dấu tới siêu phẳng',
      expectedValue: roundTo(signedDist, 4),
      tolerance: 0.005,
      hint: '(w^T x + b) / ||w|| (chú ý dấu âm/dương)',
    },
    {
      id: 'abs_dist',
      label: 'Khoảng cách hình học |d(A)|',
      expectedValue: roundTo(absDist, 4),
      tolerance: 0.005,
      hint: '|w^T x + b| / ||w||',
    },
    {
      id: 'soft_obj',
      label: 'Giá trị hàm mục tiêu Soft-Margin J(w, ξ)',
      expectedValue: roundTo(softObj, 4),
      tolerance: 0.01,
      hint: '0.5 * ||w||² + C * (ξ₁ + ξ₂)',
    },
  ];

  const prompt = `Cho siêu phẳng phân tách tuyến tính trong SVM có vector pháp tuyến $\\mathbf{w} = (${w1}, ${w2})^T$ và hệ số chệch $b = ${b}$.
1. Xét điểm $A = (${x1}, ${x2})^T$. Hãy tính chuẩn $\\|\\mathbf{w}\\|$, khoảng cách có dấu $\\frac{\\mathbf{w}^T\\mathbf{x}_A + b}{\\|\\mathbf{w}\\|}$ và khoảng cách hình học tuyệt đối từ $A$ đến siêu phẳng.
2. Giả sử bài toán Soft-Margin SVM dùng hệ số phạt $C = ${C}$ và có 2 điểm vi phạm lề với biến bù slack $\\xi_1 = ${xi1}, \\ \\xi_2 = ${xi2}$ (các điểm khác có $\\xi_i = 0$). Tính giá trị hàm mục tiêu gốc $J(\\mathbf{w}, \\boldsymbol{\\xi}) = \\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum_i \\xi_i$.`;

  const solution = `**Bước 1: Chuẩn $\\|\\mathbf{w}\\|$**
$$\\|\\mathbf{w}\\| = \\sqrt{(${w1})^2 + (${w2})^2} = \\sqrt{${w1 * w1 + w2 * w2}} = ${normW}$$

**Bước 2: Khoảng cách có dấu và khoảng cách tuyệt đối tại $A(${x1}, ${x2})$**
$$y(A) = \\mathbf{w}^T\\mathbf{x}_A + b = (${w1})(${x1}) + (${w2})(${x2}) + (${b}) = ${val}$$
- Khoảng cách có dấu: $d_{\\text{signed}}(A) = \\frac{${val}}{${normW}} = ${roundTo(signedDist, 4)}$
- Khoảng cách tuyệt đối: $|d(A)| = \\frac{|${val}|}{${normW}} = ${roundTo(absDist, 4)}$

**Bước 3: Hàm mục tiêu Soft-Margin SVM**
$$J(\\mathbf{w}, \\boldsymbol{\\xi}) = \\frac{1}{2}\\|\\mathbf{w}\\|^2 + C(\\xi_1 + \\xi_2) = \\frac{1}{2}(${normW}^2) + ${C}(${xi1} + ${xi2}) = ${0.5 * normW * normW} + ${roundTo(C * (xi1 + xi2), 4)} = ${roundTo(softObj, 4)}$$`;

  return {
    typeId: 'svm_margin',
    typeName: 'Khoảng cách Siêu phẳng & Soft-Margin SVM',
    moduleId: 'm07',
    prompt,
    fields,
    solution,
  };
}

function genMlpMomentum(): GeneratedProblem {
  const x1 = pick([1, 2, -1]);
  const x2 = pick([1, 2, 3]);
  const w11 = pick([0.5, 1, 1.5]);
  const w12 = pick([0.5, -0.5, 1]);
  const b1 = pick([0, 0.5, -0.5]);
  let z1 = roundTo(w11 * x1 + w12 * x2 + b1, 4);
  if (z1 <= 0) {
    // ensure z1 > 0 so one unit is active
    z1 = roundTo(Math.abs(z1) + 1, 4);
  }
  const actualB1 = roundTo(z1 - (w11 * x1 + w12 * x2), 4);
  const a1 = Math.max(0, z1);

  // ensure z2 < 0 so ReLU clips it to 0
  const w21 = pick([-1, -0.5, 0.5]);
  const w22 = pick([-1, -1.5, -0.5]);
  const b2 = roundTo(-Math.abs(w21 * x1 + w22 * x2) - 0.5, 4);
  const z2 = roundTo(w21 * x1 + w22 * x2 + b2, 4);
  const a2 = Math.max(0, z2); // 0

  const v1 = pick([0.4, 0.5, 0.8, 1.2]);
  const v2 = pick([-0.6, 0.7, 1.5]);
  const bo = pick([0.1, 0.2, -0.2, 0.5]);
  const yHat = roundTo(v1 * a1 + v2 * a2 + bo, 4);

  // Momentum update: v_t = beta * v_{t-1} + (1 - beta) * g_t; theta_t = theta_{t-1} - eta * v_t
  const beta = 0.9;
  const eta = pick([0.05, 0.1, 0.2]);
  const thetaPrev = pick([1.0, 2.0, -1.0, 0.5]);
  const vPrev = pick([0.5, 1.0, -1.0, 1.5]);
  const gCur = pick([1.0, 2.0, -1.0, -2.0]);
  const vCur = roundTo(beta * vPrev + (1 - beta) * gCur, 4);
  const thetaCur = roundTo(thetaPrev - eta * vCur, 4);

  const fields: GeneratedField[] = [
    {
      id: 'a1',
      label: 'Đầu ra ẩn a₁ = ReLU(z₁)',
      expectedValue: a1,
      tolerance: 0.005,
      hint: 'max(0, w₁₁x₁ + w₁₂x₂ + b₁)',
    },
    {
      id: 'yhat',
      label: 'Đầu ra dự đoán ŷ',
      expectedValue: yHat,
      tolerance: 0.005,
      hint: 'v₁a₁ + v₂a₂ + b_o (chú ý ReLU(z₂))',
    },
    {
      id: 'v_t',
      label: 'Vận tốc Momentum mới v_t',
      expectedValue: vCur,
      tolerance: 0.005,
      hint: 'β v_{t-1} + (1 - β) g_t',
    },
    {
      id: 'theta_t',
      label: 'Tham số mới θ_t',
      expectedValue: thetaCur,
      tolerance: 0.005,
      hint: 'θ_{t-1} - η v_t',
    },
  ];

  const prompt = `**Phần A (Lan truyền thẳng MLP + ReLU):** Xét mạng MLP có đầu vào $\\mathbf{x} = (${x1}, ${x2})^T$, 2 nơ-ron ẩn dùng hàm kích hoạt $\\text{ReLU}(z) = \\max(0, z)$:
- Nơ-ron ẩn 1: $z_1 = (${w11})x_1 + (${w12})x_2 + (${actualB1})$, $a_1 = \\text{ReLU}(z_1)$
- Nơ-ron ẩn 2: $z_2 = (${w21})x_1 + (${w22})x_2 + (${b2})$, $a_2 = \\text{ReLU}(z_2)$
- Lớp ra tuyến tính: $\\hat{y} = (${v1})a_1 + (${v2})a_2 + (${bo})$

**Phần B (Tối ưu Momentum):** Cho một tham số $\\theta_{t-1} = ${thetaPrev}$, vận tốc trước đó $v_{t-1} = ${vPrev}$, gradient hiện tại $g_t = ${gCur}$, hệ số động lượng $\\beta = ${beta}$ và tốc độ học $\\eta = ${eta}$. Áp dụng quy tắc cập nhật (EMA Momentum):
$$v_t = \\beta v_{t-1} + (1 - \\beta) g_t, \\qquad \\theta_t = \\theta_{t-1} - \\eta v_t$$
Hãy tính $a_1$, $\\hat{y}$, $v_t$ và $\\theta_t$.`;

  const solution = `**Phần A: Lan truyền thẳng MLP**
- $z_1 = (${w11})(${x1}) + (${w12})(${x2}) + (${actualB1}) = ${z1} \\implies a_1 = \\max(0, ${z1}) = ${a1}$
- $z_2 = (${w21})(${x1}) + (${w22})(${x2}) + (${b2}) = ${z2} < 0 \\implies a_2 = \\max(0, ${z2}) = 0$
- $\\hat{y} = (${v1})(${a1}) + (${v2})(0) + (${bo}) = ${yHat}$

**Phần B: Cập nhật Momentum**
- $v_t = ${beta} \\cdot (${vPrev}) + (1 - ${beta}) \\cdot (${gCur}) = ${roundTo(beta * vPrev, 4)} + ${roundTo(0.1 * gCur, 4)} = ${vCur}$
- $\\theta_t = ${thetaPrev} - ${eta} \\cdot (${vCur}) = ${thetaCur}$`;

  return {
    typeId: 'mlp_momentum',
    typeName: 'Lan truyền thẳng MLP ReLU & Cập nhật Momentum',
    moduleId: 'm09',
    prompt,
    fields,
    solution,
  };
}

function genConv2dParams(): GeneratedProblem {
  const F = pick([3, 5, 7]);
  const S = pick([1, 2]);
  const P = pick([0, 1, 2, 3]);
  // Pick H_out and W_out directly so (H_in + 2P - F) is always divisible by S
  const hOut = pick([8, 12, 14, 16, 28, 32]);
  const wOut = Math.random() < 0.6 ? hOut : pick([10, 16, 24, 32]);
  const hIn = (hOut - 1) * S + F - 2 * P;
  const wIn = (wOut - 1) * S + F - 2 * P;
  const cIn = pick([1, 3, 16, 32]);
  const K = pick([8, 16, 32, 64]);

  const paramsPerFilter = F * F * cIn + 1;
  const totalParams = paramsPerFilter * K;

  const fields: GeneratedField[] = [
    {
      id: 'h_out',
      label: 'Chiều cao đầu ra H_out',
      expectedValue: hOut,
      tolerance: 0,
      hint: '⌊(H_in + 2P - F) / S⌋ + 1',
    },
    {
      id: 'w_out',
      label: 'Chiều rộng đầu ra W_out',
      expectedValue: wOut,
      tolerance: 0,
      hint: '⌊(W_in + 2P - F) / S⌋ + 1',
    },
    {
      id: 'params_per_filter',
      label: 'Số tham số của 1 bộ lọc (gồm 1 bias)',
      expectedValue: paramsPerFilter,
      tolerance: 0,
      hint: 'F * F * C_in + 1',
    },
    {
      id: 'total_params',
      label: 'Tổng tham số huấn luyện của cả lớp Conv2D',
      expectedValue: totalParams,
      tolerance: 0,
      hint: '(F * F * C_in + 1) * K',
    },
  ];

  const prompt = `Một lớp tích chập **Conv2D** nhận tensor ảnh đầu vào có kích thước $H_{\\text{in}} \\times W_{\\text{in}} \\times C_{\\text{in}} = ${hIn} \\times ${wIn} \\times ${cIn}$. Lớp này sử dụng $K = ${K}$ bộ lọc (filters) kích thước $F \\times F = ${F} \\times ${F}$, bước trượt $S = ${S}$, phần đệm $P = ${P}$ và có sử dụng hệ số chệch (**bias**) cho mỗi bộ lọc.

Hãy tính chiều cao $H_{\\text{out}}$, chiều rộng $W_{\\text{out}}$ của bản đồ đặc trưng đầu ra, số tham số của 1 bộ lọc, và tổng số tham số huấn luyện của toàn lớp Conv2D.`;

  const solution = `**Bước 1: Kích thước không gian đầu ra**
$$H_{\\text{out}} = \\left\\lfloor \\frac{H_{\\text{in}} + 2P - F}{S} \\right\\rfloor + 1 = \\frac{${hIn} + 2(${P}) - ${F}}{${S}} + 1 = \\frac{${hIn + 2 * P - F}}{${S}} + 1 = ${hOut}$$
$$W_{\\text{out}} = \\left\\lfloor \\frac{W_{\\text{in}} + 2P - F}{S} \\right\\rfloor + 1 = \\frac{${wIn} + 2(${P}) - ${F}}{${S}} + 1 = \\frac{${wIn + 2 * P - F}}{${S}} + 1 = ${wOut}$$
(Tensor đầu ra có kích thước $${hOut} \\times ${wOut} \\times ${K}$.)

**Bước 2: Số tham số huấn luyện**
- Mỗi bộ lọc có kích thước $F \\times F \\times C_{\\text{in}} = ${F} \\times ${F} \\times ${cIn} = ${F * F * cIn}$ trọng số, cộng thêm $1$ bias:
$$\\text{Params}_{1\\text{ filter}} = ${F} \\cdot ${F} \\cdot ${cIn} + 1 = ${paramsPerFilter}$$
- Toàn bộ $K = ${K}$ bộ lọc:
$$\\text{Total Params} = ${paramsPerFilter} \\times ${K} = ${totalParams}$$`;

  return {
    typeId: 'conv2d_params',
    typeName: 'Kích thước đầu ra & Tham số lớp Conv2D',
    moduleId: 'm12',
    prompt,
    fields,
    solution,
  };
}

export function generateProblem(typeId: string): GeneratedProblem {
  switch (typeId) {
    case 'confusion_matrix':
      return genConfusionMatrix();
    case 'decision_tree_split':
      return genDecisionTreeSplit();
    case 'bayes_beta':
      return genBayesBeta();
    case 'ga_selection_crossover':
      return genGaSelectionCrossover();
    case 'adaboost_round':
      return genAdaboostRound();
    case 'svm_margin':
      return genSvmMargin();
    case 'mlp_momentum':
      return genMlpMomentum();
    case 'conv2d_params':
      return genConv2dParams();
    case 'linear_logistic_reg':
      return genLinearLogisticReg();
    case 'hmm_forward_viterbi':
      return genHmmForwardViterbi();
    default:
      return genConfusionMatrix();
  }
}

function genLinearLogisticReg(): GeneratedProblem {
  const x1 = pick([1, 2]);
  const x2 = pick([2, 3, 4]);
  const t1 = randInt(2, 5);
  const t2 = randInt(4, 9);
  const lam = pick([1, 2, 3]);
  const sumX2 = x1 * x1 + x2 * x2;
  const sumXT = x1 * t1 + x2 * t2;
  const wRidge = roundTo(sumXT / (lam + sumX2), 4);

  const z = pick([-1, 0, 1, 2]);
  const xSample = pick([1, 2, 3]);
  const yLabel = pick([0, 1]);
  const yHat = roundTo(1 / (1 + Math.exp(-z)), 4);
  const gradW = roundTo((yHat - yLabel) * xSample, 4);
  const rWeight = roundTo(yHat * (1 - yHat), 4);

  const fields: GeneratedField[] = [
    {
      id: 'w_ridge',
      label: 'Nghiệm Ridge w_ridge',
      expectedValue: wRidge,
      tolerance: 0.005,
      hint: '(x₁t₁ + x₂t₂) / (λ + x₁² + x₂²)',
    },
    {
      id: 'y_hat',
      label: 'Xác suất Logistic ŷ = σ(z)',
      expectedValue: yHat,
      tolerance: 0.003,
      hint: '1 / (1 + e^{-z})',
    },
    {
      id: 'grad_w',
      label: 'Gradient Δw = (ŷ - y)x',
      expectedValue: gradW,
      tolerance: 0.005,
      hint: '(ŷ - y) * x',
    },
    {
      id: 'r_weight',
      label: 'Trọng số IRLS R_nn = ŷ(1 - ŷ)',
      expectedValue: rWeight,
      tolerance: 0.003,
      hint: 'ŷ * (1 - ŷ)',
    },
  ];

  const prompt = String.raw`**Phần A (Ridge Regression 1D không bias):** Cho $2$ mẫu $(x_1, t_1) = (${x1}, ${t1})$ và $(x_2, t_2) = (${x2}, ${t2})$ với hệ số phạt $\lambda = ${lam}$. Tính nghiệm đóng $w_{\text{ridge}} = (\lambda + \sum x_n^2)^{-1}\sum x_n t_n$.

**Phần B (Logistic Regression & IRLS):** Xét $1$ mẫu dữ liệu có đặc trưng $x = ${xSample}$, nhãn $y = ${yLabel}$, điểm số logit hiện tại $z = ${z}$. Tính xác suất dự đoán $\hat{y} = \sigma(z)$, gradient $\Delta w = (\hat{y} - y)x$ và trọng số đường chéo $R_{nn} = \hat{y}(1 - \hat{y})$ trong ma trận Hessian $H = X^\top R X$.`;

  const solution = String.raw`**Phần A: Ridge Regression**
$$w_{\text{ridge}} = \frac{${x1}\cdot${t1} + ${x2}\cdot${t2}}{${lam} + ${x1}^2 + ${x2}^2} = \frac{${sumXT}}{${lam + sumX2}} \approx ${wRidge}$$

**Phần B: Logistic Regression & IRLS**
- $\hat{y} = \frac{1}{1 + e^{-(${z})}} \approx ${yHat}$
- $\Delta w = (\hat{y} - y)x = (${yHat} - ${yLabel}) \times ${xSample} \approx ${gradW}$
- $R_{nn} = \hat{y}(1 - \hat{y}) = ${yHat}(1 - ${yHat}) \approx ${rWeight}$`;

  return {
    typeId: 'linear_logistic_reg',
    typeName: 'Hồi quy Ridge 1D & Bước cập nhật Logistic / IRLS',
    moduleId: 'm13',
    prompt,
    fields,
    solution,
  };
}

function genHmmForwardViterbi(): GeneratedProblem {
  const pi1 = pick([0.4, 0.5, 0.6, 0.7]);
  const pi2 = roundTo(1 - pi1, 2);
  const a11 = pick([0.6, 0.7, 0.8]);
  const a12 = roundTo(1 - a11, 2);
  const a21 = pick([0.2, 0.3, 0.4]);
  const a22 = roundTo(1 - a21, 2);

  const b1R = pick([0.3, 0.5, 0.6, 0.8]);
  const b1Y = roundTo(1 - b1R, 2);
  const b2R = pick([0.2, 0.4, 0.7]);
  const b2Y = roundTo(1 - b2R, 2);

  const o1 = pick(['R', 'Y'] as const);
  const o2 = pick(['R', 'Y'] as const);
  const b1o1 = o1 === 'R' ? b1R : b1Y;
  const b2o1 = o1 === 'R' ? b2R : b2Y;
  const b1o2 = o2 === 'R' ? b1R : b1Y;
  const b2o2 = o2 === 'R' ? b2R : b2Y;

  const alpha1_1 = roundTo(pi1 * b1o1, 4);
  const alpha1_2 = roundTo(pi2 * b2o1, 4);

  const sumTo1 = alpha1_1 * a11 + alpha1_2 * a21;
  const sumTo2 = alpha1_1 * a12 + alpha1_2 * a22;
  const alpha2_1 = roundTo(sumTo1 * b1o2, 4);
  const alpha2_2 = roundTo(sumTo2 * b2o2, 4);
  const pObs = roundTo(alpha2_1 + alpha2_2, 4);

  const maxTo1 = Math.max(alpha1_1 * a11, alpha1_2 * a21);
  const maxTo2 = Math.max(alpha1_1 * a12, alpha1_2 * a22);
  const delta2_1 = roundTo(maxTo1 * b1o2, 4);
  const delta2_2 = roundTo(maxTo2 * b2o2, 4);
  const pStar = roundTo(Math.max(delta2_1, delta2_2), 4);

  const fields: GeneratedField[] = [
    {
      id: 'alpha1_1',
      label: 'α₁(s₁) = δ₁(s₁)',
      expectedValue: alpha1_1,
      tolerance: 0.002,
      hint: 'π₁ * b₁(O₁)',
    },
    {
      id: 'alpha1_2',
      label: 'α₁(s₂) = δ₁(s₂)',
      expectedValue: alpha1_2,
      tolerance: 0.002,
      hint: 'π₂ * b₂(O₁)',
    },
    {
      id: 'p_obs',
      label: 'Xác suất chuỗi P(O | λ) (Forward)',
      expectedValue: pObs,
      tolerance: 0.002,
      hint: 'α₂(s₁) + α₂(s₂)',
    },
    {
      id: 'p_star',
      label: 'Xác suất đường đi tối ưu P* (Viterbi)',
      expectedValue: pStar,
      tolerance: 0.002,
      hint: 'max(δ₂(s₁), δ₂(s₂))',
    },
  ];

  const prompt = String.raw`Cho mô hình HMM 2 trạng thái $\{s_1, s_2\}$ và 2 quan sát $\{R, Y\}$:
- Khởi đầu: $\pi = [${pi1},\; ${pi2}]$
- Chuyển trạng thái: $A = \begin{bmatrix} ${a11} & ${a12} \\ ${a21} & ${a22} \end{bmatrix}$
- Phát xạ (cột $R, Y$): $B = \begin{bmatrix} ${b1R} & ${b1Y} \\ ${b2R} & ${b2Y} \end{bmatrix}$

Quan sát chuỗi $O = (O_1 = ${o1},\; O_2 = ${o2})$. Hãy tính $\alpha_1(s_1)$, $\alpha_1(s_2)$, xác suất chuỗi quan sát $P(O \mid \lambda)$ theo **Forward**, và xác suất đường đi tốt nhất $P^*$ theo **Viterbi**.`;

  const solution = String.raw`**Bước $t = 1$ ($O_1 = ${o1}$):**
- $\alpha_1(s_1) = \delta_1(s_1) = ${pi1} \times ${b1o1} = ${alpha1_1}$
- $\alpha_1(s_2) = \delta_1(s_2) = ${pi2} \times ${b2o1} = ${alpha1_2}$

**Bước $t = 2$ ($O_2 = ${o2}$) — Thuật toán Forward (lấy TỔNG):**
- $\alpha_2(s_1) = (${alpha1_1}\cdot ${a11} + ${alpha1_2}\cdot ${a21}) \times ${b1o2} = ${roundTo(sumTo1, 4)} \times ${b1o2} \approx ${alpha2_1}$
- $\alpha_2(s_2) = (${alpha1_1}\cdot ${a12} + ${alpha1_2}\cdot ${a22}) \times ${b2o2} = ${roundTo(sumTo2, 4)} \times ${b2o2} \approx ${alpha2_2}$
- $P(O \mid \lambda) = \alpha_2(s_1) + \alpha_2(s_2) \approx ${pObs}$

**Bước $t = 2$ — Thuật toán Viterbi (lấy MAX):**
- $\delta_2(s_1) = \max(${roundTo(alpha1_1 * a11, 4)}, ${roundTo(alpha1_2 * a21, 4)}) \times ${b1o2} \approx ${delta2_1}$
- $\delta_2(s_2) = \max(${roundTo(alpha1_1 * a12, 4)}, ${roundTo(alpha1_2 * a22, 4)}) \times ${b2o2} \approx ${delta2_2}$
- $P^* = \max(\delta_2(s_1), \delta_2(s_2)) \approx ${pStar}$`;

  return {
    typeId: 'hmm_forward_viterbi',
    typeName: 'Chuỗi Quan Sát HMM: Forward & Viterbi (2 Bước)',
    moduleId: 'm08',
    prompt,
    fields,
    solution,
  };
}
