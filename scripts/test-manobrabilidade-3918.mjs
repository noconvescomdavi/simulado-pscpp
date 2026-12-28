// Revalidação pós-registro do workflow MAN-3918.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionMatchesFilters } from "../lib/question-filters.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const bank = await readJson("../data/questions/manobrabilidade.json");
const pack = await readJson("../data/question-restorations/manobrabilidade-pna-v3-man3918.json");
const canonical = bank.questions.find((question) => question.id === "MAN-3918");
const packed = pack.questions.find((question) => question.id === "MAN-3918");
assert.ok(canonical, "MAN-3918 deve existir no banco canônico");
assert.ok(packed, "MAN-3918 deve existir no override individual");
const served = applyContentEditorialRestoration("manobrabilidade", canonical);

assert.equal(served.id, "MAN-3918");
assert.equal(served.correct_answer, "D");
assert.equal(served.options.length, 5);
assert.match(served.question, /fase estacionária/);
assert.match(served.question, /avanço \(advance\)/);
assert.match(served.explanation, /transfer é medido lateralmente a 90°/);
assert.equal(served.source.edition, "Second Revision, 1988");
assert.match(served.source.locator, /pp\. impressas 209–211 \/ PDF pp\. 218–220/);
assert.equal(served.taxonomy.bibliography_id, "pna-v3");
assert.equal(served.taxonomy.chapter_id, "pna-v3::ch9-s6");
assert.equal(served.taxonomy.topic_id, "I-pna-v3-ch9-s6-fase-estacionaria");
assert.equal(served.provenance.method, "individual-source-audit");

assert.equal(questionMatchesFilters(served, {
  work_id: "pna-v3",
  chapter_id: "pna-v3::ch9-s6",
  topic_id: "I-pna-v3-ch9-s6-fase-estacionaria",
  module: "Cobertura bibliográfica — Manobrabilidade do Navio",
  difficulty: "Difícil",
  style: "Assertivas I–IV",
}, "manobrabilidade"), true, "filtros bibliográficos/taxonômicos devem localizar MAN-3918");
assert.equal(questionMatchesFilters(served, { chapter_id: "pna-v3::ch9-s5" }, "manobrabilidade"), false);

const quality = questionQualityState(served);
assert.equal(quality.active, false, "a auditoria não deve reativar automaticamente uma questão anteriormente em quarentena");
assert.equal(quality.reason, "legacy-tag:cobertura-v2");

console.log("MAN-3918: serving, gabarito, 5 alternativas, fonte, taxonomia, filtros e preservação da quarentena verificados.");
