import { restoreCompleteNotebookStem } from "./notebook-stem-restorations.js";
import arte from "../data/question-restorations/arte-naval.json";
import com from "../data/question-restorations/comunicacoes.json";
import comSequential from "../data/question-restorations/comunicacoes-sequencial.json";
import cge from "../data/question-restorations/conhecimentos-gerais.json";
import leg1 from "../data/question-restorations/legislacao-regulamentacao-01.json";
import leg2 from "../data/question-restorations/legislacao-regulamentacao-02.json";
import leg3 from "../data/question-restorations/legislacao-regulamentacao-03.json";
import leg4 from "../data/question-restorations/legislacao-regulamentacao-04.json";
import leg5 from "../data/question-restorations/legislacao-regulamentacao-05.json";
import leg6 from "../data/question-restorations/legislacao-regulamentacao-06.json";
import man1 from "../data/question-restorations/manobrabilidade-01.json";
import man2 from "../data/question-restorations/manobrabilidade-02.json";
import man3 from "../data/question-restorations/manobrabilidade-03.json";
import man4 from "../data/question-restorations/manobrabilidade-04.json";
import man5 from "../data/question-restorations/manobrabilidade-05.json";
import manMsc137Lote1 from "../data/question-restorations/manobrabilidade-msc137-lote-01.json";
import manMsc137Lote2 from "../data/question-restorations/manobrabilidade-msc137-lote-02.json";
import manMsc137Lote3 from "../data/question-restorations/manobrabilidade-msc137-lote-03.json";
import manMsc137Lote4 from "../data/question-restorations/manobrabilidade-msc137-lote-04.json";
import manMsc137Lote5 from "../data/question-restorations/manobrabilidade-msc137-lote-05.json";
import manMsc137Lote6 from "../data/question-restorations/manobrabilidade-msc137-lote-06.json";
import manMsc137Lote7 from "../data/question-restorations/manobrabilidade-msc137-lote-07.json";
import manMsc137Lote8 from "../data/question-restorations/manobrabilidade-msc137-lote-08.json";
import manMsc137Lote9 from "../data/question-restorations/manobrabilidade-msc137-lote-09.json";
import manMsc137Lote10 from "../data/question-restorations/manobrabilidade-msc137-lote-10.json";
import manMsc137Lote11 from "../data/question-restorations/manobrabilidade-msc137-lote-11.json";
import manMsc137Lote12 from "../data/question-restorations/manobrabilidade-msc137-lote-12.json";
import manMsc137Lote13 from "../data/question-restorations/manobrabilidade-msc137-lote-13.json";
import manMsc137Lote14 from "../data/question-restorations/manobrabilidade-msc137-lote-14.json";
import manMsc137Lote15 from "../data/question-restorations/manobrabilidade-msc137-lote-15.json";
import manMsc137Lote16 from "../data/question-restorations/manobrabilidade-msc137-lote-16.json";
import manMsc137Lote17 from "../data/question-restorations/manobrabilidade-msc137-lote-17.json";
import manMsc137Lote18 from "../data/question-restorations/manobrabilidade-msc137-lote-18.json";
import manMsc137Lote19 from "../data/question-restorations/manobrabilidade-msc137-lote-19.json";
import manMsc137Lote20 from "../data/question-restorations/manobrabilidade-msc137-lote-20.json";
import manMsc137Lote21 from "../data/question-restorations/manobrabilidade-msc137-lote-21.json";
import manMsc137Lote22 from "../data/question-restorations/manobrabilidade-msc137-lote-22.json";
import manMsc137Lote23 from "../data/question-restorations/manobrabilidade-msc137-lote-23.json";
import manMsc137Lote24 from "../data/question-restorations/manobrabilidade-msc137-lote-24.json";
import manMsc137Lote25 from "../data/question-restorations/manobrabilidade-msc137-lote-25.json";
import manMsc137Lote26 from "../data/question-restorations/manobrabilidade-msc137-lote-26.json";
import manMsc137Lote27 from "../data/question-restorations/manobrabilidade-msc137-lote-27.json";
import manMsc137Lote28 from "../data/question-restorations/manobrabilidade-msc137-lote-28.json";
import manMsc137Lote29 from "../data/question-restorations/manobrabilidade-msc137-lote-29.json";
import manMsc137Lote30 from "../data/question-restorations/manobrabilidade-msc137-lote-30.json";
import manMsc137Lote31 from "../data/question-restorations/manobrabilidade-msc137-lote-31.json";
import manMsc137Lote32 from "../data/question-restorations/manobrabilidade-msc137-lote-32.json";
import manMsc137Lote33 from "../data/question-restorations/manobrabilidade-msc137-lote-33.json";
import manMsc137Lote34 from "../data/question-restorations/manobrabilidade-msc137-lote-34.json";
import manMsc137Lote35 from "../data/question-restorations/manobrabilidade-msc137-lote-35.json";
import manMsc137Lote36 from "../data/question-restorations/manobrabilidade-msc137-lote-36.json";
import manMsc137Lote37 from "../data/question-restorations/manobrabilidade-msc137-lote-37.json";
import manMsc137Lote38 from "../data/question-restorations/manobrabilidade-msc137-lote-38.json";
import manMsc137Lote39 from "../data/question-restorations/manobrabilidade-msc137-lote-39.json";
import manMsc137Lote40 from "../data/question-restorations/manobrabilidade-msc137-lote-40.json";
import manMsc137Lote41 from "../data/question-restorations/manobrabilidade-msc137-lote-41.json";
import manMsc137Lote42 from "../data/question-restorations/manobrabilidade-msc137-lote-42.json";
import manMsc137Lote43 from "../data/question-restorations/manobrabilidade-msc137-lote-43.json";
import manMsc137Lote44 from "../data/question-restorations/manobrabilidade-msc137-lote-44.json";
import manMsc137Lote45 from "../data/question-restorations/manobrabilidade-msc137-lote-45.json";
import manMsc137Lote46 from "../data/question-restorations/manobrabilidade-msc137-lote-46.json";
import manMsc137Lote47 from "../data/question-restorations/manobrabilidade-msc137-lote-47.json";
import manMsc137Lote48 from "../data/question-restorations/manobrabilidade-msc137-lote-48.json";
import manMsc137Lote49 from "../data/question-restorations/manobrabilidade-msc137-lote-49.json";
import manMsc137Lote50 from "../data/question-restorations/manobrabilidade-msc137-lote-50.json";
import manCrenshawLote51 from "../data/question-restorations/manobrabilidade-crenshaw-lote-51.json";
import manMsc1053Lote52 from "../data/question-restorations/manobrabilidade-msc1053-lote-52.json";
import manBertramLote53 from "../data/question-restorations/manobrabilidade-bertram-lote-53.json";
import manLarssonLote54 from "../data/question-restorations/manobrabilidade-larsson-lote-54.json";
import manBertramLote55 from "../data/question-restorations/manobrabilidade-bertram-lote-55.json";
import manCrenshawLote56 from "../data/question-restorations/manobrabilidade-crenshaw-lote-56.json";
import manMsc1053Lote57 from "../data/question-restorations/manobrabilidade-msc1053-lote-57.json";
import manBertramLote58 from "../data/question-restorations/manobrabilidade-bertram-lote-58.json";
import manLarssonLote59 from "../data/question-restorations/manobrabilidade-larsson-lote-59.json";
import manBertramLote60 from "../data/question-restorations/manobrabilidade-bertram-lote-60.json";
import manCrenshawLote61 from "../data/question-restorations/manobrabilidade-crenshaw-lote-61.json";
import manMsc1053Lote62 from "../data/question-restorations/manobrabilidade-msc1053-lote-62.json";
import manFontesLote63 from "../data/question-restorations/manobrabilidade-fontes-lote-63.json";
import manFontesLote64 from "../data/question-restorations/manobrabilidade-fontes-lote-64.json";
import manFontesLote65 from "../data/question-restorations/manobrabilidade-fontes-lote-65.json";
import manFontesLote66 from "../data/question-restorations/manobrabilidade-fontes-lote-66.json";
import manFontesLote67 from "../data/question-restorations/manobrabilidade-fontes-lote-67.json";
import manFontesLote68 from "../data/question-restorations/manobrabilidade-fontes-lote-68.json";
import manFontesLote69 from "../data/question-restorations/manobrabilidade-fontes-lote-69.json";
import manFontesLote70 from "../data/question-restorations/manobrabilidade-fontes-lote-70.json";
import manFontesLote71 from "../data/question-restorations/manobrabilidade-fontes-lote-71.json";
import manFontesLote72 from "../data/question-restorations/manobrabilidade-fontes-lote-72.json";
import manFontesLote73 from "../data/question-restorations/manobrabilidade-fontes-lote-73.json";
import manFontesLote74 from "../data/question-restorations/manobrabilidade-fontes-lote-74.json";
import manFontesLote75 from "../data/question-restorations/manobrabilidade-fontes-lote-75.json";
import manFontesLote76 from "../data/question-restorations/manobrabilidade-fontes-lote-76.json";
import manFontesLote77 from "../data/question-restorations/manobrabilidade-fontes-lote-77.json";
import manFontesLote78 from "../data/question-restorations/manobrabilidade-fontes-lote-78.json";
import manFontesLote79 from "../data/question-restorations/manobrabilidade-fontes-lote-79.json";
import manFontesLote80 from "../data/question-restorations/manobrabilidade-fontes-lote-80.json";
import manFontesLote81 from "../data/question-restorations/manobrabilidade-fontes-lote-81.json";
import manFontesLote82 from "../data/question-restorations/manobrabilidade-fontes-lote-82.json";
import manFontesLote83 from "../data/question-restorations/manobrabilidade-fontes-lote-83.json";
import manFontesLote84 from "../data/question-restorations/manobrabilidade-fontes-lote-84.json";
import manFontesLote85 from "../data/question-restorations/manobrabilidade-fontes-lote-85.json";
import manFontesLote86 from "../data/question-restorations/manobrabilidade-fontes-lote-86.json";
import manFontesLote87 from "../data/question-restorations/manobrabilidade-fontes-lote-87.json";
import manFontesLote88 from "../data/question-restorations/manobrabilidade-fontes-lote-88.json";
import manFontesLote89 from "../data/question-restorations/manobrabilidade-fontes-lote-89.json";
import manFontesLote90 from "../data/question-restorations/manobrabilidade-fontes-lote-90.json";
import manFontesLote91 from "../data/question-restorations/manobrabilidade-fontes-lote-91.json";
import manFontesLote92 from "../data/question-restorations/manobrabilidade-fontes-lote-92.json";
import manFontesLote93 from "../data/question-restorations/manobrabilidade-fontes-lote-93.json";
import manFontesLote94 from "../data/question-restorations/manobrabilidade-fontes-lote-94.json";
import manFontesLote95 from "../data/question-restorations/manobrabilidade-fontes-lote-95.json";
import manFontesLote96 from "../data/question-restorations/manobrabilidade-fontes-lote-96.json";
import manFontesLote97 from "../data/question-restorations/manobrabilidade-fontes-lote-97.json";
import manFontesLote98 from "../data/question-restorations/manobrabilidade-fontes-lote-98.json";
import manFontesLote99 from "../data/question-restorations/manobrabilidade-fontes-lote-99.json";
import manFontesLote100 from "../data/question-restorations/manobrabilidade-fontes-lote-100.json";
import manFontesLote101 from "../data/question-restorations/manobrabilidade-fontes-lote-101.json";
import manFontesLote102 from "../data/question-restorations/manobrabilidade-fontes-lote-102.json";
import manFontesLote103 from "../data/question-restorations/manobrabilidade-fontes-lote-103.json";
import manFontesLote104 from "../data/question-restorations/manobrabilidade-fontes-lote-104.json";
import manFontesLote105 from "../data/question-restorations/manobrabilidade-fontes-lote-105.json";
import manFontesLote106 from "../data/question-restorations/manobrabilidade-fontes-lote-106.json";
import manFontesLote107 from "../data/question-restorations/manobrabilidade-fontes-lote-107.json";
import manFontesLote108 from "../data/question-restorations/manobrabilidade-fontes-lote-108.json";
import manFontesLote109 from "../data/question-restorations/manobrabilidade-fontes-lote-109.json";
import manFontesLote110 from "../data/question-restorations/manobrabilidade-fontes-lote-110.json";
import manFontesLote111 from "../data/question-restorations/manobrabilidade-fontes-lote-111.json";
import manFontesLote112 from "../data/question-restorations/manobrabilidade-fontes-lote-112.json";
import manFontesLote113 from "../data/question-restorations/manobrabilidade-fontes-lote-113.json";
import manFontesLote114 from "../data/question-restorations/manobrabilidade-fontes-lote-114.json";
import manFontesLote115 from "../data/question-restorations/manobrabilidade-fontes-lote-115.json";
import manFontesLote116 from "../data/question-restorations/manobrabilidade-fontes-lote-116.json";
import manFontesLote117 from "../data/question-restorations/manobrabilidade-fontes-lote-117.json";
import manFontesLote118 from "../data/question-restorations/manobrabilidade-fontes-lote-118.json";
import manFontesLote119 from "../data/question-restorations/manobrabilidade-fontes-lote-119.json";
import manFontesLote120 from "../data/question-restorations/manobrabilidade-fontes-lote-120.json";
import manFontesLote121 from "../data/question-restorations/manobrabilidade-fontes-lote-121.json";
import manFontesLote122 from "../data/question-restorations/manobrabilidade-fontes-lote-122.json";
import manFontesLote123 from "../data/question-restorations/manobrabilidade-fontes-lote-123.json";
import manFontesLote124 from "../data/question-restorations/manobrabilidade-fontes-lote-124.json";
import manFontesLote125 from "../data/question-restorations/manobrabilidade-fontes-lote-125.json";
import manFontesLote126 from "../data/question-restorations/manobrabilidade-fontes-lote-126.json";
import manFontesLote127 from "../data/question-restorations/manobrabilidade-fontes-lote-127.json";
import manFontesLote128 from "../data/question-restorations/manobrabilidade-fontes-lote-128.json";
import manFontesLote129 from "../data/question-restorations/manobrabilidade-fontes-lote-129.json";
import manFontesLote130 from "../data/question-restorations/manobrabilidade-fontes-lote-130.json";
import manFontesLote131 from "../data/question-restorations/manobrabilidade-fontes-lote-131.json";
import manFontesLote132 from "../data/question-restorations/manobrabilidade-fontes-lote-132.json";
import manFontesLote133 from "../data/question-restorations/manobrabilidade-fontes-lote-133.json";
import manFontesLote134 from "../data/question-restorations/manobrabilidade-fontes-lote-134.json";
import manFontesLote135 from "../data/question-restorations/manobrabilidade-fontes-lote-135.json";
import manFontesLote136 from "../data/question-restorations/manobrabilidade-fontes-lote-136.json";
import manFontesLote137 from "../data/question-restorations/manobrabilidade-fontes-lote-137.json";
import manFontesLote138 from "../data/question-restorations/manobrabilidade-fontes-lote-138.json";
import met1 from "../data/question-restorations/meteorologia-oceanografia-01.json";
import met2 from "../data/question-restorations/meteorologia-oceanografia-02.json";
import met3 from "../data/question-restorations/meteorologia-oceanografia-03.json";
import met4 from "../data/question-restorations/meteorologia-oceanografia-04.json";
import met5 from "../data/question-restorations/meteorologia-oceanografia-05.json";
import met6 from "../data/question-restorations/meteorologia-oceanografia-06.json";
import manAuditLote140 from "../data/question-restorations/manobrabilidade-audit-lote-140.json";
import manAuditLote141 from "../data/question-restorations/manobrabilidade-audit-lote-141.json";
import manAuditLote142 from "../data/question-restorations/manobrabilidade-audit-lote-142.json";
import manAuditLote143 from "../data/question-restorations/manobrabilidade-audit-lote-143.json";
import manAuditLote144 from "../data/question-restorations/manobrabilidade-audit-lote-144.json";
import manAuditLote145 from "../data/question-restorations/manobrabilidade-audit-lote-145.json";
import manAuditLote146 from "../data/question-restorations/manobrabilidade-audit-lote-146.json";
import manAuditLote147 from "../data/question-restorations/manobrabilidade-audit-lote-147.json";
import manAuditLote148 from "../data/question-restorations/manobrabilidade-audit-lote-148.json";
import manAuditLote149 from "../data/question-restorations/manobrabilidade-audit-lote-149.json";
import manAuditLote150 from "../data/question-restorations/manobrabilidade-audit-lote-150.json";
import manAuditLote151 from "../data/question-restorations/manobrabilidade-audit-lote-151.json";
import manAuditLote152 from "../data/question-restorations/manobrabilidade-audit-lote-152.json";
import manAuditLote163 from "../data/question-restorations/manobrabilidade-audit-lote-163.json";
import manAuditLote164 from "../data/question-restorations/manobrabilidade-audit-lote-164.json";
import manAuditLote165 from "../data/question-restorations/manobrabilidade-audit-lote-165.json";
import manAuditLote166 from "../data/question-restorations/manobrabilidade-audit-lote-166.json";
import manAuditLote167 from "../data/question-restorations/manobrabilidade-audit-lote-167.json";
import manAuditLote168 from "../data/question-restorations/manobrabilidade-audit-lote-168.json";
import manAuditLote169 from "../data/question-restorations/manobrabilidade-audit-lote-169.json";
import manAuditLote170 from "../data/question-restorations/manobrabilidade-audit-lote-170.json";
import manAuditLote171 from "../data/question-restorations/manobrabilidade-audit-lote-171.json";
import manAuditLote172 from "../data/question-restorations/manobrabilidade-audit-lote-172.json";
import manAuditLote174 from "../data/question-restorations/manobrabilidade-audit-lote-174.json";
import manAuditLote175 from "../data/question-restorations/manobrabilidade-audit-lote-175.json";
import manAuditLote176 from "../data/question-restorations/manobrabilidade-audit-lote-176.json";
import manAuditLote177 from "../data/question-restorations/manobrabilidade-audit-lote-177.json";
import manAuditLote178 from "../data/question-restorations/manobrabilidade-audit-lote-178.json";
import manAuditLote179 from "../data/question-restorations/manobrabilidade-audit-lote-179.json";
import manAuditLote180 from "../data/question-restorations/manobrabilidade-audit-lote-180.json";
import manAuditLote181 from "../data/question-restorations/manobrabilidade-audit-lote-181.json";
import manAuditLote182 from "../data/question-restorations/manobrabilidade-audit-lote-182.json";
import manAuditLote183 from "../data/question-restorations/manobrabilidade-audit-lote-183.json";
import manAuditLote184 from "../data/question-restorations/manobrabilidade-audit-lote-184.json";
import manAuditLote185 from "../data/question-restorations/manobrabilidade-audit-lote-185.json";
import manAuditLote186 from "../data/question-restorations/manobrabilidade-audit-lote-186.json";
import manAuditLote187 from "../data/question-restorations/manobrabilidade-audit-lote-187.json";
import manAuditLote188 from "../data/question-restorations/manobrabilidade-audit-lote-188.json";
import manAuditLote189 from "../data/question-restorations/manobrabilidade-audit-lote-189.json";
import manAuditLote190 from "../data/question-restorations/manobrabilidade-audit-lote-190.json";
import manAuditLote191 from "../data/question-restorations/manobrabilidade-audit-lote-191.json";
import manAuditLote192 from "../data/question-restorations/manobrabilidade-audit-lote-192.json";
import manAuditLote193 from "../data/question-restorations/manobrabilidade-audit-lote-193.json";
import manAuditLote194 from "../data/question-restorations/manobrabilidade-audit-lote-194.json";
import manAuditLote195 from "../data/question-restorations/manobrabilidade-audit-lote-195.json";
import met7 from "../data/question-restorations/meteorologia-oceanografia-07.json";
import nav from "../data/question-restorations/navegacao-aguas-restritas-01.json";
import { reformulateLeakingStem } from "./question-quality.js";
import { questionQualityState, UNSAFE_PROVENANCE } from "./question-quality-policy.js";


