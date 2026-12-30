import assert from "node:assert/strict";
import fs from "node:fs";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";

const canonical = JSON.parse(fs.readFileSync(new URL("../data/questions/manobrabilidade.json", import.meta.url), "utf8"));
const runtime = collectActiveQuestionBanks().manobrabilidade.questions;
const byId = new Map(runtime.map(q => [q.id, q]));
const canonicalById = new Map(canonical.questions.map(q => [q.id, q]));

const ids = ["MAN-NSH-C02-UC18-M1", "MAN-NSH-C02-UC18-M2", "MAN-NSH-C02-UC18-M3"];
for (const id of ids) {
  assert.ok(canonicalById.has(id), `${id}: missing from canonical bank`);
  assert.ok(byId.has(id), `${id}: missing from served Manobrabilidade bank`);
}

const m1 = byId.get(ids[0]);
const m2 = byId.get(ids[1]);
const m3 = byId.get(ids[2]);
for (const q of [m1, m2, m3]) {
  assert.equal(q.active, true, `${q.id}: active state changed`);
  assert.equal(q.topic_code, "MAN-NSH-C02-UC18", `${q.id}: topic_code changed`);
  assert.equal(q.taxonomy.bibliography_id, "crenshaw-naval-shiphandling", `${q.id}: bibliography changed`);
  assert.equal(q.taxonomy.chapter_id, "crenshaw-naval-shiphandling::ch2", `${q.id}: chapter changed`);
  assert.equal(q.source.printed_page, 20, `${q.id}: printed page changed`);
  assert.equal(q.source.pdf_page, 31, `${q.id}: PDF page changed`);
  assert.equal(q.options.length, 5, `${q.id}: expected five options`);
  assert.deepEqual(q.options.map(o => o.key), ["A", "B", "C", "D", "E"]);
  assert.equal(new Set(q.options.map(o => o.text.trim())).size, 5, `${q.id}: duplicate options`);
  assert.ok(q.options.some(o => o.key === q.correct_answer), `${q.id}: answer key missing`);
}

// M1 and M2 remain untouched; only M3 is served from the new source-backed override.
for (const id of ids.slice(0, 2)) {
  const base = canonicalById.get(id);
  const served = byId.get(id);
  assert.equal(served.question, base.question, `${id}: stem changed unexpectedly`);
  assert.equal(served.correct_answer, base.correct_answer, `${id}: answer changed unexpectedly`);
  assert.deepEqual(served.options, base.options, `${id}: options changed unexpectedly`);
}
const baseM3 = canonicalById.get(ids[2]);
assert.equal(baseM3.correct_answer, "A");
assert.equal(m3.correct_answer, "A", "M3 answer key must remain A");
assert.match(m3.question, /deve incluir essa força nos cálculos/);
assert.match(m3.question, /pode ser determinante/);
assert.match(m3.explanation, /deve sempre ser considerada nos cálculos do shiphandler/);
assert.match(m3.explanation, /pode ser o fator determinante/);
assert.notEqual(m3.question, baseM3.question, "M3 must use the audited distinct operational scope");
assert.deepEqual(m3.tracking, baseM3.tracking, "M3 tracking metadata must be preserved");
assert.deepEqual(m3.taxonomy, baseM3.taxonomy, "M3 taxonomy must be preserved");
assert.equal(m3.source.drive_file_id, "1Zymbk_t99_IUAHNyoNrcCWCkBLwIX8Ok");
assert.equal(m3.source.locator, baseM3.source.locator);
assert.deepEqual(m3.options.map(o => o.text), [
  "V – V – V – F",
  "V – V – F – F",
  "V – F – V – F",
  "F – V – V – F",
  "V – V – V – V",
]);
console.log("Manobrabilidade UC18: M1/M2 preservadas; M3 revisada com base na fonte primária; 3 IDs ativos; cinco alternativas distintas; gabarito A e taxonomia/localizador preservados.");
