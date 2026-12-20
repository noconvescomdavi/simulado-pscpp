import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import fontesLote115 from "../data/question-restorations/manobrabilidade-fontes-lote-115.json";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { questionMatchesFilters } from "../lib/question-filters.js";

const id = "MAN-726";
const base = canonical.questions.find((q) => q.id === id);
const override = fontesLote115.questions.find((q) => q.id === id);
assert.ok(base, "MAN-726 deve existir no banco canônico");
assert.ok(override, "MAN-726 deve existir no pack 115");
assert.equal(base.correct_answer, "A");
assert.equal(override.correct_answer, "A");
assert.equal(override.options.length, 5);
assert.deepEqual(override.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.notEqual(override.question, base.question, "o override deve substituir o enunciado canônico duplicado");
assert.match(override.source.locator, /§3\.1, p\. 7 \(PDF p\. 17\)/);
assert.match(override.source.locator, /§3\.3, pp\. 9–10 \(PDF pp\. 19–20\)/);
assert.match(override.source.locator, /§4\.1, p\. 15 \(PDF p\. 25\)/);
assert.match(override.justification, /III é falsa/);
assert.match(override.justification, /IV é falsa/);

const served = collectActiveQuestionBanks().manobrabilidade.questions.filter((q) => q.id === id);
assert.equal(served.length, 1, "o runtime deve servir exatamente uma ocorrência de MAN-726");
assert.equal(served[0].correct_answer, "A");
assert.equal(served[0].source.locator, override.source.locator);
assert.equal(served[0].taxonomy?.chapter_id ?? base.taxonomy?.chapter_id, base.taxonomy?.chapter_id);
assert.equal(served[0].tracking?.work?.id ?? base.tracking?.work?.id, "pna-v2");
assert.equal(served[0].active, base.active, "estado de atividade não pode mudar");
assert.equal(questionMatchesFilters(served[0], {
  work_id: "pna-v2",
  chapter_id: "pna-v2::ch5-s3",
  query: "Friccional"
}, "manobrabilidade"), true, "MAN-726 deve aparecer no filtro da obra/capítulo/tópico");
assert.equal(questionMatchesFilters(served[0], {
  work_id: "pna-v2",
  chapter_id: "pna-v2::ch5-s4"
}, "manobrabilidade"), false, "MAN-726 não deve aparecer no capítulo de resistência de ondas");

console.log("MAN-726: fonte, resposta única, override, serving, atividade e filtros verificados.");