const RESTORATIONS = {
  "arte-naval": [arte],
  comunicacoes: [com],
  "conhecimentos-gerais": [cge],
  "legislacao-regulamentacao": [leg1, leg2, leg3, leg4],
  manobrabilidade: [man1, man2, man3, man4, man5, manMsc137Lote1, manMsc137Lote2, manMsc137Lote3, manMsc137Lote4, manMsc137Lote5, manMsc137Lote6, manMsc137Lote7, manMsc137Lote8, manMsc137Lote9, manMsc137Lote10, manMsc137Lote11, manMsc137Lote12, manMsc137Lote13, manMsc137Lote14, manMsc137Lote15, manMsc137Lote16, manMsc137Lote17, manMsc137Lote18, manMsc137Lote19, manMsc137Lote20, manMsc137Lote21, manMsc137Lote22, manMsc137Lote23, manMsc137Lote24, manMsc137Lote25, manMsc137Lote26, manMsc137Lote27, manMsc137Lote28, manMsc137Lote29, manMsc137Lote30, manMsc137Lote31, manMsc137Lote32, manMsc137Lote33, manMsc137Lote34, manMsc137Lote35, manMsc137Lote36, manMsc137Lote37, manMsc137Lote38],
  "meteorologia-oceanografia": [met1, met2, met3, met4, met5, met6, met7],
  "navegacao-aguas-restritas": [nav],
};

