import assert from "node:assert/strict";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";

const questions = collectActiveQuestionBanks().manobrabilidade?.questions || [];
const matches = questions.filter((question) => question.id === "MAN-1683");
assert.equal(matches.length, 1, "MAN-1683 must be served exactly once");
const q = matches[0];
assert.equal(q.correct_answer, "C");
assert.deepEqual(q.options.map((option) => option.key), ["A", "B", "C", "D", "E"]);
assert.match(q.question, /ensaio de espiral direto/i);
assert.match(q.explanation, /§2\.1\.1/);
assert.match(q.explanation, /§2\.1\.4/);
assert.equal(q.taxonomy?.bibliography_id, "msc1053");
assert.equal(q.taxonomy?.chapter_id, "msc1053::app4");
assert.match(q.source?.locator || "", /Appendix 4 §§1\.2, 2\.1\.1–2\.1\.4/);
console.log("MAN-1683 serving audit: PASS (unique active ID, five options, answer C, IMO MSC/Circ.1053 locator and taxonomy).");
