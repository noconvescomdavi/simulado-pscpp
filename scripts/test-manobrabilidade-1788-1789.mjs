import assert from "node:assert/strict";
import canonicalBank from "../data/questions/manobrabilidade.json";
import pack from "../data/question-restorations/manobrabilidade-auditoria-man1788-1789.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionMatchesFilters } from "../lib/question-filters.js";

for (const [id, answer, locator, query] of [
  ["MAN-1788", "C", "§§4.2.5–4.2.6.3", "terceiro execute"],
  ["MAN-1789", "D", "§§4.2.6.2 e 4.2.7", "primeiro ângulo de sobressinal"],
]) {
  const canonical = canonicalBank.questions.find(q => q.id === id);
  const edit = pack.questions.find(q => q.id === id);
  assert.ok(canonical && edit, `${id} existe no canônico e pack`);
  assert.equal(canonical.correct_answer, answer);
  const served = applyContentEditorialRestoration("manobrabilidade", canonical);
  assert.equal(served.id, id);
  assert.equal(served.correct_answer, answer);
  assert.equal(served.module, canonical.module);
  assert.equal(served.topic_code, canonical.topic_code);
  assert.equal(served.active, canonical.active);
  assert.equal(served.status, canonical.status);
  assert.deepEqual(served.options.map(o => o.key), ["A","B","C","D","E"]);
  assert.equal(new Set(served.options.map(o => o.text.trim())).size, 5);
  assert.match(served.source.locator, new RegExp(locator));
  assert.equal(served.taxonomy.chapter_id, "msc137::annex6");
  assert.equal(questionMatchesFilters(served, {work_id:"msc137",chapter_id:"msc137::annex6",topic_id:served.taxonomy.topic_id,module:canonical.module,query}, "manobrabilidade"), true);
  const active = collectActiveQuestionBanks().manobrabilidade.questions.find(q => q.id === id);
  assert.ok(active, `${id} chega ao banco ativo`);
  assert.equal(active.question, edit.question);
  assert.equal(active.correct_answer, answer);
  assert.equal(active.active, canonical.active);
  assert.equal(active.status, canonical.status);
}
const old1734=canonicalBank.questions.find(q=>q.id==="MAN-1734");
const old1735=canonicalBank.questions.find(q=>q.id==="MAN-1735");
assert.notEqual(pack.questions[0].question, old1734.question);
assert.notEqual(pack.questions[1].question, old1735.question);
assert.match(pack.questions[0].question,/terceiro execute/);
assert.match(pack.questions[1].question,/17°/);
console.log("MAN-1788–1789: fonte IMO MSC.137(76), gabaritos, cinco alternativas, taxonomia, filtros, serving ativo, diferenciação semântica dirigida e estados preservados.");
