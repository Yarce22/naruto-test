// Run with: node app.test.js
const assert = require("node:assert");
const { computeResult, QUESTIONS } = require("./app.js");

// Always picking option A: Naruto is in every A option.
const allA = computeResult(QUESTIONS.map(() => 0));
assert.strictEqual(allA.winner, "naruto");
assert.strictEqual(allA.top.length, 3);
assert.strictEqual(allA.top[0].percent, Math.round((8 / 11) * 100));

// Tie: the character who reached the tied score first wins.
const q = [
  { options: [{ pts: ["sasuke"] }] },
  { options: [{ pts: ["hinata"] }] },
];
assert.strictEqual(computeResult([0, 0], q).winner, "sasuke"); // 1-1, sasuke got there first

// No answers: no crash, all 0%.
assert.deepStrictEqual(computeResult([]).top.map((t) => t.percent), [0, 0, 0]);

console.log("ok");

// Every character has the full educational profile.
const { CHARACTERS } = require("./app.js");
for (const [id, c] of Object.entries(CHARACTERS)) {
  for (const key of ["traits", "strengths", "growth"]) assert.ok(c[key].length > 0, `${id}.${key}`);
  assert.ok(c.reflection, `${id}.reflection`);
}
console.log("profile ok");
