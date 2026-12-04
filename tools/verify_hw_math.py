from pathlib import Path
import json
import math
import os
import sys
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = str(REPO_ROOT / "docs" / "extracted" / "hw_ground_truth.json")


def H_bin(p, q):
    tot = p + q
    if tot == 0:
        return 0.0
    res = 0.0
    for c in (p, q):
        if c > 0:
            r = c / tot
            res -= r * math.log2(r)
    return res


def main():
    gt = {}

    # 1. Introduction_ML_HW_VN.pdf
    # Q1: CM = [[80, 10], [5, 105]] -> TP=80, FN=10, FP=5, TN=105
    tp, fn, fp, tn = 80, 10, 5, 105
    acc1 = (tp + tn) / (tp + fn + fp + tn)
    prec1 = tp / (tp + fp)
    rec1 = tp / (tp + fn)
    f1_1 = 2 * prec1 * rec1 / (prec1 + rec1)

    # Q2: y = [2,4,6,8], yhat = [1.8, 3.9, 6.2, 8.1]
    y2 = np.array([2.0, 4.0, 6.0, 8.0])
    yh2 = np.array([1.8, 3.9, 6.2, 8.1])
    mae2 = float(np.mean(np.abs(y2 - yh2)))
    mse2 = float(np.mean((y2 - yh2) ** 2))
    rmse2 = float(math.sqrt(mse2))
    ss_res = float(np.sum((y2 - yh2) ** 2))
    ss_tot = float(np.sum((y2 - np.mean(y2)) ** 2))
    r2_2 = 1.0 - ss_res / ss_tot

    # Q3: f=5, fhat=[4.5, 5.5, 5.0], sigma^2=0
    fhats = np.array([4.5, 5.5, 5.0])
    fmean = float(np.mean(fhats))
    bias2_3 = (fmean - 5.0) ** 2
    var_pop_3 = float(np.mean((fhats - fmean) ** 2))
    var_samp_3 = float(np.var(fhats, ddof=1))

    # Q4: 3-class CM = [[10, 2, 1], [1, 15, 0], [0, 1, 20]]
    cm3 = np.array([[10, 2, 1], [1, 15, 0], [0, 1, 20]], dtype=float)
    acc4 = float(np.trace(cm3) / np.sum(cm3))
    precs = np.diag(cm3) / np.sum(cm3, axis=0)
    macro_prec4 = float(np.mean(precs))
    recs = np.diag(cm3) / np.sum(cm3, axis=1)
    supports = np.sum(cm3, axis=1)
    weighted_rec4 = float(np.sum(recs * supports) / np.sum(supports))

    # Q5: pos=[0.8, 0.6, 0.9], neg=[0.3, 0.4, 0.2]
    pos = [0.8, 0.6, 0.9]
    neg = [0.3, 0.4, 0.2]
    wins = sum(1 for sp in pos for sn in neg if sp > sn)
    auc5 = wins / (len(pos) * len(neg))

    gt["Introduction_ML_HW_VN"] = {
        "q1": {"accuracy": acc1, "precision": prec1, "recall": rec1, "f1": f1_1},
        "q2": {"mae": mae2, "mse": mse2, "rmse": rmse2, "r2": r2_2},
        "q3": {"bias2": bias2_3, "variance_pop": var_pop_3, "variance_sample": var_samp_3, "total_error_pop": bias2_3 + var_pop_3},
        "q4": {"accuracy": acc4, "macro_precision": macro_prec4, "weighted_recall": weighted_rec4, "per_class_prec": precs.tolist()},
        "q5": {"pairs_won": wins, "total_pairs": 9, "auc": auc5},
    }

    # 2. DecisionTree_HW
    # Ex1: Play Tennis 14 samples (9 Yes, 5 No)
    H_S = H_bin(9, 5)
    # Outlook: Sunny(2Y,3N), Overcast(4Y,0N), Rain(3Y,2N)
    I_outlook = (5 / 14) * H_bin(2, 3) + (4 / 14) * H_bin(4, 0) + (5 / 14) * H_bin(3, 2)
    IG_outlook = H_S - I_outlook
    # Humidity: High(3Y,4N), Normal(6Y,1N)
    I_humidity = (7 / 14) * H_bin(3, 4) + (7 / 14) * H_bin(6, 1)
    IG_humidity = H_S - I_humidity
    split_info_outlook = -(5/14)*math.log2(5/14) - (4/14)*math.log2(4/14) - (5/14)*math.log2(5/14)
    gr_outlook = IG_outlook / split_info_outlook
    split_info_humidity = 1.0  # 7/14, 7/14
    gr_humidity = IG_humidity / split_info_humidity

    # Ex2: Temperature continuous
    temp_data = [
        (64, "No"), (65, "No"), (68, "Yes"), (69, "Yes"), (70, "Yes"),
        (71, "Yes"), (72, "No"), (75, "Yes"), (80, "Yes"), (81, "Yes"),
        (83, "No"), (85, "Yes"), (86, "No"), (90, "No")
    ]
    # Note: total Yes = 8, No = 6!
    yes_tot = sum(1 for _, l in temp_data if l == "Yes")
    no_tot = sum(1 for _, l in temp_data if l == "No")
    H_temp = H_bin(yes_tot, no_tot)
    left75 = [l for t, l in temp_data if t <= 75]
    right75 = [l for t, l in temp_data if t > 75]
    H_left75 = H_bin(left75.count("Yes"), left75.count("No"))
    H_right75 = H_bin(right75.count("Yes"), right75.count("No"))
    IG_75 = H_temp - (len(left75)/14)*H_left75 - (len(right75)/14)*H_right75
    GR_75 = IG_75 / 0.8  # given SplitInfo = 0.8 in (d)
    # Compare T=72.5 vs T=77.5
    def calc_ig_t(thresh):
        l = [y for t, y in temp_data if t <= thresh]
        r = [y for t, y in temp_data if t > thresh]
        return H_temp - (len(l)/14)*H_bin(l.count("Yes"), l.count("No")) - (len(r)/14)*H_bin(r.count("Yes"), r.count("No"))
    IG_725 = calc_ig_t(72.5)
    IG_775 = calc_ig_t(77.5)

    # Ex3: Gini parent [5,15], left 8:[4,4], right 12:[1,11]
    gini_p = 1 - (5/20)**2 - (15/20)**2
    gini_l = 1 - (4/8)**2 - (4/8)**2
    gini_r = 1 - (1/12)**2 - (11/12)**2
    delta_gini = gini_p - (8/20)*gini_l - (12/20)*gini_r

    # Ex4: Pruning node t 20:[13,7], leaf1 10:[8,2], leaf2 10:[5,5], pess = obs + 0.5 per leaf
    obs_noprune = 2 + 5
    obs_prune = 7
    pess_noprune = (2 + 0.5) + (5 + 0.5)  # 2 leaves -> +0.5 each = 8.0 (also note if simplified +0.5 once, 7.5; explain standard leaf-wise!)
    pess_prune = 7 + 0.5

    # Ex5: CART R(T)=25, |T|=10; T' R(T')=30, |T'|=4
    ra_05 = 25 + 0.5 * 10
    ra_20_T = 25 + 2.0 * 10
    ra_20_Tp = 30 + 2.0 * 4

    gt["DecisionTree_HW"] = {
        "ex1": {"H_S": H_S, "IG_outlook": IG_outlook, "IG_humidity": IG_humidity, "SplitInfo_outlook": split_info_outlook, "GR_outlook": gr_outlook, "GR_humidity": gr_humidity},
        "ex2": {"yes_total": yes_tot, "no_total": no_tot, "H_S": H_temp, "IG_75": IG_75, "GR_75_given_08": GR_75, "IG_72_5": IG_725, "IG_77_5": IG_775},
        "ex3": {"gini_parent": gini_p, "gini_left": gini_l, "gini_right": gini_r, "delta_gini": delta_gini},
        "ex4": {"obs_noprune": obs_noprune, "obs_prune": obs_prune, "pess_noprune_per_leaf": pess_noprune, "pess_noprune_flat": obs_noprune + 0.5, "pess_prune": pess_prune},
        "ex5": {"R_alpha_05": ra_05, "R_alpha_20_T": ra_20_T, "R_alpha_20_Tp": ra_20_Tp},
    }

    # 3. Ensemble_HW.pdf
    p_oob_n5 = (1 - 1/5) ** 5
    y_bag = (3.2 + 3.5 + 3.0) / 3.0
    errs_sq = [4, 9, 1, 16, 4]
    e_av = sum(errs_sq) / 5.0
    e_com = e_av / 5.0  # uncorrelated zero-mean errors: E[(1/M sum eps)^2] = (1/M^2) sum E[eps^2] = E_AV / M
    eps1 = 0.25 + 0.25
    alpha1 = math.log((1 - eps1) / eps1)
    h4 = 0.8 * 1 + 0.5 * (-1) + 0.3 * 1
    p_maj_7 = sum(math.comb(7, k) * (0.6**k) * (0.4**(7-k)) for k in range(4, 8))
    p_maj_15 = sum(math.comb(15, k) * (0.6**k) * (0.4**(15-k)) for k in range(8, 16))

    gt["Ensemble_HW"] = {
        "q1": {"p_not_in_bootstrap": p_oob_n5, "committee_pred": y_bag},
        "q2": {"E_AV": e_av, "E_COM": e_com},
        "q3": {"eps1": eps1, "alpha1": alpha1, "w2": [0.25, 0.25, 0.25, 0.25]},
        "q4": {"H_x": h4, "Y_M": 1 if h4 > 0 else -1},
        "q5": {"T7": p_maj_7, "T15": p_maj_15},
    }

    # 4. BayesianLearning_HW
    # Q1: P(D)=0.01, P(T+|D)=0.95, P(T-|Dc)=0.90 -> P(T+|Dc)=0.10
    p_tpos = 0.95 * 0.01 + 0.10 * 0.99
    p_d_tpos = (0.95 * 0.01) / p_tpos
    # Q2: 10 flips, 7H, 3T; Beta(2,2)
    p_mle = 7 / 10
    p_map = (7 + 2 - 1) / (10 + 2 + 2 - 2)
    p_mean = (7 + 2) / (10 + 2 + 2)
    # Q3: P(Rain)=0.3, P(Sun)=0.7, P(PredRain|Rain)=0.8, P(PredRain|Sun)=0.1
    p_pred_rain = 0.8 * 0.3 + 0.1 * 0.7
    p_rain_given_pred = (0.8 * 0.3) / p_pred_rain
    p_sun_given_pred = 1.0 - p_rain_given_pred
    eu_umbrella = p_rain_given_pred * 10 + p_sun_given_pred * (-2)
    eu_no_umbrella = p_rain_given_pred * (-10) + p_sun_given_pred * 5
    # Q4: Spam=0.4, NotSpam=0.6; FREE|S=0.7, FREE|NS=0.1; WIN|S=0.6, WIN|NS=0.05
    num_spam = 0.4 * 0.7 * 0.6
    num_not = 0.6 * 0.1 * 0.05
    p_spam_given_fw = num_spam / (num_spam + num_not)

    gt["BayesianLearning_HW"] = {
        "q1": {"P_Tpos": p_tpos, "P_D_given_Tpos": p_d_tpos},
        "q2": {"p_MLE": p_mle, "p_MAP": p_map, "E_p_given_D": p_mean},
        "q3": {"P_PredRain": p_pred_rain, "P_Rain_given_Pred": p_rain_given_pred, "EU_umbrella": eu_umbrella, "EU_no_umbrella": eu_no_umbrella},
        "q4": {"joint_spam": num_spam, "joint_not": num_not, "P_Spam_given_FW": p_spam_given_fw},
    }

    # 5. HW_VN (Genetic Algorithms)
    fits = [10, 20, 5, 15]
    tot_fit = sum(fits)
    probs1 = [f / tot_fit for f in fits]
    exp_cnt = [4 * p for p in probs1]
    fits_sq = [f**2 for f in fits]
    probs1_sq = [f / sum(fits_sq) for f in fits_sq]
    h1 = [1, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0]
    h2 = [0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1]
    sp_c1 = h1[:4] + h2[4:]
    sp_c2 = h2[:4] + h1[4:]
    tp_c1 = h1[:3] + h2[3:8] + h1[8:]
    tp_c2 = h2[:3] + h1[3:8] + h2[8:]
    mask = [1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]
    uni_c1 = [h1[i] if mask[i] == 1 else h2[i] for i in range(11)]
    uni_c2 = [h2[i] if mask[i] == 1 else h1[i] for i in range(11)]
    # Q5: TP=28, FP=4, FN=6, TN=12 (N=50)
    corr_pct = (28 + 12) / 50 * 100
    fit5 = corr_pct ** 2
    # mutated: +2 FP (TN=10, FP=6), -4 FN (TP=32, FN=2) -> correct = 32+10 = 42
    corr_mut_pct = 42 / 50 * 100
    fit5_mut = corr_mut_pct ** 2

    gt["GA_HW_VN"] = {
        "q1": {"probs": probs1, "expected_counts": exp_cnt, "probs_sq": probs1_sq},
        "q2": {
            "single_c1": "".join(map(str, sp_c1)), "single_c2": "".join(map(str, sp_c2)),
            "two_c1": "".join(map(str, tp_c1)), "two_c2": "".join(map(str, tp_c2)),
            "uni_c1": "".join(map(str, uni_c1)), "uni_c2": "".join(map(str, uni_c2)),
        },
        "q4": {"direct_selection": 2, "crossover_offspring": 8, "mutated_hypotheses": 0.5, "total_bits": 140, "expected_bit_flips": 0.5},
        "q5": {"correct_count": 40, "correct_pct": corr_pct, "fitness": fit5, "mut_correct_count": 42, "mut_correct_pct": corr_mut_pct, "mut_fitness": fit5_mut},
    }

    # 6. PCA_LDA_HW.pdf
    S1 = np.array([[5.0, 2.0], [2.0, 2.0]])
    evals1, evecs1 = np.linalg.eigh(S1)
    # Q2: X = [[-2,-1],[-1,-1],[-0.5,0.5],[1,1],[2,1]], u1 = [0.81, 0.59]
    X2 = np.array([[-2.0, -1.0], [-1.0, -1.0], [-0.5, 0.5], [1.0, 1.0], [2.0, 1.0]])
    u1 = np.array([0.81, 0.59])
    z2 = X2 @ u1
    var_z_ddof0 = float(np.var(z2, ddof=0))
    var_z_ddof1 = float(np.var(z2, ddof=1))
    # Q3: x=[1,2,3], mu=[1,1,1], U=[[0.58,0.58,0.58],[0.58,-0.79,0.21],[0.58,0.21,-0.79]]
    x3 = np.array([1.0, 2.0, 3.0])
    mu3 = np.array([1.0, 1.0, 1.0])
    U3 = np.array([[0.58, 0.58, 0.58], [0.58, -0.79, 0.21], [0.58, 0.21, -0.79]])
    Uhat = U3[:, :2]
    xu = Uhat.T @ (x3 - mu3)
    xhat = mu3 + Uhat @ xu
    rec_err = float(np.sum((x3 - xhat) ** 2))
    # Q4: LDA C1=[(1,2),(2,3),(2,2)], C2=[(4,5),(5,6),(5,5)]
    C1 = np.array([[1.0, 2.0], [2.0, 3.0], [2.0, 2.0]])
    C2 = np.array([[4.0, 5.0], [5.0, 6.0], [5.0, 5.0]])
    m1 = np.mean(C1, axis=0)
    m2 = np.mean(C2, axis=0)
    m_all = np.mean(np.vstack([C1, C2]), axis=0)
    SW = sum(np.outer(x - m1, x - m1) for x in C1) + sum(np.outer(x - m2, x - m2) for x in C2)
    SB = 3 * np.outer(m1 - m_all, m1 - m_all) + 3 * np.outer(m2 - m_all, m2 - m_all)
    SB_diff = np.outer(m2 - m1, m2 - m1)
    w_lda = np.linalg.inv(SW) @ (m2 - m1)
    w_lda_norm = w_lda / np.linalg.norm(w_lda)
    # Q5: m1=[1,1], m2=[4,3], m3=[2,5], m=[2.5,3], N=[10,15,5]
    ms = [np.array([1.0, 1.0]), np.array([4.0, 3.0]), np.array([2.0, 5.0])]
    m5 = np.array([2.5, 3.0])
    Ns = [10.0, 15.0, 5.0]
    SB5 = sum(N * np.outer(mi - m5, mi - m5) for N, mi in zip(Ns, ms))

    gt["PCA_LDA_HW"] = {
        "q1": {"eigenvalues": evals1.tolist(), "eigenvectors_cols": evecs1.tolist()},
        "q2": {"z": z2.tolist(), "var_ddof0": var_z_ddof0, "var_ddof1": var_z_ddof1},
        "q3": {"xu": xu.tolist(), "xhat": xhat.tolist(), "recon_error": rec_err},
        "q4": {"m1": m1.tolist(), "m2": m2.tolist(), "m": m_all.tolist(), "SW": SW.tolist(), "SB_slide": SB.tolist(), "SB_diff": SB_diff.tolist(), "w_raw": w_lda.tolist(), "w_norm": w_lda_norm.tolist()},
        "q5": {"SB": SB5.tolist(), "rank_SB": int(np.linalg.matrix_rank(SB5)), "max_dim": 2},
    }

    # 7. SVM_HW.pdf
    # Q1: 2x1 + 3x2 - 6 = 0, A(1,2)
    y_A = 2*1 + 3*2 - 6
    norm_w1 = math.sqrt(2**2 + 3**2)
    signed_dist1 = y_A / norm_w1
    abs_dist1 = abs(signed_dist1)
    # Q2: (1,1):+1, (2,3):-1, (3,2):+1. Let's find exact hard-margin SVM!
    # Line through (1,1) and (3,2) has direction (2,1) -> normal (-1, 2) or (1, -2).
    # w^T (1,1) + b = +1, w^T (3,2) + b = +1 -> 2w1 + w2 = 0 -> w2 = -2w1.
    # For (2,3): 2w1 + 3(-2w1) + b = -1 -> -4w1 + b = -1.
    # For (1,1): w1 - 2w1 + b = +1 -> -w1 + b = +1.
    # Subtract: -3w1 = -2 -> w1 = 2/3, w2 = -4/3, b = 1 + 2/3 = 5/3!
    w_q2 = np.array([2/3, -4/3])
    b_q2 = 5/3
    # Q3: u=(1,2), v=(3,4), K=(1+u.v)^2
    k_q3 = (1 + 1*3 + 2*4) ** 2
    # Q4: C=0.1, ||w||^2=0.5, xi=[0.0, 0.2, 0.7]
    obj4 = 0.5 * 0.5 + 0.1 * (0.0 + 0.2 + 0.7)
    # Q5: SV1=(1,2),+1,0.3; SV2=(2,1),-1,0.3; SV3=(0,1),+1,0.4
    w5 = 0.3 * 1 * np.array([1.0, 2.0]) + 0.3 * (-1) * np.array([2.0, 1.0]) + 0.4 * 1 * np.array([0.0, 1.0])
    b5 = 1.0 - float(w5 @ np.array([1.0, 2.0]))
    y5_11 = float(w5 @ np.array([1.0, 1.0]) + b5)

    gt["SVM_HW"] = {
        "q1": {"y_A": y_A, "norm_w": norm_w1, "signed_dist": signed_dist1, "abs_dist": abs_dist1},
        "q2": {"exact_w": w_q2.tolist(), "exact_b": b_q2},
        "q3": {"K_12_34": k_q3},
        "q4": {"obj": obj4},
        "q5": {"w": w5.tolist(), "b": b5, "y_at_1_1": y5_11},
    }

    # 8. HW.pdf (Discriminative Models)
    # Ex1: f1=y*x1, f2=y*x2, lam=[0.5, -0.2], x=(2,3), Y={-1,+1}
    s_pos1 = 0.5*(1*2) + (-0.2)*(1*3)  # 0.4
    s_neg1 = 0.5*(-1*2) + (-0.2)*(-1*3) # -0.4
    z1 = math.exp(s_pos1) + math.exp(s_neg1)
    p_pos1 = math.exp(s_pos1) / z1
    p_neg1 = math.exp(s_neg1) / z1
    # Ex2: (1,A), (2,B) -> E_emp(f1)=0.5, E_emp(f2)=1.0
    # Ex3: x=(5,10), y=(0,1), y0=0, lam1=0.1, lam2=-0.5, f1=yt*xt, f2=1(yt!=yt-1)
    def crf_score(y_seq):
        y0, y1, y2 = 0, y_seq[0], y_seq[1]
        x1, x2 = 5, 10
        f1_sum = y1 * x1 + y2 * x2
        f2_sum = (1 if y1 != y0 else 0) + (1 if y2 != y1 else 0)
        return 0.1 * f1_sum - 0.5 * f2_sum
    all_y = [(0,0), (0,1), (1,0), (1,1)]
    unnorm = {str(ys): math.exp(crf_score(ys)) for ys in all_y}
    Z_crf = sum(unnorm.values())
    p_01 = unnorm["(0, 1)"] / Z_crf
    p_11 = unnorm["(1, 1)"] / Z_crf
    # Ex5: NB as Exp model: p(c)=0.6, p(x1|c)=0.7, p(x2|c)=0.3; p(cbar)=0.4, p(x1|cbar)=0.2, p(x2|cbar)=0.8
    log_c = math.log(0.6) + math.log(0.7) + math.log(0.3)
    log_cb = math.log(0.4) + math.log(0.2) + math.log(0.8)

    gt["HW_Discriminative"] = {
        "ex1": {"score_pos": s_pos1, "score_neg": s_neg1, "p_pos": p_pos1, "p_neg": p_neg1},
        "ex2": {"E_emp_f1": 0.5, "E_emp_f2": 1.0},
        "ex3": {"Z": Z_crf, "unnorm": unnorm, "p_01": p_01, "p_11": p_11},
        "ex4": {"score_123_num": 2, "score_123_txt": 0, "score_abc123_num": 0, "score_abc123_txt": 1},
        "ex5": {"log_c": log_c, "log_cbar": log_cb, "prob_c": math.exp(log_c)/(math.exp(log_c)+math.exp(log_cb))},
    }

    # 9. ANN_Part1_Homework
    X_a1 = np.array([[1.0, 2.0, 1.0], [1.0, 3.0, 2.0], [1.0, 1.0, 1.0]])
    t_a1 = np.array([4.0, 6.0, 2.0])
    XtX = X_a1.T @ X_a1
    det_XtX = float(np.linalg.det(XtX))
    w_a1 = np.linalg.solve(XtX, X_a1.T @ t_a1)
    # Q2: x1=[1,2], y1=1; x2=[1,1], y2=0; w=[0.5, -0.5]
    sig = lambda z: 1.0 / (1.0 + math.exp(-z))
    yhat1 = sig(0.5*1 + (-0.5)*2) # sig(-0.5)
    yhat2 = sig(0.5*1 + (-0.5)*1) # sig(0) = 0.5
    ce1 = -math.log(yhat1)
    ce2 = -math.log(1 - yhat2)
    # Q3: lam=0.1, w=[0.1, 0.5, -0.3]
    pen_ridge = 0.1 * 0.5 * (0.1**2 + 0.5**2 + (-0.3)**2)
    pen_lasso = 0.1 * (abs(0.1) + abs(0.5) + abs(-0.3))
    # Q4: W1=[[0.5,-0.2],[0.3,0.1]], b1=[0.1,-0.1], W2=[0.4,-0.3], b2=0.2, x=[1.0,0.5]
    W1 = np.array([[0.5, -0.2], [0.3, 0.1]])
    b1 = np.array([0.1, -0.1])
    W2 = np.array([0.4, -0.3])
    b2 = 0.2
    x_mlp = np.array([1.0, 0.5])
    z1_mlp = W1 @ x_mlp + b1
    a1_mlp = np.maximum(0.0, z1_mlp)
    y_mlp = float(W2 @ a1_mlp + b2)

    gt["ANN_Part1_Homework"] = {
        "q1": {"XtX": XtX.tolist(), "det_XtX": det_XtX, "w": w_a1.tolist()},
        "q2": {"yhat1": yhat1, "yhat2": yhat2, "ce1": ce1, "ce2": ce2},
        "q3": {"ridge_penalty": pen_ridge, "lasso_penalty": pen_lasso},
        "q4": {"z1": z1_mlp.tolist(), "a1": a1_mlp.tolist(), "yhat": y_mlp},
    }

    # 10. ANN_Part2_Homework
    # Q1: g=[0.5,-1.2], v_prev=[0.1,-0.3], mu=0.9, eta=0.01, theta_prev=[1.0,-1.0]
    g_m = np.array([0.5, -1.2])
    v_prev = np.array([0.1, -0.3])
    v_new = 0.9 * v_prev + g_m
    theta_new_m = np.array([1.0, -1.0]) - 0.01 * v_new
    # Q2: e=[0.3, -1.5, 2.1], delta=1.0
    errs = [0.3, -1.5, 2.1]
    huber = [0.5*e*e if abs(e) <= 1.0 else 1.0*(abs(e) - 0.5) for e in errs]
    mse_q2 = sum(e*e for e in errs) / 3.0
    # Q3: Adam t=1, g1=[0.1,-0.4], theta0=[0,0], eta=0.001, b1=0.9, b2=0.999, eps=1e-8
    g1 = np.array([0.1, -0.4])
    m1_a = 0.1 * g1
    v1_a = 0.001 * (g1 ** 2)
    m1_hat = m1_a / (1 - 0.9)
    v1_hat = v1_a / (1 - 0.999)
    theta1_adam = -0.001 * m1_hat / (np.sqrt(v1_hat) + 1e-8)
    # Q4: Focal Loss gamma=2, alpha=0.25, p1=0.9, p2=0.6
    fl1 = -0.25 * ((1 - 0.9)**2) * math.log(0.9)
    fl2 = -0.25 * ((1 - 0.6)**2) * math.log(0.6)
    ce_f1 = -math.log(0.9)
    ce_f2 = -math.log(0.6)
    # Q5: Cosine Annealing eta_max=0.1, eta_min=0.001, T_max=100
    cos_lr = lambda t: 0.001 + 0.5 * (0.1 - 0.001) * (1 + math.cos(math.pi * t / 100))
    # Q6: Backprop same MLP, y=1, MSE: both half-MSE 0.5*(yhat-y)^2 and plain-MSE (yhat-y)^2
    L_half = 0.5 * (y_mlp - 1.0) ** 2
    L_plain = (y_mlp - 1.0) ** 2
    # Gradients under L_half = 0.5*(yhat-y)^2:
    d_yhat_h = y_mlp - 1.0
    dW2_h = d_yhat_h * a1_mlp
    db2_h = d_yhat_h
    da1_h = d_yhat_h * W2
    dz1_h = da1_h * (z1_mlp > 0).astype(float)
    dW1_h = np.outer(dz1_h, x_mlp)
    db1_h = dz1_h
    # Update eta=0.1
    W2_new_h = W2 - 0.1 * dW2_h
    b2_new_h = b2 - 0.1 * db2_h
    W1_new_h = W1 - 0.1 * dW1_h
    b1_new_h = b1 - 0.1 * db1_h

    gt["ANN_Part2_Homework"] = {
        "q1": {"v_t": v_new.tolist(), "theta_t": theta_new_m.tolist()},
        "q2": {"huber": huber, "huber_mean": sum(huber)/3.0, "mse": mse_q2, "e3_mse": 2.1**2},
        "q3": {"m_hat": m1_hat.tolist(), "v_hat": v1_hat.tolist(), "theta_1": theta1_adam.tolist()},
        "q4": {"fl1": fl1, "fl2": fl2, "ce1": ce_f1, "ce2": ce_f2},
        "q5": {"t0": cos_lr(0), "t50": cos_lr(50), "t100": cos_lr(100)},
        "q6": {
            "yhat": y_mlp, "L_half": L_half, "L_plain": L_plain,
            "half_mse_grads": {
                "dW2": dW2_h.tolist(), "db2": db2_h, "dW1": dW1_h.tolist(), "db1": db1_h.tolist(),
                "W2_new": W2_new_h.tolist(), "b2_new": b2_new_h, "W1_new": W1_new_h.tolist(), "b1_new": b1_new_h.tolist(),
            },
            "plain_mse_grads": {
                "dW2": (2*dW2_h).tolist(), "db2": 2*db2_h, "dW1": (2*dW1_h).tolist(), "db1": (2*db1_h).tolist(),
                "W2_new": (W2 - 0.1 * 2 * dW2_h).tolist(), "b2_new": b2 - 0.1 * 2 * db2_h,
                "W1_new": (W1 - 0.1 * 2 * dW1_h).tolist(), "b1_new": (b1 - 0.1 * 2 * db1_h).tolist(),
            }
        },
    }

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(gt, f, ensure_ascii=False, indent=2)
    print(json.dumps(gt, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