const EDITORIAL_OVERRIDES = {
  comunicacoes: comSequential.questions,
  "legislacao-regulamentacao": leg5.questions,
};

const contentEdits = {
  "legislacao-regulamentacao": new Map(leg6.questions.map(q => [String(q.id), q])),
  manobrabilidade: new Map([...manMsc137Lote39.questions, ...manMsc137Lote40.questions, ...manMsc137Lote41.questions, ...manMsc137Lote42.questions, ...manMsc137Lote43.questions, ...manMsc137Lote44.questions, ...manMsc137Lote45.questions, ...manMsc137Lote46.questions, ...manMsc137Lote47.questions, ...manMsc137Lote48.questions, ...manMsc137Lote49.questions, ...manMsc137Lote50.questions, ...manCrenshawLote51.questions, ...manMsc1053Lote52.questions, ...manBertramLote53.questions, ...manLarssonLote54.questions, ...manBertramLote55.questions, ...manCrenshawLote56.questions, ...manMsc1053Lote57.questions, ...manBertramLote58.questions, ...manLarssonLote59.questions, ...manBertramLote60.questions, ...manCrenshawLote61.questions, ...manMsc1053Lote62.questions, ...manFontesLote63.questions, ...manFontesLote64.questions, ...manFontesLote65.questions, ...manFontesLote66.questions, ...manFontesLote67.questions, ...manFontesLote68.questions, ...manFontesLote69.questions, ...manFontesLote70.questions, ...manFontesLote71.questions, ...manFontesLote72.questions, ...manFontesLote73.questions, ...manFontesLote74.questions, ...manFontesLote75.questions, ...manFontesLote76.questions, ...manFontesLote77.questions, ...manFontesLote78.questions, ...manFontesLote79.questions, ...manFontesLote80.questions, ...manFontesLote81.questions, ...manFontesLote82.questions, ...manFontesLote83.questions, ...manFontesLote84.questions, ...manFontesLote85.questions, ...manFontesLote86.questions, ...manFontesLote87.questions, ...manFontesLote88.questions, ...manFontesLote89.questions, ...manFontesLote90.questions].map(q => [String(q.id), q])),
};

