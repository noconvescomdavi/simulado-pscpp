import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";

const id = "MAN-1740";
const expected = {
  answer: "E",
  chapter: "msc137::annex6",
  locator: "Annex §5.2 — Conditions at which the standards apply; read with §2.1.",
  query: "Critérios IMO",
};
const original = canonical.questions.find((q) => String(q.id) === id);
assert.ok(original, id + " ausente do banco canônico");
const edited = applyContentEditorialRestoration("manobrabilidade", original);
assert.equal(edited.correct_answer, expected.answer);
assert.deepEqual(edited.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.equal(new Set(edited.options.map((o) => o.text.trim().toLowerCase())).size, 5);
assert.equal(edited.source.locator, expected.locator);
assert.equal(edited.taxonomy.bibliography_id, "msc137");
assert.equal(edited.taxonomy.chapter_id, expected.chapter);
assert.equal(edited.tracking.chapter.id, expected.chapter);
assert.deepEqual(questionQualityState(edited), questionQualityState(original));
assert.ok(edited.explanation.length > 100);

const served = collectActiveQuestionBanks().manobrabilidade.questions;
const matches = served.filter((q) => String(q.id) === id);
if (questionQualityState(original).active) {
  assert.equal(matches.length, 1, id + " deve chegar uma única vez");
  assert.equal(matches[0].correct_answer, expected.answer);
  assert.ok(questionMatchesFilters(matches[0], {
    work_id: "msc137",
    chapter_id: expected.chapter,
    query: expected.query,
  }, "manobrabilidade"));
} else {
  assert.equal(matches.length, 0, id + " inativa foi reativada");
}
const facets = buildQuestionFilterFacets(served, "manobrabilidade");
assert.ok(facets.works.some((x) => x.id === "msc137"));
assert.ok(facets.chapters.some((x) => x.id === expected.chapter));
console.log("MAN-1740: IMO MSC.137(76), serving, filtros e invariância de atividade aprovados.");
