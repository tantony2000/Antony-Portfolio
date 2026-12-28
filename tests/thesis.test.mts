import { test } from "node:test";
import assert from "node:assert/strict";
import { modelNames, experiments, benchmarks, modelScores } from "../src/data/thesis.ts";

test("each balancing method has one reported value per classifier and metric", () => {
  assert.equal(new Set(experiments.map((item) => item.method)).size, 5);
  assert.equal(benchmarks.length, 3);
  assert.equal(modelNames.length, 4);
  for (const { scores } of experiments) {
    assert.equal(scores.length, benchmarks.length);
    for (const row of scores) {
      assert.equal(row.length, modelNames.length);
      assert.ok(row.every((n) => Number.isFinite(n) && n >= 0 && n <= 1));
    }
  }
});

test("the project thumbnail and the comparison panel agree on the baseline ranking", () => {
  assert.deepEqual(modelScores, [
    ["Random Forest", 0.782],
    ["LightGBM", 0.764],
    ["XGBoost", 0.747],
    ["Logistic Regression", 0.632],
  ]);
  assert.equal(experiments[0].scores[1][1], 0);
  assert.equal(experiments[0].scores[2][0], 0.073);
});