const auditedContentEdits = {
  manobrabilidade: new Map([...manFontesLote91.questions, ...manFontesLote92.questions, ...manFontesLote93.questions, ...manFontesLote94.questions, ...manFontesLote95.questions, ...manFontesLote96.questions, ...manFontesLote97.questions, ...manFontesLote98.questions, ...manFontesLote99.questions, ...manFontesLote100.questions, ...manFontesLote101.questions, ...manFontesLote102.questions, ...manFontesLote103.questions, ...manFontesLote104.questions, ...manFontesLote105.questions, ...manFontesLote106.questions, ...manFontesLote107.questions, ...manFontesLote108.questions, ...manFontesLote109.questions, ...manFontesLote110.questions, ...manFontesLote111.questions, ...manFontesLote112.questions, ...manFontesLote113.questions, ...manFontesLote114.questions, ...manFontesLote115.questions, ...manFontesLote116.questions, ...manFontesLote117.questions, ...manFontesLote118.questions, ...manFontesLote119.questions, ...manFontesLote120.questions, ...manFontesLote121.questions, ...manFontesLote122.questions, ...manFontesLote123.questions, ...manFontesLote124.questions, ...manFontesLote125.questions, ...manFontesLote126.questions, ...manFontesLote127.questions, ...manFontesLote128.questions, ...manFontesLote129.questions, ...manFontesLote130.questions, ...manFontesLote131.questions, ...manFontesLote132.questions, ...manFontesLote133.questions, ...manFontesLote134.questions, ...manFontesLote135.questions, ...manFontesLote136.questions, ...manFontesLote137.questions, ...manFontesLote138.questions, ...manAuditLote140.questions, ...manAuditLote141.questions, ...manAuditLote142.questions, ...manAuditLote143.questions, ...manAuditLote144.questions, ...manAuditLote145.questions, ...manAuditLote146.questions, ...manAuditLote147.questions, ...manAuditLote148.questions, ...manAuditLote149.questions, ...manAuditLote150.questions, ...manAuditLote151.questions, ...manAuditLote152.questions, ...manAuditLote163.questions, ...manAuditLote164.questions, ...manAuditLote165.questions, ...manAuditLote166.questions, ...manAuditLote167.questions, ...manAuditLote168.questions, ...manAuditLote169.questions, ...manAuditLote170.questions, ...manAuditLote171.questions, ...manAuditLote172.questions, ...manAuditLote174.questions, ...manAuditLote175.questions, ...manAuditLote176.questions, ...manAuditLote177.questions, ...manAuditLote178.questions, ...manAuditLote179.questions, ...manAuditLote180.questions, ...manAuditLote181.questions, ...manAuditLote182.questions, ...manAuditLote183.questions, ...manAuditLote184.questions, ...manAuditLote185.questions, ...manAuditLote186.questions, ...manAuditLote187.questions, ...manAuditLote188.questions, ...manAuditLote189.questions, ...manAuditLote190.questions, ...manAuditLote191.questions, ...manAuditLote192.questions, ...manAuditLote193.questions, ...manAuditLote194.questions, ...manAuditLote195.questions].map(q => [String(q.id), q])),
};

