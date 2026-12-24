import assert from "node:assert/strict";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";

const banks = collectActiveQuestionBanks();
const questions = banks.manobrabilidade?.questions || [];
const matches = questions.filter((question) => question.id === "MAN-1682");

assert.equal(matches.length, 1, "MAN-1682 must be served exactly once in the active Manobrabilidade bank");
const question = matches[0];
assert.equal(question.correct_answer, "B", "The uniquely supported directional-stability answer must remain B");
assert.deepEqual(question.options.map((option) => option.key), ["A", "B", "C", "D", "E"]);
assert.match(question.question, /direção da trajetória inicial/i);
assert.match(question.options.find((option) => option.key === "B")?.text || "", /direção inicial/i);
assert.match(question.options.find((option) => option.key === "C")?.text || "", /posição transversal/i);
assert.match(question.explanation || "", /Case II.*estabilidade direcional/i);
assert.match(question.explanation || "", /Case IV.*estabilidade posicional/i);
assert.equal(question.taxonomy?.bibliography_id, "pna-v3");
assert.equal(question.taxonomy?.chapter_id, "pna-v3::ch9-s3");
assert.match(question.source?.locator || "", /§3\.1.*195–196.*204–205/);

console.log("MAN-1682 serving audit: PASS (single active ID, five options, answer B, PNA source, chapter locator and taxonomy).");
