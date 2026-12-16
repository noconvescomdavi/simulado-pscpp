import assert from "node:assert/strict";
import canonical from "../data/questions/manobrabilidade.json";
import { BIBLIOGRAPHY } from "../data/study/bibliography.js";
import auditLote from "../data/question-restorations/manobrabilidade-audit-lote-140.json";
import auditLote141 from "../data/question-restorations/manobrabilidade-audit-lote-141.json";
import auditLote142 from "../data/question-restorations/manobrabilidade-audit-lote-142.json";
import auditLote143 from "../data/question-restorations/manobrabilidade-audit-lote-143.json";
import auditLote144 from "../data/question-restorations/manobrabilidade-audit-lote-144.json";
import auditLote145 from "../data/question-restorations/manobrabilidade-audit-lote-145.json";
import auditLote146 from "../data/question-restorations/manobrabilidade-audit-lote-146.json";
import auditLote147 from "../data/question-restorations/manobrabilidade-audit-lote-147.json";
import auditLote148 from "../data/question-restorations/manobrabilidade-audit-lote-148.json";
import auditLote149 from "../data/question-restorations/manobrabilidade-audit-lote-149.json";
import auditLote150 from "../data/question-restorations/manobrabilidade-audit-lote-150.json";
import auditLote151 from "../data/question-restorations/manobrabilidade-audit-lote-151.json";
import auditLote152 from "../data/question-restorations/manobrabilidade-audit-lote-152.json";
import auditLote163 from "../data/question-restorations/manobrabilidade-audit-lote-163.json";
import auditLote164 from "../data/question-restorations/manobrabilidade-audit-lote-164.json";
import auditLote165 from "../data/question-restorations/manobrabilidade-audit-lote-165.json";
import auditLote166 from "../data/question-restorations/manobrabilidade-audit-lote-166.json";
import auditLote167 from "../data/question-restorations/manobrabilidade-audit-lote-167.json";
import auditLote168 from "../data/question-restorations/manobrabilidade-audit-lote-168.json";
import auditLote169 from "../data/question-restorations/manobrabilidade-audit-lote-169.json";
import auditLote170 from "../data/question-restorations/manobrabilidade-audit-lote-170.json";
import auditLote171 from "../data/question-restorations/manobrabilidade-audit-lote-171.json";
import auditLote172 from "../data/question-restorations/manobrabilidade-audit-lote-172.json";
import auditLote174 from "../data/question-restorations/manobrabilidade-audit-lote-174.json";
import auditLote175 from "../data/question-restorations/manobrabilidade-audit-lote-175.json";
import auditLote176 from "../data/question-restorations/manobrabilidade-audit-lote-176.json";
import auditLote178 from "../data/question-restorations/manobrabilidade-audit-lote-178.json";
import auditLote179 from "../data/question-restorations/manobrabilidade-audit-lote-179.json";
import auditLote180 from "../data/question-restorations/manobrabilidade-audit-lote-180.json";
import auditLote181 from "../data/question-restorations/manobrabilidade-audit-lote-181.json";
import auditLote182 from "../data/question-restorations/manobrabilidade-audit-lote-182.json";
import auditLote183 from "../data/question-restorations/manobrabilidade-audit-lote-183.json";
import { collectActiveQuestionBanks } from "../lib/question-banks-source.js";
import { buildQuestionFilterFacets, questionMatchesFilters, questionTaxonomy } from "../lib/question-filters.js";
import { questionQualityState } from "../lib/question-quality-policy.js";
import { applyContentEditorialRestoration } from "../lib/question-restorations.js";

