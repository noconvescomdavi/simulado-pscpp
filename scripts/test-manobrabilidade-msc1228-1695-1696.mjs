import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { buildQuestionFilterFacets, questionMatchesFilters } from "../lib/question-filters.js";
const expected=new Map([["MAN-1695","Annex §3.1.1 — Surf-riding and broaching-to, printed p.3 (PDF p.5)."],["MAN-1696","Annex §3.1.1 — Surf-riding and broaching-to, printed p.3 (PDF p.5)."]]);
const originals=new Map(canonical.questions.map(q=>[q.id,q]));
for(const [id,locator] of expected){const q=originals.get(id);assert.ok(q,id);const e=applyContentEditorialRestoration("manobrabilidade",q);assert.equal(e.source.locator,locator);for(const k of ["question","options","correct_answer","explanation","taxonomy","tracking"])assert.deepEqual(e[k],q[k],k+" "+id);assert.deepEqual(questionQualityState(e),questionQualityState(q));}
const served=collectActiveQuestionBanks().manobrabilidade.questions;const ids=new Set(served.map(q=>q.id));
for(const [id,locator] of expected){const q=originals.get(id);if(questionQualityState(q).active){assert.ok(ids.has(id));const s=served.find(x=>x.id===id);assert.equal(s.source.locator,locator);assert.ok(questionMatchesFilters(s,{work_id:"msc1228",chapter_id:"msc1228::s3",query:"Surf-riding and broaching-to"},"manobrabilidade"));}else assert.ok(!ids.has(id));}
assert.ok(buildQuestionFilterFacets(served,"manobrabilidade").works.some(x=>x.id==="msc1228"));
console.log("MAN-1695/1696: IMO locator, serving, filters and invariants verified.");