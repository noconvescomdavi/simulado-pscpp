import manobrabilidade from "../data/questions/manobrabilidade.json" with { type: "json" };
import arteNaval from "../data/questions/arte-naval.json" with { type: "json" };
import arteNavalCap9 from "../data/pscpp/arte-naval-cap9-108.json" with { type: "json" };
import { appendMissingQuestionIds } from "./question-source-merge.js";
import navegacao from "../data/questions/navegacao-aguas-restritas.json" with { type: "json" };
import legislacao from "../data/questions/legislacao-regulamentacao.json" with { type: "json" };
import meteorologia from "../data/questions/meteorologia-oceanografia.json" with { type: "json" };
import comunicacoes from "../data/questions/comunicacoes.json" with { type: "json" };
import gerais from "../data/questions/conhecimentos-gerais.json" with { type: "json" };
import normam201Cap7 from "../data/question-extensions/normam201-cap7-84.json" with { type: "json" };
import ripeamSituacoes01 from "../data/question-extensions/ripeam-situacoes-01.json" with { type: "json" };
import ripeamSituacoes02 from "../data/question-extensions/ripeam-situacoes-02.json" with { type: "json" };
import ripeamSituacoes03 from "../data/question-extensions/ripeam-situacoes-03.json" with { type: "json" };
import ripeamSituacoes04 from "../data/question-extensions/ripeam-situacoes-04.json" with { type: "json" };
import ripeamSituacoes05 from "../data/question-extensions/ripeam-situacoes-05.json" with { type: "json" };
import ripeamExpansao01 from "../data/question-extensions/ripeam-expansao-01.json" with { type: "json" };
import ripeamExpansao02 from "../data/question-extensions/ripeam-expansao-02.json" with { type: "json" };
import ripeamExpansao03 from "../data/question-extensions/ripeam-expansao-03.json" with { type: "json" };
import ripeamExpansao04 from "../data/question-extensions/ripeam-expansao-04.json" with { type: "json" };
import ripeamExpansao05 from "../data/question-extensions/ripeam-expansao-05.json" with { type: "json" };
import ripeamExpansao06 from "../data/question-extensions/ripeam-expansao-06.json" with { type: "json" };
import ripeamExpansao07 from "../data/question-extensions/ripeam-expansao-07.json" with { type: "json" };
import pscppCadernoBloco001 from "../data/question-extensions/pscpp-caderno-bloco-001.json" with { type: "json" };
import pscppCadernoBloco002 from "../data/question-extensions/pscpp-caderno-bloco-002.json" with { type: "json" };
import pscppCadernoBloco005 from "../data/question-extensions/pscpp-caderno-bloco-005.json" with { type: "json" };
import pscppCadernoBloco008 from "../data/question-extensions/pscpp-caderno-bloco-008.json" with { type: "json" };
import pscppCadernoBloco009 from "../data/question-extensions/pscpp-caderno-bloco-009.json" with { type: "json" };
import pscppCadernoBloco010 from "../data/question-extensions/pscpp-caderno-bloco-010.json" with { type: "json" };
import pscppCadernoBloco011 from "../data/question-extensions/pscpp-caderno-bloco-011.json" with { type: "json" };
import pscppCadernoBloco012 from "../data/question-extensions/pscpp-caderno-bloco-012.json" with { type: "json" };
import pscppCadernoBloco013 from "../data/question-extensions/pscpp-caderno-bloco-013.json" with { type: "json" };
import pscppCadernoBloco014 from "../data/question-extensions/pscpp-caderno-bloco-014.json" with { type: "json" };
import pscppCadernoBloco015 from "../data/question-extensions/pscpp-caderno-bloco-015.json" with { type: "json" };
import pscppCadernoBloco016 from "../data/question-extensions/pscpp-caderno-bloco-016.json" with { type: "json" };
import pscppCadernoBloco017 from "../data/question-extensions/pscpp-caderno-bloco-017.json" with { type: "json" };
import pscppCadernoBloco018 from "../data/question-extensions/pscpp-caderno-bloco-018.json" with { type: "json" };
import pscppCadernoBloco019 from "../data/question-extensions/pscpp-caderno-bloco-019.json" with { type: "json" };
import pscppCadernoBloco020 from "../data/question-extensions/pscpp-caderno-bloco-020.json" with { type: "json" };
import pscppCadernoBloco021 from "../data/question-extensions/pscpp-caderno-bloco-021.json" with { type: "json" };
import pscppCadernoBloco022 from "../data/question-extensions/pscpp-caderno-bloco-022.json" with { type: "json" };
import pscppCadernoBloco023 from "../data/question-extensions/pscpp-caderno-bloco-023.json" with { type: "json" };
import pscppCadernoBloco024 from "../data/question-extensions/pscpp-caderno-bloco-024.json" with { type: "json" };
import pscppCadernoBloco025 from "../data/question-extensions/pscpp-caderno-bloco-025.json" with { type: "json" };
import pscppCadernoBloco026 from "../data/question-extensions/pscpp-caderno-bloco-026.json" with { type: "json" };
import santosManobrabilidadeLote001 from "../data/question-extensions/manobrabilidade-santos-lote-001.json" with { type: "json" };
import santosManobrabilidadeLote002 from "../data/question-extensions/manobrabilidade-santos-lote-002.json" with { type: "json" };
import santosManobrabilidadeLote003 from "../data/question-extensions/manobrabilidade-santos-lote-003.json" with { type: "json" };
import pscppCadernoBloco007 from "../data/question-extensions/pscpp-caderno-bloco-007.json" with { type: "json" };
import pscppCadernoBloco006 from "../data/question-extensions/pscpp-caderno-bloco-006.json" with { type: "json" };
import pscppCadernoBloco004 from "../data/question-extensions/pscpp-caderno-bloco-004.json" with { type: "json" };
import pscppCadernoBloco003 from "../data/question-extensions/pscpp-caderno-bloco-003.json" with { type: "json" };
import { isQuestionActive } from "./question-quality-policy.js";
import { reformulateLeakingStem } from "./question-quality.js";
import { applyQuestionRestorations, applyContentEditorialRestoration } from "./question-restorations.js";
import { normalizeEditorialStem } from "./question-editorial-normalization.js";
import { restoreCompleteNotebookStem } from "./notebook-stem-restorations.js";
import { applyMiguensCap45Review } from "./miguens-cap45-review.js";
import {
  normalizeSubject,
  ALL_SUBJECTS_SLUG,
  TRIAL_SUBJECT_SLUG,
} from "./subjects.js";
import {
  buildQuestionFilterFacets,
  filterQuestions,
  isRipeamQuestion,
  questionTaxonomy,
} from "./question-filters.js";

