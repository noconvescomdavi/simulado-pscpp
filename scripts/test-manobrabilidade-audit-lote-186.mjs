import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import audit from "../data/question-restorations/manobrabilidade-audit-lote-186.json";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets } from "../lib/question-filters.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

assert.equal(canonical.questions.length, 4089);
assert.deepEqual(audit.audit.reviewed_ids, ["MAN-1666"]);
assert.deepEqual(audit.audit.pending_ids, []);

const original = canonical.questions.find(q => q.id === "MAN-1666");
const replacement = audit.questions.find(q => q.id === "MAN-1666");
assert.ok(original && replacement, "MAN-1666 deve existir no canônico e no lote 186");
assert.equal(original.correct_answer, "A");
assert.equal(replacement.correct_answer, original.correct_answer, "gabarito histórico preservado");
assert.equal(replacement.taxonomy?.topic_id, original.taxonomy?.topic_id, "topic_id preservado");
assert.equal(replacement.taxonomy?.chapter_id, original.taxonomy?.chapter_id, "chapter_id preservado");
assert.equal(replacement.module, original.module);
assert.equal(replacement.topic_code, original.topic_code);
assert.equal(replacement.options.length, 5);
assert.deepEqual(replacement.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
assert.equal(new Set(replacement.options.map(o => o.text.trim())).size, 5);
assert.ok(replacement.source?.locator?.includes("§4.1"));
assert.ok(replacement.source?.locator?.includes("§4.5"));
assert.ok(replacement.source?.printed_page?.includes("145"));
assert.ok(replacement.source?.printed_page?.includes("152"));
assert.match(replacement.explanation, /I é verdadeira/);
assert.match(replacement.explanation, /II é verdadeira/);
assert.match(replacement.explanation, /III é falsa/);
assert.match(replacement.explanation, /IV é falsa/);
assert.equal(questionQualityState(replacement).active, questionQualityState(original).active,
  "restauração não pode reativar item em quarentena/inativo");

const bank = collectActiveQuestionBanks().manobrabilidade;
assert.ok(bank, "banco Manobrabilidade não foi montado");
const served = new Map(bank.questions.map(q => [q.id, q]));
if (questionQualityState(original).active) {
  const delivered = served.get("MAN-1666");
  assert.ok(delivered, "MAN-1666 ativo deve chegar ao serving");
  assert.equal(delivered.correct_answer, "A");
  assert.ok(delivered.source?.locator?.includes("§4.5"));
  assert.match(delivered.question, /julgue as proposições/i);
  assert.match(delivered.explanation, /thrust-deduction fraction/i);
} else {
  assert.ok(!served.has("MAN-1666"), "MAN-1666 inativa/quarentenada não pode chegar ao aluno");
}
const facets = buildQuestionFilterFacets(bank.questions, "manobrabilidade");
assert.ok(facets.works.some(w => w.id === "pna-v2"), "faceta PNA II ausente");
assert.ok(facets.chapters.some(c => c.id === "pna-v2::ch6-s4"), "faceta Chapter VI §4 ausente");

console.log("MAN-1666: cotejo PNA II §§4.1/4.5, gabarito, taxonomia, estado, serving e filtros verificados.");
