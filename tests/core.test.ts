import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoResult, graficoSvg, verdict, KEYS, DEMO } from "../src/core.ts";

test("demo known values", () => {
  const r = demoResult() as { metrics: number[]; score: number };
  const want = [65.2800, 8.0000, 75.2960];
  want.forEach((w, i) => assert.ok(Math.abs(r.metrics[i] - w) < 0.01, `metric ${i}`));
  assert.ok(Math.abs(r.score - 75.2960) < 0.01);
});
test("verdict bands", () => {
  assert.equal(verdict(90), "high"); assert.equal(verdict(50), "mid"); assert.equal(verdict(10), "low");
});
test("invalid input throws", () => {
  const input: Record<string, number> = {};
  KEYS.forEach((k, i) => { input[k] = DEMO[i]; });
  input[KEYS[1]] = 0;
  assert.throws(() => analyze(input));
});
test("chart deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
