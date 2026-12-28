// Antony Cyriac Thekkedath, Toward Responsible AI Deployment for Patient
// No-Show Prediction in Healthcare. Sections 3.2 and 4.3, tables 4.1, 6.1 and 6.2.
// Each table row contains ROC-AUC, recall and Brier scores in modelNames order.
// Data transcribed from table 4.1, preserving the reported three-decimal precision.
export const modelNames = ["Random Forest", "Logistic Regression", "XGBoost", "LightGBM"] as const;
export const experiments = [
  {
    method: "No balancing",
    scores: [
      [0.782, 0.632, 0.747, 0.764],
      [0.194, 0, 0.066, 0.089],
      [0.073, 0.086, 0.078, 0.075],
    ],
  },
  {
    method: "Class weighting",
    scores: [
      [0.777, 0.633, 0.746, 0.76],
      [0.204, 0.601, 0.586, 0.586],
      [0.077, 0.238, 0.168, 0.15],
    ],
  },
  {
    method: "SMOTE",
    scores: [
      [0.747, 0.631, 0.713, 0.744],
      [0.172, 0.613, 0.073, 0.103],
      [0.085, 0.238, 0.085, 0.08],
    ],
  },
  {
    method: "Random undersampling",
    scores: [
      [0.756, 0.631, 0.728, 0.733],
      [0.7, 0.61, 0.68, 0.69],
      [0.21, 0.239, 0.217, 0.216],
    ],
  },
  {
    method: "Instance hardness threshold",
    scores: [
      [0.732, 0.617, 0.71, 0.72],
      [0.752, 0.504, 0.719, 0.754],
      [0.252, 0.231, 0.277, 0.286],
    ],
  },
] as const;
export const benchmarks = [
  {
    title: "ROC-AUC",
    note: "Higher scores mean the model ranked missed appointments above attended ones more often.",
  },
  {
    title: "Recall",
    note: "The share of actual no-shows the model identified at the 0.50 threshold. Higher is better.",
  },
  {
    title: "Brier score",
    note: "The average squared difference between a predicted probability and the recorded outcome. Lower is better.",
  },
] as const;
export const modelScores = modelNames
  .map((name, i) => [name, experiments[0].scores[0][i]] as const)
  .sort((a, b) => b[1] - a[1]);
export const missed = 9.74;

export const charts = [
  {
    name: "Validation",
    title: "Testing on later appointments",
    unit: "ROC-AUC · baseline Random Forest",
    data: [
      ["Random split", 0.782],
      ["Later years", 0.526],
    ],
    note: "The second test used only appointments from 2021–2022. A score of 0.5 represents chance ranking. The Brier score also worsened, from 0.073 to 0.133.",
    source: "Thesis §4.3",
  },
  {
    name: "Fairness",
    title: "Where group error rates differed",
    unit: "Equalised odds gap · smaller is better",
    data: [
      ["Gender", 0.014],
      ["Companion need", 0.063],
      ["Age band", 0.101],
      ["Disability", 0.261],
      ["City", 0.271],
    ],
    note: "At the top-20% threshold, city and disability showed the largest gaps for the class-weighted Random Forest. A gap of zero would mean equal true and false positive rates across groups.",
    source: "Thesis table 6.1",
  },
  {
    name: "Mitigation",
    title: "The cost of narrowing a gap",
    unit: "Disability audit · before and after threshold optimisation",
    data: [
      ["Gap before", 0.261],
      ["Gap after", 0.043],
      ["Recall before", 0.583],
      ["Recall after", 0.317],
    ],
    note: "The disability group gap narrowed, but the model identified a smaller share of missed appointments. A fairer score on one measure came at a cost to outreach.",
    source: "Thesis table 6.2",
  },
] as const;
