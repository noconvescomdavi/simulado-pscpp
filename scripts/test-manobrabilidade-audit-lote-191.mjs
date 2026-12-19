import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-191.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const original = canonical.questions.find(q => q.id === "MAN-3913");
const authored = audit.questions.find(q => q.id === "MAN-3913");
assert.ok(original && authored, "MAN-3913 deve existir no canônico e no lote 191");
assert.equal(original.correct_answer, "D");
assert.equal(authored.correct_answer, undefined, "o lote deve alterar somente explicação e localizador, sem duplicar o gabarito");
assert.deepEqual(original.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(original.options.map(o => o.text.trim())).size, 5);
assert.match(authored.explanation, /I é falsa/);
assert.match(authored.explanation, /II é falsa/);
assert.match(authored.explanation, /III é verdadeira/);
assert.match(authored.explanation, /IV é verdadeira/);
assert.match(authored.source.locator, /§§5\.1 \(separation resistance\), 5\.2 \(air and wind resistance\), 5\.5 \(trim effects\)/);
assert.match(authored.source.locator, /§5\.6/);
assert.match(authored.source.locator, /Printed pp\.29–31 and 41–42/i);
assert.equal(authored.provenance.source_audit.answer_key_changed, false);
assert.deepEqual(authored.provenance.source_audit.assertions, ["I=false","II=false","III=true","IV=true"]);

const book = BIBLIOGRAPHY.manobrabilidade.find(x => x.key === "pna-v2");
assert.ok(book?.sections.some(x => x.key === "ch5-s5"), "PNA II Chapter V Section 5 ausente do catálogo");
assert.equal(book.sections.find(x => x.key === "ch5-s5").pageStart, 37);
assert.equal(book.sections.find(x => x.key === "ch5-s5").pageEnd, 62);

const corrected = applyContentEditorialRestoration("manobrabilidade", original);
assert.equal(corrected.id, original.id);
assert.equal(corrected.correct_answer, "D");
assert.equal(corrected.question, original.question);
assert.deepEqual(corrected.options, original.options);
assert.equal(corrected.explanation, authored.explanation);
assert.equal(corrected.source.locator, authored.source.locator);
assert.deepEqual(corrected.taxonomy, original.taxonomy);
assert.deepEqual(corrected.tracking, original.tracking);
assert.equal(corrected.module, original.module);
assert.equal(corrected.topic_code, original.topic_code);
const before = questionQualityState(original);
const after = questionQualityState(corrected);
assert.equal(after.active, before.active, "correção não pode alterar atividade/quarentena de MAN-3913");

const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank);
const served = new Map(bank.questions.map(q => [q.id,q]));
if (before.active) {
  assert.ok(served.has("MAN-3913"));
  assert.equal(served.get("MAN-3913").correct_answer, "D");
  assert.equal(served.get("MAN-3913").explanation, authored.explanation);
} else {
  assert.ok(!served.has("MAN-3913"), "quarentena deve ser preservada");
}
const facets = buildQuestionFilterFacets(bank.questions, "manobrabilidade");
assert.ok(facets.works.some(x => x.id === "pna-v2"), "faceta PNA II ausente");
console.log(JSON.stringify({id:"MAN-3913",answer:"D",vector:"F-F-V-V",activeBefore:before.active,activeAfter:after.active,served:served.has("MAN-3913"),source:"Lewis PNA II (1988), Chapter V §§5.1, 5.2, 5.5–5.6; printed pp.29–31, 41–42",filters:"verified"},null,2));
