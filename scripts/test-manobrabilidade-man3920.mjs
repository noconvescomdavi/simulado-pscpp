import assert from "node:assert/strict";
import canonicalBank from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets, filterQuestions } from "../lib/question-filters.js";
import { isQuestionActive } from "../lib/question-quality-policy.js";

const canonical = canonicalBank.questions.find((q) => q.id === "MAN-3920");
assert.ok(canonical, "MAN-3920 must exist in the canonical bank");
const served = applyContentEditorialRestoration("manobrabilidade", canonical);
assert.equal(served.id, "MAN-3920");
assert.equal(served.correct_answer, "A");
assert.equal(canonical.correct_answer, "A", "canonical answer must remain unchanged");
assert.equal(served.topic_code, canonical.topic_code);
assert.equal(served.module, canonical.module);
assert.equal(served.taxonomy.bibliography_id, "a601");
assert.equal(served.taxonomy.chapter_id, "a601::s3");
assert.equal(served.tracking.chapter.id, "a601::s3");
assert.deepEqual(served.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.equal(new Set(served.options.map((o) => o.text.trim())).size, 5);
assert.equal(served.active, false, "the editorial correction must not reactivate the canonical inactive item");
assert.equal(isQuestionActive(canonical), false, "baseline item must remain inactive");
assert.equal(isQuestionActive(served), false, "corrected item must remain inactive");
assert.notEqual(served.question, canonical.question);
assert.match(served.question, /Annex, §§3\.1–3\.3/);
assert.match(served.explanation, /§3\.1/);
assert.match(served.explanation, /§3\.2/);
assert.match(served.explanation, /§3\.3/);
assert.match(served.source.locator, /PDF p\.5; printed p\.4/);
assert.equal(served.provenance.method, "individual-source-audit");

const runtime = collectActiveQuestionBanks().manobrabilidade;
assert.equal(runtime.questions.some((q) => q.id === "MAN-3920"), false, "inactive MAN-3920 must not enter the active bank");
const filtered = filterQuestions([served], {
  work_id: "a601",
  chapter_id: "a601::s3",
  topic_id: "I-a601-s3-3-1-formas-de-informacao-de-manobra",
}, "manobrabilidade");
assert.ok(filtered.some((q) => q.id === "MAN-3920"), "bibliography/chapter/topic filters must resolve the corrected item");
const facets = buildQuestionFilterFacets([served], "manobrabilidade");
assert.ok(facets.works.some((x) => x.id === "a601"));
assert.ok(facets.chapters.some((x) => x.id === "a601::s3"));

console.log("MAN-3920 editorial serving, inactive-state preservation, bibliography/chapter/topic filters and source locator: PASS");
