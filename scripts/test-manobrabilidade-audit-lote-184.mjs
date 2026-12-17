import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-184.json";
import audit185 from "../data/question-restorations/manobrabilidade-audit-lote-185.json";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

assert.equal(canonical.questions.length, 4089);
assert.deepEqual(audit.audit.reviewed_ids, ["MAN-1693", "MAN-1694", "MAN-1695", "MAN-1696"]);
assert.deepEqual(audit.audit.pending_ids, []);
assert.deepEqual(audit185.audit.reviewed_ids, ["MAN-1691"]);
assert.deepEqual(audit185.audit.pending_ids, []);

const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank, "banco Manobrabilidade não foi montado");
const served = new Map(bank.questions.map(q => [q.id, q]));

for (const [id, answer, locator] of [
  ["MAN-1693", "C", "§13.3"],
  ["MAN-1694", "D", "§13.5"],
  ["MAN-1695", "E", "§3.1.1"],
  ["MAN-1696", "A", "§3.1.1"],
]) {
  const original = canonical.questions.find(q => q.id === id);
  const replacement = audit.questions.find(q => q.id === id);
  assert.ok(original && replacement, `${id} deve existir no canônico e na restauração`);
  assert.equal(replacement.correct_answer, original.correct_answer, `${id}: gabarito histórico preservado`);
  assert.equal(replacement.correct_answer, answer);
  assert.equal(replacement.taxonomy?.topic_id, original.taxonomy?.topic_id, `${id}: topic_id preservado`);
  assert.equal(replacement.taxonomy?.chapter_id, original.taxonomy?.chapter_id, `${id}: chapter_id preservado`);
  assert.equal(replacement.options.length, 5);
  assert.deepEqual(replacement.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(replacement.options.map(o => o.text.trim().toLowerCase())).size, 5);
  assert.ok(replacement.source?.locator?.includes(locator), `${id}: localizador específico ausente`);
  assert.equal(questionQualityState(replacement).active, questionQualityState(original).active,
    `${id}: restauração não pode reativar item em quarentena/inativo`);
  const delivered = served.get(id);
  if (questionQualityState(original).active) {
    assert.ok(delivered, `${id} ativo deve chegar ao serving`);
    assert.equal(delivered.correct_answer, answer);
    assert.ok(delivered.source?.locator?.includes(locator));
  } else {
    assert.ok(!delivered, `${id} em quarentena/inativo não pode chegar ao aluno`);
  }
}
const q1693 = served.get("MAN-1693");
if (q1693) {
  assert.match(q1693.question || "", /largura.*restrita/i);
  assert.match(q1693.options.find(o => o.key === "C")?.text || "", /mais severamente/i);
}
const q1694 = served.get("MAN-1694");
if (q1694) {
  assert.match(q1694.question || "", /Fig\. 120/);
  assert.match(q1694.options.find(o => o.key === "D")?.text || "", /velocidades limitantes/i);
  assert.match(q1694.options.find(o => o.key === "D")?.text || "", /squat/i);
  assert.match(q1694.explanation || "", /folga.*fundo/i);
}
const q1695 = served.get("MAN-1695");
if (q1695) {
  assert.match(q1695.question || "", /surf-riding/i);
  assert.match(q1695.options.find(o => o.key === "E")?.text || "", /mar de popa ou alheta/i);
  assert.match(q1695.options.find(o => o.key === "E")?.text || "", /face dianteira íngreme/i);
}
const q1696 = served.get("MAN-1696");
if (q1696) {
  assert.match(q1696.question || "", /broaching-to/i);
  assert.match(q1696.options.find(o => o.key === "A")?.text || "", /mudança súbita do aproamento/i);
  assert.match(q1696.options.find(o => o.key === "A")?.text || "", /banda inesperadamente elevada/i);
}
const facets = buildQuestionFilterFacets(bank.questions, "manobrabilidade");
assert.ok(facets.works.some(w => w.id === "pna-v3"), "faceta PNA III ausente");
assert.ok(facets.chapters.some(c => c.id === "pna-v3::ch9-s13"), "faceta Chapter IX §13 ausente");
console.log("MAN-1693/1694: serving/estado de qualidade, gabaritos, taxonomia, localizadores, alternativas e filtros verificados.");

const original1691 = canonical.questions.find(q => q.id === "MAN-1691");
const replacement1691 = audit185.questions.find(q => q.id === "MAN-1691");
assert.ok(original1691 && replacement1691, "MAN-1691 deve existir no canônico e no lote 185");
assert.equal(replacement1691.correct_answer, original1691.correct_answer, "MAN-1691: gabarito histórico preservado");
assert.equal(replacement1691.correct_answer, "A");
assert.equal(replacement1691.taxonomy?.topic_id, original1691.taxonomy?.topic_id, "MAN-1691: topic_id preservado");
assert.equal(replacement1691.taxonomy?.chapter_id, original1691.taxonomy?.chapter_id, "MAN-1691: chapter_id preservado");
assert.equal(replacement1691.options.length, 5);
assert.deepEqual(replacement1691.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(replacement1691.options.map(o => o.text.trim().toLowerCase())).size, 5);
assert.ok(replacement1691.source?.locator?.includes("§13.3"));
assert.equal(questionQualityState(replacement1691).active, questionQualityState(original1691).active,
  "MAN-1691: restauração não pode reativar item em quarentena/inativo");
const delivered1691 = served.get("MAN-1691");
if (questionQualityState(original1691).active) {
  assert.ok(delivered1691, "MAN-1691 ativa deve chegar ao serving");
  assert.equal(delivered1691.correct_answer, "A");
  assert.match(delivered1691.question || "", /manter o navio no rumo ao longo do canal/i);
  assert.match(delivered1691.options.find(o => o.key === "A")?.text || "", /equilíbrio instável/i);
  assert.match(delivered1691.options.find(o => o.key === "A")?.text || "", /controles manuais ou automáticos/i);
  assert.ok(delivered1691.source?.locator?.includes("§13.3"));
} else {
  assert.ok(!delivered1691, "MAN-1691 em quarentena/inativa não pode chegar ao aluno");
}
