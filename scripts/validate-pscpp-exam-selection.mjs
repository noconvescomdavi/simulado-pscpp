import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildFixedPscppExam, isPscppEditoriallyEligible, PSCPP_QUOTAS } from "../lib/pscpp-exam-selection.js";
import { historicalSubject } from "../lib/historical-exam-blueprint.js";
import { collectActivePscppQuestions } from "../lib/pscpp-exam-source.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { reformulateLeakingStem } from "../lib/question-quality.js";
import importedQuestions20261230Second from "../data/pscpp/imported-questions-20261230-02.json";
import importedQuestions20261230 from "../data/pscpp/imported-questions-20261230.json";
import { validateQuestionTaxonomy } from "../lib/question-taxonomy.js";
import santosLote003 from "../data/question-extensions/manobrabilidade-santos-lote-003.json";

const pool = Object.entries(PSCPP_QUOTAS).flatMap(([subject, quota]) =>
  Array.from({ length: quota + 4 }, (_, index) => ({
    id: `${subject}:${index}`,
    source_subject: subject,
    topic: `${subject}:tópico ${index}`,
    question: `${subject}: pergunta ${index}?`,
  }))
);

for (const seed of ["alpha", "bravo", "charlie", "delta"]) {
  const exam = buildFixedPscppExam(pool, seed);
  assert.equal(exam.length, 100);
  assert.equal(new Set(exam.map((q) => q.id)).size, 100);
  for (const [subject, quota] of Object.entries(PSCPP_QUOTAS)) {
    const questions = exam.filter((q) => historicalSubject(q) === subject);
    assert.equal(questions.length, quota, `${seed}: ${subject}`);
    assert.equal(new Set(questions.map((q) => q.topic)).size, quota);
  }
}

const shortage = pool.filter((q) => q.source_subject !== "comunicacoes" || Number(q.id.split(":")[1]) < 9);
assert.throws(() => buildFixedPscppExam(shortage, "shortage"), /comunicacoes: 9\/10/);
assert.throws(() => buildFixedPscppExam(pool.map((q) => q.source_subject === "comunicacoes" ? { ...q, topic: "same concept" } : q), "duplicates"), /comunicacoes: 1\/10/);

const optionLikeAssertion = /^(?:\s*(?:I|II|III|IV|V|VI|VII|VIII|IX|X|[a-e])\s*[).:-]?\s*)?(?:(?:apenas|somente)\s+(?:(?:as\s+)?(?:afirmativas?|assertivas?)\s+)?(?:I|II|III|IV|V|VI|VII|VIII|IX|X)(?:\s*[,;]\s*(?:I|II|III|IV|V|VI|VII|VIII|IX|X))*(?:\s+e\s+(?:I|II|III|IV|V|VI|VII|VIII|IX|X))?\s+(?:s[aã]o|est[aã]o)\s+(?:verdadeiras?|falsas?|corretas?|incorretas?)|(?:todas|nenhuma)\s+(?:as\s+)?(?:afirmativas?|assertivas?)\s+(?:s[aã]o|est[aã]o)\s+(?:verdadeiras?|falsas?|corretas?|incorretas?))/i;
const activePscpp = collectActivePscppQuestions();
// Importação 30/12: cada registro deve chegar ao pool real sem reescrita do enunciado.
const imported20261230 = importedQuestions20261230.questions;
const runtimeById = new Map(activePscpp.map(q => [String(q.id), q]));
assert.equal(imported20261230.length, 111);
assert.equal(new Set(imported20261230.map(q => q.id)).size, 111);
for (const question of imported20261230) {
  const runtime = runtimeById.get(question.id);
  assert.ok(runtime, `Questão importada ausente: ${question.id}`);
  assert.equal(runtime.question, question.question);
  assert.deepEqual(runtime.options, question.options);
  assert.equal(runtime.correct_answer, question.correct_answer);
  assert.ok(isPscppEditoriallyEligible(runtime));
  assert.deepEqual(validateQuestionTaxonomy(runtime, runtime.source_subject).errors, []);
}