const expected = [
  ["MAN-1634","D","pna-v3","pna-v3::ch9-s12"],
  ["MAN-1635","E","pna-v3","pna-v3::ch9-s13"],
  ["MAN-1636","A","pna-v3","pna-v3::ch9-s13"],
  ["MAN-1637","B","pna-v3","pna-v3::ch9-s13"],
  ["MAN-1638","C","pna-v3","pna-v3::ch9-s13"],
  ["MAN-1639","D","pna-v3","pna-v3::ch9-s13"],
  ["MAN-1640","E","pna-v3","pna-v3::ch9-s13"],
  ["MAN-1641","A","msc1228","msc1228::s3"],
  ["MAN-1642","B","msc1228","msc1228::s3"],
  ["MAN-1643","C","msc1228","msc1228::s3"],
  ["MAN-1644","D","msc1228","msc1228::s3"],
  ["MAN-1645","E","msc1228","msc1228::s4"],
  ["MAN-1647","B","a601","a601::s1"],
  ["MAN-1648","C","msc1228","msc1228::s1"],
  ["MAN-1649","A","larsson-resistance","larsson-resistance::ch4"],
  ["MAN-1650","E","larsson-resistance","larsson-resistance::ch6"],
  ["MAN-1651","A","larsson-resistance","larsson-resistance::ch5"],
  ["MAN-1652","B","larsson-resistance","larsson-resistance::ch3"],
  ["MAN-1653","C","larsson-resistance","larsson-resistance::ch3"],
  ["MAN-1654","D","larsson-resistance","larsson-resistance::ch3"],
  ["MAN-1655","E","larsson-resistance","larsson-resistance::ch6"],
  ["MAN-1656","A","larsson-resistance","larsson-resistance::ch6"],
  ["MAN-1657","B","larsson-resistance","larsson-resistance::ch8"],
  ["MAN-1658","C","larsson-resistance","larsson-resistance::ch8"],
  ["MAN-1659","D","pna-v2","pna-v2::ch6-s2"],
  ["MAN-1660","E","pna-v2","pna-v2::ch6-s2"],
  ["MAN-1661","A","pna-v2","pna-v2::ch6-s6"],
  ["MAN-1662","B","pna-v2","pna-v2::ch6-s3"],
  ["MAN-1663","C","pna-v2","pna-v2::ch6-s7"],
  ["MAN-1664","D","pna-v2","pna-v2::ch6-s10"],
  ["MAN-1665","E","pna-v2","pna-v2::ch6-s4"],
  ["MAN-1667","B","pna-v2","pna-v2::ch6-s4"],
  ["MAN-1668","C","pna-v2","pna-v2::ch6-s10"],
  ["MAN-1697","B","msc1228","msc1228::s3"],
  ["MAN-1698","C","msc1228","msc1228::s3"],
  ["MAN-1699","D","msc1228","msc1228::s4"],
  ["MAN-1700","E","a601","a601::s1"],
  ["MAN-1701","A","a601","a601::s1"],
  ["MAN-1702","B","msc1228","msc1228::s3"],
  ["MAN-1703","C","larsson-resistance","larsson-resistance::ch4"],
  ["MAN-1704","D","larsson-resistance","larsson-resistance::ch6"],
  ["MAN-1705","E","larsson-resistance","larsson-resistance::ch5"],
  ["MAN-1706","A","larsson-resistance","larsson-resistance::ch3"],
  ["MAN-1707","B","larsson-resistance","larsson-resistance::ch3"],
  ["MAN-1708","C","larsson-resistance","larsson-resistance::ch3"],
  ["MAN-1709","D","larsson-resistance","larsson-resistance::ch6"],
  ["MAN-1710","E","larsson-resistance","larsson-resistance::ch6"],
  ["MAN-1711","A","larsson-resistance","larsson-resistance::ch8"],
  ["MAN-1712","B","larsson-resistance","larsson-resistance::ch8"],
  ["MAN-1713","C","pna-v2","pna-v2::ch6-s2"],
  ["MAN-1714","D","pna-v2","pna-v2::ch6-s2"],
  ["MAN-1715","E","pna-v2","pna-v2::ch6-s2"],
  ["MAN-1717","B","pna-v2","pna-v2::ch6-s7"],
  ["MAN-1718","C","pna-v2","pna-v2::ch6-s10"],
  ["MAN-1722","B","pna-v2","pna-v2::ch6-s10"],
  ["MAN-1723","C","pna-v3","pna-v3::ch9-s14"],
  ["MAN-1724","D","pna-v3","pna-v3::ch9-s14"],
  ["MAN-1725","E","pna-v3","pna-v3::ch9-s14"],
  ["MAN-1726","A","pna-v3","pna-v3::ch9-s14"],
  ["MAN-1679","D","msc137","msc137::annex6"],
  ["MAN-1680","E","msc137","msc137::annex6"],
  ["MAN-1682","B","pna-v3","pna-v3::ch9-s4"],
  ["MAN-1683","C","pna-v3","pna-v3::ch9-s4"],
  ["MAN-1684","D","msc137","msc137::annex6"],
  ["MAN-1685","E","pna-v3","pna-v3::ch9-s10"],
  ["MAN-1686","A","msc137","msc137::annex6"],
  ["MAN-1687","B","pna-v3","pna-v3::ch9-s12"],
  ["MAN-1688","C","pna-v3","pna-v3::ch9-s12"],
  ["MAN-1733","A","msc137","msc137::annex6"],
  ["MAN-1734","D","msc137","msc137::annex6"],
  ["MAN-1735","E","msc137","msc137::annex6"],
  ["MAN-1736","A","pna-v3","pna-v3::ch9-s4"],
  ["MAN-1737","B","pna-v3","pna-v3::ch9-s4"],
  ["MAN-1738","C","msc137","msc137::annex6"],
  ["MAN-1739","D","pna-v3","pna-v3::ch9-s10"],
  ["MAN-1740","E","msc137","msc137::annex6"],
  ["MAN-1741","A","pna-v3","pna-v3::ch9-s12"],
  ["MAN-1742","B","pna-v3","pna-v3::ch9-s12"],
  ["MAN-1743","C","pna-v3","pna-v3::ch9-s13"],
  ["MAN-1744","D","pna-v3","pna-v3::ch9-s13"],
];
const ids = new Set(expected.map(([id]) => id));
const authored = new Map([...auditLote.questions, ...auditLote141.questions, ...auditLote142.questions, ...auditLote143.questions, ...auditLote144.questions, ...auditLote145.questions, ...auditLote146.questions, ...auditLote147.questions, ...auditLote148.questions, ...auditLote149.questions, ...auditLote150.questions, ...auditLote151.questions, ...auditLote152.questions, ...auditLote163.questions, ...auditLote164.questions, ...auditLote165.questions, ...auditLote166.questions, ...auditLote167.questions, ...auditLote168.questions, ...auditLote169.questions, ...auditLote170.questions, ...auditLote171.questions, ...auditLote172.questions, ...auditLote174.questions, ...auditLote175.questions, ...auditLote176.questions, ...auditLote180.questions, ...auditLote181.questions, ...auditLote182.questions, ...auditLote183.questions].map(q => [q.id,q]));
const active = collectActiveQuestionBanks().manobrabilidade;
assert.ok(active, "Banco Manobrabilidade não foi montado");
const served = active.questions.filter(q => ids.has(q.id));
const facets = buildQuestionFilterFacets(active.questions, "manobrabilidade");
assert.ok(facets.works.some(item => item.id === "pna-v3"), "Facet de Lewis ausente");
assert.ok(facets.works.some(item => item.id === "msc1228"), "Facet de IMO ausente");
assert.ok(facets.works.some(item => item.id === "a601"), "Facet de A.601(15) ausente");
assert.ok(facets.works.some(item => item.id === "larsson-resistance"), "Facet de Larsson ausente");
assert.ok(facets.works.some(item => item.id === "pna-v2"), "Facet PNA Volume II ausente");
assert.ok(facets.works.some(item => item.id === "msc137"), "Facet IMO MSC.137(76) ausente");
assert.ok(facets.works.some(item => item.id === "msc1053"), "Facet IMO MSC/Circ.1053 ausente");
const pnaV2 = BIBLIOGRAPHY.manobrabilidade.find(item => item.key === "pna-v2");
assert.deepEqual(pnaV2.sections.find(item => item.key === "ch6-s4") && [pnaV2.sections.find(item => item.key === "ch6-s4").pageStart,pnaV2.sections.find(item => item.key === "ch6-s4").pageEnd], [145,153], "Catálogo PNA II §4 deve usar páginas impressas 145–153");
assert.deepEqual(pnaV2.sections.find(item => item.key === "ch6-s2") && [pnaV2.sections.find(item => item.key === "ch6-s2").pageStart,pnaV2.sections.find(item => item.key === "ch6-s2").pageEnd], [131,142], "Catálogo PNA II §2 deve usar páginas impressas 131–142");
assert.deepEqual(pnaV2.sections.find(item => item.key === "ch6-s6") && [pnaV2.sections.find(item => item.key === "ch6-s6").pageStart,pnaV2.sections.find(item => item.key === "ch6-s6").pageEnd], [164,171], "Catálogo PNA II §6 deve usar páginas impressas 164–171");
assert.deepEqual(pnaV2.sections.find(item => item.key === "ch6-s7") && [pnaV2.sections.find(item => item.key === "ch6-s7").pageStart,pnaV2.sections.find(item => item.key === "ch6-s7").pageEnd], [172,182], "Catálogo PNA II §7 deve usar páginas impressas 172–182");

const pnaV3 = BIBLIOGRAPHY.manobrabilidade.find(item => item.key === "pna-v3");
const pnaV3PrintedRanges = {
  "ch9-s1":[191,191], "ch9-s3":[195,198], "ch9-s4":[199,204],
  "ch9-s5":[205,208], "ch9-s6":[209,214], "ch9-s10":[251,263],
  "ch9-s12":[268,278], "ch9-s13":[279,290], "ch9-s14":[291,315]
};
for (const [key,range] of Object.entries(pnaV3PrintedRanges)) {
  const section = pnaV3.sections.find(item => item.key === key);
  assert.ok(section, `Catálogo PNA III ausente: ${key}`);
  assert.deepEqual([section.pageStart,section.pageEnd], range, `PNA III ${key} deve usar páginas impressas`);
}


