import assert from "node:assert/strict";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";

const banks = collectActiveQuestionBanks();
const questions = banks.manobrabilidade?.questions || [];
const matches = questions.filter((question) => question.id === "MAN-1681");

assert.equal(matches.length, 1, "MAN-1681 must be served exactly once in the active Manobrabilidade bank");
const question = matches[0];
assert.equal(question.correct_answer, "A", "The first overshoot definition must remain keyed to A");
assert.deepEqual(question.options.map((option) => option.key), ["A", "B", "C", "D", "E"]);
assert.match(question.question, /zig-zag 10°\/10°/i);
assert.match(question.source?.locator || "", /§§4\.2\.5–4\.2\.8/);
assert.match(question.explanation || "", /após esse segundo comando/i);
assert.match(question.options.find((option) => option.key === "B")?.text || "", /terceiro comando/i);
assert.doesNotMatch(question.options.find((option) => option.key === "A")?.text || "", /primeira inversão do leme/);

console.log("MAN-1681 serving audit: PASS (single active ID, five options, answer A, source locator and corrected execution sequence).");
