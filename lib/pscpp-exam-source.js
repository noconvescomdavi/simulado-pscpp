import importedQuestions20261230Second from "../data/pscpp/imported-questions-20261230-02.json";
import importedQuestions20261230 from "../data/pscpp/imported-questions-20261230.json";
import officialExams from "../data/pscpp/official-exams.json";
import generatedQuestions from "../data/pscpp/generated-questions.json";
import cisColregLacunas50 from "../data/pscpp/simulado-cis-colreg-lacunas-50.json";
import arteNavalCap1Questions from "../data/pscpp/arte-naval-cap1-552.json";
import arteNavalCap23Questions from "../data/pscpp/arte-naval-cap2-cap3-459.json";
import arteNavalCap8Questions from "../data/pscpp/arte-naval-cap8-504.json";
import arteNavalCap9Questions from "../data/pscpp/arte-naval-cap9-108.json";
import santosManobrabilidadeLote001 from "../data/question-extensions/manobrabilidade-santos-lote-001.json";
import santosManobrabilidadeLote002 from "../data/question-extensions/manobrabilidade-santos-lote-002.json";
import santosManobrabilidadeLote003 from "../data/question-extensions/manobrabilidade-santos-lote-003.json";
import { generatedPscppBatchQuestions } from "./generated-pscpp-batches";
import { isQuestionActive } from "./question-quality-policy";
import { reformulateLeakingStem } from "./question-quality";
import { approvedPscppDriveQuestions } from "./approved-pscpp-drive-blocks";
import { applyMiguensCap45Review, isRetiredMiguensCap45Stem } from "./miguens-cap45-review";

// Reviewed imports are supplied complete by the user, not generated variants.
function isVerifiedReviewImport(q) {
  return q?.origin === "imported_pscpp"
    && ((q?.provenance?.method === "user-provided-review-export"
      && q?.validation?.key_transcribed === true)
      || (q?.provenance?.method === "user-provided-question-import"
        && q?.validation?.key_reviewed === true
        && q?.validation?.key_transcribed === false))
    && q?.validation?.duplicate_checked === true
    && q?.validation?.editorial_structure_checked === true;
}
function runtimeStructuralSafe(q) {
  const stem=String(q?.question||""), assertions=Array.isArray(q?.assertions)?q.assertions:[], options=Array.isArray(q?.options)?q.options:[];
  const texts=options.map(o=>String(typeof o==="string"?o:o?.text||"").trim()), blob=texts.join(" ");
  const optionLikeAssertion = /^(?:\s*(?:I|II|III|IV|V|VI|VII|VIII|IX|X|[a-e])\s*[).:-]?\s*)?(?:(?:apenas|somente)\s+(?:(?:as\s+)?(?:afirmativas?|assertivas?)\s+)?(?:I|II|III|IV|V|VI|VII|VIII|IX|X)(?:\s*[,;]\s*(?:I|II|III|IV|V|VI|VII|VIII|IX|X))*(?:\s+e\s+(?:I|II|III|IV|V|VI|VII|VIII|IX|X))?\s+(?:s[aã]o|est[aã]o)\s+(?:verdadeiras?|falsas?|corretas?|incorretas?)|(?:todas|nenhuma)\s+(?:as\s+)?(?:afirmativas?|assertivas?)\s+(?:s[aã]o|est[aã]o)\s+(?:verdadeiras?|falsas?|corretas?|incorretas?))/i;
  if(assertions.some((a)=>optionLikeAssertion.test(String(a||"").trim()))) return false;
  if(stem.split(/\r?\n/).some((line)=>optionLikeAssertion.test(line.trim()))) return false;
  if((/analis[ea].*(afirmativ|assertiv)|identifique.*(?:verdadeir|fals)|julgue.*(?:item|afirmativ)/i.test(stem)||/(?:apenas|todas).*(?:\bI\b|\bII\b|\bIII\b|afirmativ|assertiv)/i.test(blob))&&assertions.length<2)return false;
  if(/<\s*PARSED TEXT FOR PAGE|PARSED TEXT FOR PAGE|\[object Object\]/i.test(stem+" "+blob))return false;
  if(/\bcorrelacione\b/i.test(stem)&&!/(?:\n|Coluna\s+I|1\))/i.test(stem))return false;
  if(options.length!==5)return false;
  const norm=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
  if(new Set(texts.map(norm)).size!==texts.length)return false;
  if(/acerca de\s+(?:generalidades|introdu[cç][aã]o|conceitos?|disposi[cç][oõ]es?|aspectos gerais)\b/i.test(stem)&&/assinale a alternativa/i.test(stem))return false;
  const ws=t=>new Set(norm(t).split(/\s+/).filter(w=>w.length>=4)),sim=(a,b)=>{const A=ws(a),B=ws(b);if(!A.size||!B.size)return 0;let n=0;for(const w of A)if(B.has(w))n++;return n/Math.min(A.size,B.size)};
  const ans=String(q.correct_answer||q.answer||"").trim().toUpperCase(),ci=/^[A-E]$/.test(ans)?ans.charCodeAt(0)-65:-1;
  const verifiedPrimarySource=q?.provenance?.method==="manual-curated-from-attached-primary-source"
    &&q?.validation_status==="approved"
    &&q?.validation?.source_verified===true
    &&q?.validation?.key_verified===true
    &&q?.validation?.duplicate_checked===true;
  // Numeric answers, sequences and faithful distractors from the reviewed import
  // can have very low shared vocabulary; retain the other structural and quality checks.
  if(ci>=0&&texts[ci]&&!verifiedPrimarySource&&!isVerifiedReviewImport(q)){
    const cross=texts.map((t,i)=>i===ci?1:sim(texts[ci],t));
    if(cross.filter((v,i)=>i!==ci&&v<.08).length>=3)return false;
    const lens=texts.map(t=>ws(t).size).sort((a,b)=>a-b),med=lens[Math.floor(lens.length/2)]||1;
    if(ws(texts[ci]).size>Math.max(med*1.8,med+10))return false;
  }
  if(/\bI\b/.test(stem)&&/\bV\b/.test(stem)&&!/[\n\r]/.test(stem))return false;
  return true;
}