assert.deepEqual(pnaV2.sections.find(item => item.key === "ch6-s3") && [pnaV2.sections.find(item => item.key === "ch6-s3").pageStart,pnaV2.sections.find(item => item.key === "ch6-s3").pageEnd], [143,145], "Catálogo PNA II §3 deve usar páginas impressas 143–145");
assert.deepEqual(pnaV2.sections.find(item => item.key === "ch6-s10") && [pnaV2.sections.find(item => item.key === "ch6-s10").pageStart,pnaV2.sections.find(item => item.key === "ch6-s10").pageEnd], [225,239], "Catálogo PNA II §10 deve usar páginas impressas 225–239");
assert.ok(facets.chapters.some(item => item.id === "pna-v3::ch9-s12"), "Facet de Lewis §12 ausente");
assert.ok(facets.chapters.some(item => item.id === "pna-v3::ch9-s13"), "Facet de Lewis §13 ausente");
assert.ok(facets.chapters.some(item => item.id === "pna-v3::ch9-s4"), "Facet de Lewis §4 ausente");
assert.ok(facets.chapters.some(item => item.id === "msc1228::s3"), "Facet IMO §3 ausente");
assert.ok(facets.chapters.some(item => item.id === "msc1228::s4"), "Facet IMO §4 ausente");
assert.ok(facets.chapters.some(item => item.id === "a601::s1"), "Facet A.601(15) §1 ausente");
assert.ok(facets.chapters.some(item => item.id === "msc137::annex6"), "Facet MSC.137(76) Annex 6 ausente");
assert.ok(facets.chapters.some(item => item.id === "msc1053::ch1"), "Facet MSC/Circ.1053 Chapter 1 ausente");
assert.ok(facets.chapters.some(item => item.id === "msc1053::app4"), "Facet MSC/Circ.1053 Appendix 4 ausente");
for (const chapter of ["pna-v2::ch6-s2","pna-v2::ch6-s3","pna-v2::ch6-s6","pna-v2::ch6-s7","larsson-resistance::ch3","larsson-resistance::ch4","larsson-resistance::ch5","larsson-resistance::ch6","larsson-resistance::ch8"]) assert.ok(facets.chapters.some(item => item.id === chapter), `Facet Larsson ausente: ${chapter}`);
const servedIds = new Set(served.map(q => q.id));

for (const q of auditLote171.questions) {
  const original = canonical.questions.find(item => item.id === q.id);
  assert.ok(original, `Questão canônica ausente no lote 171: ${q.id}`);
  assert.equal(q.correct_answer, original.correct_answer, `Gabarito alterado no lote 171: ${q.id}`);
  assert.equal(q.answer, original.answer, `Campo legado de gabarito alterado no lote 171: ${q.id}`);
  assert.deepEqual(q.options.map(o => o.key), ["A","B","C","D","E"], `Alternativas fora de ordem no lote 171: ${q.id}`);
  assert.equal(new Set(q.options.map(o => o.text.trim())).size, 5, `Alternativas duplicadas no lote 171: ${q.id}`);
  assert.ok(q.explanation && q.source?.locator, `Justificativa ou localizador ausente no lote 171: ${q.id}`);
  assert.equal(q.provenance?.source_audit?.answer_key_changed, false, `Mudança de gabarito não autorizada no lote 171: ${q.id}`);
  assert.equal(q.provenance?.source_audit?.catalog_page_check?.status, "matched",
    `Correspondência com o catálogo não confirmada: ${q.id}`);
  assert.equal(q.provenance?.source_audit?.result, "reviewed-and-corrected",
    `Revisão individual não registrada: ${q.id}`);
}


// MAN-1666 has a verified editorial override, but the canonical record carries
// legacy pscpp-deep-refine-v4 provenance. The quality policy therefore keeps it
// out of the active bank. Validate the correction independently without
// reactivating or bypassing quarantine/quality rules.
const canonical1666 = canonical.questions.find(q => q.id === "MAN-1666");
const corrected1666 = applyContentEditorialRestoration("manobrabilidade", canonical1666);
assert.ok(corrected1666, "Override individual de MAN-1666 ausente");
assert.equal(corrected1666.correct_answer, "A", "Gabarito MAN-1666 deve ser preservado");
assert.equal(corrected1666.source.printed_page, "152", "MAN-1666 deve apontar para a página impressa 152");
assert.equal(corrected1666.options.filter(o => o.text === "( V ) ( F ) ( F ) ( F )").length, 1, "MAN-1666 deve conter uma única sequência V–F–F–F");
assert.match(corrected1666.provenance.source_audit.source_evidence, /resistance augment fraction.*thrust-deduction fraction/i);
assert.equal(servedIds.has("MAN-1666"), questionQualityState(corrected1666).active,
  "MAN-1666 deve respeitar a política de qualidade: não servir se permanecer inelegível");
const expectedActive = expected.filter(([id]) => questionQualityState(canonical.questions.find(q => q.id === id)).active);
const missingServedIds = expectedActive.map(([id]) => id).filter(id => !servedIds.has(id));
for (const id of ["MAN-1683","MAN-1684","MAN-1685","MAN-1686"]) { const original = canonical.questions.find(q=>q.id===id); const effective = applyContentEditorialRestoration("manobrabilidade", original); console.log("Lote175 quality diagnostic", id, questionQualityState(original), questionQualityState(effective), effective?.taxonomy, effective?.source?.locator); }
const duplicateServedIds = [...servedIds].filter(id => served.filter(q => q.id === id).length > 1);
const diagnosticId = "MAN-1654";
const diagnosticCanonical = canonical.questions.find(q => q.id === diagnosticId);
const diagnosticAuthored = authored.get(diagnosticId);
const diagnosticApplied = applyContentEditorialRestoration("manobrabilidade", diagnosticCanonical);
const diagnostic = {
  canonical: questionQualityState(diagnosticCanonical),
  authored: questionQualityState(diagnosticAuthored),
  applied: questionQualityState(diagnosticApplied),
  authoredProvenance: diagnosticAuthored?.provenance?.method,
  appliedProvenance: diagnosticApplied?.provenance?.method,
};
assert.equal(served.length, expectedActive.length, `A camada servida deve conter exatamente os IDs auditados elegíveis pela política de qualidade (${expectedActive.length}); ausentes: ${missingServedIds.join(", ") || "nenhum"}; duplicados: ${duplicateServedIds.join(", ") || "nenhum"}; diagnóstico MAN-1654: ${JSON.stringify(diagnostic)}`);
assert.equal(canonical.questions.length, 4089, "Banco canônico não deve ser alterado por este override");

