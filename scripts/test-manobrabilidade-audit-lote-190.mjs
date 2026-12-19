import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-190.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const original = canonical.questions.find(q => q.id === "MAN-3912");
const authored = audit.questions.find(q => q.id === "MAN-3912");
assert.ok(original && authored, "MAN-3912 deve existir no canônico e no lote 190");
assert.equal(original.correct_answer, "C");
assert.equal(authored.correct_answer, original.correct_answer, "gabarito histórico preservado");
assert.deepEqual(authored.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(authored.options.map(o => o.text.trim())).size, 5);
assert.deepEqual([...authored.question.matchAll(/(?:^|\n)(I|II|III|IV)\)/g)].map(match => match[1]), ["I", "II", "III", "IV"], "as quatro assertivas devem estar presentes uma vez cada");
for (const phrase of ["I é falsa","II é verdadeira","III é falsa","IV é verdadeira"]) assert.ok(authored.explanation.includes(phrase), phrase);
assert.match(authored.source.locator, /3\.1/);
assert.match(authored.source.locator, /3\.3\.1–3\.3\.2/);
assert.match(authored.source.locator, /8\.4\.2/);
assert.equal(authored.source.printed_page, "10–12, 105");
assert.equal(authored.provenance.source_audit.answer_key_changed, false);
assert.deepEqual(authored.provenance.source_audit.assertions, ["I=false","II=true","III=false","IV=true"]);

const book = BIBLIOGRAPHY.manobrabilidade.find(x => x.key === "larsson-resistance");
assert.ok(book?.sections.some(x => x.key === "ch3"), "Chapter 3 ausente do catálogo");
assert.ok(book?.sections.some(x => x.key === "ch8"), "Chapter 8 ausente do catálogo");

const corrected = applyContentEditorialRestoration("manobrabilidade", original);
assert.equal(corrected.correct_answer, "C");
assert.equal(corrected.module, original.module);
assert.equal(corrected.topic_code, original.topic_code);
assert.deepEqual(corrected.taxonomy, original.taxonomy);
assert.deepEqual(corrected.tracking, original.tracking);
assert.equal(corrected.question, authored.question);
assert.equal(corrected.explanation, authored.explanation);
const before = questionQualityState(original);
const after = questionQualityState(corrected);
assert.equal(after.active, before.active, "correção não pode reativar MAN-3912");
const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank);
const served = new Map(bank.questions.map(q => [q.id,q]));
if (before.active) {
  assert.ok(served.has("MAN-3912"));
  assert.equal(served.get("MAN-3912").correct_answer,"C");
  assert.equal(served.get("MAN-3912").question,authored.question);
} else {
  assert.ok(!served.has("MAN-3912"), "quarentena deve ser preservada");
}
const facets = buildQuestionFilterFacets(bank.questions,"manobrabilidade");
assert.ok(facets.works.some(x=>x.id==="larsson-resistance"),"faceta Larsson & Raven ausente");
console.log(JSON.stringify({id:"MAN-3912",answer:"C",vector:"F-V-F-V",source:"Larsson & Raven (2010), Chapter 3 §§3.1, 3.3.1–3.3.2 pp.10–12; Chapter 8 §8.4.2 p.105",activeBefore:before.active,activeAfter:after.active,served:served.has("MAN-3912"),filters:"verified"},null,2));
