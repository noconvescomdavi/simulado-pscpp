import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { bibliographyUnits } from "../data/study/bibliography.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";

const id = "MAN-1739";
const original = canonical.questions.find((q) => String(q.id) === id);
assert.ok(original, id + " ausente do banco canônico");
const edited = applyContentEditorialRestoration("manobrabilidade", original);
assert.equal(edited.correct_answer, "D");
assert.deepEqual(edited.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.equal(new Set(edited.options.map((o) => o.text.trim())).size, 5);
assert.equal(edited.taxonomy.bibliography_id, "pna-v3");
assert.equal(edited.taxonomy.chapter_id, "pna-v3::ch9-s10");
assert.equal(edited.tracking.chapter.id, "pna-v3::ch9-s10");
assert.ok(edited.source.locator.includes("Section 10.1"));
assert.ok(edited.source.locator.includes("251"));
assert.ok(edited.explanation.includes("ângulo de ataque negativo"));
assert.ok(edited.explanation.includes("velocidade ou distância a ré"));

const section = bibliographyUnits().find((x) => x.bibliography_key === "pna-v3" && x.section_key === "ch9-s10");
assert.ok(section, "Chapter IX §10 ausente do catálogo");
assert.equal(section.page_start, 251);
assert.equal(section.page_end, 263);
assert.deepEqual(questionQualityState(edited), questionQualityState(original), "estado de atividade/quarentena alterado");

const served = collectActiveQuestionBanks().manobrabilidade.questions;
const matches = served.filter((q) => String(q.id) === id);
if (questionQualityState(original).active) {
  assert.equal(matches.length, 1, id + " deve chegar exatamente uma vez");
  assert.equal(matches[0].correct_answer, "D");
  assert.ok(questionMatchesFilters(matches[0], {
    work_id: "pna-v3",
    chapter_id: "pna-v3::ch9-s10",
    query: "backing propeller",
  }, "manobrabilidade"));
} else {
  assert.equal(matches.length, 0, id + " inativa/quarentenada foi reativada");
}
const facets = buildQuestionFilterFacets(served, "manobrabilidade");
assert.ok(facets.works.some((x) => x.id === "pna-v3"));
assert.ok(facets.chapters.some((x) => x.id === "pna-v3::ch9-s10"));
const normalize = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const stem = normalize(edited.question);
assert.equal(canonical.questions.filter((q) => q.id !== id && normalize(q.question) === stem).length, 0, "enunciado duplicado literalmente no banco canônico");
console.log("MAN-1739: Lewis PNA III §10.1; definições, gabarito, catálogo, serving, filtros e invariância de atividade aprovados.");
