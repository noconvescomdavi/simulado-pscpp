import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { buildQuestionFilterFacets, questionMatchesFilters } from "../lib/question-filters.js";
const expected = new Map([
 ["MAN-1707",{answer:"B",chapter:"larsson-resistance::ch3",query:"modelo",locator:"Chapter 3, §3.2, Eq. (3.13), and §3.3.1, printed pp. 10–12 (PDF pp. 27–29).",tokens:["150 m","6 m","15 nós"]}],
 ["MAN-1708",{answer:"C",chapter:"larsson-resistance::ch3",query:"1:25",locator:"Chapter 3, §§3.3.1–3.3.2, printed pp. 11–12 (PDF pp. 28–29).",tokens:["1:25","um quinto","25 vezes"]}],
 ["MAN-1709",{answer:"D",chapter:"larsson-resistance::ch6",query:"pressão",locator:"Chapter 6, §6.4.4, printed pp. 60–61 (PDF pp. 79–80).",tokens:["zona separada","gradiente de pressão"]}],
 ["MAN-1710",{answer:"E",chapter:"larsson-resistance::ch6",query:"cisalhamento",locator:"Chapter 6, §6.2.1, Eq. (6.1), printed pp. 51–52 (PDF pp. 70–71).",tokens:["τyx","∂u/∂y"]}],
]);
const originals=new Map(canonical.questions.map(q=>[String(q.id),q]));
for(const [id,item] of expected){
 const original=originals.get(id); assert.ok(original,`Questão canônica ausente: ${id}`);
 const edited=applyContentEditorialRestoration("manobrabilidade",original);
 assert.equal(edited.correct_answer,item.answer);
 assert.deepEqual(edited.options.map(o=>o.key),["A","B","C","D","E"]);
 assert.equal(new Set(edited.options.map(o=>o.text.trim().toLowerCase())).size,5);
 assert.equal(edited.source.locator,item.locator);
 assert.equal(edited.taxonomy.bibliography_id,"larsson-resistance");
 assert.equal(edited.taxonomy.chapter_id,item.chapter);
 assert.equal(edited.tracking.chapter.id,item.chapter);
 assert.deepEqual(questionQualityState(edited),questionQualityState(original));
 assert.ok(edited.explanation.length>100);
 for(const token of item.tokens) assert.ok((edited.question+" "+edited.options.map(o=>o.text).join(" ")+" "+edited.explanation).toLowerCase().includes(token.toLowerCase()),`${id}: missing discriminating evidence ${token}`);
 assert.doesNotMatch(edited.question,/durante o estudo de causas de aumento de esforço propulsivo/i);
}
const served=collectActiveQuestionBanks().manobrabilidade.questions;
for(const [id,item] of expected){
 const original=originals.get(id), state=questionQualityState(original), matches=served.filter(q=>q.id===id);
 if(state.active){
  assert.equal(matches.length,1,`Questão ativa deve chegar uma única vez: ${id}`);
  assert.equal(matches[0].correct_answer,item.answer);
  assert.equal(matches[0].source.locator,item.locator);
  assert.ok(questionMatchesFilters(matches[0],{work_id:"larsson-resistance",chapter_id:item.chapter,query:item.query},"manobrabilidade"));
 } else assert.equal(matches.length,0,`Questão inativa/quarentenada foi reativada: ${id}`);
}
const facets=buildQuestionFilterFacets(served,"manobrabilidade");
assert.ok(facets.works.some(x=>x.id==="larsson-resistance"));
assert.ok(facets.chapters.some(x=>x.id==="larsson-resistance::ch3"));
assert.ok(facets.chapters.some(x=>x.id==="larsson-resistance::ch6"));
console.log("MAN-1707–MAN-1710: source, keys, five options, differentiated tasks, serving, activity invariance and filters verified.");
