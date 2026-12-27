import assert from "node:assert/strict";
import canonicalBank from "../data/questions/manobrabilidade.json";
import pack from "../data/question-restorations/manobrabilidade-auditoria-man1782.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionMatchesFilters } from "../lib/question-filters.js";

assert.equal(pack.questions.length, 1);
const canonical = canonicalBank.questions.find((q) => q.id === "MAN-1782");
assert.ok(canonical, "MAN-1782 existe na main canônica");
const edited = pack.questions[0];
assert.equal(edited.id, canonical.id);
assert.equal(canonical.correct_answer, "B");
assert.equal(edited.correct_answer, canonical.correct_answer);
assert.equal(edited.module, canonical.module);
assert.equal(edited.topic_code, canonical.topic_code);
assert.equal(edited.topic, canonical.topic);
assert.equal(edited.difficulty, canonical.difficulty);
assert.equal(edited.style, canonical.style);
assert.deepEqual(edited.taxonomy, canonical.taxonomy);
assert.deepEqual(edited.tracking, canonical.tracking);
assert.equal(edited.active, canonical.active);
assert.equal(edited.status, canonical.status);
assert.equal(edited.options.length, 5);
assert.deepEqual(edited.options.map((o) => o.key), ["A","B","C","D","E"]);
assert.equal(new Set(edited.options.map((o) => o.text.trim())).size, 5);
assert.match(edited.source.locator, /§14\.7/);
assert.match(edited.source.locator, /printed p\.310/);
assert.match(edited.explanation, /reduzir o torque/i);
assert.match(edited.question, /área de compensação/i);

const served = applyContentEditorialRestoration("manobrabilidade", canonical);
assert.equal(served.question, edited.question);
assert.equal(served.correct_answer, "B");
assert.equal(served.id, canonical.id);
assert.deepEqual(served.options, edited.options);
assert.deepEqual(served.taxonomy, canonical.taxonomy);
assert.deepEqual(served.tracking, canonical.tracking);
assert.equal(served.active, canonical.active);
assert.equal(served.status, canonical.status);
assert.equal(served.provenance.technical_audit.audit_id, "PSCPP-MAN-1782-PNA3-20261227");
assert.equal(questionMatchesFilters(served, {
  work_id: "pna-v3",
  chapter_id: "pna-v3::ch9-s14",
  topic_id: canonical.taxonomy.topic_id,
  module: canonical.module,
  query: canonical.topic
}, "manobrabilidade"), true);

console.log("MAN-1782: serving, gabarito, alternativas, fonte, taxonomia, filtros e estados canônicos preservados.");
