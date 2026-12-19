import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-195.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const expected = new Map([["MAN-1664","D"],["MAN-1665","E"],["MAN-1667","B"],["MAN-1668","C"]]);
const normalized = s => String(s).normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const bankById = new Map(canonical.questions.map(q => [q.id,q]));
const authoredById = new Map(audit.questions.map(q => [q.id,q]));
const book = BIBLIOGRAPHY.manobrabilidade.find(x => x.key === "pna-v2");
assert.ok(book, "PNA Volume II deve existir no catálogo de Manobrabilidade");
for (const key of ["ch6-s1","ch6-s4","ch6-s10"]) assert.ok(book.sections.some(s => s.key === key), `catálogo sem ${key}`);
const runtime = collectActiveQuestionBanks().manobrabilidade;
const served = new Map(runtime.questions.map(q => [q.id,q]));
for (const [id,answer] of expected) {
  const original = bankById.get(id);
  const authored = authoredById.get(id);
  assert.ok(original && authored, `registro ausente: ${id}`);
  assert.equal(original.correct_answer, answer, `gabarito canônico mudou: ${id}`);
  assert.equal(authored.correct_answer, answer, `gabarito da restauração mudou: ${id}`);
  assert.deepEqual(authored.options.map(o => o.key), ["A","B","C","D","E"]);
  assert.equal(new Set(authored.options.map(o => o.text.trim())).size, 5, `alternativas repetidas: ${id}`);
  assert.ok(authored.question.length > 80);
  assert.ok(authored.explanation.length > 100);
  assert.equal(authored.provenance.source_audit.answer_key_changed, false);
  assert.match(authored.provenance.source_audit.result, /source-verified/);
  const fingerprint = normalized(authored.question);
  assert.ok(!canonical.questions.some(q => q.id !== id && normalized(q.question) === fingerprint), `enunciado literal duplicado: ${id}`);
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.equal(corrected.id, id);
  assert.equal(corrected.question, authored.question);
  assert.deepEqual(corrected.options, authored.options);
  assert.equal(corrected.correct_answer, answer);
  assert.equal(corrected.explanation, authored.explanation);
  if (id === "MAN-1667") {
    assert.equal(corrected.taxonomy.bibliography_id, "pna-v2");
    assert.equal(corrected.taxonomy.chapter_id, "pna-v2::ch6-s4");
    assert.equal(corrected.taxonomy.topic_id, "I-pna-v2-ch6-s4-2-19-eficiencia-propulsiva");
    assert.equal(corrected.tracking.chapter.id, "pna-v2::ch6-s4");
    assert.equal(corrected.tracking.topic.id, "I-pna-v2-ch6-s4-2-19-eficiencia-propulsiva");
    assert.equal(corrected.topic_code, original.topic_code);
    assert.equal(corrected.module, original.module);
  } else {
    assert.deepEqual(corrected.taxonomy, original.taxonomy);
    assert.deepEqual(corrected.tracking, original.tracking);
  }
  assert.equal(corrected.module, original.module);
  assert.equal(corrected.topic_code, original.topic_code);
  assert.equal(questionQualityState(corrected).active, questionQualityState(original).active);
  if (questionQualityState(original).active) {
    assert.ok(served.has(id), `questão ativa ausente do serving: ${id}`);
    assert.equal(served.get(id).question, authored.question);
    assert.equal(served.get(id).correct_answer, answer);
  } else assert.ok(!served.has(id), `quarentena foi reativada: ${id}`);
}
const facets = buildQuestionFilterFacets(runtime.questions, "manobrabilidade");
assert.ok(facets.works.some(x => x.id === "pna-v2"), "faceta bibliográfica PNA II ausente");
console.log(JSON.stringify({ids:[...expected.keys()],answerKeysPreserved:true,serving:"verified",filters:"verified",quarantine:"preserved",literalDuplicate:false},null,2));
