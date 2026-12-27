import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import canonicalBank from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionMatchesFilters } from "../lib/question-filters.js";

for (const [id, answer, chapter, query] of [["MAN-1664","D","pna-v2::ch6-s10","passo controlável"],["MAN-1667","B","pna-v2::ch6-s1","eficiência propulsiva"]]) {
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
  assert.equal(served.module, canonical.module);
  assert.equal(served.topic_code, canonical.topic_code);
  assert.deepEqual(served.tags, canonical.tags);
  assert.deepEqual(served.taxonomy, canonical.taxonomy);
  assert.deepEqual(served.tracking, canonical.tracking);
  assert.equal(served.validation_status, canonical.validation_status);
  assert.deepEqual(served.validation, canonical.validation);
  assert.equal(questionMatchesFilters(served, { work_id: "pna-v2", chapter_id: chapter, query }, "manobrabilidade"), true);
}
const man1667=applyContentEditorialRestoration("manobrabilidade",canonicalBank.questions.find(q=>q.id==="MAN-1667"));
assert.match(man1667.source.locator,/§1\.4.*printed p\.130.*PDF p\.139/);
assert.match(man1667.source.locator,/§4\.7.*printed p\.153.*PDF p\.162/);
assert.match(man1667.explanation,/coeficiente quase-propulsivo.*eficiência de transmissão/i);
const bibliography = await readFile(new URL("../data/study/bibliography.js", import.meta.url), "utf8");
assert.match(bibliography,/ch6-s1[^\n]*pageStart:126,pageEnd:130/);
assert.match(bibliography,/ch6-s2[^\n]*pageStart:131,pageEnd:142/);
assert.match(bibliography,/ch6-s3[^\n]*pageStart:143,pageEnd:144/);
assert.match(bibliography,/ch6-s4[^\n]*pageStart:145,pageEnd:153/);
console.log("MAN-1664/MAN-1667 editorial serving, answer keys, options, taxonomy, source and activity invariants: PASS");
