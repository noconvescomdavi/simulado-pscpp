import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-184.json";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const original = canonical.questions.find(q => q.id === "MAN-1693");
const replacement = audit.questions.find(q => q.id === "MAN-1693");
assert.equal(canonical.questions.length, 4089);
assert.deepEqual(audit.audit.reviewed_ids, ["MAN-1693"]);
assert.deepEqual(audit.audit.pending_ids, ["MAN-1694", "MAN-1695", "MAN-1696"]);
assert.ok(original && replacement, "MAN-1693 deve existir no canônico e na restauração");
assert.equal(replacement.correct_answer, original.correct_answer, "gabarito histórico preservado");
assert.equal(replacement.taxonomy?.topic_id, original.taxonomy?.topic_id, "topic_id preservado");
assert.equal(replacement.taxonomy?.chapter_id, original.taxonomy?.chapter_id, "chapter_id preservado");
assert.equal(replacement.options.length, 5);
assert.deepEqual(replacement.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(replacement.options.map(o => o.text.trim().toLowerCase())).size, 5);
assert.match(replacement.source?.locator || "", /§13\.3/);
assert.equal(questionQualityState(replacement).active, questionQualityState(original).active,
  "a restauração não pode reativar item que já estivesse em quarentena/inativo");

const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank, "banco Manobrabilidade não foi montado");
const served = new Map(bank.questions.map(q => [q.id, q]));
const baselineActive = questionQualityState(original).active;
const delivered = served.get("MAN-1693");
if (baselineActive) {
  assert.ok(delivered, "MAN-1693 ativo deve chegar ao serving");
  assert.equal(delivered.correct_answer, original.correct_answer);
  assert.match(delivered.source?.locator || "", /§13\.3/);
  assert.match(delivered.question || "", /largura.*restrita/i);
  assert.match(delivered.options.find(o => o.key === "C")?.text || "", /mais severamente/i);
  const facets = buildQuestionFilterFacets(bank.questions, "manobrabilidade");
  assert.ok(facets.works.some(w => w.id === "pna-v3"), "faceta PNA III ausente");
  assert.ok(facets.chapters.some(c => c.id === "pna-v3::ch9-s13"), "faceta Chapter IX §13 ausente");
} else {
  assert.ok(!delivered, "questão em quarentena/inativa não pode chegar ao aluno");
}
console.log(`MAN-1693: serving/estado preservado (baseline active=${baselineActive}), gabarito, taxonomia, §13.3, cinco alternativas e filtros verificados.`);
