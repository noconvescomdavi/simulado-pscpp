import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json" with { type: "json" };
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";
const expected = new Map([
 ["MAN-1715",{answer:"E",chapter:"pna-v2::ch6-s6",query:"Passo geométrico",locator:"§6.2 — Geometry of Helix, printed pp. 164–165."}],
 ["MAN-1716",{answer:"A",chapter:"pna-v2::ch6-s2",query:"Razão de avanço"}],
 ["MAN-1717",{answer:"B",chapter:"pna-v2::ch6-s7",query:"Cavitação",locator:"§7 — Cavitation, printed pp. 172–175."}],
 ["MAN-1718",{answer:"C",chapter:"pna-v2::ch6-s10",query:"Propulsor de passo controlável",locator:"§10.6 — Controllable-Pitch Propellers, printed pp. 230–231."}],
 ["MAN-1719",{answer:"D",chapter:"pna-v2::ch6-s4",query:"Interação casco-propulsor"}],
 ["MAN-1720",{answer:"E",chapter:"pna-v2::ch6-s4",query:"Dedução de empuxo"}],
 ["MAN-1721",{answer:"A",chapter:"pna-v2::ch6-s1",query:"Eficiência propulsiva"}],
 ["MAN-1722",{answer:"B",chapter:"pna-v2::ch6-s10",query:"Propulsores contra-rotativos",locator:"§10.7 — Tandem and Contrarotating Propellers, printed pp. 231–232."}],
]);
const originals = new Map(canonical.questions.map(q=>[String(q.id),q]));
for (const [id,item] of expected) {
 const original=originals.get(id); assert.ok(original,id+" ausente do canônico");
 const edited=applyContentEditorialRestoration("manobrabilidade",original);
 assert.equal(edited.correct_answer,item.answer,id+" gabarito");
 assert.deepEqual(edited.options.map(o=>o.key),["A","B","C","D","E"]);
 assert.equal(new Set(edited.options.map(o=>o.text.trim().toLowerCase())).size,5,id+" alternativas distintas");
 assert.equal(edited.taxonomy.chapter_id,item.chapter,id+" capítulo");
 assert.equal(edited.tracking.chapter.id,item.chapter,id+" tracking");
 assert.equal(edited.source.title,"Principles of Naval Architecture, Volume II");
 assert.equal(edited.source.edition,"Second Revision, 1988");
 assert.match(edited.source.locator,/printed pp?\./,id+" localizador com página impressa");
 assert.ok(edited.explanation.length>100);
 assert.deepEqual(questionQualityState(edited),questionQualityState(original),id+" estado de atividade");
}
const served=collectActiveQuestionBanks().manobrabilidade.questions;
for (const [id,item] of expected) {
 const original=originals.get(id);
 const matches=served.filter(q=>q.id===id);
 if(questionQualityState(original).active) {
  assert.equal(matches.length,1,id+" deve ser servido uma única vez");
  assert.equal(matches[0].correct_answer,item.answer);
  assert.ok(questionMatchesFilters(matches[0],{work_id:"pna-v2",chapter_id:item.chapter,query:item.query},"manobrabilidade"),id+" filtro");
 } else assert.equal(matches.length,0,id+" questão inativa foi reativada");
}
const facets=buildQuestionFilterFacets(served,"manobrabilidade");
assert.ok(facets.works.some(x=>x.id==="pna-v2"));
for (const item of expected.values()) assert.ok(facets.chapters.some(x=>x.id===item.chapter));
console.log("MAN-1715–1722: fonte, serving único, filtros bibliográficos, gabaritos e invariância de atividade aprovados.");
