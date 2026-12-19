import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-192.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const original = canonical.questions.find(q => q.id === "MAN-3914");
const authored = audit.questions.find(q => q.id === "MAN-3914");
assert.ok(original && authored, "MAN-3914 deve existir no canônico e no lote 192");
assert.equal(original.correct_answer, "E");
assert.equal(authored.correct_answer, "E");
assert.equal(authored.options.length, 5);
assert.deepEqual(authored.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(authored.options.map(o => o.text.trim())).size, 5);
assert.doesNotMatch(authored.question, /Durante a preparação da manobra|Em uma avaliação do passadiço|Ao revisar o plano de manobra/);
assert.match(authored.explanation, /§14\.2/);
assert.match(authored.explanation, /§14\.1/);
assert.equal(authored.provenance.source_audit.answer_key_changed, false);
assert.equal(authored.provenance.source_audit.result, "stem-rewritten; all-five-options-source-checked; unique-incorrect-option-E");

const book = BIBLIOGRAPHY.manobrabilidade.find(x => x.key === "pna-v3");
assert.ok(book?.sections.some(x => x.key === "ch9-s14"), "PNA III Chapter IX Section 14 ausente do catálogo");

const corrected = applyContentEditorialRestoration("manobrabilidade", original);
assert.equal(corrected.id, original.id);
assert.equal(corrected.correct_answer, "E");
assert.equal(corrected.question, authored.question);
assert.deepEqual(corrected.options, authored.options);
assert.equal(corrected.explanation, authored.explanation);
assert.deepEqual(corrected.taxonomy, original.taxonomy);
assert.deepEqual(corrected.tracking, original.tracking);
assert.equal(corrected.module, original.module);
assert.equal(corrected.topic_code, original.topic_code);
const before = questionQualityState(original);
const after = questionQualityState(corrected);
assert.equal(after.active, before.active, "correção não pode alterar atividade/quarentena de MAN-3914");

const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank);
const served = new Map(bank.questions.map(q => [q.id,q]));
if (before.active) {
  assert.ok(served.has("MAN-3914"));
  assert.equal(served.get("MAN-3914").correct_answer, "E");
  assert.equal(served.get("MAN-3914").question, authored.question);
  assert.deepEqual(served.get("MAN-3914").options, authored.options);
} else {
  assert.ok(!served.has("MAN-3914"), "quarentena deve ser preservada");
}
const facets = buildQuestionFilterFacets(bank.questions, "manobrabilidade");
assert.ok(facets.works.some(x => x.id === "pna-v3"), "faceta PNA III ausente");
console.log(JSON.stringify({id:"MAN-3914",answer:"E",activeBefore:before.active,activeAfter:after.active,served:served.has("MAN-3914"),source:"Lewis PNA III, Chapter IX §14.1–§14.2; printed pp.292–295, PDF pp.301–304",filters:"verified"},null,2));
