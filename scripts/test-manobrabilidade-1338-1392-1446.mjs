import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";

const read = async (path) => readFile(new URL(path, import.meta.url), "utf8");
const canonical = JSON.parse(await read("../data/questions/manobrabilidade.json"));
const pack = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-esteira-1338-1392-1446.json"));
const byId = new Map(canonical.questions.map(q => [q.id, q]));
const expected = new Map([["MAN-1338","C"],["MAN-1392","B"],["MAN-1446","A"]]);

assert.equal(pack.questions.length, 3);
for (const item of pack.questions) {
  const original = byId.get(item.id);
  assert.ok(original, `${item.id} deve existir no banco canônico`);
  const served = applyContentEditorialRestoration("manobrabilidade", original);
  assert.equal(served.id, original.id);
  assert.equal(served.correct_answer, expected.get(item.id));
  assert.equal(served.options.length, 5);
  assert.deepEqual(served.options.map(o => o.key), ["A","B","C","D","E"]);
  assert.equal(new Set(served.options.map(o => o.text.trim())).size, 5);
  assert.equal(served.taxonomy.chapter_id, "pna-v2::ch6-s4");
  assert.equal(served.source.edition, "Second Revision, 1988");
  assert.ok(served.source.locator.includes("printed p."));
  assert.equal(questionMatchesFilters(served, {work_id:"pna-v2",chapter_id:"pna-v2::ch6-s4",query:served.topic}, "manobrabilidade"), true);
  assert.equal(served.active, original.active);
  assert.equal(served.status, original.status);
}
const served = pack.questions.map(q => applyContentEditorialRestoration("manobrabilidade", byId.get(q.id)));
assert.equal(new Set(served.map(q => q.question)).size, 3);
assert.notEqual(served[0].question, served[1].question);
assert.notEqual(served[1].question, served[2].question);
assert.ok(served[1].explanation.includes("(10−8)/10=0,20"));
assert.ok(served[2].explanation.includes("medido com maior precisão"));
const facets = buildQuestionFilterFacets(served, "manobrabilidade");
assert.ok(facets.chapters.some(x => x.id === "pna-v2::ch6-s4"));
console.log("MAN-1338/1392/1446: IDs, gabaritos, cinco alternativas, fonte Lewis II §4.2, taxonomia, estado preservado, serving e filtros validados.");
