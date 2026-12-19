import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-183.json";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

assert.equal(canonical.questions.length, 4089);
assert.deepEqual(audit.audit.reviewed_ids, ["MAN-1667", "MAN-1668"]);
const active = collectActiveQuestionBanks().manobrabilidade;
assert.ok(active, "Banco Manobrabilidade não foi montado");
const served = new Map(active.questions.map(q => [q.id, q]));
for (const [id, answer, chapter, locator] of [
  ["MAN-1667", "B", "pna-v2::ch6-s4", "§4.7"],
  ["MAN-1668", "C", "pna-v2::ch6-s10", "§10.7"],
]) {
  const q = served.get(id);
  assert.ok(q, `${id} não chega ao banco servido`);
  assert.equal(q.correct_answer, answer);
  assert.equal(q.taxonomy?.chapter_id, chapter);
  assert.ok(q.source?.locator?.includes(locator), `${id} sem locator específico`);
  assert.equal(q.options.length, 5);
  assert.deepEqual(q.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
  assert.ok(q.options.every(o => String(o.text).trim().length > 15));
  assert.equal(new Set(q.options.map(o => o.text.trim().toLowerCase())).size, 5);
  assert.equal(questionQualityState(q).active, true, `${id} reprovada na política de qualidade`);
}
const facets = buildQuestionFilterFacets(active.questions, "manobrabilidade");
assert.ok(facets.works.some(w => w.id === "pna-v2"), "Faceta bibliográfica PNA II ausente");
assert.ok(facets.chapters.some(c => c.id === "pna-v2::ch6-s4"), "Faceta §4 ausente");
assert.ok(facets.chapters.some(c => c.id === "pna-v2::ch6-s10"), "Faceta §10 ausente");
console.log("MAN-1667/1668: serving, IDs, gabaritos, taxonomia, locators, opções, política de qualidade e facetas OK.");