for (const [id,key,workId,chapterId] of expected) {
  const original = canonical.questions.find(item => item.id === id);
  assert.ok(original, `Questão canônica ausente: ${id}`);
  const effectiveOverride = applyContentEditorialRestoration("manobrabilidade", original);
  const originalState = questionQualityState(original);
  if (!originalState.active) {
    assert.ok(!servedIds.has(id), `Questão inativa/quarentenada foi reativada: ${id}`);
    assert.deepEqual(questionQualityState(effectiveOverride), originalState, `Política de atividade/quarentena alterada: ${id}`);
    continue;
  }
  const q = served.find(item => item.id === id);
  assert.ok(q, `Questão ativa ausente da camada servida: ${id}`);
  assert.equal(q.correct_answer, key, `Gabarito alterado: ${id}`);
  const auditEvidence = authored.get(id).provenance?.source_audit;
  if (q.correct_answer !== original.correct_answer) {
    assert.ok(auditEvidence, `Mudança de gabarito sem proveniência: ${id}`);
    assert.equal(auditEvidence.answer_key_before, original.correct_answer, `Gabarito anterior não corresponde ao canônico: ${id}`);
    assert.equal(auditEvidence.answer_key_after, q.correct_answer, `Gabarito revisado não corresponde ao servido: ${id}`);
    assert.equal(auditEvidence.answer_key_changed, true, `Mudança de gabarito não declarada: ${id}`);
    assert.ok(auditEvidence.source_evidence, `Justificativa documental da mudança ausente: ${id}`);
  } else if (auditEvidence?.answer_key_changed === true) {
    assert.equal(auditEvidence.answer_key_before, original.correct_answer, `Gabarito anterior não corresponde ao canônico: ${id}`);
    assert.equal(auditEvidence.answer_key_after, q.correct_answer, `Gabarito revisado não corresponde ao servido: ${id}`);
  }
  const authoredOverride = authored.get(id);
  // Compare against the actual layered editorial result. A later metadata-only
  // pack may omit text fields while an earlier content pack supplies them;
  // the last raw pack object is not the effective override.
  assert.ok(authoredOverride, `Registro de auditoria ausente: ${id}`);
  assert.equal(q.question, effectiveOverride.question, `Enunciado servido diverge da restauração editorial efetiva: ${id}`);
  assert.deepEqual(q.options, effectiveOverride.options, `Alternativas servidas divergem da restauração editorial efetiva: ${id}`);
  assert.equal(q.explanation, effectiveOverride.explanation, `Justificativa servida diverge da restauração editorial efetiva: ${id}`);
  assert.equal(q.module, original.module, `Módulo alterado: ${id}`);
  assert.equal(q.topic_code, original.topic_code, `topic_code alterado: ${id}`);
  assert.equal(q.taxonomy.topic_id, q.tracking.topic.id, `topic_id diverge do tracking: ${id}`);
  assert.deepEqual(q.options.map(o => o.key), ["A","B","C","D","E"], `Chaves A–E inválidas: ${id}`);
  assert.equal(new Set(q.options.map(o => o.text.trim().toLocaleLowerCase("pt-BR"))).size, 5, `Alternativas repetidas: ${id}`);
  assert.ok(q.options.some(o => o.key === q.correct_answer), `Gabarito sem alternativa: ${id}`);
    assert.equal(q.taxonomy.bibliography_id, workId, `Obra/taxonomia alterada: ${id}`);
  assert.equal(q.taxonomy.chapter_id, chapterId, `Capítulo/taxonomia alterado: ${id}`);
  assert.ok(q.source.locator.startsWith(q.tracking.section), `Localizador servido não preserva a seção do tracking: ${id}`);
  assert.ok(q.source.edition, `Edição ausente: ${id}`);
  if (workId === "pna-v3") assert.equal(q.source.edition, "Second Revision, first printing November 1989");
  if (workId === "msc1228") assert.equal(q.source.edition, "MSC.1/Circ.1228, 11 January 2007");
  if (workId === "a601") assert.equal(q.source.edition, "Resolution A.601(15), adopted 19 November 1987; issued 4 January 1988");
  if (workId === "larsson-resistance") assert.equal(q.source.edition, "1st ed., 2010");
  if (workId === "pna-v2") {
    const expectedEdition = ["MAN-1667", "MAN-1668"].includes(id)
      ? "Second Revision (third edition), first printing November 1988"
      : ["MAN-1664", "MAN-1665"].includes(id)
        ? "Second Revision / third edition, first printing November 1988"
        : "Second Revision, 1988";
    assert.equal(q.source.edition, expectedEdition, `Edição incompatível com a ficha auditada: ${id}`);
  }
  if (workId === "msc137") assert.equal(q.source.edition, "Resolution MSC.137(76), adopted 4 December 2002");
  assert.ok(q.provenance?.method === "individual-source-audit" || q.provenance?.audit_method === "individual-source-audit", `Proveniência de auditoria individual ausente: ${id}`);
  assert.ok(["PSCPP-MAN-140","PSCPP-MAN-141","PSCPP-MAN-142","PSCPP-MAN-143","PSCPP-MAN-144","PSCPP-MAN-145","PSCPP-MAN-146","PSCPP-MAN-147","PSCPP-MAN-148","PSCPP-MAN-149","PSCPP-MAN-150","PSCPP-MAN-151","PSCPP-MAN-152","PSCPP-MAN-163","PSCPP-MAN-164","PSCPP-MAN-165","PSCPP-MAN-166","PSCPP-MAN-167","PSCPP-MAN-168","PSCPP-MAN-169","PSCPP-MAN-170","PSCPP-MAN-171","PSCPP-MAN-172","PSCPP-MAN-174","PSCPP-MAN-175","PSCPP-MAN-176","PSCPP-MAN-180","PSCPP-MAN-181","PSCPP-MAN-182","PSCPP-MAN-183"].includes(q.provenance?.source_audit?.audit_id), `Auditoria ausente: ${id}`);
  if (originalState.reason?.startsWith("legacy-generator:")) {
    assert.equal(q.provenance?.quality_quarantine_method, original.provenance?.method, `Marcador de quarentena legado não preservado: ${id}`);
  }
  assert.deepEqual(questionQualityState(q), originalState, `Política de atividade/quarentena alterada: ${id}`);
  if (originalState.active) {
    assert.ok(active.questions.some(item => item.id === id), `Questão originalmente ativa deixou de ser servida: ${id}`);
  } else {
    assert.ok(!active.questions.some(item => item.id === id), `Questão originalmente inativa/quarentenada foi reativada: ${id}`);
  }
  assert.ok(!/na avaliação de uma resposta inesperada do navio a um comando/i.test(q.question), `Molde repetitivo permaneceu: ${id}`);
  const taxonomy = questionTaxonomy(q, "manobrabilidade");
  assert.equal(taxonomy.work.id, workId);
  assert.equal(taxonomy.chapter.id, chapterId);
  assert.equal(taxonomy.section, q.source.locator);
  assert.ok(questionMatchesFilters(q, {work_id:workId,chapter_id:chapterId}, "manobrabilidade"), `Filtro de obra/capítulo falhou: ${id}`);
  const exactStemDuplicates = active.questions.filter(other => other.id !== id &&
    String(other.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR") ===
    String(q.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR"));
  assert.equal(exactStemDuplicates.length, 0, `Enunciado duplicado exato na camada servida: ${id}`);
  const optionSignature = q.options.map(o => o.text.trim().toLocaleLowerCase("pt-BR")).sort().join("|");
  const exactOptionDuplicates = active.questions.filter(other => other.id !== id &&
    Array.isArray(other.options) && other.options.map(o => String(o.text||"").trim().toLocaleLowerCase("pt-BR")).sort().join("|") === optionSignature);
  assert.equal(exactOptionDuplicates.length, 0, `Conjunto de alternativas duplicado na camada servida: ${id}`);
}
const servedById = new Map(active.questions.map(q => [q.id,q]));
for (const id of ["MAN-1716","MAN-1719","MAN-1720","MAN-1721"]) {
  const original = canonical.questions.find(q => q.id === id);
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, `Override individual ausente: ${id}`);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), `Política de atividade/quarentena alterada: ${id}`);
  assert.equal(corrected.taxonomy.bibliography_id, "pna-v2", `Obra/taxonomia alterada: ${id}`);
  assert.equal(corrected.taxonomy.topic_id, corrected.tracking.topic.id, `topic_id diverge do tracking: ${id}`);
  assert.equal(corrected.source.locator, corrected.tracking.section, `Localizador não chega ao tracking: ${id}`);
  assert.equal(corrected.source.edition, "Second Revision, 1988", `Edição ausente/incorreta: ${id}`);
  if (questionQualityState(original).active) {
    assert.ok(active.questions.some(q => q.id === id), `Questão originalmente ativa deixou de ser servida: ${id}`);
  } else {
    assert.ok(!active.questions.some(q => q.id === id), `Questão inativa/quarentenada foi reativada: ${id}`);
  }
}
const corrected1716 = applyContentEditorialRestoration("manobrabilidade", canonical.questions.find(q => q.id === "MAN-1716"));
assert.equal(corrected1716.correct_answer, "A");
assert.match(corrected1716.question, /6,0 m\/s/);
assert.equal(corrected1716.taxonomy.chapter_id, "pna-v2::ch6-s3");
assert.equal(corrected1716.source.printed_page, "144–145");
const corrected1719 = applyContentEditorialRestoration("manobrabilidade", canonical.questions.find(q => q.id === "MAN-1719"));
assert.equal(corrected1719.correct_answer, "D");
assert.match(corrected1719.source.locator, /§§4\.1–4\.2/);
assert.equal(corrected1719.taxonomy.chapter_id, "pna-v2::ch6-s4");
assert.equal(corrected1719.source.printed_page, "145–146");
const corrected1720 = applyContentEditorialRestoration("manobrabilidade", canonical.questions.find(q => q.id === "MAN-1720"));
assert.equal(corrected1720.correct_answer, "E");
assert.match(corrected1720.explanation, /t = \(T − R\)\/T/);
assert.equal(corrected1720.taxonomy.chapter_id, "pna-v2::ch6-s4");
assert.equal(corrected1720.source.printed_page, "152");
const corrected1721 = applyContentEditorialRestoration("manobrabilidade", canonical.questions.find(q => q.id === "MAN-1721"));
assert.equal(corrected1721.correct_answer, "A");
assert.match(corrected1721.question, /QPC = ηH × ηR × ηO/);
assert.match(corrected1721.explanation, /coeficiente quase propulsivo.*0,6795/);
assert.equal(corrected1721.taxonomy.chapter_id, "pna-v2::ch6-s4");
assert.equal(corrected1721.source.printed_page, "152–153");
if (questionQualityState(corrected1721).active) {
  assert.ok(active.questions.some(q => q.id === "MAN-1721"), "MAN-1721 originalmente ativa deixou de ser servida");
  assert.ok(questionMatchesFilters(corrected1721, {work_id:"pna-v2",chapter_id:"pna-v2::ch6-s4"}, "manobrabilidade"));
} else {
  assert.ok(!active.questions.some(q => q.id === "MAN-1721"), "MAN-1721 inativa/quarentenada foi reativada");
}


