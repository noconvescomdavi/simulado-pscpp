import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json" with { type: "json" };
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";
const expected=new Map([
 ["MAN-1713",{answer:"C",chapter:"pna-v2::ch6-s2",locator:"Chapter VI — Propulsion, §2 — Theory of Propeller Action, printed pp. 139–141; blade-element thrust contributions and integration to total T.",query:"Empuxo do propulsor"}],
 ["MAN-1714",{answer:"D",chapter:"pna-v2::ch6-s2",locator:"Chapter VI — Propulsion, §2 — Theory of Propeller Action, printed pp. 139–141; blade-element torque contributions and integration to total Q.",query:"Torque do propulsor"}],
]);
const originals=new Map(canonical.questions.map(q=>[String(q.id),q]));
for(const [id,item] of expected){
 const original=originals.get(id); assert.ok(original,id+" ausente do canônico");
 const edited=applyContentEditorialRestoration("manobrabilidade",original);
 assert.equal(edited.correct_answer,item.answer);
 assert.deepEqual(edited.options.map(o=>o.key),["A","B","C","D","E"]);
 assert.equal(new Set(edited.options.map(o=>o.text.trim().toLowerCase())).size,5);
 assert.equal(edited.source.locator,item.locator);
 assert.equal(edited.taxonomy.chapter_id,item.chapter);
 assert.equal(edited.tracking.chapter.id,item.chapter);
 assert.equal(edited.source.title,"Principles of Naval Architecture, Volume II");
 assert.equal(edited.source.edition,"Second Revision, 1988");
 assert.deepEqual(questionQualityState(edited),questionQualityState(original));
 assert.ok(edited.explanation.length>100);
}
const served=collectActiveQuestionBanks().manobrabilidade.questions;
for(const [id,item] of expected){
 const original=originals.get(id),matches=served.filter(q=>q.id===id);
 if(questionQualityState(original).active){
  assert.equal(matches.length,1,id+" deve chegar uma única vez");
  assert.equal(matches[0].correct_answer,item.answer);
  assert.ok(questionMatchesFilters(matches[0],{work_id:"pna-v2",chapter_id:item.chapter,query:item.query},"manobrabilidade"));
 }else assert.equal(matches.length,0,id+" inativa foi reativada");
}
const facets=buildQuestionFilterFacets(served,"manobrabilidade");
assert.ok(facets.works.some(x=>x.id==="pna-v2"));
assert.ok(facets.chapters.some(x=>x.id==="pna-v2::ch6-s2"));
console.log("MAN-1713–1714: Lewis PNA II §2, serving, filtros e invariância de atividade aprovados.");
