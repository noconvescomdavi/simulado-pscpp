import assert from "node:assert/strict";
import canonicalBank from "../data/questions/manobrabilidade.json";
import pack from "../data/question-restorations/manobrabilidade-auditoria-man1785.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionMatchesFilters } from "../lib/question-filters.js";

assert.equal(pack.questions.length,1);
const edited=pack.questions[0];
const canonical=canonicalBank.questions.find(q=>q.id==="MAN-1785");
assert.ok(canonical,"MAN-1785 existe no banco canônico");
assert.equal(canonical.correct_answer,"E");
assert.equal(edited.correct_answer,canonical.correct_answer);
for (const field of ["subject","module","topic_code","topic","difficulty","style","active","status"]) {
  if (field in canonical || field in edited) assert.equal(edited[field],canonical[field],field);
}
assert.deepEqual(edited.taxonomy,canonical.taxonomy);
assert.equal(edited.tracking.work.id,canonical.tracking.work.id);
assert.equal(edited.tracking.chapter.id,canonical.tracking.chapter.id);
assert.equal(edited.tracking.topic.id,canonical.tracking.topic.id);
assert.match(edited.tracking.section,/§4\.2\.2/);
assert.deepEqual(edited.options.map(o=>o.key),["A","B","C","D","E"]);
assert.equal(new Set(edited.options.map(o=>o.text.trim())).size,5);
assert.match(edited.source.locator,/§4\.2\.2/);
assert.match(edited.source.locator,/printed p\.3/);
const served=applyContentEditorialRestoration("manobrabilidade",canonical);
assert.equal(served.question,edited.question);
assert.deepEqual(served.options,edited.options);
assert.equal(served.correct_answer,"E");
assert.equal(served.id,canonical.id);
assert.deepEqual(served.taxonomy,canonical.taxonomy);
assert.equal(served.tracking.work.id,canonical.tracking.work.id);
assert.equal(served.tracking.chapter.id,canonical.tracking.chapter.id);
assert.equal(served.tracking.topic.id,canonical.tracking.topic.id);
assert.match(served.tracking.section,/§4\.2\.2/);
assert.equal(served.active,canonical.active);
assert.equal(served.status,canonical.status);
assert.equal(served.provenance.technical_audit.audit_id,"PSCPP-MAN-1785-MSC137-20261227");
assert.equal(questionMatchesFilters(served,{work_id:"msc137",chapter_id:"msc137::annex6",topic_id:canonical.taxonomy.topic_id,module:canonical.module,query:canonical.topic},"manobrabilidade"),true);
console.log("MAN-1785: serving, gabarito, alternativas, fonte, taxonomia, filtros e estados canônicos preservados.");
