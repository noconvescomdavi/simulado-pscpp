import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { buildQuestionFilterFacets, questionMatchesFilters } from "../lib/question-filters.js";

const expected = new Map([
  ["MAN-1697", {
    answer: "B",
    locator: "Annex §3.2 — Synchronous rolling motion; §4.2.3.1 — avoidance when TE is nearly equal to TR.",
    chapter: "msc1228::s3",
    query: "Synchronous rolling motion",
  }],
  ["MAN-1698", {
    answer: "C",
    locator: "Annex §3.3.1 — Parametric roll motions; §4.2.3.2 — avoidance for TE ≈ TR or TE ≈ 0.5 TR.",
    chapter: "msc1228::s3",
    query: "Parametric roll motions",
  }],
]);
const originals = new Map(canonical.questions.map((q) => [q.id, q]));
const bankBefore = collectActiveQuestionBanks().manobrabilidade.questions;

for (const [id, item] of expected) {
  const original = originals.get(id);
  assert.ok(original, `Questão canônica ausente: ${id}`);
  const edited = applyContentEditorialRestoration("manobrabilidade", original);
  assert.equal(edited.correct_answer, item.answer, `Gabarito alterado: ${id}`);
  assert.deepEqual(edited.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
  assert.equal(new Set(edited.options.map((o) => o.key)).size, 5);
  assert.equal(edited.source.locator, item.locator);
  assert.equal(edited.taxonomy.bibliography_id, "msc1228");
  assert.equal(edited.taxonomy.chapter_id, item.chapter);
  assert.equal(edited.tracking.chapter.id, item.chapter);
  assert.deepEqual(questionQualityState(edited), questionQualityState(original), `Estado de atividade/qualidade alterado: ${id}`);
  assert.ok(edited.provenance?.source_file?.includes("MSC.1-CIRC.1228.pdf"));
}
const served = collectActiveQuestionBanks().manobrabilidade.questions;
for (const [id, item] of expected) {
  const original = originals.get(id);
  const state = questionQualityState(original);
  const matches = served.filter((q) => q.id === id);
  if (state.active) {
    assert.equal(matches.length, 1, `Questão ativa deve chegar uma única vez: ${id}`);
    assert.equal(matches[0].correct_answer, item.answer);
    assert.equal(matches[0].source.locator, item.locator);
    assert.ok(questionMatchesFilters(matches[0], {
      work_id: "msc1228",
      chapter_id: item.chapter,
      query: item.query,
    }, "manobrabilidade"), `Filtro bibliográfico não encontra ${id}`);
  } else {
    assert.equal(matches.length, 0, `Questão inativa/quarentenada foi reativada: ${id}`);
  }
}
const facets = buildQuestionFilterFacets(served, "manobrabilidade");
assert.ok(facets.works.some((item) => item.id === "msc1228"));
assert.ok(facets.chapters.some((item) => item.id === "msc1228::s3"));
for (const id of expected.keys()) {
  assert.equal(bankBefore.filter((q) => q.id === id).length, 1, `Serving anterior inconsistente: ${id}`);
}
console.log("MAN-1697–MAN-1698: fonte IMO, gabaritos, serving único, invariância de atividade e filtros verificados.");
