import assert from "node:assert/strict";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";

const questions = collectActiveQuestionBanks().manobrabilidade?.questions || [];
const matches = questions.filter((question) => question.id === "MAN-1684");
assert.equal(matches.length, 1, "MAN-1684 must be served exactly once");
const q = matches[0];
assert.equal(q.correct_answer, "D");
assert.deepEqual(q.options.map((option) => option.key), ["A", "B", "C", "D", "E"]);
assert.match(q.question, /curva de giro.*ensaio de zigue-zague/i);
assert.match(q.explanation, /§4\.2\.2/);
assert.match(q.explanation, /§4\.2\.3/);
assert.match(q.explanation, /§4\.2\.6/);
assert.equal(q.taxonomy?.bibliography_id, "msc137");
assert.equal(q.taxonomy?.chapter_id, "msc137::annex6");
assert.match(q.source?.locator || "", /§§4\.2\.2–4\.2\.6.*PDF pp\.3–4/);
console.log("MAN-1684 serving audit: PASS (unique active ID, five options, answer D, IMO locator and taxonomy).");