const ripeamSituacoes = {
  title: "Situações de Manobra / RIPEAM",
  questions: [
    ...(ripeamSituacoes01.questions || []),
    ...(ripeamSituacoes02.questions || []),
    ...(ripeamSituacoes03.questions || []),
    ...(ripeamSituacoes04.questions || []),
    ...(ripeamSituacoes05.questions || []),
    ...(ripeamExpansao06.questions || []),
    ...(ripeamExpansao07.questions || []),
  ],
};

const navegacaoRestaurada = applyQuestionRestorations("navegacao-aguas-restritas", navegacao);

const navegacaoComRipeamTeorico = {
  ...navegacaoRestaurada,
  questions: [
    ...(navegacaoRestaurada.questions || []),
    ...(ripeamExpansao01.questions || []),
    ...(ripeamExpansao02.questions || []),
    ...(ripeamExpansao03.questions || []),
    ...(ripeamExpansao04.questions || []),
    ...(ripeamExpansao05.questions || []),
  ],
};

const cadernoExtensionQuestions = [
  ...(santosManobrabilidadeLote001.questions || []),
  ...(santosManobrabilidadeLote002.questions || []),
  ...(santosManobrabilidadeLote003.questions || []),
  ...(normam201Cap7.questions || []),
  ...(pscppCadernoBloco001.questions || []),
  ...(pscppCadernoBloco002.questions || []),
  ...(pscppCadernoBloco003.questions || []),
  ...(pscppCadernoBloco004.questions || []),
  ...(pscppCadernoBloco005.questions || []),
  ...(pscppCadernoBloco006.questions || []),
  ...(pscppCadernoBloco007.questions || []),
  ...(pscppCadernoBloco008.questions || []),
  ...(pscppCadernoBloco009.questions || []),
  ...(pscppCadernoBloco010.questions || []),
  ...(pscppCadernoBloco011.questions || []),
  ...(pscppCadernoBloco012.questions || []),
  ...(pscppCadernoBloco013.questions || []),
  ...(pscppCadernoBloco014.questions || []),
  ...(pscppCadernoBloco015.questions || []),
  ...(pscppCadernoBloco016.questions || []),
  ...(pscppCadernoBloco017.questions || []),
  ...(pscppCadernoBloco018.questions || []),
  ...(pscppCadernoBloco019.questions || []),
  ...(pscppCadernoBloco020.questions || []),
  ...(pscppCadernoBloco021.questions || []),
  ...(pscppCadernoBloco022.questions || []),
  ...(pscppCadernoBloco023.questions || []),
  ...(pscppCadernoBloco024.questions || []),
  ...(pscppCadernoBloco025.questions || []),
  ...(pscppCadernoBloco026.questions || []),
];

function isNormam112(question) {
  return question?.taxonomy?.bibliography_id === "normam112"
    || /^LEG-N112-/i.test(String(question?.id || ""))
    || /NORMAM-112\/DPC/i.test(String(question?.source?.title || question?.module || ""));
}

function isCanonicalAuditedNormam112(question) {
  return question?.taxonomy?.bibliography_id === "normam112"
    && /^LEG-N112-/i.test(String(question?.id || ""))
    && question?.validation_status === "approved"
    && question?.validation?.source_verified === true
    && question?.validation?.key_verified === true
    && question?.validation?.duplicate_checked === true;
}

