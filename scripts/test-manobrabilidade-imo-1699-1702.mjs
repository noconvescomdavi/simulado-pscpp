import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { buildQuestionFilterFacets, questionMatchesFilters } from "../lib/question-filters.js";

const expected = new Map([
  ["MAN-1699", { answer: "D", work: "msc1228", chapter: "msc1228::s4", locator: "Annex §4.2.1" }],
  ["MAN-1700", { answer: "B", work: "a601", chapter: "a601::s1", locator: "Annex §3.1" }],
  ["MAN-1701", { answer: "A", work: "a601", chapter: "a601::s1", locator: "Annex §3.2" }],
  ["MAN-1702", { answer: "C", work: "msc1228", chapter: "msc1228::s4", locator: "Annex §4.2.2.1" }],
]);
const originals = new Map(canonical.questions.map(q => [q.id, q]));
const served = collectActiveQuestionBanks().manobrabilidade.questions;
const servedById = new Map(served.map(q => [q.id, q]));

for (const [id, spec] of expected) {
  const original = originals.get(id);
  assert.ok(original, `Questão canônica ausente: ${id}`);
  const edited = applyContentEditorialRestoration("manobrabilidade", original);
  assert.equal(edited.id, id);
  assert.equal(edited.correct_answer, spec.answer, `Gabarito inesperado: ${id}`);
  assert.equal(edited.options.length, 5, `Quantidade de alternativas: ${id}`);
  assert.deepEqual(new Set(edited.options.map(o => o.key)), new Set(["A","B","C","D","E"]));
  assert.equal(new Set(edited.options.map(o => o.text.trim())).size, 5, `Alternativas duplicadas: ${id}`);
  assert.ok(edited.options.some(o => o.key === edited.correct_answer));
  assert.equal(edited.taxonomy.bibliography_id, spec.work);
  assert.equal(edited.taxonomy.chapter_id, spec.chapter);
  assert.ok(edited.taxonomy.topic_id.startsWith(`I-${spec.work}-`), `topic_id incompatível com a obra: ${id}`);
  assert.equal(edited.tracking.topic.id, edited.taxonomy.topic_id, `tracking.topic.id divergente: ${id}`);
  assert.ok(edited.tags.includes(spec.work), `tag da obra ausente: ${id}`);
  assert.ok(edited.tags.includes(spec.chapter), `tag do capítulo ausente: ${id}`);
  assert.ok(edited.source.locator.startsWith(spec.locator));
  assert.ok(edited.explanation.length > 80);
  assert.equal(questionQualityState(edited).active, questionQualityState(original).active);
  if (questionQualityState(original).active) {
    const servedQuestion = servedById.get(id);
    assert.ok(servedQuestion, `Questão ativa não servida: ${id}`);
    assert.equal(servedQuestion.correct_answer, spec.answer);
    assert.equal(servedQuestion.source.locator, edited.source.locator);
    assert.ok(questionMatchesFilters(servedQuestion, { work_id: spec.work, chapter_id: spec.chapter }, "manobrabilidade"));
  } else {
    assert.ok(!servedById.has(id), `Questão inativa/quarentenada reativada: ${id}`);
  }
}
const facets = buildQuestionFilterFacets(served, "manobrabilidade");
assert.ok(facets.works.some(x => x.id === "msc1228"));
assert.ok(facets.works.some(x => x.id === "a601"));
console.log("MAN-1699–MAN-1702: serving, gabaritos, cinco alternativas, taxonomia, filtros e estados de atividade verificados.");
