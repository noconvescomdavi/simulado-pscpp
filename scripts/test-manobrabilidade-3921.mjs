import assert from "node:assert/strict";
import bank from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionTaxonomy } from "../lib/question-filters.js";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";

const original = bank.questions.find((q) => q.id === "MAN-3921");
assert.ok(original, "MAN-3921 exists in canonical bank");
const q = applyContentEditorialRestoration("manobrabilidade", original);

assert.equal(q.id, "MAN-3921");
assert.equal(q.correct_answer, "B");
assert.equal(q.options.length, 5);
assert.deepEqual(q.options.map((x) => x.key), ["A", "B", "C", "D", "E"]);
assert.equal(new Set(q.options.map((x) => x.text.trim())).size, 5);
assert.equal(q.question, original.question);
assert.equal(q.topic_code, original.topic_code);
assert.deepEqual(q.tags, original.tags);
assert.equal(q.source.edition, "2010");
assert.match(q.source.locator, /Chapter 7, §§7\.1–7\.3\.1, pp\. 78–92/);
assert.match(q.explanation, /§7\.2/);
assert.match(q.explanation, /§7\.3\.1/);
assert.match(q.explanation, /§7\.1–7\.1\.2/);
assert.equal(q.taxonomy.bibliography_id, "larsson-resistance");
assert.equal(q.taxonomy.chapter_id, "larsson-resistance::ch7");
assert.equal(q.taxonomy.topic_id, "I-larsson-resistance-ch7-resistencia-hidrodinamica-aerodinamica");
assert.equal(q.topic, "Resistência hidrodinâmica e aerodinâmica");
assert.equal(q.provenance.method, "individual-source-audit");

const filters = questionTaxonomy(q, "manobrabilidade");
assert.equal(filters.work.id, "larsson-resistance");
assert.equal(filters.chapter.id, "larsson-resistance::ch7");
assert.equal(filters.topic.id, q.taxonomy.topic_id);

const work = BIBLIOGRAPHY.manobrabilidade.find((x) => x.key === "larsson-resistance");
assert.ok(work, "Larsson & Raven exists in the active bibliography catalog");
assert.ok(work.sections.some((x) => x.key === "ch7" && /Appendage and Air\/Wind Resistance/.test(x.label)));

console.log("MAN-3921 serving, unique answer, source locator, catalog and filter taxonomy: SUCCESS");
