import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";

const read = async (path) => readFile(new URL(path, import.meta.url), "utf8");
const canonical = JSON.parse(await read("../data/questions/manobrabilidade.json"));
const pack = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-razao-avanco-1014-1068-1122.json"));
const catalog = await read("../data/study/bibliography.js");
const byId = new Map(canonical.questions.map(q => [q.id, q]));
const expected = new Map([["MAN-1500","C"],["MAN-1554","B"],["MAN-1608","B"]]);

assert.equal(pack.questions.length, 9);
for (const id of expected.keys()) {
  const original = byId.get(id);
  assert.ok(original, `${id} deve existir no banco canônico`);
  const edited = pack.questions.find(q => q.id === id);
  assert.ok(edited, `${id} deve existir no override`);
  const served = applyContentEditorialRestoration("manobrabilidade", original);
  assert.equal(served.id, original.id);
  assert.equal(served.correct_answer, expected.get(id));
  assert.equal(served.options.length, 5);
  assert.deepEqual(served.options.map(o => o.key), ["A","B","C","D","E"]);
  assert.equal(new Set(served.options.map(o => o.text.trim())).size, 5);
  assert.equal(served.taxonomy.chapter_id, "pna-v2::ch6-s3");
  assert.equal(served.source.edition, "Second Revision, 1988");
  assert.ok(served.source.locator.includes("§3."));
  assert.equal(questionMatchesFilters(served, {work_id:"pna-v2",chapter_id:"pna-v2::ch6-s3",query:"Razão de avanço"}, "manobrabilidade"), true);
  assert.equal(served.active, original.active);
  assert.equal(served.status, original.status);
}
const served = [...expected.keys()].map(id => applyContentEditorialRestoration("manobrabilidade", byId.get(id)));
assert.equal(new Set(served.map(q => q.question)).size, 3);
assert.ok(served[0].explanation.includes("adimensional"));
assert.ok(served[1].explanation.includes("Reynolds"));
assert.ok(served[2].explanation.includes("0,85"));
assert.ok(catalog.includes('S("ch6-s3","Chapter VI – Propulsion — Section 3: Law of Similitude for Propellers"),pageStart:143,pageEnd:145'));
const facets = buildQuestionFilterFacets(served, "manobrabilidade");
assert.ok(facets.chapters.some(x => x.id === "pna-v2::ch6-s3"));
console.log("MAN-1500/1554/1608: IDs, gabaritos, cinco alternativas, Lewis II §§3.1–3.2, taxonomia, catálogo, serving, filtros e estados preservados.");
