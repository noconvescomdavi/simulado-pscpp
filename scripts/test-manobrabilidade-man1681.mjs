import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const pack = JSON.parse(readFileSync(new URL("../data/question-restorations/manobrabilidade-fontes-lote-139.json", import.meta.url), "utf8"));
const loader = readFileSync(new URL("../lib/question-restorations.js", import.meta.url), "utf8");
const item = pack.questions.find((q) => q.id === "MAN-1681");

test("MAN-1681 first overshoot restoration is uniquely keyed and source-specific", () => {
  assert.ok(item);
  assert.equal(item.correct_answer, "A");
  assert.deepEqual(item.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
  assert.equal(new Set(item.options.map((o) => o.text.trim())).size, 5);
  assert.match(item.question, /10°\/10°/);
  assert.match(item.explanation, /§4\.2\.7/);
  assert.match(item.source.locator, /§§4\.2\.6–4\.2\.7/);
  assert.equal(item.provenance.baseline_main_sha, "ed166b3cab90597c527b286c8fe526d873f1260d");
  assert.match(loader, /manFontesLote139/);
  assert.match(loader, /\.\.\.manFontesLote139\.questions/);
});
