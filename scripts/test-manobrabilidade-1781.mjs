import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionMatchesFilters } from "../lib/question-filters.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const bank = await readJson("../data/questions/manobrabilidade.json");
const pack = await readJson("../data/question-restorations/manobrabilidade-pna-v3-man1781.json");
const canonical = bank.questions.find((question) => question.id === "MAN-1781");
assert.ok(canonical, "MAN-1781 deve existir no banco canônico");
assert.ok(pack.questions.some((question) => question.id === "MAN-1781"), "override individual deve existir");
const served = applyContentEditorialRestoration("manobrabilidade", canonical);

assert.equal(served.id, "MAN-1781");
assert.equal(served.correct_answer, "A");
assert.equal(served.options.length, 5);
assert.equal(new Set(served.options.map((option) => option.key)).size, 5);
assert.match(served.question, /velocidade de avanço do navio é baixa ou nula/);
assert.match(served.explanation, /velocidade do navio igual a zero/);
assert.equal(served.source.edition, "Second Revision, 1988");
assert.match(served.source.locator, /§17\.2/);
assert.equal(served.taxonomy.bibliography_id, "pna-v3");
assert.equal(served.taxonomy.chapter_id, "pna-v3::ch9-s17-2");
assert.equal(served.taxonomy.topic_id, "I-pna-v3-ch9-s17-2-3-25-escoamento-do-propulsor-sobre-o-leme");
assert.equal(served.topic_code, "3.25");
assert.deepEqual([...served.tags].sort(), [...canonical.tags.filter((tag) => tag !== "pna-v3::ch9-s14"), "pna-v3::ch9-s17-2"].sort(), "somente o marcador de capítulo deve acompanhar a correção");
assert.equal(questionMatchesFilters(served, {
  work_id: "pna-v3",
  chapter_id: "pna-v3::ch9-s17-2",
  topic_id: "I-pna-v3-ch9-s17-2-3-25-escoamento-do-propulsor-sobre-o-leme",
  module: "3. Superfícies de controle - lemes",
  difficulty: "Fácil",
  style: "Conceitual",
}, "manobrabilidade"), true);
assert.equal(questionQualityState(served).active, questionQualityState(canonical).active, "estado de atividade deve permanecer");
console.log("MAN-1781: serving, fonte, gabarito, alternativas, taxonomia, filtros e estado preservados");
