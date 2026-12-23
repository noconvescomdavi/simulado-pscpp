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
assert.equal(q.source.locator, "Chapter IX, §10.1, printed p.251 (PDF p.260); §10.9, printed p.263 (PDF p.272)");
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

const matches1687 = bank.questions.filter((q) => q.id === "MAN-1687");
assert.equal(matches1687.length, 1, "MAN-1687 deve chegar ao aluno exatamente uma vez");
const q1687 = matches1687[0];
assert.equal(q1687.correct_answer, "B");
assert.deepEqual(q1687.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.match(q1687.question, /vento relativo/i);
assert.match(q1687.explanation, /§12\.2/);
assert.match(q1687.explanation, /momento de guinada/i);
assert.equal(q1687.source.locator, "Chapter IX, §12.2 — Dynamic Behavior in Wind, printed pp.268–271 (PDF pp.277–280)");
assert.equal(q1687.taxonomy.bibliography_id, "pna-v3");
assert.equal(q1687.taxonomy.chapter_id, "pna-v3::ch9-s12");
assert.equal(q1687.provenance.source_audit_id, "PSCPP-MAN-1687-PNAIII-20261222");
assert.ok(!/ao preparar uma nota técnica para uma prova de aceitação/i.test(q1687.question));

const matches1688 = bank.questions.filter((q) => q.id === "MAN-1688");
assert.equal(matches1688.length, 1, "MAN-1688 deve chegar ao aluno exatamente uma vez");
const q1688 = matches1688[0];
assert.equal(q1688.correct_answer, "C");
assert.deepEqual(q1688.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.match(q1688.question, /corrente significativa e não uniforme/i);
assert.match(q1688.explanation, /§12\.3/);
assert.match(q1688.explanation, /u − vc/);
assert.equal(q1688.source.locator, "Chapter IX, §12.3 — Current Effects, printed p.272 (PDF p.281)");
assert.equal(q1688.taxonomy.bibliography_id, "pna-v3");
assert.equal(q1688.taxonomy.chapter_id, "pna-v3::ch9-s12");
assert.equal(q1688.provenance.source_audit_id, "PSCPP-MAN-1688-PNAIII-20261222");
assert.ok(!/ao preparar uma nota técnica para uma prova de aceitação/i.test(q1688.question));

const matches1689 = bank.questions.filter((q) => q.id === "MAN-1689");
assert.equal(matches1689.length, 1, "MAN-1689 deve chegar ao aluno exatamente uma vez");
const q1689 = matches1689[0];
assert.equal(q1689.correct_answer, "D");
assert.deepEqual(q1689.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.match(q1689.question, /profundidade.*calado/i);
assert.match(q1689.explanation, /§13\.1/);
assert.match(q1689.explanation, /§13\.2/);
assert.match(q1689.explanation, /momento de guinada/i);
assert.equal(q1689.source.locator, "Chapter IX, §13.1, printed p.279 (PDF p.288); §13.2, printed pp.280–281 (PDF pp.289–290)");
assert.equal(q1689.taxonomy.bibliography_id, "pna-v3");
assert.equal(q1689.taxonomy.chapter_id, "pna-v3::ch9-s13");
assert.equal(q1689.provenance.source_audit_id, "PSCPP-MAN-1689-PNA3-CH9S13-20261222");
assert.ok(!/ao preparar uma nota técnica para uma prova de aceitação/i.test(q1689.question));

console.log("MAN-1689: serving único, cinco alternativas, gabarito D e localizador §13.1–13.2.");

const matches1690 = bank.questions.filter((q) => q.id === "MAN-1690");
assert.equal(matches1690.length, 1, "MAN-1690 deve chegar ao aluno exatamente uma vez");
const q1690 = matches1690[0];
assert.equal(q1690.correct_answer, "E");
assert.deepEqual(q1690.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.match(q1690.question, /squat/i);
assert.match(q1690.explanation, /sinkage/i);
assert.match(q1690.explanation, /§13\.5/);
assert.match(q1690.explanation, /trim/i);
assert.equal(q1690.source.locator, "Chapter IX, §13.5 — Sinkage and Trim, printed p.290 (PDF p.299)");
assert.equal(q1690.taxonomy.bibliography_id, "pna-v3");
assert.equal(q1690.taxonomy.chapter_id, "pna-v3::ch9-s13");
assert.equal(q1690.provenance.source_audit_id, "PSCPP-MAN-1690-PNAIII-CH9S13-5-20261222");
assert.ok(!/ao preparar uma nota técnica para uma prova de aceitação/i.test(q1690.question));
console.log("MAN-1690: serving único, cinco alternativas, gabarito E e localizador §13.5.");
