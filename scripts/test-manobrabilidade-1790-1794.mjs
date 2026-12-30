import assert from "node:assert/strict";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import canonical from "../data/questions/manobrabilidade.json";

const expected = new Map([
  ["MAN-1790", "E"],
  ["MAN-1791", "A"],
  ["MAN-1792", "B"],
  ["MAN-1793", "C"],
  ["MAN-1794", "D"],
]);
const canonicalById = new Map(canonical.questions.map((q) => [q.id, q]));
const served = collectActiveQuestionBanks().manobrabilidade.questions;
const servedById = new Map(served.map((q) => [q.id, q]));

for (const [id, answer] of expected) {
  const original = canonicalById.get(id);
  const question = servedById.get(id);
  assert.ok(original, `canonical question missing: ${id}`);
  assert.ok(question, `question not present in active served bank: ${id}`);
  assert.equal(question.correct_answer, answer, `${id}: answer changed`);
  assert.deepEqual(question.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
  assert.equal(new Set(question.options.map((o) => o.text.trim())).size, 5, `${id}: duplicate option text`);
  assert.ok(question.options.some((o) => o.key === question.correct_answer));
  assert.ok(question.source?.locator, `${id}: missing precise source locator`);
  assert.ok(question.provenance?.source_audit?.evidence, `${id}: missing individual evidence`);
  assert.equal(question.module, original.module);
  assert.equal(question.topic_code, original.topic_code);
  assert.equal(question.topic, original.topic);
  assert.equal(question.active, original.active);
  assert.equal(question.status, original.status);
  assert.doesNotMatch(question.question, /na discussão de segurança antes de uma manobra em baixa velocidade/i);
}
console.log("MAN-1790–1794: serving, answer, options, source, taxonomy identity and activity-state assertions passed.");
