import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { questionMatchesFilters, buildQuestionFilterFacets } from "../lib/question-filters.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";

const read = async (path) => readFile(new URL(path, import.meta.url), "utf8");
const canonical = JSON.parse(await read("../data/questions/manobrabilidade.json"));
const pack = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-1741-1743.json"));
const pack1745 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1745.json"));
const pack1746 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1746.json"));
const pack1747 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1747.json"));
const pack1748 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1748.json"));
const pack1749 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1749.json"));
const pack1750 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1750.json"));
const pack1751 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1751.json"));
const pack1752 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1752.json"));
const pack1753 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1753.json"));
const pack1754 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1754.json"));
const pack1755 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1755.json"));
const pack1756 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1756.json"));
const pack1757 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1757.json"));
const pack1758 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1758.json"));
const pack1759 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1759.json"));
const pack1760 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1760.json"));
const pack1761 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1761.json"));
const pack1762 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1762.json"));
const pack1763 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1763.json"));
const pack1764 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1764.json"));
const pack1765 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1765.json"));
const pack1766 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1766.json"));
const pack1767 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1767.json"));
const pack1768 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1768.json"));
const pack1769 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1769.json"));
const pack1770 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1770.json"));
const pack1771 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1771.json"));
const pack1772 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1772.json"));
const pack1773 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1773.json"));
const pack1774 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1774.json"));
const pack1775 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1775.json"));
const pack1776 = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-man1776.json"));
const packAdvanceRatio = JSON.parse(await read("../data/question-restorations/manobrabilidade-auditoria-razao-avanco-1014-1068-1122.json"));
const loader = await read("../lib/question-restorations.js");
const serving = await read("../lib/question-banks-source.js");
const filters = await read("../lib/question-filters.js");
const catalog = await read("../data/study/bibliography.js");