function withCadernoBlock(slug, bank) {
  const baseQuestions = bank?.questions || [];
  const hasCanonicalNormam112 = slug === "legislacao-regulamentacao"
    && baseQuestions.some((question) =>
      /^LEG-N112-/i.test(String(question?.id || ""))
      && question?.taxonomy?.bibliography_id === "normam112"
    );

  const extensions = cadernoExtensionQuestions
    .filter((question) => question?.taxonomy?.subject_slug === slug)
    // The audited NORMAM-112 bank in data/questions is canonical. Do not mix
    // older extension questions from the same work into cadernos/facets.
    .filter((question) => !(hasCanonicalNormam112 && isNormam112(question)));

  return {
    ...bank,
    questions: [...baseQuestions, ...extensions],
  };
}

const BANKS = {
  manobrabilidade: withCadernoBlock("manobrabilidade", applyQuestionRestorations("manobrabilidade", manobrabilidade)),
  "arte-naval": withCadernoBlock("arte-naval", applyQuestionRestorations("arte-naval", {
    ...arteNaval,
    questions: appendMissingQuestionIds(arteNaval.questions, arteNavalCap9.questions),
  })),
  "navegacao-aguas-restritas": withCadernoBlock("navegacao-aguas-restritas", navegacaoComRipeamTeorico),
  "situacoes-de-manobra-ripeam": ripeamSituacoes,
  "legislacao-regulamentacao": withCadernoBlock("legislacao-regulamentacao", applyQuestionRestorations("legislacao-regulamentacao", legislacao)),
  "meteorologia-oceanografia": withCadernoBlock("meteorologia-oceanografia", applyQuestionRestorations("meteorologia-oceanografia", meteorologia)),
  comunicacoes: withCadernoBlock("comunicacoes", applyQuestionRestorations("comunicacoes", comunicacoes)),
  "conhecimentos-gerais": withCadernoBlock("conhecimentos-gerais", applyQuestionRestorations("conhecimentos-gerais", gerais)),
};


// Reparos editoriais por assinatura semântica para questões de MIGUENS I.
// Aplicados antes da geração de runtime; não dependem do índice sorteado no caderno.
function repairMiguensRadarAndChart12000(question) {
  const body = [question.question, ...(question.assertions || [])].join(" ");
  const lower = body.toLocaleLowerCase("pt-BR");
  if (/carta\s*12000/.test(lower) && /agulha girosc[oó]pica/.test(lower)
      && /datum vertical/.test(lower)) {
    const wrong = /carta\s*12000\s*:\s*[ée]\s*um tipo de agulha girosc[oó]pica\.?/gi;
    const fixed = "Carta 12000 (INT 1): é a publicação da DHN que apresenta símbolos, abreviaturas e termos utilizados nas cartas náuticas.";
    return {
      ...question,
      question: String(question.question || "").replace(wrong, fixed),
      assertions: Array.isArray(question.assertions)
        ? question.assertions.map(a => typeof a === "string" ? a.replace(wrong, fixed) : a)
        : question.assertions,
      correct_answer: "A",
      explanation: "I, II e III são verdadeiras: a Carta 12000 (INT 1) padroniza símbolos, abreviaturas e termos das cartas náuticas; o datum vertical das sondagens brasileiras é, em regra, referido ao nível médio das baixa-mares de sizígia; e a interpretação cartográfica deve ser coordenada com a avaliação das profundidades. IV é falsa: os conceitos não são equivalentes.",
    };
  }
  if (/navega[cç][aã]o paralela indexada/.test(lower) && /vrm/.test(lower)
      && /velocidade do som/.test(lower)) {
    const options = Array.isArray(question.options)
      ? question.options.map(o => o.key === "C" ? { ...o, text: "Apenas I, II e III." } : o)
      : question.options;
    return {
      ...question,
      options,
      correct_answer: "C",
      explanation: "I, II e III são verdadeiras: o VRM mede distâncias radar, o EBL obtém marcações e a navegação paralela indexada monitora a manutenção da derrota em relação a referências. IV é falsa: a distância radar utilizada como linha de posição ou referência de segurança não se destina a calcular a velocidade do som. Portanto, a combinação correta é apenas I, II e III (alternativa C).",
    };
  }
  return question;
}

export function collectActiveQuestionBanks() {
  return Object.fromEntries(Object.entries(BANKS).map(([slug, bank]) => [slug, {
    ...bank,
    questions: (bank.questions || [])
      .map(q => applyContentEditorialRestoration(slug, q))
      .map(reformulateLeakingStem)
      .map(normalizeEditorialStem)
      .map(q => restoreCompleteNotebookStem(slug, q))
      .map(q => applyMiguensCap45Review("Cadernos", q))
      .map(repairMiguensRadarAndChart12000)
      .filter(q => isCanonicalAuditedNormam112(q) || isQuestionActive(q))
  }]));
}