// Preserve the runtime activity/quarantine state of the canonical question.
// A content correction is not an implicit authorization to reactivate an item.
const PRESERVE_QUARANTINE_AFTER_STEM_REPAIR = new Set([
  "manobrabilidade::MAN-3900",
  "manobrabilidade::MAN-3903",
  "manobrabilidade::MAN-3906",
  "manobrabilidade::MAN-3909",
  "manobrabilidade::MAN-3912",
]);

function preserveCanonicalQualityState(original, candidate, subject) {
  const state = questionQualityState(original);
  if (state.active) return candidate;
  // A quoted source title can trigger a temporary stem heuristic before the
  // reviewed complete-stem restoration runs. Do not freeze that transient flag
  // into active:false/status=quarantined when the reviewed stem itself passes.
  // Explicitly retained quarantine decisions remain authoritative by ID.
  const key = subject ? `${subject}::${String(original?.id || candidate?.id || "")}` : "";
  if (state.reason === "stem-quotes-source-answer"
      && subject
      && !PRESERVE_QUARANTINE_AFTER_STEM_REPAIR.has(key)) {
    const reviewed = restoreCompleteNotebookStem(subject, candidate);
    if (questionQualityState(reviewed).active) return candidate;
  }
  const originalStatus = String(original?.status || "").toLowerCase();
  const status = ["quarantined", "inactive", "deactivated"].includes(originalStatus)
    ? original.status
    : "quarantined";
  const originalMethod = String(original?.provenance?.quality_quarantine_method || original?.provenance?.method || "");
  const quarantineMethod = String(original?.provenance?.quality_quarantine_method
    || (UNSAFE_PROVENANCE.has(originalMethod) ? originalMethod : `quality-policy:${state.reason || "inactive"}`));
  return {
    ...candidate,
    active: false,
    status,
    provenance: {
      ...candidate.provenance,
      quality_quarantine_method: quarantineMethod,
      quality_quarantine_reason: state.reason || "canonical-quality-policy",
    },
  };
}

