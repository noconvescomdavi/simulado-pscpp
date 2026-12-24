import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json" with { type: "json" };
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionMatchesFilters } from "../lib/question-filters.js";

const expected = [
  { id: "MAN-1741", answer: "A", work: "pna-v3", chapter: "pna-v3::ch9-s12", query: "vento" },
  { id: "MAN-1742", answer: "B", work: "pna-v3", chapter: "pna-v3::ch9-s12", query: "corrente" },
  { id: "MAN-1743", answer: "C", work: "larsson-resistance", chapter: "larsson-resistance::ch5", query: "águas rasas" },
];

const canonicalById = new Map(canonical.questions.map((q) => [q.id, q]));
const served = collectActiveQuestionBanks().manobrabilidade.questions;

for (const item of expected) {
  const original = canonicalById.get(item.id);
  assert.ok(original, `${item.id}: registro canônico ausente`);
  const matches = served.filter((q) => q.id === item.id);
  assert.equal(matches.length, 1, `${item.id}: deve chegar uma única vez ao banco servido/ativo`);
  const question = matches[0];

  assert.equal(question.correct_answer, item.answer, `${item.id}: gabarito alterado`);
  assert.deepEqual(question.options.map((o) => o.key).sort(), ["A", "B", "C", "D", "E"]);
  assert.equal(new Set(question.options.map((o) => o.key)).size, 5);
  assert.ok(question.options.some((o) => o.key === question.correct_answer));
  assert.ok(question.question.length > 30);
  assert.ok(question.explanation.length > 80);
  assert.ok(!/durante o estudo de causas de aumento de esforço propulsivo/i.test(question.question));

  for (const key of ["active", "status", "validation_status", "quarantine_reason"]) {
    assert.deepEqual(question[key], original[key], `${item.id}: estado ${key} alterado`);
  }

  assert.ok(questionMatchesFilters(question, {
    work_id: item.work,
    chapter_id: item.chapter,
    query: item.query,
  }, "manobrabilidade"), `${item.id}: falha no filtro por obra/capítulo/termo`);
}

console.log("MAN-1741–1743: serving ativo, IDs, gabaritos, alternativas, estado e filtros validados.");
