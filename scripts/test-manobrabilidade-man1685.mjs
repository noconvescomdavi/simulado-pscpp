import assert from "node:assert/strict";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";

const banks = collectActiveQuestionBanks();
const bank = banks.manobrabilidade;
assert.ok(bank, "Banco Manobrabilidade deve ser servido");
const matches = bank.questions.filter((q) => q.id === "MAN-1685");
assert.equal(matches.length, 1, "MAN-1685 deve chegar ao aluno exatamente uma vez");

const q = matches[0];
assert.equal(q.correct_answer, "E", "Gabarito original deve ser preservado");
assert.deepEqual(q.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.equal(new Set(q.options.map((o) => o.key)).size, 5);
assert.match(q.question, /backing a ship/i);
assert.match(q.question, /backing propeller/i);
assert.match(q.explanation, /§10\.1/);
assert.match(q.explanation, /§10\.9/);
assert.equal(q.source.locator, "Chapter IX, §10.1, printed p.260; §10.9, printed p.263 (PDF p.272)");
assert.equal(q.taxonomy.bibliography_id, "pna-v3");
assert.equal(q.taxonomy.chapter_id, "pna-v3::ch9-s10");
assert.equal(q.tracking.chapter.id, "pna-v3::ch9-s10");
assert.equal(q.provenance.source_audit_id, "PSCPP-MAN-1685-PNAIII-20261221");
assert.ok(!/ao preparar uma nota técnica para uma prova de aceitação/i.test(q.question));

const matches1686 = bank.questions.filter((q) => q.id === "MAN-1686");
assert.equal(matches1686.length, 1, "MAN-1686 deve chegar ao aluno exatamente uma vez");
const q1686 = matches1686[0];
assert.equal(q1686.correct_answer, "A");
assert.deepEqual(q1686.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.match(q1686.question, /MSC\.137\(76\).*§5\.3\.1/);
assert.match(q1686.explanation, /4,5 L/);
assert.match(q1686.explanation, /5 L/);
assert.equal(q1686.source.locator, "Annex 6, §§4.2.3–4.2.4 and §5.3.1");
assert.equal(q1686.provenance.source_audit_id, "PSCPP-MAN-1686-MSC137-20261221");
assert.ok(!/ao preparar uma nota técnica para uma prova de aceitação/i.test(q1686.question));

console.log("MAN-1685 e MAN-1686: serving único, cinco alternativas e gabaritos preservados; fontes/localizadores conferidos.");
