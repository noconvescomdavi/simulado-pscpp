import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { buildQuestionFilterFacets, questionMatchesFilters } from "../lib/question-filters.js";

const expected = new Map([
  ["MAN-1691", "Chapter IX, §13.3 — Effects of Narrow Channels, pp. 282–286; p. 289 (referência a estudos de bank effects por Norrbin)."],
  ["MAN-1692", "Chapter IX, §13.4 — Interaction Between Two Vessels, pp. 287–289."],
  ["MAN-1693", "Chapter IX, §13.3 — Effects of Narrow Channels, pp. 282–286."],
  ["MAN-1694", "Chapter IX, §13.5 — Sinkage and Trim, p. 290 (definições de sinkage, trim e squat; contexto de bottom clearance)."],
]);
const originals = new Map(canonical.questions.map((q) => [q.id, q]));
const activeBefore = collectActiveQuestionBanks().manobrabilidade.questions;
const activeIdsBefore = new Set(activeBefore.map((q) => q.id));

for (const [id, locator] of expected) {
  const original = originals.get(id);
  assert.ok(original, `Questão canônica ausente: ${id}`);
  const edited = applyContentEditorialRestoration("manobrabilidade", original);
  assert.equal(edited.source.locator, locator, `Localizador incorreto: ${id}`);
  assert.equal(edited.correct_answer, original.correct_answer, `Gabarito alterado: ${id}`);
  assert.deepEqual(edited.options, original.options, `Alternativas alteradas: ${id}`);
  assert.equal(edited.question, original.question, `Enunciado alterado: ${id}`);
  assert.equal(edited.explanation, original.explanation, `Justificativa alterada: ${id}`);
  assert.deepEqual(edited.taxonomy, original.taxonomy, `Taxonomia alterada: ${id}`);
  assert.deepEqual(edited.tracking, original.tracking, `Tracking alterado: ${id}`);
  assert.deepEqual(questionQualityState(edited), questionQualityState(original), `Estado de qualidade/atividade alterado: ${id}`);
}

const served = collectActiveQuestionBanks().manobrabilidade.questions;
const servedIds = new Set(served.map((q) => q.id));
for (const [id, locator] of expected) {
  const original = originals.get(id);
  const state = questionQualityState(original);
  if (state.active) {
    assert.ok(servedIds.has(id), `Questão que já era ativa deixou de ser servida: ${id}`);
    const question = served.find((q) => q.id === id);
    assert.equal(question.source.locator, locator);
    assert.ok(questionMatchesFilters(question, {
      work_id: "pna-v3",
      chapter_id: "pna-v3::ch9-s13",
      query: locator.includes("13.4") ? "Interaction Between Two Vessels" :
        locator.includes("13.5") ? "Sinkage and Trim" : "Effects of Narrow Channels",
    }, "manobrabilidade"), `Filtro bibliográfico não encontra ${id}`);
  } else {
    assert.ok(!servedIds.has(id), `Questão inativa/quarentenada foi reativada: ${id}`);
  }
}
const facets = buildQuestionFilterFacets(served, "manobrabilidade");
assert.ok(facets.works.some((item) => item.id === "pna-v3"), "Facet PNA III ausente");
assert.ok(facets.chapters.some((item) => item.id === "pna-v3::ch9-s13"), "Facet Chapter IX Section 13 ausente");

console.log("MAN-1691–MAN-1694: localizadores primários, preservação de conteúdo/gabaritos/taxonomia/atividade e filtros verificados.");
