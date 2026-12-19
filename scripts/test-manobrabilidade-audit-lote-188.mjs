import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-188.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const original = canonical.questions.find(q => q.id === "MAN-3906");
const authored = audit.questions.find(q => q.id === "MAN-3906");
assert.ok(original && authored, "MAN-3906 deve existir no canônico e no lote 188");
assert.equal(original.correct_answer, "B");
assert.equal(authored.correct_answer, original.correct_answer, "gabarito histórico preservado");
assert.equal(authored.taxonomy?.topic_id, original.taxonomy?.topic_id, "topic_id histórico preservado");
assert.equal(authored.taxonomy?.chapter_id, original.taxonomy?.chapter_id, "chapter_id histórico preservado");
assert.equal(authored.topic_code, original.topic_code, "topic_code preservado");
assert.equal(authored.module, original.module, "módulo preservado");
assert.deepEqual(authored.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(authored.options.map(o => o.text.trim())).size, 5);
assert.match(authored.question, /contribuições radiais de empuxo e de torque/i);
assert.match(authored.question, /momento axial/i);
assert.match(authored.question, /fração de dedução de empuxo t/i);
for (const assertion of ["I é verdadeira","II é falsa","III é verdadeira","IV é falsa"]) {
  assert.ok(authored.explanation.includes(assertion), `justificativa individual ausente: ${assertion}`);
}
assert.equal(authored.source.edition, "Second Revision (3rd edition), 1988");
assert.ok(authored.source.locator.includes("Section 2"));
assert.ok(authored.source.locator.includes("Section 4.5"));
assert.equal(authored.provenance?.source_audit?.result, "reconstructed-and-source-verified");
assert.equal(authored.provenance?.source_audit?.catalog_page_check?.status, "matched");

const pna = BIBLIOGRAPHY.manobrabilidade.find(item => item.key === "pna-v2");
assert.ok(pna, "PNA Volume II deve existir no catálogo");
const s2 = pna.sections.find(s => s.key === "ch6-s2");
const s4 = pna.sections.find(s => s.key === "ch6-s4");
assert.deepEqual([s2?.pageStart, s2?.pageEnd], [131, 142]);
assert.deepEqual([s4?.pageStart, s4?.pageEnd], [145, 153]);

const corrected = applyContentEditorialRestoration("manobrabilidade", original);
assert.ok(corrected, "MAN-3906 deve receber a restauração individual");
assert.equal(corrected.correct_answer, "B");
assert.equal(corrected.question, authored.question);
assert.equal(corrected.source?.drive_file_id, "12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA");

const beforeQuality = questionQualityState(original);
const afterQuality = questionQualityState(corrected);
assert.equal(afterQuality.active, beforeQuality.active, "a correção não pode reativar MAN-3906");
const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank, "Banco Manobrabilidade deve ser montado");
const served = new Map(bank.questions.map(q => [q.id, q]));
if (beforeQuality.active) {
  assert.ok(served.has("MAN-3906"), "questão canonicamente ativa deve chegar ao serving");
  assert.equal(served.get("MAN-3906").correct_answer, "B");
} else {
  assert.ok(!served.has("MAN-3906"), "questão inativa/quarentenada deve continuar fora do serving");
}
const facets = buildQuestionFilterFacets(bank.questions, "manobrabilidade");
assert.ok(facets.works.some(w => w.id === "pna-v2"), "faceta PNA II ausente");
assert.ok(facets.chapters.some(c => c.id === "pna-v2::ch6-s2"), "faceta Section 2 ausente");
assert.ok(facets.chapters.some(c => c.id === "pna-v2::ch6-s4"), "faceta Section 4 ausente");

console.log(JSON.stringify({
  id: "MAN-3906",
  answer: "B",
  vector: "V-F-V-F",
  source: "PNA II Chapter VI Section 2 pp.140–141; Section 4.5 p.152",
  catalog: "matched",
  activeBefore: beforeQuality.active,
  activeAfter: afterQuality.active,
  served: served.has("MAN-3906"),
  filters: "verified"
}, null, 2));
