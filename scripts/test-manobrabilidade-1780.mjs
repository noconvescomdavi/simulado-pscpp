import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";
import { questionMatchesFilters } from "../lib/question-filters.js";
import { questionQualityState } from "../lib/question-quality-policy.js";

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const bank = await readJson("../data/questions/manobrabilidade.json");
const pack = await readJson("../data/question-restorations/manobrabilidade-pna-v3-man1780.json");
const canonical = bank.questions.find((question) => question.id === "MAN-1780");
assert.ok(canonical, "MAN-1780 deve existir no banco canônico");
assert.ok(pack.questions.some((question) => question.id === "MAN-1780"), "override individual deve existir");
const served = applyContentEditorialRestoration("manobrabilidade", canonical);

assert.equal(served.id, "MAN-1780");
assert.equal(served.correct_answer, "E");
assert.equal(served.options.length, 5);
assert.match(served.question, /força hidrodinâmica desenvolvida por um leme/);
assert.match(served.explanation, /estol é definido como uma descontinuidade/);
assert.equal(served.source.edition, "Second Revision, 1989");
assert.match(served.source.locator, /§14\.1–§14\.3/);
assert.equal(served.taxonomy.bibliography_id, "pna-v3");
assert.equal(served.taxonomy.chapter_id, "pna-v3::ch9-s14");
assert.equal(served.taxonomy.topic_id, "I-pna-v3-ch9-s14-3-24-angulo-de-leme");
assert.equal(served.topic_code, "3.24");
assert.equal(served.tracking.section, "Chapter IX, §14.1–§14.3, pp. impressas 291–296 / PDF pp. 300–305, Figs. 122–126");
assert.deepEqual(served.tags, canonical.tags, "tags e estado de cobertura devem permanecer");
assert.equal(questionMatchesFilters(served, {
  work_id: "pna-v3",
  chapter_id: "pna-v3::ch9-s14",
  topic_id: "I-pna-v3-ch9-s14-3-24-angulo-de-leme",
  module: "3. Superfícies de controle - lemes",
  difficulty: "Difícil",
  style: "Conceitual",
}, "manobrabilidade"), true);
assert.equal(questionMatchesFilters(served, { chapter_id: "pna-v3::ch9-s6" }, "manobrabilidade"), false);
assert.equal(questionQualityState(served).active, true, "estado ativo canônico deve permanecer inalterado");
console.log("MAN-1780: serving, fonte, gabarito, alternativas, taxonomia, filtros e estado canônico verificados.");
