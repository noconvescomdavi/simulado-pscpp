import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-189.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const original = canonical.questions.find(q => q.id === "MAN-3909");
const authored = audit.questions.find(q => q.id === "MAN-3909");
assert.ok(original && authored, "MAN-3909 deve existir no canônico e no lote 189");
assert.equal(original.correct_answer, "E");
assert.equal(authored.correct_answer, original.correct_answer, "gabarito histórico preservado");
assert.ok(original.taxonomy?.topic_id, "topic_id canônico presente");
assert.ok(original.taxonomy?.chapter_id, "chapter_id canônico presente");
assert.equal(original.topic_code, "PSCPP.V4.AST.10010", "topic_code canônico presente");
assert.equal(original.module, "4. Controlabilidade e padrões de manobrabilidade", "módulo canônico presente");
assert.deepEqual(authored.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(authored.options.map(o => o.text.trim())).size, 5);
for (const phrase of ["I é verdadeira","II é verdadeira","III é verdadeira","IV é verdadeira"]) assert.ok(authored.explanation.includes(phrase), phrase);
assert.match(authored.explanation, /MSC\/Circ\.1053/);
assert.equal(authored.source.edition, "2002");
assert.match(authored.source.locator, /4\.2\.10/);
assert.equal(authored.supporting_sources[0].title, "MSC/Circ.1053 — Explanatory Notes to the Standards for Ship Manoeuvrability");
assert.match(authored.supporting_sources[0].locator, /Appendix 4/);
assert.equal(authored.provenance?.source_audit?.result, "bibliographic-locator-corrected-and-source-verified");
assert.equal(authored.provenance?.source_audit?.answer_key_changed, false);

const msc137 = BIBLIOGRAPHY.manobrabilidade.find(x => x.key === "msc137");
const msc1053 = BIBLIOGRAPHY.manobrabilidade.find(x => x.key === "msc1053");
assert.ok(msc137?.sections.some(x => x.key === "annex6"), "MSC.137 Annex 6 ausente no catálogo");
assert.ok(msc1053?.sections.some(x => x.key === "app4"), "MSC/Circ.1053 Appendix 4 ausente no catálogo");

const corrected = applyContentEditorialRestoration("manobrabilidade", original);
assert.ok(corrected, "MAN-3909 deve receber a restauração individual");
assert.equal(corrected.correct_answer, "E");
assert.equal(corrected.module, original.module, "módulo preservado pelo serving");
assert.equal(corrected.taxonomy?.topic_id, original.taxonomy?.topic_id, "topic_id canônico preservado pelo serving");
assert.equal(corrected.taxonomy?.chapter_id, original.taxonomy?.chapter_id, "chapter_id canônico preservado pelo serving");
assert.equal(corrected.question, authored.question);
assert.match(corrected.explanation, /MSC\/Circ\.1053/);
const before = questionQualityState(original);
const after = questionQualityState(corrected);
assert.equal(after.active, before.active, "correção não pode reativar MAN-3909");
const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank);
const served = new Map(bank.questions.map(q => [q.id,q]));
if (before.active) {
  assert.ok(served.has("MAN-3909"));
  assert.equal(served.get("MAN-3909").correct_answer,"E");
} else {
  assert.ok(!served.has("MAN-3909"), "quarentena deve ser preservada");
}
const facets = buildQuestionFilterFacets(bank.questions,"manobrabilidade");
assert.ok(facets.works.some(x=>x.id==="msc137"),"faceta MSC.137 ausente");
console.log(JSON.stringify({id:"MAN-3909",answer:"E",vector:"V-V-V-V",source:"MSC.137(76) Annex 6 §§4.2.2–4.2.11; MSC/Circ.1053 Appendix 4 §§1.2,2.1.1–2.1.5",activeBefore:before.active,activeAfter:after.active,served:served.has("MAN-3909"),filters:"verified"},null,2));
