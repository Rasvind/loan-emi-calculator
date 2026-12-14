import test from "node:test";
import assert from "node:assert/strict";
import { calculateLoan, validate } from "../src/utils/loan.js";

// Independent check: repay month by month; the balance must end at zero
const balance = (p, rate, n, emi) => { for (let k = 0; k < n; k++) p += (p * rate) / 1200 - emi; return p; };

for (const [p, r, n] of [[500000, 10.5, 60], [1000, 7.25, 1], [100000000, 50, 360], [250000, 8.75, 30]])
  test(`EMI ${p} at ${r}% for ${n} months`, () => {
    const x = calculateLoan(p, r, n);
    assert.ok(Math.abs(balance(p, r, n, x.emi)) < 1);
    assert.equal(x.total, x.emi * n);
    assert.equal(x.interest, x.total - p);
  });

test("zero interest", () => assert.deepEqual([calculateLoan(120000, 0, 12).emi, calculateLoan(120000, 0, 12).interest], [10000, 0]));

test("validation", () => {
  const ok = { amount: "500000", rate: "10.5", tenure: "2.5", unit: "years" };
  assert.deepEqual(validate(ok), {});
  const bad = { amount: ["", "-5", "0", "999", "100000001", "."], rate: ["", "-1", "50.1"], tenure: ["", "-1", "0", "31", "0.01"] };
  for (const [key, values] of Object.entries(bad))
    for (const v of values) assert.ok(validate({ ...ok, [key]: v })[key], `${key}=${v}`);
  for (const patch of [{ amount: "1000" }, { amount: "100000000" }, { rate: "0" }, { rate: "50" }, { tenure: "30" }])
    assert.deepEqual(validate({ ...ok, ...patch }), {});
  assert.ok(validate({ ...ok, unit: "months", tenure: "1.5" }).tenure);
});
