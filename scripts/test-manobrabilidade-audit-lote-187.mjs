import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-187.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const original = canonical.questions.find(q => q.id === "MAN-3903");
const authored = audit.questions.find(q => q.id === "MAN-3903");
assert.ok(original && authored, "MAN-3903 deve existir no canônico e no lote 187");
assert.equal(original.correct_answer, "D");
assert.equal(authored.correct_answer, original.correct_answer, "gabarito histórico preservado");
assert.equal(authored.taxonomy?.topic_id, original.taxonomy?.topic_id, "topic_id histórico preservado");
assert.equal(authored.taxonomy?.chapter_id, original.taxonomy?.chapter_id, "chapter_id preservado");
assert.equal(authored.topic_code, original.topic_code, "topic_code preservado");
assert.equal(authored.module, original.module, "módulo preservado");
assert.equal(authored.options.length, 5);
assert.deepEqual(authored.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(authored.options.map(o => o.text.trim())).size, 5);
assert.equal(authored.options.find(o => o.key === "D")?.text, "Apenas as afirmativas III e IV são verdadeiras.");
assert.match(authored.question, /Squat é sinônimo de diâmetro tático/i);
assert.match(authored.explanation, /I é falsa/);
assert.match(authored.explanation, /II é falsa/);
assert.match(authored.explanation, /III é verdadeira/);
assert.match(authored.explanation, /IV é verdadeira/);
assert.ok(authored.source.locator.includes("§6.1"));
assert.ok(authored.source.locator.includes("§13.2"));
assert.ok(authored.source.locator.includes("§13.3"));
assert.ok(authored.source.locator.includes("§13.5"));
assert.equal(authored.source.edition, "Second Revision; copyright 1989; first printing November 1989");
assert.equal(authored.provenance?.source_audit?.result, "reconstructed-and-source-verified");
assert.equal(authored.provenance?.source_audit?.catalog_page_check?.status, "matched");

const pna = BIBLIOGRAPHY.manobrabilidade.find(item => item.key === "pna-v3");
assert.ok(pna, "PNA Volume III deve existir no catálogo");
const s13 = pna.sections.find(s => s.key === "ch9-s13");
const s6 = pna.sections.find(s => s.key === "ch9-s6");
assert.deepEqual([s13?.pageStart, s13?.pageEnd], [288, 299]);
assert.deepEqual([s6?.pageStart, s6?.pageEnd], [218, 223]);

const corrected = applyContentEditorialRestoration("manobrabilidade", original);
assert.ok(corrected, "MAN-3903 deve receber a restauração individual");
assert.equal(corrected.correct_answer, "D");
assert.equal(corrected.question, authored.question);
assert.equal(corrected.source?.library_file_id, "libfile_a1e618858e888191ad2c56aa36d4ad01");

const beforeQuality = questionQualityState(original);
const afterQuality = questionQualityState(corrected);
assert.equal(afterQuality.active, beforeQuality.active, "a correção não pode reativar MAN-3903");
const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank, "Banco Manobrabilidade deve ser montado");
const served = new Map(bank.questions.map(q => [q.id, q]));
if (beforeQuality.active) {
  assert.ok(served.has("MAN-3903"), "questão canonicamente ativa deve chegar ao serving");
  assert.equal(served.get("MAN-3903").correct_answer, "D");
} else {
  assert.ok(!served.has("MAN-3903"), "questão inativa/quarentenada deve continuar fora do serving");
}
const facets = buildQuestionFilterFacets(bank.questions, "manobrabilidade");
assert.ok(facets.works.some(w => w.id === "pna-v3"), "faceta PNA III ausente");
assert.ok(facets.chapters.some(c => c.id === "pna-v3::ch9-s13"), "faceta Section 13 ausente");
assert.ok(facets.chapters.some(c => c.id === "pna-v3::ch9-s6"), "faceta Section 6 ausente");

console.log(JSON.stringify({
  id: "MAN-3903",
  answer: "D",
  source: "PNA III §§6.1, 13.2, 13.3, 13.5",
  catalog: "matched",
  activeBefore: beforeQuality.active,
  activeAfter: afterQuality.active,
  served: served.has("MAN-3903"),
  filters: "verified"
}, null, 2));
