import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { buildQuestionFilterFacets, questionMatchesFilters } from "../lib/question-filters.js";
const expected = new Map([
 ["MAN-1697", {answer:"B", locator:"Annex §3.2 — Synchronous rolling motion, printed p.3 (PDF p.5)."}],
 ["MAN-1698", {answer:"C", locator:"Annex §3.3.1 — Parametric roll motions, printed pp.3–4 (PDF pp.5–6)."}],
]);
const originals = new Map(canonical.questions.map(q => [q.id,q]));
for (const [id, spec] of expected) {
 const q=originals.get(id); assert.ok(q,id);
 const e=applyContentEditorialRestoration("manobrabilidade",q);
 assert.equal(e.correct_answer,spec.answer); assert.equal(e.source.locator,spec.locator);
 assert.equal(e.options.length,5); assert.equal(new Set(e.options.map(x=>x.key)).size,5);
 assert.notMatch(e.question,/nota técnica para uma prova de aceitação/i);
 assert.equal(e.provenance.method,"individual-source-audit");
 assert.deepEqual(questionQualityState(e),questionQualityState(q));
 for (const k of ["id","taxonomy","tracking"]) assert.deepEqual(e[k],q[k],k+" "+id);
}
const served=collectActiveQuestionBanks().manobrabilidade.questions;
for (const [id,spec] of expected) {
 const q=originals.get(id), active=questionQualityState(q).active;
 const hits=served.filter(x=>x.id===id);
 if(active){assert.equal(hits.length,1);assert.equal(hits[0].source.locator,spec.locator);assert.ok(questionMatchesFilters(hits[0],{work_id:"msc1228",chapter_id:"msc1228::s3",query:id==="MAN-1697"?"synchronous rolling":"parametric rolling"},"manobrabilidade"));}
 else assert.equal(hits.length,0);
}
assert.ok(buildQuestionFilterFacets(served,"manobrabilidade").works.some(x=>x.id==="msc1228"));
console.log("MAN-1697/1698: individual content, source, serving, filters and invariants verified.");
