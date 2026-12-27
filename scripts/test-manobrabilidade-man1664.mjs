import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import canonicalBank from "../data/questions/manobrabilidade.json";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";

const canonical = canonicalBank.questions.find((q) => q.id === "MAN-1664");
assert.ok(canonical, "MAN-1664 must exist in the canonical Manobrabilidade bank");
const served = applyContentEditorialRestoration("manobrabilidade", canonical);
assert.equal(served.id, "MAN-1664");
assert.equal(served.correct_answer, "D");
assert.equal(canonical.correct_answer, "D", "canonical answer must remain unchanged");
assert.equal(served.taxonomy.bibliography_id, "pna-v2");
assert.equal(served.taxonomy.chapter_id, "pna-v2::ch6-s10");
assert.match(served.source.locator, /§10\.6.*printed pp\.230–231.*PDF pp\.239–240/);
assert.equal(served.options.length, 5);
assert.deepEqual(served.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.equal(new Set(served.options.map((o) => o.text.trim())).size, 5);
assert.ok(served.options.find((o) => o.key === "D").text.includes("inverter o empuxo"));
assert.equal(served.active, canonical.active);
assert.equal(served.status, canonical.status);

const bibliography = await readFile(new URL("../data/study/bibliography.js", import.meta.url), "utf8");
assert.match(bibliography, /ch6-s10"[^\n]*pageStart:230,pageEnd:248/);

console.log("MAN-1664 editorial serving, answer, taxonomy, source locator, options, activity invariants and bibliography range: PASS");
