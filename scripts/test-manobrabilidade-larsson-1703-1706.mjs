import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { buildQuestionFilterFacets, questionMatchesFilters } from "../lib/question-filters.js";
const expected = new Map([
 ["MAN-1703",{answer:"C",chapter:"larsson-resistance::ch4",locators:["Chapter 4, §4.1.1, Eq. (4.1)","§4.1.2, printed pp. 13–15"]}],
 ["MAN-1704",{answer:"D",chapter:"larsson-resistance::ch6",locators:["Chapter 4, §4.1.2, printed p. 15","Chapter 6, §§6.2.1–6.2.2, printed pp. 51–52"]}],
 ["MAN-1705",{answer:"A",chapter:"larsson-resistance::ch5",locators:["Chapter 4, §4.1.2, printed p. 15","Chapter 5, §5.6, printed pp. 34–35"]}],
 ["MAN-1706",{answer:"A",chapter:"larsson-resistance::ch3",locators:["Chapter 3, §3.2, Eq. (3.11)","§3.3.1, printed pp. 11–12"]}],
]);
const originals=new Map(canonical.questions.map(q=>[q.id,q]));
const served=collectActiveQuestionBanks().manobrabilidade.questions;
const servedById=new Map(served.map(q=>[q.id,q]));
for(const [id,spec] of expected){
 const original=originals.get(id); assert.ok(original, `missing canonical ${id}`);
 const q=applyContentEditorialRestoration("manobrabilidade",original);
 assert.equal(q.id,id); assert.equal(q.correct_answer,spec.answer);
 assert.equal(q.options.length,5); assert.deepEqual(new Set(q.options.map(o=>o.key)),new Set(["A","B","C","D","E"]));
 assert.equal(new Set(q.options.map(o=>o.text.trim())).size,5);
 assert.ok(q.options.some(o=>o.key===q.correct_answer));
 assert.equal(q.taxonomy.bibliography_id,"larsson-resistance"); assert.equal(q.taxonomy.chapter_id,spec.chapter);
 assert.equal(q.tracking.topic.id,q.taxonomy.topic_id); assert.ok(q.tags.includes(spec.chapter));
 for(const locator of spec.locators) assert.ok(q.source.locator.includes(locator), `${id} missing source locator: ${locator}`); assert.ok(q.explanation.length>100);
 assert.equal(questionQualityState(q).active,questionQualityState(original).active);
 if(questionQualityState(original).active){const sq=servedById.get(id);assert.ok(sq);assert.equal(sq.correct_answer,spec.answer);assert.ok(questionMatchesFilters(sq,{work_id:"larsson-resistance",chapter_id:spec.chapter},"manobrabilidade"));}
 else assert.ok(!servedById.has(id));
}
const facets=buildQuestionFilterFacets(served,"manobrabilidade");
assert.ok(facets.works.some(x=>x.id==="larsson-resistance"));
console.log("MAN-1703–MAN-1706: serving, answer keys, alternatives, taxonomy, filters and activity states checked.");
