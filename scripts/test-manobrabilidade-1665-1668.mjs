import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { questionMatchesFilters } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";

const read = async (path) => readFile(new URL(path, import.meta.url), "utf8");
const canonical = JSON.parse(await read("../data/questions/manobrabilidade.json"));
const pack = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1665-1668.json"));
const expected = new Map([["MAN-1665", { answer: "E", chapter: "pna-v2::ch6-s4", query: "interação casco-propulsor" }], ["MAN-1668", { answer: "C", chapter: "pna-v2::ch6-s10", query: "propulsores contra-rotativos" }]]);
assert.equal(pack.questions.length, 2);
const byId = new Map(canonical.questions.map((q) => [q.id, q]));
for (const [id, spec] of expected) {
  const original = byId.get(id);
  assert.ok(original, `canonical ID missing: ${id}`);
  assert.equal(original.correct_answer, spec.answer, `canonical answer changed: ${id}`);
  const served = applyContentEditorialRestoration("manobrabilidade", original);
  assert.equal(served.id, id);
  assert.equal(served.correct_answer, spec.answer);
  assert.deepEqual(served.options.map((o) => o.key), ["A","B","C","D","E"]);
  assert.equal(new Set(served.options.map((o) => o.text.trim())).size, 5);
  assert.equal(served.taxonomy.chapter_id, spec.chapter);
  assert.ok(served.source.locator.includes("printed"));
  assert.equal(served.provenance.technical_audit.audit_id, `PSCPP-${id}-20261227`);
  assert.equal(served.active, original.active);
  assert.equal(served.status, original.status);
  assert.equal(questionMatchesFilters(served, { work_id: "pna-v2", chapter_id: spec.chapter, query: spec.query }, "manobrabilidade"), true);
}
assert.notEqual(applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1665")).question, applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1668")).question);
console.log("MAN-1665/1668: canonical IDs and keys, unique options, provenance, taxonomy, filters, serving and activity-state preservation validated.");
