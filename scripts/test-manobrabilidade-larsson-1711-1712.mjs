import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";
const expected=new Map([
 ["MAN-1711",{answer:"A",chapter:"larsson-resistance::ch8",locator:"Chapter 8, §8.4.2 — Wake Field/Flow Field Measurement, printed p. 105 (PDF p. 125).",query:"Esteira nominal"}],
 ["MAN-1712",{answer:"B",chapter:"larsson-resistance::ch8",locator:"Chapter 8, §8.2.1 — General, printed pp. 99–100 (PDF pp. 119–120).",query:"Ensaio de resistência"}],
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
 assert.deepEqual(questionQualityState(edited),questionQualityState(original));
 assert.ok(edited.explanation.length>100);
}
const served=collectActiveQuestionBanks().manobrabilidade.questions;
for(const [id,item] of expected){
 const original=originals.get(id),matches=served.filter(q=>q.id===id);
 if(questionQualityState(original).active){
  assert.equal(matches.length,1,id+" deve chegar uma única vez");
  assert.equal(matches[0].correct_answer,item.answer);
  assert.ok(questionMatchesFilters(matches[0],{work_id:"larsson-resistance",chapter_id:item.chapter,query:item.query},"manobrabilidade"));
 }else assert.equal(matches.length,0,id+" inativa foi reativada");
}
const facets=buildQuestionFilterFacets(served,"manobrabilidade");
assert.ok(facets.works.some(x=>x.id==="larsson-resistance"));
assert.ok(facets.chapters.some(x=>x.id==="larsson-resistance::ch8"));
console.log("MAN-1711–1712: cotejo Larsson & Raven, serving, filtros e invariância de atividade aprovados.");