// Apply editorial corrections to the assembled cadernos, including extensions.
export function applyContentEditorialRestoration(subject, question) {
  const auditedEdit = auditedContentEdits[subject]?.get(String(question.id));
  if (auditedEdit) {
    const originalMethod = String(question.provenance?.quality_quarantine_method || question.provenance?.method || "");
    const preserveLegacyQuarantine = UNSAFE_PROVENANCE.has(originalMethod);
    const candidate = {
      ...question,
      ...auditedEdit,
      source: { ...question.source, ...auditedEdit.source },
      provenance: {
        ...question.provenance,
        ...auditedEdit.provenance,
        method: preserveLegacyQuarantine ? String(question.provenance?.method || originalMethod) : "individual-source-audit",
        audit_method: "individual-source-audit",
        ...(preserveLegacyQuarantine ? { quality_quarantine_method: originalMethod } : {}),
      },
    };
    return preserveCanonicalQualityState(question, candidate, subject);
  }
  const edit = contentEdits[subject]?.get(String(question.id));
  if (!edit) return question;
  if (subject === "manobrabilidade") {
    return preserveCanonicalQualityState(question, edit, subject);
  }
  const candidate = {
    ...question, ...edit,
    source: { ...question.source, ...edit.source },
    tracking: question.tracking ? {
      ...question.tracking,
      topic: { ...question.tracking.topic, title: edit.topic },
    } : question.tracking,
    provenance: { ...question.provenance, ...edit.provenance },
  };
  return preserveCanonicalQualityState(question, candidate, subject);
}

export function applyQuestionRestorations(subject, bank) {
  const packs = RESTORATIONS[subject] || [];
  const edits = EDITORIAL_OVERRIDES[subject] || [];
  if (!packs.length && !edits.length) return bank;
  const replacements = new Map(packs.flatMap((pack) => pack.questions || []).map((q) => [String(q.id), q]));
  const overrides = new Map(edits.map((q) => [String(q.id), q]));
  return {
    ...bank,
    questions: (bank.questions || []).map((q) => {
      const replacement = replacements.get(String(q.id)) || q;
      const restored = preserveCanonicalQualityState(q, replacement, subject);
      const edit = overrides.get(String(q.id));
      const candidate = edit ? {
        ...restored,
        ...edit,
        source: { ...restored.source, ...edit.source },
        provenance: { ...restored.provenance, ...edit.provenance },
      } : restored;
      return reformulateLeakingStem(preserveCanonicalQualityState(q, candidate, subject));
    }),
  };
}

export function restorationCount(subject) {
  return (RESTORATIONS[subject] || []).reduce((sum, pack) => sum + (pack.questions || []).length, 0);
}
