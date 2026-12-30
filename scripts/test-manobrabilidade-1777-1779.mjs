import assert from "node:assert/strict";
import canonicalBank from "../data/questions/manobrabilidade.json";
import pack from "../data/question-restorations/manobrabilidade-auditoria-man1777-1779.json";
import pack1780 from "../data/question-restorations/manobrabilidade-auditoria-man1780.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionMatchesFilters } from "../lib/question-filters.js";

const expected = new Map([["MAN-1777","B"],["MAN-1778","C"],["MAN-1779","D"],["MAN-1780","E"]]);
assert.equal(pack.questions.length, 4);
const byId = new Map(canonicalBank.questions.map((q) => [q.id, q]));
for (const item of pack.questions) {
  const canonical = byId.get(item.id);
  assert.ok(canonical, `${item.id} existe no banco canônico vigente`);
  assert.equal(canonical.correct_answer, expected.get(item.id), `${item.id}: gabarito canônico preservado`);
  const served = applyContentEditorialRestoration("manobrabilidade", canonical);
  assert.equal(served.id, canonical.id);
  assert.equal(served.correct_answer, expected.get(item.id));
  assert.equal(served.options.length, 5);
  assert.deepEqual(served.options.map((o) => o.key), ["A","B","C","D","E"]);
  assert.equal(new Set(served.options.map((o) => o.text.trim())).size, 5);
  assert.equal(served.module, canonical.module);
  assert.equal(served.topic_code, canonical.topic_code);
  assert.equal(served.difficulty, canonical.difficulty);
  assert.equal(served.style, canonical.style);
  assert.equal(served.active, canonical.active, `${item.id}: active preservado`);
  assert.equal(served.status, canonical.status, `${item.id}: status preservado`);
  assert.equal(served.taxonomy.bibliography_id, "pna-v3");
  assert.equal(served.taxonomy.chapter_id, "pna-v3::ch9-s14");
  assert.match(served.source.locator, /(Section 14|§14\.)/, `${item.id}: localizador Section 14`);
  if (item.id === "MAN-1780") {
    assert.ok(served.source.locator.includes("§14.2"));
    assert.match(served.question, /estol.*leme/i);
    assert.match(served.explanation, /descontinuidade/i);
    assert.ok(!/discussão de segurança antes de uma manobra em baixa velocidade/i.test(served.question));
  }
  assert.ok(served.provenance.technical_audit.primary_source.pdf_pages);
  assert.ok(!/discussão de segurança antes de uma manobra em baixa velocidade/i.test(served.question));
  assert.equal(questionMatchesFilters(served, {
    work_id: "pna-v3",
    chapter_id: "pna-v3::ch9-s14",
    topic_id: served.taxonomy.topic_id,
    module: canonical.module,
    query: canonical.topic
  }, "manobrabilidade"), true);
}
for (const item of pack.questions) {
  const served = applyContentEditorialRestoration("manobrabilidade", byId.get(item.id));
  const expectedQuestion = item.id === "MAN-1780" ? pack1780.questions.find(q => q.id === item.id)?.question : item.question;
  assert.equal(served.question, expectedQuestion, `${item.id}: enunciado servido corresponde ao pack editorial vigente`);
}
console.log("MAN-1777–1780: gabaritos, alternativas únicas, fonte primária, taxonomia, filtros runtime, serving e estados canônicos preservados.");