// Segundo lote: respostas apuradas sem gabarito fornecido, pendências isoladas.
const secondImport = importedQuestions20261230Second;
assert.equal(secondImport.raw_occurrences, 69);
assert.equal(secondImport.duplicates.length, 4);
assert.equal(secondImport.questions.length, 64);
assert.equal(secondImport.quarantined_questions.length, 1);
assert.equal(new Set([...secondImport.questions, ...secondImport.quarantined_questions].map(q => q.id)).size, 65);
for (const question of secondImport.questions) {
  const runtime = runtimeById.get(question.id);
  assert.ok(runtime, `Questão do segundo lote ausente: ${question.id}`);
  assert.equal(runtime.question, question.question);
  assert.deepEqual(runtime.options, question.options);
  assert.equal(runtime.correct_answer, question.correct_answer);
  assert.ok(/^[A-E]$/.test(question.correct_answer));
  assert.equal(question.validation.key_transcribed, false);
  assert.equal(question.validation.key_reviewed, true);
  assert.equal(question.options.length, 5);
  assert.ok(isPscppEditoriallyEligible(runtime));
  assert.deepEqual(validateQuestionTaxonomy(runtime, runtime.source_subject).errors, []);
}
for (const question of secondImport.quarantined_questions) {
  assert.equal(question.active, false);
  assert.equal(question.correct_answer, null);
  assert.ok(!runtimeById.has(question.id));
}
for (const d of secondImport.duplicates) assert.ok(runtimeById.has(d.existing_id));
console.log("Segundo lote de importação: 64 ativas, 1 em quarentena, 4 duplicatas suprimidas.");

const santosActive=new Set(activePscpp.filter(q=>/^MSN21-REV-\d{3}$/.test(String(q.id))).map(q=>String(q.id)));
const santosMissing=Array.from({length:150},(_,i)=>"MSN21-REV-"+String(i+1).padStart(3,"0")).filter(id=>!santosActive.has(id));
if(santosMissing.length){
  for(const id of santosMissing){
    const original=santosLote003.questions.find(q=>q.id===id);
    if(original){
      const reformulated=reformulateLeakingStem(original);
      console.error("SANTOS_L03_DIAGNOSTIC",JSON.stringify({id,original:questionQualityState(original),reformulated:questionQualityState(reformulated),newQuestion:reformulated.question,changed:reformulated.question!==original.question}));
    }
  }
}
assert.deepEqual(santosMissing,[],"Questões homologadas Santos ausentes do pool do Simulado PSCPP");

const leakingAssertions = activePscpp.filter((q) => {
  const assertions = Array.isArray(q.assertions) ? q.assertions : [];
  const stemLines = String(q.question || "").split(/\r?\n/);
  return assertions.some((a) => optionLikeAssertion.test(String(a || "").trim()))
    || stemLines.some((line) => optionLikeAssertion.test(line.trim()));
});
assert.equal(leakingAssertions.length, 0, `Há alternativas vazando para o enunciado: ${leakingAssertions.map((q) => q.id).join(", ")}`);

const runtime = JSON.parse(await readFile(new URL("../data/pscpp/runtime-active-questions.json", import.meta.url), "utf8")).questions;
assert.ok(runtime.length >= 100);
assert.ok(runtime.filter(q=>!isPscppEditoriallyEligible(q)).length<=11,"A quarentena editorial aumentou: rever os itens antes de publicar");
for (const seed of ["alpha", "bravo", "charlie", "delta"]) {
  const exam = buildFixedPscppExam(runtime, seed);
  assert.equal(exam.length, 100);
  assert.ok(exam.every(isPscppEditoriallyEligible));
  for (const [subject, quota] of Object.entries(PSCPP_QUOTAS)) {
    assert.equal(exam.filter((q) => historicalSubject(q) === subject).length, quota, `${seed}: banco ativo ${subject}`);
  }
}

console.log("Matriz fixa PSCPP: OK");

