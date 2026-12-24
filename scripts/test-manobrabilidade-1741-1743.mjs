import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import canonical from "../data/questions/manobrabilidade.json";
import { bibliographyUnits } from "../data/study/bibliography.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";

const servingSource = await readFile(new URL("../lib/question-banks-source.js", import.meta.url), "utf8");
assert.ok(servingSource.includes(".map(q => applyContentEditorialRestoration(slug, q))"), "serving não aplica a restauração editorial");
assert.ok(servingSource.includes(".filter(q => isCanonicalAuditedNormam112(q) || isQuestionActive(q))"), "serving não preserva a política de atividade");

const expected = [
  { id: "MAN-1741", answer: "A", work: "pna-v3", chapter: "pna-v3::ch9-s12", query: "vento" },
  { id: "MAN-1742", answer: "B", work: "pna-v3", chapter: "pna-v3::ch9-s12", query: "corrente" },
  { id: "MAN-1743", answer: "C", work: "larsson-resistance", chapter: "larsson-resistance::ch5", query: "águas rasas" },
];

const units = bibliographyUnits();
assert.ok(units.some((x) => x.bibliography_key === "pna-v3" && x.section_key === "ch9-s12"), "PNA III Chapter IX §12 ausente do catálogo");
assert.ok(units.some((x) => x.bibliography_key === "larsson-resistance" && x.section_key === "ch5"), "Larsson & Raven Chapter 5 ausente do catálogo");

for (const item of expected) {
  const originals = canonical.questions.filter((q) => String(q.id) === item.id);
  assert.equal(originals.length, 1, `${item.id}: registro canônico deve existir uma única vez`);
  const original = originals[0];
  const edited = applyContentEditorialRestoration("manobrabilidade", original);

  assert.equal(edited.id, original.id, `${item.id}: identidade alterada`);
  assert.equal(edited.correct_answer, item.answer, `${item.id}: gabarito alterado`);
  assert.deepEqual(edited.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
  assert.equal(new Set(edited.options.map((o) => o.text.trim())).size, 5);
  assert.ok(edited.options.some((o) => o.key === edited.correct_answer));
  assert.ok(edited.explanation.length > 80);
  assert.equal(edited.taxonomy.chapter_id, item.chapter);
  assert.equal(edited.taxonomy.bibliography_id, item.work);
  assert.deepEqual(questionQualityState(edited), questionQualityState(original), `${item.id}: estado ativo/quarentena alterado`);

  assert.ok(questionMatchesFilters(edited, {
    work_id: item.work,
    chapter_id: item.chapter,
    query: item.query,
  }, "manobrabilidade"), `${item.id}: falha nos filtros de obra/capítulo/termo`);

  if (item.id === "MAN-1741") {
    assert.ok(edited.source.locator.includes("§12.2"));
    assert.ok(edited.explanation.includes("LCG"));
  }
  if (item.id === "MAN-1742") {
    assert.ok(edited.source.locator.includes("§12.3"));
    assert.ok(edited.explanation.includes("MCA"));
  }
  if (item.id === "MAN-1743") {
    assert.ok(edited.source.locator.includes("§§5.9.1–5.10"));
    assert.ok(edited.explanation.includes("§13.2"));
  }
}

const facets = buildQuestionFilterFacets(expected.map((item) => applyContentEditorialRestoration(
  "manobrabilidade",
  canonical.questions.find((q) => String(q.id) === item.id)
)), "manobrabilidade");
assert.ok(facets.works.some((x) => x.id === "pna-v3"));
assert.ok(facets.works.some((x) => x.id === "larsson-resistance"));
assert.ok(facets.chapters.some((x) => x.id === "pna-v3::ch9-s12"));
assert.ok(facets.chapters.some((x) => x.id === "larsson-resistance::ch5"));

console.log("MAN-1741–1743: restauração editorial, serving hook, atividade/quarentena, catálogo e filtros validados.");
