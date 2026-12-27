import assert from "node:assert/strict";
import canonicalBank from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import bibliography from "../data/study/bibliography.js";

for (const [id, answer, chapter] of [["MAN-1664","D","pna-v2::ch6-s10"],["MAN-1667","B","pna-v2::ch6-s1"]]) {
  const canonical = canonicalBank.questions.find((q) => q.id === id);
  assert.ok(canonical, `${id} must exist in the canonical bank`);
  const served = applyContentEditorialRestoration("manobrabilidade", canonical);
  assert.equal(served.id, id);
  assert.equal(served.correct_answer, answer);
  assert.equal(canonical.correct_answer, answer, "canonical answer must remain unchanged");
  assert.equal(served.taxonomy.chapter_id, chapter);
  assert.equal(served.options.length, 5);
  assert.deepEqual(served.options.map((o) => o.key), ["A","B","C","D","E"]);
  assert.equal(new Set(served.options.map((o) => o.text.trim())).size, 5);
  assert.equal(served.active, canonical.active);
  assert.equal(served.status, canonical.status);
}
const man1667=applyContentEditorialRestoration("manobrabilidade",canonicalBank.questions.find(q=>q.id==="MAN-1667"));
assert.match(man1667.source.locator,/§1\.4.*printed p\.139.*PDF p\.148/);
assert.match(man1667.explanation,/coeficiente quase-propulsivo.*eficiência de transmissão/i);
assert.match(JSON.stringify(bibliography),/ch6-s1/);
console.log("MAN-1664/MAN-1667 editorial serving, answer keys, options, taxonomy, source and activity invariants: PASS");