function isOfficialExamQuestion(question){
  return question?.origin==="official_exam"||question?.pscpp_origin==="official_exam";
}

function valid(items) {
  return (items || [])
    .map((q) => applyMiguensCap45Review("Simulado PSCPP", q))
    .filter((q) => q && q.active !== false && !q.annulled && q.validation_status !== "rejected" && !String(q.validation_status||"").startsWith("quarantined"))
    .map((q) => isOfficialExamQuestion(q) || isVerifiedReviewImport(q) ? q : reformulateLeakingStem(q))
    .filter((q) => isOfficialExamQuestion(q) || !isRetiredMiguensCap45Stem(q))
    .filter((q) => isOfficialExamQuestion(q) || isQuestionActive(q))
    .filter((q) => isOfficialExamQuestion(q) || runtimeStructuralSafe(q));
}
export function collectActivePscppQuestions() {
  const sources=[officialExams.questions,generatedQuestions.questions,cisColregLacunas50.questions,arteNavalCap1Questions.questions,arteNavalCap23Questions.questions,arteNavalCap8Questions.questions,arteNavalCap9Questions.questions,generatedPscppBatchQuestions,approvedPscppDriveQuestions,santosManobrabilidadeLote001.questions,santosManobrabilidadeLote002.questions,santosManobrabilidadeLote003.questions,importedQuestions20261230.questions,importedQuestions20261230Second.questions];
  const byId=new Map(), stems=new Set();
  const normStem=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim();
  for(const source of sources) for(const q of valid(source)) {
    if(!q?.id) continue;
    const stem=normStem(q.question||q.stem);
    if(stem&&stems.has(stem)) continue;
    byId.set(String(q.id),q);
    if(stem) stems.add(stem);
  }
  return [...byId.values()];
}