const batch183Sections = {
  "MAN-1667": { printed: "153", pdf: "162", section: "§4.7", tracking: /Section 4/i },
  "MAN-1668": { printed: "231–232", pdf: "240–241", section: "§10.7", tracking: /Section 10/i },
};
for (const [id, expected183] of Object.entries(batch183Sections)) {
  const original = canonical.questions.find(q => q.id === id);
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, `Override reconciliado ausente: ${id}`);
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-183", `Pack 183 não prevaleceu: ${id}`);
  assert.equal(corrected.correct_answer, original.correct_answer, `Gabarito alterado: ${id}`);
  assert.equal(corrected.source.edition, "Second Revision (third edition), first printing November 1988");
  assert.equal(corrected.source.printed_page, expected183.printed);
  assert.equal(corrected.source.pdf_page, expected183.pdf);
  assert.match(corrected.source.locator, new RegExp(expected183.section.replace(/[.*+?^${}()|[\\]\\]/g, "\\\\const batch172Pages = {
  "MAN-1667": ["153","162"],
  "MAN-1668": ["231–232","240–241"],
};
for (const [id, [printedPage, pdfPage]] of Object.entries(batch172Pages)) {
  const original = canonical.questions.find(q => q.id === id);
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, `Override reconciliado ausente: ${id}`);
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-172", `Pack final não prevaleceu: ${id}`);
  assert.equal(corrected.correct_answer, original.correct_answer, `Gabarito alterado: ${id}`);
  assert.equal(corrected.source.locator, corrected.tracking.section, `Localizador/tracking divergente: ${id}`);
  assert.equal(corrected.source.edition, "Second Revision, 1988");
  assert.equal(corrected.source.printed_page, printedPage);
  assert.equal(corrected.source.pdf_page, pdfPage);
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, `topic_id/histórico alterado: ${id}`);
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, `tracking.topic.id/histórico alterado: ${id}`);
  assert.equal(corrected.topic, original.topic, `Rótulo de tópico alterado: ${id}`);
  assert.equal(corrected.topic_code, original.topic_code, `topic_code alterado: ${id}`);
  assert.equal(corrected.module, original.module, `Módulo alterado: ${id}`);
  assert.equal(corrected.taxonomy.chapter_id, expected.find(([expectedId]) => expectedId === id)[3]);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), `Atividade/quarentena alterada: ${id}`);
  assert.ok(questionMatchesFilters(corrected, {work_id:"pna-v2",chapter_id:corrected.taxonomy.chapter_id}, "manobrabilidade"), `Filtro de obra/capítulo falhou: ${id}`);
}")));
  assert.match(corrected.tracking.section, expected183.tracking);
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, `topic_id/histórico alterado: ${id}`);
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, `tracking.topic.id/histórico alterado: ${id}`);
  assert.equal(corrected.topic_code, original.topic_code, `topic_code alterado: ${id}`);
  assert.equal(corrected.module, original.module, `Módulo alterado: ${id}`);
  assert.equal(corrected.taxonomy.chapter_id, expected.find(([expectedId]) => expectedId === id)[3]);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), `Atividade/quarentena alterada: ${id}`);
  assert.ok(questionMatchesFilters(corrected, {work_id:"pna-v2",chapter_id:corrected.taxonomy.chapter_id}, "manobrabilidade"), `Filtro de obra/capítulo falhou: ${id}`);
}

console.log("Lotes auditados: 79 questões ativas; IDs/gabaritos/módulos/tópicos preservados; fontes, taxonomia, localizadores e filtros servidos; sem duplicidade exata de enunciado.");

const batch176Expected = {
  "MAN-1664": { printed: "230–231", pdf: "239–240", audit: "PSCPP-MAN-176" },
  "MAN-1665": { printed: "154–155; 158–161", pdf: "163–164; 167–170", audit: "PSCPP-MAN-176" },
};
for (const [id, expected176] of Object.entries(batch176Expected)) {
  const original = canonical.questions.find(q => q.id === id);
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, `Override do lote 176 ausente: ${id}`);
  assert.equal(corrected.provenance?.source_audit?.audit_id, expected176.audit, `Override mais recente não prevaleceu: ${id}`);
  assert.equal(corrected.source.edition, "Second Revision / third edition, first printing November 1988");
  assert.equal(corrected.source.printed_page, expected176.printed);
  assert.equal(corrected.source.pdf_page, expected176.pdf);
  assert.equal(corrected.correct_answer, original.correct_answer, `Gabarito alterado no lote 176: ${id}`);
  assert.equal(corrected.source.locator, corrected.tracking.section);
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id);
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original));
  if (questionQualityState(original).active) {
    assert.ok(servedIds.has(id), `Questão ativa do lote 176 ausente do serving: ${id}`);
    assert.ok(questionMatchesFilters(corrected, {work_id:"pna-v2",chapter_id:corrected.taxonomy.chapter_id}, "manobrabilidade"));
  } else {
    assert.ok(!servedIds.has(id), `Questão inelegível do lote 176 foi servida: ${id}`);
  }
}