assert.ok(loader.includes('import manAudit1771 from "../data/question-restorations/manobrabilidade-auditoria-man1771.json";'));
assert.ok(loader.includes("...manAudit1771.questions"), "MAN-1771 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1772 from "../data/question-restorations/manobrabilidade-auditoria-man1772.json";'));
assert.ok(loader.includes("...manAudit1772.questions"), "MAN-1772 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1774 from "../data/question-restorations/manobrabilidade-auditoria-man1774.json";'));
assert.ok(loader.includes("...manAudit1774.questions"), "MAN-1774 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1776 from "../data/question-restorations/manobrabilidade-auditoria-man1776.json";'));
assert.ok(loader.includes("...manAudit1776.questions"), "MAN-1776 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1741_1743 from "../data/question-restorations/manobrabilidade-auditoria-1741-1743.json";'));
assert.ok(loader.includes("...manAudit1741_1743.questions"), "pack anterior não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1745 from "../data/question-restorations/manobrabilidade-auditoria-man1745.json";'));
assert.ok(loader.includes("...manAudit1745.questions"), "MAN-1745 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1746 from "../data/question-restorations/manobrabilidade-auditoria-man1746.json";'));
assert.ok(loader.includes("...manAudit1746.questions"), "MAN-1746 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1747 from "../data/question-restorations/manobrabilidade-auditoria-man1747.json";'));
assert.ok(loader.includes("...manAudit1747.questions"), "MAN-1747 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1748 from "../data/question-restorations/manobrabilidade-auditoria-man1748.json";'));
assert.ok(loader.includes("...manAudit1748.questions"), "MAN-1748 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1749 from "../data/question-restorations/manobrabilidade-auditoria-man1749.json";'));
assert.ok(loader.includes("...manAudit1749.questions"), "MAN-1749 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1750 from "../data/question-restorations/manobrabilidade-auditoria-man1750.json";'));
assert.ok(loader.includes("...manAudit1750.questions"), "MAN-1750 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1751 from "../data/question-restorations/manobrabilidade-auditoria-man1751.json";'));
assert.ok(loader.includes("...manAudit1751.questions"), "MAN-1751 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1752 from "../data/question-restorations/manobrabilidade-auditoria-man1752.json";'));
assert.ok(loader.includes("...manAudit1752.questions"), "MAN-1752 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1754 from "../data/question-restorations/manobrabilidade-auditoria-man1754.json";'));
assert.ok(loader.includes("...manAudit1754.questions"), "MAN-1754 não conectado ao serving");
assert.ok(loader.includes('import manAudit1755 from "../data/question-restorations/manobrabilidade-auditoria-man1755.json";'));
assert.ok(loader.includes('import manAudit1756 from "../data/question-restorations/manobrabilidade-auditoria-man1756.json";'));
assert.ok(loader.includes("...manAudit1756.questions"), "MAN-1756 não conectado ao serving");
assert.ok(loader.includes('import manAudit1760 from "../data/question-restorations/manobrabilidade-auditoria-man1760.json";'));
assert.ok(loader.includes("...manAudit1760.questions"), "MAN-1760 não conectado a auditedContentEdits");
assert.ok(loader.includes("...manAudit1761.questions"), "MAN-1761 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1762 from "../data/question-restorations/manobrabilidade-auditoria-man1762.json";'));
assert.ok(loader.includes("...manAudit1762.questions"), "MAN-1762 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1763 from "../data/question-restorations/manobrabilidade-auditoria-man1763.json";'));
assert.ok(loader.includes("...manAudit1763.questions"), "MAN-1763 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1764 from "../data/question-restorations/manobrabilidade-auditoria-man1764.json";'));
assert.ok(loader.includes("...manAudit1764.questions"), "MAN-1764 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1765 from "../data/question-restorations/manobrabilidade-auditoria-man1765.json";'));
assert.ok(loader.includes("...manAudit1765.questions"), "MAN-1765 não conectado a auditedContentEdits");
assert.ok(loader.includes('import manAudit1769 from "../data/question-restorations/manobrabilidade-auditoria-man1769.json";'));
assert.ok(loader.includes("...manAudit1769.questions"), "MAN-1769 não conectado a auditedContentEdits");
assert.ok(loader.includes("...manAudit1755.questions"), "MAN-1755 não conectado ao serving");
assert.ok(serving.includes(".map(q => applyContentEditorialRestoration(slug, q))"), "serving não aplica os overrides editoriais");
assert.ok(serving.includes(".filter(q => isCanonicalAuditedNormam112(q) || isQuestionActive(q))"), "política de atividade não localizada no serving");
assert.ok(filters.includes("filters.work_id && taxonomy.work.id !== filters.work_id"));
assert.ok(filters.includes("filters.chapter_id && taxonomy.chapter?.id !== filters.chapter_id"));
assert.ok(filters.includes("if (filters.query)"));
assert.ok(filters.includes("question?.question") && filters.includes("source.locator"));
assert.ok(catalog.includes('E("pna-v3"'));
assert.ok(catalog.includes('E("pna-v2"'));
assert.ok(catalog.includes('E("larsson-resistance"'));
assert.ok(catalog.includes('E("ittc-resistance-cfd-2024"'));
assert.ok(catalog.includes('E("mgn-199"'));
assert.ok(catalog.includes('E("a601"'), "A.601(15) ausente do catálogo");

const expected = [
  { id: "MAN-1741", answer: "A", work: "pna-v3", chapter: "pna-v3::ch9-s12", query: "vento" },
  { id: "MAN-1742", answer: "B", work: "pna-v3", chapter: "pna-v3::ch9-s12", query: "corrente" },
  { id: "MAN-1743", answer: "C", work: "pna-v3", chapter: "pna-v3::ch9-s13", query: "água rasa" },
  { id: "MAN-1744", answer: "D", work: "pna-v3", chapter: "pna-v3::ch9-s13", query: "squat" },
  { id: "MAN-1745", answer: "E", work: "pna-v3", chapter: "pna-v3::ch9-s13", query: "canal" },
  { id: "MAN-1746", answer: "A", work: "pna-v3", chapter: "pna-v3::ch9-s13", query: "navio" },
  { id: "MAN-1747", answer: "B", work: "pna-v3", chapter: "pna-v3::ch9-s13", query: "canal" },
  { id: "MAN-1748", answer: "C", work: "mgn-199", chapter: "mgn-199::s3", query: "folga sob a quilha" },
  { id: "MAN-1749", answer: "D", work: "msc1228", chapter: "msc1228::s3", query: "surf-riding" },
  { id: "MAN-1750", answer: "E", work: "msc1228", chapter: "msc1228::s4", query: "surf-riding" },
  { id: "MAN-1751", answer: "A", work: "msc1228", chapter: "msc1228::s3", query: "rolamento síncrono" },
  { id: "MAN-1752", answer: "B", work: "msc1228", chapter: "msc1228::s3", query: "rolamento paramétrico" },
  { id: "MAN-1753", answer: "C", work: "msc1228", chapter: "msc1228::s4", query: "rolamento paramétrico" },
  { id: "MAN-1754", answer: "B", work: "a601", chapter: "a601::s1", query: "pilot card" },
  { id: "MAN-1755", answer: "E", work: "a601", chapter: "a601::s1", query: "curvas de giro" },
  { id: "MAN-1756", answer: "A", work: "msc1228", chapter: "msc1228::s1", query: "adversas" },
  { id: "MAN-1757", answer: "B", work: "larsson-resistance", chapter: "larsson-resistance::ch4", query: "resistência total" },
  { id: "MAN-1758", answer: "C", work: "larsson-resistance", chapter: "larsson-resistance::ch6", query: "camada-limite" },
  { id: "MAN-1759", answer: "D", work: "larsson-resistance", chapter: "larsson-resistance::ch5", query: "resistência de formação de ondas" },
  { id: "MAN-1760", answer: "E", work: "ittc-resistance-cfd-2024", chapter: "ittc-resistance-cfd-2024::sec2-1", query: "parâmetro adimensional" },
  { id: "MAN-1761", answer: "A", work: "larsson-resistance", chapter: "larsson-resistance::ch3", query: "superfície livre" },
  { id: "MAN-1762", answer: "B", work: "larsson-resistance", chapter: "larsson-resistance::ch3", query: "similitude" },
  { id: "MAN-1763", answer: "B", work: "larsson-resistance", chapter: "larsson-resistance::ch6", query: "separação" },
  { id: "MAN-1764", answer: "D", work: "larsson-resistance", chapter: "larsson-resistance::ch6-s6-2-1", query: "camada-limite" },
  { id: "MAN-1765", answer: "B", work: "larsson-resistance", chapter: "larsson-resistance::ch8-s8-4-2", query: "esteira nominal" },
  { id: "MAN-1766", answer: "A", work: "larsson-resistance", chapter: "larsson-resistance::ch8-s8-2-1", query: "tanque de reboque" },
  { id: "MAN-1767", answer: "C", work: "pna-v2", chapter: "pna-v2::ch6-s2", query: "impulso axial" },
  { id: "MAN-1768", answer: "C", work: "pna-v2", chapter: "pna-v2::ch6-s2", query: "elementos de pá" },
  { id: "MAN-1769", answer: "D", work: "pna-v2", chapter: "pna-v2::ch6-s6", query: "passo" },
  { id: "MAN-1770", answer: "E", work: "pna-v2", chapter: "pna-v2::ch6-s2", query: "razão de avanço" },
  { id: "MAN-1771", answer: "A", work: "pna-v2", chapter: "pna-v2::ch6-s7", query: "ângulo de ataque positivo" },
  { id: "MAN-1772", answer: "B", work: "pna-v2", chapter: "pna-v2::ch6-s10", query: "passo controlável" },
  { id: "MAN-1773", answer: "C", work: "pna-v2", chapter: "pna-v2::ch6-s4", query: "interação entre o casco e o hélice" },
  { id: "MAN-1774", answer: "D", work: "pna-v2", chapter: "pna-v2::ch6-s4", query: "dedução de empuxo" },
];

const byId = new Map(canonical.questions.map((q) => [String(q.id), q]));
assert.equal(byId.size, canonical.questions.length, "IDs duplicados no canônico");
const allPackQuestions = [...pack.questions, ...pack1745.questions, ...pack1746.questions, ...pack1747.questions, ...pack1748.questions, ...pack1749.questions, ...pack1750.questions, ...pack1751.questions, ...pack1752.questions, ...pack1753.questions, ...pack1754.questions, ...pack1755.questions, ...pack1756.questions, ...pack1757.questions, ...pack1758.questions, ...pack1759.questions, ...pack1760.questions, ...pack1761.questions, ...pack1762.questions, ...pack1763.questions, ...pack1764.questions, ...pack1765.questions, ...pack1766.questions, ...pack1767.questions, ...pack1768.questions, ...pack1769.questions, ...pack1770.questions, ...pack1771.questions, ...pack1772.questions, ...pack1773.questions, ...pack1774.questions];
assert.equal(allPackQuestions.length, expected.length);

const mergedQuestions = [];

for (const item of expected) {
  const original = byId.get(item.id);
  const matches = allPackQuestions.filter((q) => q.id === item.id);
  assert.ok(original, `${item.id}: registro canônico ausente`);
  assert.equal(matches.length, 1, `${item.id}: override duplicado ou ausente`);
  const edit = matches[0];
  const merged = { ...original, ...edit, source: { ...original.source, ...edit.source }, provenance: { ...original.provenance, ...edit.provenance } };
  const served = applyContentEditorialRestoration("manobrabilidade", original);
  assert.equal(served.id, original.id, `${item.id}: serving alterou ID`);
  assert.equal(served.question, edit.question, `${item.id}: serving não aplicou enunciado override`);
  assert.equal(served.correct_answer, item.answer, `${item.id}: serving não aplicou gabarito override`);
  assert.equal(served.source.locator, edit.source.locator, `${item.id}: serving não aplicou localizador override`);

  assert.equal(merged.id, original.id);
  assert.equal(merged.correct_answer, item.answer);
  assert.deepEqual(merged.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
  assert.equal(new Set(merged.options.map((o) => o.text.trim())).size, 5);
  assert.ok(merged.options.some((o) => o.key === merged.correct_answer));
  assert.ok(merged.explanation.length > 80);
  assert.equal(merged.taxonomy.bibliography_id, item.work);
  assert.equal(merged.taxonomy.chapter_id, item.chapter);
  assert.ok(merged.question.toLowerCase().includes(item.query));

  mergedQuestions.push(merged);
  assert.ok(questionMatchesFilters(merged, { work_id: item.work, chapter_id: item.chapter, query: item.query }, "manobrabilidade"), `${item.id}: filtro runtime por obra/capítulo/termo falhou`);

  for (const key of ["active", "status", "validation_status", "quarantine_reason"]) {
    assert.deepEqual(merged[key], original[key], `${item.id}: estado ${key} alterado`);
    assert.equal(Object.hasOwn(edit, key), false, `${item.id}: override tenta alterar estado ${key}`);
  }
}
const facets = buildQuestionFilterFacets(mergedQuestions, "manobrabilidade");
assert.ok(facets.works.some((x) => x.id === "pna-v3"));
assert.ok(facets.works.some((x) => x.id === "msc1228"));
assert.ok(facets.works.some((x) => x.id === "a601"));
assert.ok(facets.works.some((x) => x.id === "pna-v2"));
assert.ok(facets.chapters.some((x) => x.id === "pna-v2::ch6-s2"));
assert.ok(facets.chapters.some((x) => x.id === "a601::s1"));
assert.ok(facets.chapters.some((x) => x.id === "larsson-resistance::ch6"));
assert.ok(facets.chapters.some((x) => x.id === "larsson-resistance::ch3"));
assert.ok(facets.chapters.some((x) => x.id === "larsson-resistance::ch5"));
assert.ok(facets.chapters.some((x) => x.id === "pna-v3::ch9-s12"));
assert.ok(facets.chapters.some((x) => x.id === "pna-v3::ch9-s13"));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1744" && q.source.locator.includes("§13.5")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1745" && q.source.locator.includes("§13.3")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1746" && q.source.locator.includes("§13.4")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1747" && q.source.locator.includes("§13.3")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1748" && q.source.locator.includes("§3.1")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1749" && q.source.locator.includes("§3.1.1")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1750" && q.source.locator.includes("§4.2.1")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1751" && q.source.locator.includes("§3.2")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1752" && q.source.locator.includes("§3.3.1")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1753" && q.source.locator.includes("§4.2.3.2")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1754" && q.source.locator.includes("§3.1–3.3")));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1754" && q.question.includes("condição de carregamento") && q.options.find(o => o.key === "B")?.text.includes("pilot card")), "MAN-1754 deve testar aplicação contextual e documentos distintos");
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1755" && q.source.locator.includes("Appendix 2") && q.source.locator.includes("p.6") && q.options.find(o => o.key === "E")?.text.includes("água rasa")), "MAN-1755 deve refletir o diagrama de curvas de giro do Appendix 2");
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1756" && q.source.locator.includes("§§1.1–1.2") && q.explanation.includes("forte ondulação")), "MAN-1756 deve refletir a definição de condições adversas e vulnerabilidade da IMO");
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1757" && q.source.locator.includes("§4.1.2") && q.explanation.includes("quebra de ondas")), "MAN-1757 deve refletir a decomposição do §4.1.2");
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1758" && q.source.locator.includes("§§6.2.1–6.2.3") && q.explanation.includes("Eq. 6.7")), "MAN-1758 deve refletir as relações de tensão de cisalhamento e atrito local do Capítulo 6");
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1759" && q.source.locator.includes("§5.5") && q.source.locator.includes("Eq. (5.31)") && q.source.locator.includes("PDF p.50") && q.explanation.includes("resultante longitudinal")), "MAN-1759 deve refletir a definição de resistência de formação de ondas do §5.5");
const man1759 = mergedQuestions.find((q) => q.id === "MAN-1759");
assert.equal(man1759.correct_answer, "D");
assert.equal(man1759.options.length, 5);
assert.equal(new Set(man1759.options.map((o) => o.text.trim())).size, 5);
assert.equal(man1759.taxonomy.chapter_id, "larsson-resistance::ch5");
assert.ok(man1759.source.locator.includes("printed p.31"));
assert.ok(man1759.source.locator.includes("PDF p.50"));
assert.ok(man1759.source.locator.includes("Eq. (5.31)"));
assert.ok(man1759.explanation.includes("parcelas hidrostática e hidrodinâmica"));
assert.ok(man1759.explanation.includes("energia transferida às ondas"));

assert.ok(mergedQuestions.some((q) => q.id === "MAN-1760" && q.correct_answer === "E" && q.source.locator.includes("§2.1") && q.explanation.includes("Lpp")), "MAN-1760 deve refletir a definição oficial de Reynolds da ITTC 2024");
assert.equal(pack1760.questions.length, 1);
assert.equal(new Set(pack1760.questions[0].options.map((o) => o.text)).size, 5);
assert.equal(mergedQuestions.find((q) => q.id === "MAN-1760").taxonomy.bibliography_id, "ittc-resistance-cfd-2024");
assert.ok(facets.works.some((x) => x.id === "ittc-resistance-cfd-2024"));
assert.ok(facets.chapters.some((x) => x.id === "ittc-resistance-cfd-2024::sec2-1"));
assert.ok(mergedQuestions.some((q) => q.id === "MAN-1761" && q.correct_answer === "A" && q.source.locator.includes("Eq. (3.13)") && q.source.locator.includes("§3.3.1") && q.explanation.includes("gravidade")));
assert.equal(pack1761.questions.length, 1);
assert.equal(pack1762.questions.length, 1);
assert.equal(pack1763.questions.length, 1);
assert.equal(pack1764.questions.length, 1);
assert.equal(pack1765.questions.length, 1);
assert.equal(mergedQuestions.find(q => q.id === "MAN-1764").correct_answer, "D");
assert.ok(mergedQuestions.find(q => q.id === "MAN-1764").source.locator.includes("§6.2.1"));
assert.ok(mergedQuestions.find(q => q.id === "MAN-1764").source.locator.includes("PDF p.70"));
assert.ok(mergedQuestions.find(q => q.id === "MAN-1764").explanation.includes("não deslizamento"));
const man1765 = mergedQuestions.find(q => q.id === "MAN-1765");
assert.equal(man1765.correct_answer, "B");
assert.ok(man1765.question.includes("campo de esteira nominal"));
assert.equal(man1765.options.length, 5);
assert.equal(new Set(man1765.options.map(o => o.text)).size, 5);
assert.ok(man1765.source.locator.includes("§8.4.2"));
assert.ok(man1765.source.locator.includes("PDF p.125"));
const man1766 = mergedQuestions.find((q) => q.id === "MAN-1766");
assert.ok(man1766, "MAN-1766 deve ser servido pelo override editorial");
assert.equal(man1766.correct_answer, "A");
assert.equal(man1766.options.length, 5);
assert.equal(new Set(man1766.options.map((o) => o.text)).size, 5);
assert.ok(man1766.source.locator.includes("§8.2.1"));
assert.ok(man1766.source.locator.includes("PDF p.119"));
assert.equal(man1766.taxonomy.chapter_id, "larsson-resistance::ch8-s8-2-1");
assert.ok(facets.chapters.some((x) => x.id === "larsson-resistance::ch8-s8-2-1"));
assert.notEqual(man1766.question, byId.get("MAN-1765").question, "MAN-1766 deve avaliar ensaio de resistência, não medição do campo de esteira");
const man1767 = mergedQuestions.find((q) => q.id === "MAN-1767");
assert.equal(man1767.correct_answer, "C");
assert.ok(man1767.question.includes("impulso axial"));
assert.equal(man1767.options.length, 5);
assert.equal(new Set(man1767.options.map(o => o.text)).size, 5);
assert.ok(man1767.options.find(o => o.key === "C").text.includes("24 kN·s"));
assert.ok(man1767.explanation.includes("12 kN × 2,0 s = 24 kN·s"));
assert.ok(man1767.source.locator.includes("§2.1"));
assert.ok(man1767.source.locator.includes("§2.3"));
assert.ok(man1767.source.locator.includes("PDF pp.140–141"));
assert.equal(man1767.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1767.taxonomy.chapter_id, "pna-v2::ch6-s2");
const man1768 = mergedQuestions.find((q) => q.id === "MAN-1768");
const man1769 = mergedQuestions.find((q) => q.id === "MAN-1769");
assert.equal(man1768.correct_answer, "C");
assert.ok(man1768.question.includes("teoria dos elementos de pá"));
assert.equal(man1768.options.length, 5);
assert.equal(new Set(man1768.options.map(o => o.text)).size, 5);
assert.ok(man1768.options.find(o => o.key === "C").text.includes("componente tangencial"));
assert.ok(man1768.explanation.includes("integrada do cubo à ponta"));
assert.ok(man1768.source.locator.includes("§2.5"));
assert.ok(man1768.source.locator.includes("PDF pp.144 e 148–149"));
assert.equal(man1768.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1768.taxonomy.chapter_id, "pna-v2::ch6-s2");
assert.equal(man1769.correct_answer, "D");
assert.equal(man1769.options.length, 5);
assert.equal(new Set(man1769.options.map(o => o.text)).size, 5);
assert.ok(man1769.question.includes("passo P"));
assert.ok(man1769.explanation.includes("revolução"));
assert.ok(man1769.source.locator.includes("§§6.1–6.2"));
assert.ok(man1769.source.locator.includes("PDF pp.173–174"));
assert.equal(man1769.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1769.taxonomy.chapter_id, "pna-v2::ch6-s6");
assert.equal(pack1769.questions.length, 1);
const man1771 = mergedQuestions.find((q) => q.id === "MAN-1771");
assert.equal(man1771.correct_answer, "A");
assert.equal(man1771.options.length, 5);
assert.equal(new Set(man1771.options.map((o) => o.text)).size, 5);
assert.ok(man1771.question.includes("ângulo de ataque positivo"));
assert.ok(man1771.explanation.includes("aresta de ataque"));
assert.ok(man1771.source.locator.includes("§7.2"));
assert.equal(man1771.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1771.taxonomy.chapter_id, "pna-v2::ch6-s7");
assert.equal(pack1771.questions.length, 1);
const man1772 = mergedQuestions.find((q) => q.id === "MAN-1772");
assert.equal(man1772.correct_answer, "B");
assert.equal(man1772.options.length, 5);
assert.equal(new Set(man1772.options.map((o) => o.text)).size, 5);
assert.ok(man1772.question.includes("passo controlável"));
assert.ok(man1772.explanation.includes("com o propulsor em funcionamento"));
assert.ok(man1772.source.locator.includes("§10.6"));
assert.ok(man1772.source.locator.includes("printed pp.230–231"));
assert.equal(man1772.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1772.taxonomy.chapter_id, "pna-v2::ch6-s10");
assert.equal(pack1772.questions.length, 1);
assert.notEqual(man1772.question, byId.get("MAN-112").question, "MAN-1772 deve testar a reversão de passo em funcionamento, não repetir a definição geral de CPP");

const man1773 = mergedQuestions.find((q) => q.id === "MAN-1773");
assert.ok(man1773, "MAN-1773 deve ser servido pelo override editorial");
assert.equal(man1773.correct_answer, "C");
assert.equal(man1773.options.length, 5);
assert.equal(new Set(man1773.options.map((o) => o.text)).size, 5);
assert.ok(man1773.question.includes("interação entre o casco e o hélice"));
assert.ok(man1773.options.find((o) => o.key === "C").text.includes("esteira"));
assert.ok(man1773.explanation.includes("velocidade de avanço relativa"));
assert.ok(man1773.explanation.includes("aumentando a resistência") || man1773.explanation.includes("elevando a resistência"));
assert.ok(man1773.source.locator.includes("§4.1"));
assert.ok(man1773.source.locator.includes("§4.5"));
assert.equal(man1773.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1773.taxonomy.chapter_id, "pna-v2::ch6-s4");
assert.equal(pack1773.questions.length, 1);
assert.notEqual(man1773.question, byId.get("MAN-1772").question, "MAN-1773 deve avaliar interação casco-propulsor, não CPP");

const man1774 = mergedQuestions.find((q) => q.id === "MAN-1774");
assert.ok(man1774, "MAN-1774 deve ser servido pelo override editorial");
assert.equal(man1774.correct_answer, "D");
assert.equal(man1774.options.length, 5);
assert.equal(new Set(man1774.options.map(o => o.text)).size, 5);
assert.ok(man1774.question.includes("parcela do empuxo T"));
assert.ok(man1774.options.find(o => o.key === "D").text.includes("(1 − t)"));
assert.ok(man1774.explanation.includes("fração de aumento de resistência a"));
assert.ok(man1774.explanation.includes("fração de dedução de empuxo t"));
assert.ok(man1774.source.locator.includes("§4.5"));
assert.ok(man1774.source.locator.includes("printed p.161"));
assert.equal(man1774.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1774.taxonomy.chapter_id, "pna-v2::ch6-s4");
assert.equal(pack1774.questions.length, 1);
assert.notEqual(man1774.question, byId.get("MAN-1773").question, "MAN-1774 deve testar t, não a interação geral casco-propulsor");
const man1775 = applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1775"));
assert.ok(man1775, "MAN-1775 deve existir no banco canônico");
assert.equal(man1775.id, "MAN-1775");
assert.equal(man1775.correct_answer, "E");
assert.equal(man1775.options.length, 5);
assert.equal(new Set(man1775.options.map(o => o.text)).size, 5);
assert.ok(man1775.question.includes("eficiência quase-propulsiva"));
assert.ok(man1775.explanation.includes("eficiência rotativa relativa"));
assert.ok(man1775.source.locator.includes("§4.7"));
assert.ok(man1775.source.locator.includes("Eq. (39)"));
assert.equal(man1775.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1775.taxonomy.chapter_id, "pna-v2::ch6-s4");
assert.equal(man1775.taxonomy.topic_id, "I-pna-v2-ch6-s4-2-19-eficiencia-propulsiva");
assert.equal(man1775.tracking.topic.id, "I-pna-v2-ch6-s4-2-19-eficiencia-propulsiva");
assert.equal(pack1775.questions.length, 1);
assert.equal(pack1775.questions[0].id, "MAN-1775");
assert.notEqual(man1775.question, byId.get("MAN-1774").question, "MAN-1775 deve avaliar a decomposição da eficiência, não a dedução de empuxo");
const man1744 = mergedQuestions.find((q) => q.id === "MAN-1744");
assert.equal(man1744.correct_answer, "D");
assert.equal(man1744.options.length, 5);
assert.equal(new Set(man1744.options.map((o) => o.text.trim())).size, 5);
assert.ok(man1744.question.includes("qual definição descreve corretamente o squat"));
assert.ok(man1744.options.find((o) => o.key === "D").text.includes("trim bow-up"));
assert.ok(man1744.explanation.includes("printed p.290") === false, "A justificativa deve permanecer ancorada no localizador da fonte, não em texto de paginação inserido artificialmente.");
assert.ok(man1744.source.locator.includes("§13.5"));
assert.ok(man1744.source.locator.includes("printed p.290"));
assert.equal(man1744.taxonomy.bibliography_id, "pna-v3");
assert.equal(man1744.taxonomy.chapter_id, "pna-v3::ch9-s13");
assert.equal(pack.questions.find((q) => q.id === "MAN-1744").provenance.technical_audit.visual_review.figures_reviewed.length, 1);
assert.ok(catalog.includes('E("pna-v3"'));
const man1776 = applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1776"));
assert.ok(man1776, "MAN-1776 deve existir no banco canônico");
assert.equal(man1776.id, "MAN-1776");
assert.equal(man1776.correct_answer, "A");
assert.equal(man1776.options.length, 5);
assert.deepEqual(man1776.options.map((o) => o.key), ["A", "B", "C", "D", "E"]);
assert.equal(new Set(man1776.options.map((o) => o.text.trim())).size, 5);
assert.ok(man1776.question.includes("dois propulsores coaxiais"));
assert.ok(man1776.options.find((o) => o.key === "A").text.includes("energia rotacional"));
assert.ok(man1776.explanation.includes("engrenagens, eixos coaxiais e vedação"));
assert.ok(man1776.source.locator.includes("§10.7"));
assert.ok(man1776.source.locator.includes("printed p.233"));
assert.equal(man1776.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1776.taxonomy.chapter_id, "pna-v2::ch6-s10");
assert.equal(pack1776.questions.length, 1);
assert.equal(pack1776.questions[0].id, "MAN-1776");
assert.notEqual(man1776.question, byId.get("MAN-1775").question, "MAN-1776 deve avaliar contra-rotação, não decomposição da eficiência quase-propulsiva");
assert.ok(facets.chapters.some((x) => x.id === "pna-v2::ch6-s10"));
const man1770 = mergedQuestions.find((q) => q.id === "MAN-1770");
assert.equal(man1770.correct_answer, "E");
assert.equal(man1770.options.length, 5);
assert.equal(new Set(man1770.options.map((o) => o.text)).size, 5);
assert.ok(man1770.question.includes("velocidade de avanço relativa à água"));
assert.ok(man1770.explanation.includes("J = VA/(nD)"));
assert.ok(man1770.source.locator.includes("printed p.145"));
assert.equal(man1770.taxonomy.bibliography_id, "pna-v2");
assert.equal(man1770.taxonomy.chapter_id, "pna-v2::ch6-s2");
assert.equal(pack1770.questions.length, 1);
assert.notEqual(man1768.question, byId.get("MAN-1767").question, "MAN-1768 deve avaliar torque por elementos de pá, não impulso axial");
assert.notEqual(man1767.question, byId.get("MAN-1011").question, "MAN-1767 não deve repetir a definição genérica de MAN-1011");
assert.equal(man1765.taxonomy.chapter_id, "larsson-resistance::ch8-s8-4-2");
assert.notEqual(man1765.question, byId.get("MAN-097").question, "MAN-1765 não deve duplicar a definição de MAN-097");
assert.notEqual(man1765.question, byId.get("MAN-3817").question, "MAN-1765 não deve duplicar a sequência de MAN-3817");
assert.ok(facets.chapters.some(x => x.id === "larsson-resistance::ch8-s8-4-2"));
assert.notEqual(mergedQuestions.find(q => q.id === "MAN-1764").question, mergedQuestions.find(q => q.id === "MAN-1758").question, "MAN-1764 não deve duplicar MAN-1758");
assert.equal(mergedQuestions.find(q => q.id === "MAN-1763").correct_answer, "B");
assert.ok(mergedQuestions.find(q => q.id === "MAN-1763").source.locator.includes("§6.4.4"));
assert.ok(mergedQuestions.find(q => q.id === "MAN-1763").explanation.includes("escoamento reverso"));
assert.ok(facets.chapters.some(x => x.id === "larsson-resistance::ch6"));
assert.ok(facets.chapters.some(x => x.id === "larsson-resistance::ch6-s6-2-1"));
assert.equal(mergedQuestions.find(q => q.id === "MAN-1762").correct_answer, "B");
assert.ok(mergedQuestions.find(q => q.id === "MAN-1762").source.locator.includes("§3.3.1"));
assert.equal(new Set(mergedQuestions.find(q => q.id === "MAN-1762").options.map(o => o.text)).size, 5);
assert.equal(mergedQuestions.find((q) => q.id === "MAN-1761").taxonomy.bibliography_id, "larsson-resistance");
assert.notEqual(mergedQuestions.find(q => q.id === "MAN-1758").question, byId.get("MAN-732").question, "MAN-1758 não deve duplicar o enunciado de MAN-732");
assert.notEqual(mergedQuestions.find(q => q.id === "MAN-1755").question, byId.get("MAN-295").question, "MAN-1755 duplicou literalmente MAN-295");
assert.notEqual(mergedQuestions.find(q => q.id === "MAN-1755").question, byId.get("MAN-1754").question, "MAN-1755 duplicou literalmente MAN-1754");
assert.notEqual(mergedQuestions.find(q => q.id === "MAN-1754").question, byId.get("MAN-291").question, "MAN-1754 duplicou literalmente MAN-291");
assert.equal(pack1754.questions.length, 1);
assert.equal(pack1755.questions.length, 1);
assert.equal(pack1756.questions.length, 1);
assert.equal(pack1757.questions.length, 1);
assert.equal(pack1758.questions.length, 1);
assert.equal(pack1759.questions.length, 1);
assert.equal(pack1752.questions.length, 1);
assert.equal(pack1753.questions.length, 1);
assert.ok(facets.chapters.some((x) => x.id === "msc1228::s4"));
assert.equal(pack1749.questions.length, 1);
assert.equal(pack1750.questions.length, 1);
assert.equal(pack1751.questions.length, 1);
assert.equal(pack1746.questions.length, 1);
assert.equal(pack1747.questions.length, 1);
assert.equal(pack1748.questions.length, 1);
assert.equal(pack1745.questions.length, 1);

const advanceRatioExpected = new Map([["MAN-1014","C"],["MAN-1068","B"],["MAN-1122","C"],["MAN-1176","A"],["MAN-1230","D"],["MAN-1284","B"],["MAN-1500","C"],["MAN-1554","B"],["MAN-1608","B"]]);
assert.equal(packAdvanceRatio.questions.length, 9);
for (const item of packAdvanceRatio.questions) {
  const served = applyContentEditorialRestoration("manobrabilidade", byId.get(item.id));
  assert.ok(served, `${item.id} deve ser servido pelo override de razão de avanço`);
  assert.equal(served.correct_answer, advanceRatioExpected.get(item.id));
  assert.equal(served.options.length, 5);
  assert.deepEqual(served.options.map(o => o.key), ["A","B","C","D","E"]);
  assert.equal(new Set(served.options.map(o => o.text.trim())).size, 5);
  assert.ok(served.source.locator.includes("Chapter VI") || served.source.locator.includes("§3."));
  const expectedChapter = ["MAN-1014","MAN-1068","MAN-1122","MAN-1500","MAN-1554","MAN-1608"].includes(item.id) ? "pna-v2::ch6-s3" : "pna-v2::ch6-s4";
  assert.equal(served.taxonomy.chapter_id, expectedChapter);
  assert.equal(questionMatchesFilters(served, { work_id: "pna-v2", chapter_id: expectedChapter, query: "razão de avanço" }, "manobrabilidade"), true);
  assert.equal(served.active, byId.get(item.id).active);
  assert.equal(served.status, byId.get(item.id).status);
}
assert.notEqual(applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1014")).question, applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1068")).question);
assert.notEqual(applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1068")).question, applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1122")).question);
assert.notEqual(applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1176")).question, applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1230")).question);
assert.notEqual(applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1230")).question, applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1284")).question);
assert.ok(applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1230")).source.locator.includes("Eq. (26)"));
assert.ok(applyContentEditorialRestoration("manobrabilidade", byId.get("MAN-1284")).source.locator.includes("printed p.146"));

console.log("MAN-1741–1776 + MAN-1014/1068/1122/1176/1230/1284: JSON, IDs, gabaritos, alternativas, fontes, taxonomia, estado preservado, serving e filtros runtime validados.");
