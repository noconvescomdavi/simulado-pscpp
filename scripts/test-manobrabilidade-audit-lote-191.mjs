import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import lote191 from "../data/question-restorations/manobrabilidade-audit-lote-191.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-193.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const original = canonical.questions.find(q => q.id === "MAN-3913");
const prior = lote191.questions.find(q => q.id === "MAN-3913");
const authored = audit.questions.find(q => q.id === "MAN-3913");
assert.ok(original && prior && authored, "MAN-3913 deve existir no canônico e nos lotes 191 e 193");
assert.equal(original.correct_answer, "D");
assert.equal(prior.correct_answer, undefined, "lote 191 não deve duplicar o gabarito");
assert.equal(authored.correct_answer, "D");
assert.equal(authored.options.length, 5);
assert.deepEqual(authored.options.map(o => o.key), ["A","B","C","D","E"]);
assert.equal(new Set(authored.options.map(o => o.text.trim())).size, 5);
assert.match(authored.question, /resistência ao avanço do navio/);
assert.doesNotMatch(authored.question, /Sobre “efeito do trim”, considere|Sobre “restrição lateral”, considere/);
assert.match(authored.explanation, /§5\\.5/);
assert.match(authored.explanation, /§5\\.2/);
assert.equal(authored.provenance.source_audit.answer_key_changed, false);
assert.deepEqual(authored.provenance.source_audit.assertions, ["I=false","II=false","III=true","IV=true"]);
assert.match(prior.explanation, /I é falsa/);
assert.match(prior.source.locator, /§5\\.6/);

const book = BIBLIOGRAPHY.manobrabilidade.find(x => x.key === "pna-v2");
assert.ok(book?.sections.some(x => x.key === "ch5-s5"), "PNA II Chapter V Section 5 ausente do catálogo");
assert.equal(book.sections.find(x => x.key === "ch5-s5").pageStart, 37);
assert.equal(book.sections.find(x => x.key === "ch5-s5").pageEnd, 62);

const corrected = applyContentEditorialRestoration("manobrabilidade", original);
assert.equal(corrected.id, original.id);
assert.equal(corrected.correct_answer, "D");
assert.equal(corrected.question, authored.question, "a correção posterior do lote 193 deve prevalecer sobre o texto canônico e o lote 191");
assert.deepEqual(corrected.options, authored.options);
assert.equal(corrected.explanation, authored.explanation);
assert.equal(corrected.source.locator, authored.source.locator);
assert.deepEqual(corrected.taxonomy, original.taxonomy);
assert.deepEqual(corrected.tracking, original.tracking);
assert.equal(corrected.module, original.module);
assert.equal(corrected.topic_code, original.topic_code);
const before = questionQualityState(original);
const after = questionQualityState(corrected);
assert.equal(after.active, before.active, "correção não pode alterar atividade/quarentena de MAN-3913");

const normalized = s => String(s).normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const fingerprint = normalized(authored.question);
assert.ok(!canonical.questions.some(q => q.id !== "MAN-3913" && normalized(q.question) === fingerprint), "stem literal duplicado no banco canônico");

const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank);
const served = new Map(bank.questions.map(q => [q.id,q]));
if (before.active) {
  assert.ok(served.has("MAN-3913"));
  assert.equal(served.get("MAN-3913").correct_answer, "D");
  assert.equal(served.get("MAN-3913").question, authored.question);
  assert.equal(served.get("MAN-3913").explanation, authored.explanation);
} else {
  assert.ok(!served.has("MAN-3913"), "quarentena deve ser preservada");
}
const facets = buildQuestionFilterFacets(bank.questions, "manobrabilidade");
assert.ok(facets.works.some(x => x.id === "pna-v2"), "faceta PNA II ausente");
console.log(JSON.stringify({id:"MAN-3913",answer:"D",vector:"F-F-V-V",activeBefore:before.active,activeAfter:after.active,served:served.has("MAN-3913"),source:"Lewis PNA II (1988), Chapter V §§5.2, 5.5; printed pp.30, 41–42",filters:"verified"},null,2));