const batch174Pages = {
  "MAN-1680": ["3–4","4–5","Annex 6, §4.2.6 — 10°/10° zig-zag test"],
  "MAN-1682": ["199–201","208–210","Chapter IX, §§4.1–4.2 — Analysis of Course Keeping and Controls-fixed Stability"],
};
for (const [id, [printedPage, pdfPage, locator]] of Object.entries(batch174Pages)) {
  const original = canonical.questions.find(q => q.id === id);
  const corrected = servedById.get(id);
  assert.ok(corrected, `Questão não servida após pack 174: ${id}`);
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-174", `Pack 174 não prevaleceu: ${id}`);
  assert.equal(corrected.correct_answer, original.correct_answer, `Gabarito alterado: ${id}`);
  assert.equal(corrected.source.locator, corrected.tracking.section, `Localizador/tracking divergente: ${id}`);
  assert.equal(corrected.source.locator, locator);
  assert.equal(corrected.source.printed_page, printedPage);
  assert.equal(corrected.source.pdf_page, pdfPage);
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, `topic_id/histórico alterado: ${id}`);
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, `tracking.topic.id alterado: ${id}`);
  assert.equal(corrected.topic, original.topic, `rótulo de tópico alterado: ${id}`);
  assert.equal(corrected.topic_code, original.topic_code, `topic_code alterado: ${id}`);
  assert.equal(corrected.module, original.module, `módulo alterado: ${id}`);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), `Atividade/quarentena alterada: ${id}`);
  assert.ok(questionMatchesFilters(corrected, {work_id:corrected.taxonomy.bibliography_id,chapter_id:corrected.taxonomy.chapter_id}, "manobrabilidade"), `Filtro de obra/capítulo falhou: ${id}`);
  assert.deepEqual(corrected.options.map(o=>o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(corrected.options.map(o=>o.text.trim().toLocaleLowerCase("pt-BR"))).size, 5, `Alternativas repetidas: ${id}`);
  const exactStemDuplicates = active.questions.filter(other => other.id !== id &&
    String(other.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR") ===
    String(corrected.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR"));
  assert.equal(exactStemDuplicates.length, 0, `Enunciado duplicado exato servido: ${id}`);
}
const corrected1682 = servedById.get("MAN-1682");
assert.equal(corrected1682.taxonomy.bibliography_id, "pna-v3");
assert.equal(corrected1682.taxonomy.chapter_id, "pna-v3::ch9-s4");
assert.equal(corrected1682.tracking.chapter.title, "Chapter IX — Section 4: Analysis of Course Keeping and Controls-fixed Stability");
assert.equal(corrected1682.source.edition, "Second Revision, first printing November 1989");
assert.match(corrected1682.explanation, /v' e r'/);
assert.ok(auditLote174.audit.pending_ids.includes("MAN-1679"), "MAN-1679 deve permanecer documentada como sobreposição temática pendente");
assert.ok(auditLote178.audit.reviewed_ids.includes("MAN-1681"), "MAN-1681 deve estar individualmente revisada no lote 178");
assert.ok(!auditLote174.questions.some(q=>["MAN-1679","MAN-1681"].includes(q.id)), "MAN-1679/MAN-1681 não devem ser incorporadas retroativamente ao lote 174");
console.log("Lote 174: MAN-1680/1682 servidos; MAN-1679/1681 permanecem pendentes por sobreposições temáticas distintas; MAN-218 não é duplicata direta.");

// Lote 175: quatro itens cotejados individualmente com Lewis PNA III e IMO MSC.137(76).
for (const original of auditLote175.questions) {
  const canonicalQuestion = canonical.questions.find(q => q.id === original.id);
  const served = servedById.get(original.id);
  const expectedState = questionQualityState(canonicalQuestion);
  if (!expectedState.active) {
    assert.equal(served, undefined, `Questão inativa/quarentenada foi servida: ${original.id}`);
    assert.deepEqual(questionQualityState(original), expectedState, `Override alterou estado de atividade/quarentena: ${original.id}`);
    continue;
  }
  assert.ok(served, `Questão ativa não servida: ${original.id}`);
  assert.equal(served.provenance?.source_audit?.audit_id, "PSCPP-MAN-175");
  assert.equal(served.correct_answer, canonicalQuestion.correct_answer);
  assert.equal(served.source.locator, served.tracking.section);
  assert.equal(served.taxonomy.topic_id, canonicalQuestion.taxonomy.topic_id);
  assert.equal(served.topic_code, canonicalQuestion.topic_code);
  assert.deepEqual(questionQualityState(served), expectedState);
  assert.deepEqual(served.options.map(o => o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(served.options.map(o => o.text.trim().toLowerCase())).size, 5);
  assert.ok(questionMatchesFilters(served, {work_id:served.taxonomy.bibliography_id,chapter_id:served.taxonomy.chapter_id}, "manobrabilidade"));
}
assert.equal(auditLote175.questions.find(q=>q.id==="MAN-1683").source.printed_page,"202–204");
const quarantined1684 = canonical.questions.find(q => q.id === "MAN-1684");
assert.equal(questionQualityState(quarantined1684).active, false, "MAN-1684 deve permanecer em quarentena canônica");
assert.equal(servedById.get("MAN-1684"), undefined, "MAN-1684 em quarentena não pode ser servida");
assert.ok(auditLote175.audit.pending_ids.includes("MAN-1684"), "MAN-1684 deve permanecer documentada como pendência de serving por quarentena");
assert.equal(auditLote175.questions.find(q=>q.id==="MAN-1685").source.printed_page,"263");
assert.equal(auditLote175.questions.find(q=>q.id==="MAN-1686").source.printed_page,"Annex 6, p.5");
console.log("Lote 175: MAN-1683–1686 servidas, fontes/localizadores/taxonomia/filtros/gabaritos/atividade verificados.");


// Lote 177: revisão individual de MAN-1674 com Lewis PNA III §14.7.
{
  const original = canonical.questions.find(q => q.id === "MAN-1674");
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, "MAN-1674 não foi reconstruída");
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-177");
  assert.equal(corrected.correct_answer, original.correct_answer, "Gabarito de MAN-1674 alterado");
  assert.equal(corrected.correct_answer, "D");
  assert.equal(corrected.source.locator, corrected.tracking.section);
  assert.equal(corrected.source.locator, "Chapter IX, §14.7 — Influence of Fixed Structure and Flapped Control Surfaces, printed pp.309–310 (PDF pp.318–319).");
  assert.equal(corrected.source.printed_page, "309–310");
  assert.equal(corrected.source.pdf_page, "318–319");
  assert.equal(corrected.taxonomy.bibliography_id, "pna-v3");
  assert.equal(corrected.taxonomy.chapter_id, "pna-v3::ch9-s14");
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, "topic_id/histórico alterado");
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, "tracking.topic.id alterado");
  assert.equal(corrected.topic_code, original.topic_code);
  assert.equal(corrected.module, original.module);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), "atividade/quarentena alterada");
  assert.deepEqual(corrected.options.map(o=>o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(corrected.options.map(o=>o.text.trim().toLocaleLowerCase("pt-BR"))).size, 5);
  assert.ok(corrected.options.find(o=>o.key==="D").text.includes("a vante"));
  assert.ok(questionMatchesFilters(corrected, {work_id:"pna-v3",chapter_id:"pna-v3::ch9-s14"}, "manobrabilidade"));
  const exactStemDuplicates = active.questions.filter(other => other.id !== "MAN-1674" &&
    String(other.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR") ===
    String(corrected.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR"));
  assert.equal(exactStemDuplicates.length, 0, "Enunciado duplicado exato servido para MAN-1674");
  if (questionQualityState(original).active) assert.ok(servedById.has("MAN-1674"), "MAN-1674 ativa não chegou ao serving");
  else assert.equal(servedById.has("MAN-1674"), false, "MAN-1674 inelegível foi servida");
}
console.log("Lote 177: MAN-1674 — Lewis PNA III §14.7, gabarito D, localizador, taxonomia, serving, filtros e preservação de atividade verificados.");

// Lote 178: correção normativa individual de MAN-1681 conforme IMO MSC.137(76) §4.2.7.
{
  const original = canonical.questions.find(q => q.id === "MAN-1681");
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, "MAN-1681 não foi reconstruída");
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-178");
  assert.equal(corrected.correct_answer, original.correct_answer, "Gabarito de MAN-1681 alterado");
  assert.equal(corrected.correct_answer, "A");
  assert.equal(corrected.question, "Segundo a Resolução IMO MSC.137(76), qual evento define o primeiro ângulo de sobressinal no ensaio zig-zag?");
  assert.equal(corrected.source.locator, "Annex 6, §4.2.7 — First overshoot angle");
  assert.equal(corrected.source.printed_page, "4");
  assert.equal(corrected.source.pdf_page, "5");
  assert.equal(corrected.taxonomy.bibliography_id, "msc137");
  assert.equal(corrected.taxonomy.chapter_id, "msc137::annex6");
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, "topic_id/histórico alterado");
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, "tracking.topic.id alterado");
  assert.equal(corrected.topic_code, original.topic_code);
  assert.equal(corrected.module, original.module);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), "atividade/quarentena alterada");
  assert.deepEqual(corrected.options.map(o=>o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(corrected.options.map(o=>o.text.trim().toLocaleLowerCase("pt-BR"))).size, 5);
  assert.match(corrected.options.find(o=>o.key==="A").text, /após o segundo execute/);
  assert.match(corrected.options.find(o=>o.key==="B").text, /após o terceiro execute/);
  assert.ok(questionMatchesFilters(corrected, {work_id:"msc137",chapter_id:"msc137::annex6"}, "manobrabilidade"));
  const exactStemDuplicates = active.questions.filter(other => other.id !== "MAN-1681" &&
    String(other.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR") ===
    String(corrected.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR"));
  assert.equal(exactStemDuplicates.length, 0, "Enunciado duplicado exato servido para MAN-1681");
  if (questionQualityState(original).active) assert.ok(servedById.has("MAN-1681"), "MAN-1681 ativa não chegou ao serving");
  else assert.equal(servedById.has("MAN-1681"), false, "MAN-1681 inelegível foi servida");
}
console.log("Lote 178: MAN-1681 — definição IMO §4.2.7 corrigida; gabarito A, taxonomia, serving, filtros e estado preservados.");


// Lote 179: MAN-1679 reconstruída como item focado em avanço, conforme IMO MSC.137(76) §4.2.3.
{
  const original = canonical.questions.find(q => q.id === "MAN-1679");
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, "MAN-1679 não foi reconstruída");
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-179");
  assert.equal(corrected.correct_answer, "A");
  assert.equal(corrected.correct_answer, auditLote179.questions[0].correct_answer);
  assert.equal(corrected.source.locator, "Annex 6, §4.2.3 — Advance");
  assert.equal(corrected.source.printed_page, "3");
  assert.equal(corrected.source.pdf_page, "3");
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, "topic_id histórico alterado");
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, "tracking.topic.id alterado");
  assert.equal(corrected.topic_code, original.topic_code);
  assert.equal(corrected.module, original.module);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), "atividade/quarentena alterada");
  assert.deepEqual(corrected.options.map(o=>o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(corrected.options.map(o=>o.text.trim().toLocaleLowerCase("pt-BR"))).size, 5);
  assert.ok(questionMatchesFilters(corrected, {work_id:"msc137",chapter_id:"msc137::annex6"}, "manobrabilidade"));
  const exactStemDuplicates = active.questions.filter(other => other.id !== "MAN-1679" &&
    String(other.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR") ===
    String(corrected.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR"));
  assert.equal(exactStemDuplicates.length, 0, "Enunciado duplicado exato servido para MAN-1679");
  if (questionQualityState(original).active) assert.ok(servedById.has("MAN-1679"), "MAN-1679 ativa não chegou ao serving");
  else assert.equal(servedById.has("MAN-1679"), false, "MAN-1679 inelegível foi servida");
}
console.log("Lote 179: MAN-1679 — avanço IMO §4.2.3; chave D→A, identidade, taxonomia, filtros e atividade preservados.");


// Lote 180: revisão individual de vento e corrente contra Lewis PNA III, Chapter IX §12.
for (const [id,answer,locator,printed,pdf] of [
  ["MAN-1687","B","Chapter IX, §12.2 — Dynamic Behavior in Wind","268–271","277–280"],
  ["MAN-1688","C","Chapter IX, §12.3 — Current Effects","271–272","280–281"],
]) {
  const original = canonical.questions.find(q => q.id === id);
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, `${id} não foi reconstruída`);
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-180");
  assert.equal(corrected.correct_answer, original.correct_answer, `${id}: gabarito alterado`);
  assert.equal(corrected.correct_answer, answer);
  assert.equal(corrected.source.locator, locator);
  assert.equal(corrected.source.printed_page, printed);
  assert.equal(corrected.source.pdf_page, pdf);
  assert.equal(corrected.taxonomy.bibliography_id, "pna-v3");
  assert.equal(corrected.taxonomy.chapter_id, "pna-v3::ch9-s12");
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, `${id}: topic_id histórico alterado`);
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, `${id}: tracking.topic.id alterado`);
  assert.equal(corrected.topic_code, original.topic_code);
  assert.equal(corrected.module, original.module);
  assert.equal(corrected.difficulty, original.difficulty);
  assert.equal(corrected.style, original.style);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), `${id}: atividade/quarentena alterada`);
  assert.deepEqual(corrected.options.map(o=>o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(corrected.options.map(o=>o.text.trim().toLocaleLowerCase("pt-BR"))).size, 5);
  assert.ok(questionMatchesFilters(corrected, {work_id:"pna-v3",chapter_id:"pna-v3::ch9-s12"}, "manobrabilidade"));
  const exactStemDuplicates = active.questions.filter(other => other.id !== id &&
    String(other.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR") ===
    String(corrected.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR"));
  assert.equal(exactStemDuplicates.length, 0, `${id}: enunciado duplicado exato servido`);
  if (questionQualityState(original).active) assert.ok(active.questions.some(q=>q.id===id), `${id} ativa não chegou ao serving`);
  else assert.equal(active.questions.some(q=>q.id===id), false, `${id} inelegível foi servida`);
}
console.log("Lote 180: MAN-1687/1688 — Lewis PNA III §§12.2–12.3, gabaritos B/C, catálogo impresso, serving, filtros e estado preservados.");




// Lote 181: águas rasas e squat — Lewis PNA III, Chapter IX §§13.2 e 13.5.
assert.deepEqual(auditLote181.audit.reviewed_ids, ["MAN-1689","MAN-1690"]);
assert.deepEqual(auditLote181.audit.pending_ids, ["MAN-1691","MAN-1692","MAN-1693","MAN-1694","MAN-1695","MAN-1696"]);
for (const [id,answer,locator,printed,pdf] of [
  ["MAN-1689","D","Chapter IX, §13.2 — Shallow-Water Effects","280–281","289–290"],
  ["MAN-1690","E","Chapter IX, §13.5 — Sinkage and Trim","290","299"],
]) {
  const original = canonical.questions.find(q => q.id === id);
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, `${id} não foi reconstruída`);
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-181");
  assert.equal(corrected.provenance?.source_audit?.result, "reconciled-and-editorially-corrected");
  assert.equal(corrected.correct_answer, original.correct_answer, `${id}: gabarito alterado`);
  assert.equal(corrected.correct_answer, answer);
  assert.equal(corrected.source.locator, locator);
  assert.equal(corrected.source.printed_page, printed);
  assert.equal(corrected.source.pdf_page, pdf);
  assert.equal(corrected.taxonomy.bibliography_id, "pna-v3");
  assert.equal(corrected.taxonomy.chapter_id, "pna-v3::ch9-s13");
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, `${id}: topic_id histórico alterado`);
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, `${id}: tracking.topic.id alterado`);
  assert.equal(corrected.tracking.chapter.id, "pna-v3::ch9-s13");
  assert.equal(corrected.tracking.section, locator);
  assert.equal(corrected.topic_code, original.topic_code);
  assert.equal(corrected.module, original.module);
  assert.equal(corrected.difficulty, original.difficulty);
  assert.equal(corrected.style, original.style);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), `${id}: atividade/quarentena alterada`);
  assert.deepEqual(corrected.options.map(o=>o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(corrected.options.map(o=>o.text.trim().toLocaleLowerCase("pt-BR"))).size, 5);
  assert.ok(!/nota técnica para uma prova de aceitação/i.test(corrected.question));
  assert.ok(corrected.options.every(o=>!/nota técnica para uma prova de aceitação/i.test(o.text)));
  assert.ok(questionMatchesFilters(corrected, {work_id:"pna-v3",chapter_id:"pna-v3::ch9-s13"}, "manobrabilidade"));
  const exactStemDuplicates = active.questions.filter(other => other.id !== id &&
    String(other.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR") ===
    String(corrected.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR"));
  assert.equal(exactStemDuplicates.length, 0, `${id}: enunciado duplicado exato servido`);
  if (questionQualityState(original).active) assert.ok(active.questions.some(q=>q.id===id), `${id} ativa não chegou ao serving`);
  else assert.equal(active.questions.some(q=>q.id===id), false, `${id} inelegível foi servida`);
}
assert.equal(auditLote181.questions.find(q=>q.id==="MAN-1690").provenance.source_audit.answer_key_changed,false);
assert.match(auditLote181.questions.find(q=>q.id==="MAN-1690").explanation,/trim.*não implica|trim.*varia|sinal do trim/i);
console.log("Lote 181: MAN-1689/1690 — Lewis PNA III §§13.2/13.5, gabaritos D/E, taxonomy, catalog, serving, filters and activity preserved.");


// Lote 182: canal restrito/estabilidade posicional e risco de colisão na ultrapassagem — Lewis PNA III §§13.3–13.4.
assert.deepEqual(auditLote182.audit.reviewed_ids, ["MAN-1691","MAN-1692"]);
assert.deepEqual(auditLote182.audit.pending_ids, ["MAN-1693","MAN-1694","MAN-1695","MAN-1696"]);
for (const [id,answer,locator,printed,pdf] of [
  ["MAN-1691","A","Chapter IX, §13.3 — Effects of Narrow Channels","282–283","291–292"],
  ["MAN-1692","B","Chapter IX, §13.4 — Interaction Between Two Vessels","287–289","296–298"],
]) {
  const original = canonical.questions.find(q => q.id === id);
  const corrected = applyContentEditorialRestoration("manobrabilidade", original);
  assert.ok(corrected, `${id} não foi reconstruída`);
  assert.equal(corrected.provenance?.source_audit?.audit_id, "PSCPP-MAN-182");
  assert.equal(corrected.provenance?.source_audit?.result, "reconciled-and-editorially-corrected");
  assert.equal(corrected.correct_answer, original.correct_answer, `${id}: gabarito alterado`);
  assert.equal(corrected.correct_answer, answer);
  assert.equal(corrected.source.locator, locator);
  assert.equal(corrected.source.printed_page, printed);
  assert.equal(corrected.source.pdf_page, pdf);
  assert.equal(corrected.taxonomy.bibliography_id, "pna-v3");
  assert.equal(corrected.taxonomy.chapter_id, "pna-v3::ch9-s13");
  assert.equal(corrected.taxonomy.topic_id, original.taxonomy.topic_id, `${id}: topic_id histórico alterado`);
  assert.equal(corrected.tracking.topic.id, original.tracking.topic.id, `${id}: tracking.topic.id alterado`);
  assert.equal(corrected.tracking.chapter.id, "pna-v3::ch9-s13");
  assert.equal(corrected.topic_code, original.topic_code);
  assert.equal(corrected.module, original.module);
  assert.equal(corrected.difficulty, original.difficulty);
  assert.equal(corrected.style, original.style);
  assert.deepEqual(questionQualityState(corrected), questionQualityState(original), `${id}: atividade/quarentena alterada`);
  assert.deepEqual(corrected.options.map(o=>o.key).sort(), ["A","B","C","D","E"]);
  assert.equal(new Set(corrected.options.map(o=>o.text.trim().toLocaleLowerCase("pt-BR"))).size, 5);
  assert.ok(!/nota técnica para uma prova de aceitação/i.test(corrected.question));
  assert.ok(corrected.options.every(o=>!/nota técnica para uma prova de aceitação/i.test(o.text)));
  assert.ok(questionMatchesFilters(corrected, {work_id:"pna-v3",chapter_id:"pna-v3::ch9-s13"}, "manobrabilidade"));
  const exactStemDuplicates = active.questions.filter(other => other.id !== id &&
    String(other.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR") ===
    String(corrected.question||"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR"));
  assert.equal(exactStemDuplicates.length, 0, `${id}: enunciado duplicado exato servido`);
  if (questionQualityState(original).active) assert.ok(active.questions.some(q=>q.id===id), `${id} ativa não chegou ao serving`);
  else assert.equal(active.questions.some(q=>q.id===id), false, `${id} inelegível foi servida`);
}
assert.match(auditLote182.questions.find(q=>q.id==="MAN-1691").explanation,/estabilidade posicional|distância às margens/i);
assert.match(auditLote182.questions.find(q=>q.id==="MAN-1692").explanation,/posições 3 e 5|maior risco/i);
console.log("Lote 182: MAN-1691/1692 — Lewis PNA III §§13.3/13.4, gabaritos A/B, identidade, serving, filtros e estado preservados.");
