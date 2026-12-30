import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json" with { type: "json" };
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";

const expected = new Map([
 ["MAN-1723",{answer:"C",chapter:"pna-v3::ch9-s14",query:"Força no leme",locator:"§14.1"}],
 ["MAN-1724",{answer:"D",chapter:"pna-v3::ch9-s14",query:"Momento de guinada",locator:"§14.1"}],
 ["MAN-1725",{answer:"E",chapter:"pna-v3::ch9-s14",query:"Razão de aspecto",locator:"§14.4"}],
 ["MAN-1726",{answer:"A",chapter:"pna-v3::ch9-s14",query:"Ângulo de leme",locator:"§14.2"}],
 ["MAN-1727",{answer:"B",chapter:"pna-v3::ch9-s14",query:"Escoamento do propulsor",locator:"§14.2"}],
 ["MAN-1728",{answer:"C",chapter:"pna-v3::ch9-s14",query:"Leme compensado",locator:"§14.7"}],
 ["MAN-1729",{answer:"D",chapter:"pna-v3::ch9-s14",query:"Interação casco-leme",locator:"§14.1"}],
]);
const originals = new Map(canonical.questions.map(q=>[String(q.id),q]));
for (const [id,item] of expected) {
 const original=originals.get(id); assert.ok(original,id+" ausente do canônico");
 const edited=applyContentEditorialRestoration("manobrabilidade",original);
 assert.equal(edited.correct_answer,item.answer,id+" gabarito");
 assert.deepEqual(edited.options.map(o=>o.key),["A","B","C","D","E"]);
 assert.equal(new Set(edited.options.map(o=>o.text.trim().toLocaleLowerCase("pt-BR"))).size,5,id+" alternativas distintas");
 assert.equal(edited.taxonomy.bibliography_id,"pna-v3");
 assert.equal(edited.taxonomy.chapter_id,item.chapter);
 assert.equal(edited.tracking.chapter.id,item.chapter);
 assert.equal(edited.source.title,"Principles of Naval Architecture, Volume III");
 assert.equal(edited.source.edition,"Second Revision (third edition), 1989");
 assert.ok(edited.source.locator.includes(item.locator),id+" localizador");
 assert.ok(edited.explanation.length>120,id+" justificativa");
 assert.deepEqual(questionQualityState(edited),questionQualityState(original),id+" estado de atividade");
}
const served=collectActiveQuestionBanks().manobrabilidade.questions;
for (const [id,item] of expected) {
 const original=originals.get(id),matches=served.filter(q=>q.id===id);
 if(questionQualityState(original).active) {
  assert.equal(matches.length,1,id+" deve ser servido uma única vez");
  assert.equal(matches[0].correct_answer,item.answer);
  assert.ok(questionMatchesFilters(matches[0],{work_id:"pna-v3",chapter_id:item.chapter,query:item.query},"manobrabilidade"),id+" filtro");
 } else assert.equal(matches.length,0,id+" questão inativa foi reativada");
}
const facets=buildQuestionFilterFacets(served,"manobrabilidade");
assert.ok(facets.works.some(x=>x.id==="pna-v3"));
assert.ok(facets.chapters.some(x=>x.id==="pna-v3::ch9-s14"));
console.log("MAN-1723–1729: Lewis PNA III §14, serving único, filtros e invariância de atividade aprovados.");
