import assert from "node:assert/strict";
import canonicalBank from "../data/questions/manobrabilidade.json";
import pack from "../data/question-restorations/manobrabilidade-auditoria-man1787.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionMatchesFilters } from "../lib/question-filters.js";

const canonical = canonicalBank.questions.find(q => q.id === "MAN-1787");
const edit = pack.questions.find(q => q.id === "MAN-1787");
assert.ok(canonical, "MAN-1787 existe no banco canônico vigente");
assert.ok(edit, "MAN-1787 existe no pack individual");
assert.equal(canonical.correct_answer, "B", "gabarito canônico preservado");
assert.equal(canonical.module, "4. Controlabilidade e padrões de manobrabilidade");
assert.equal(canonical.topic_code, "4.31");
assert.equal(canonical.taxonomy.bibliography_id, "msc137");
assert.equal(canonical.taxonomy.chapter_id, "msc137::annex6");

const served = applyContentEditorialRestoration("manobrabilidade", canonical);
assert.equal(served.id, canonical.id);
assert.equal(served.correct_answer, "B");
assert.equal(served.module, canonical.module);
assert.equal(served.topic_code, canonical.topic_code);
assert.equal(served.difficulty, canonical.difficulty);
assert.equal(served.style, canonical.style);
assert.equal(served.active, canonical.active);
assert.equal(served.status, canonical.status);
assert.deepEqual(served.options.map(o => o.key), ["A","B","C","D","E"]);
assert.equal(new Set(served.options.map(o => o.text.trim())).size, 5);
assert.equal(served.taxonomy.bibliography_id, "msc137");
assert.equal(served.taxonomy.chapter_id, "msc137::annex6");
assert.equal(served.taxonomy.topic_id, "I-msc137-annex6-4-31-diametro-tatico");
assert.match(served.source.locator, /§§4\.1\.2 e 4\.2\.4/);
assert.match(served.explanation, /180°/);
assert.match(served.explanation, /perpendicularmente ao rumo original/);
assert.equal(questionMatchesFilters(served, {
  work_id: "msc137",
  chapter_id: "msc137::annex6",
  topic_id: served.taxonomy.topic_id,
  module: canonical.module,
  query: "Diâmetro tático"
}, "manobrabilidade"), true);

const active = collectActiveQuestionBanks().manobrabilidade.questions.find(q => q.id === "MAN-1787");
assert.ok(active, "MAN-1787 chega ao banco ativo servido ao aluno");
assert.equal(active.question, edit.question);
assert.equal(active.correct_answer, "B");
assert.equal(active.source.locator, edit.source.locator);
assert.equal(active.active, canonical.active);
assert.equal(active.status, canonical.status);

console.log("MAN-1787: fonte MSC.137(76) §4.2.4, gabarito, cinco alternativas, taxonomia, filtro, serving ativo e estados canônicos verificados.");
