import assert from "node:assert/strict";
import bank from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionTaxonomy } from "../lib/question-filters.js";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";

const original = bank.questions.find((q) => q.id === "MAN-3922");
assert.ok(original, "MAN-3922 exists in canonical bank");
const q = applyContentEditorialRestoration("manobrabilidade", original);

const expected = [
  "torna-se progressivamente mais importante, e a interferência apenas das ondas transversais deixa de determinar corretamente os máximos superiores.",
  "os sistemas de ondas do casco e do bulbo interferem favoravelmente, se o bulbo estiver corretamente posicionado.",
  "a variação das pressões normais do fluido, causada pelas ondas, produz uma força resultante longitudinal sobre o casco.",
  "ação direta das ondas, difração e reflexão pelo casco, movimentos do navio (os seis graus de liberdade), ondas de amortecimento radiadas pelo casco em oscilação e ação do leme.",
  "19°28′",
];

assert.equal(q.id, "MAN-3922");
assert.equal(q.correct_answer, "C");
assert.equal(q.options.length, 5);
assert.deepEqual(q.options.map((x) => x.key), ["A", "B", "C", "D", "E"]);
assert.equal(new Set(q.options.map((x) => x.text.trim())).size, 5);
assert.notEqual(q.question, original.question);
assert.match(q.question, /Fn = 0,4/);
assert.match(q.question, /padrão de ondas de Kelvin.*semiângulo/i);
const expectedSequence = expected.join(" — ");
const matches = q.options.filter((x) => x.text === expectedSequence);
assert.deepEqual(matches.map((x) => x.key), ["C"], "only option C matches all five source-verified blanks");
assert.equal(q.options.find((x) => x.key === "C").text, expectedSequence);

assert.equal(q.topic_code, original.topic_code);
assert.deepEqual(q.tags, original.tags);
assert.deepEqual(q.taxonomy, original.taxonomy);
assert.equal(q.taxonomy.bibliography_id, "pna-v2");
assert.equal(q.taxonomy.chapter_id, "pna-v2::ch5-s4");
assert.equal(q.taxonomy.topic_id, "I-pna-v2-ch5-s4-1-2-resistencia-de-ondas");
assert.equal(q.source.edition, original.source.edition);
assert.match(q.source.locator, /§8\.10/);
assert.match(q.source.locator, /Chapter VIII – Motions in Waves \(Volume III\), §5\.6/);
for (const locator of ["§4.1", "§4.2", "§4.5", "§5.3", "§8.10", "§5.6"]) {
  assert.ok(q.explanation.includes(locator), `missing locator ${locator}`);
}
assert.ok(q.explanation.includes("19°28′"));
assert.ok(q.explanation.includes("MAN-019") === false);

const pna2 = BIBLIOGRAPHY.manobrabilidade.find((x) => x.key === "pna-v2");
const pna3 = BIBLIOGRAPHY.manobrabilidade.find((x) => x.key === "pna-v3");
assert.ok(pna2?.sections.some((x) => x.key === "ch5-s8-10" && x.pageStart === 79 && x.pageEnd === 80));
assert.ok(pna3?.sections.some((x) => x.key === "ch8-s5-6" && x.pageStart === 118 && x.pageEnd === 120));

const filters = questionTaxonomy(q, "manobrabilidade");
assert.equal(filters.work.id, "pna-v2");
assert.equal(filters.chapter.id, "pna-v2::ch5-s4");
assert.equal(filters.topic.id, q.taxonomy.topic_id);

console.log("MAN-3922 serving, unique sequence, duplicate avoidance, primary locators, catalog and filters: SUCCESS");
