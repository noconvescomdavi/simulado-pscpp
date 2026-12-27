# PSCPP_Auditoria_Banco_a_Banco — execução 50
Data: 2026-12-26
Banco ativo: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação
- Main/base PR #432: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob SHA 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- PR #432 OPEN/DRAFT/mergeable; branch audit/manobrabilidade-1741-1743-fontes-20261224; HEAD documental de início de execução de915b6bd7abfd3a355331f05ed2720285529090 (231 commits, 68 arquivos, +5.788/-3).
- Comparação 2af48973439de6870c0b89b311d39a820d065459...de915b6bd7abfd3a355331f05ed2720285529090: 1 commit à frente, 0 atrás; somente checkpoint 49 adicionado. Código validado permanece em 2af48973439de6870c0b89b311d39a820d065459.
- Serving e catálogo conferidos em lib/question-restorations.js, lib/question-banks-source.js e data/study/bibliography.js. Banco canônico preservado.

## Revisão individual — MAN-1770 e duplicidades
Nenhuma nova correção de conteúdo nesta execução. Override existente MAN-1770 revalidado contra Lewis, Principles of Naval Architecture, Volume II, Second Revision (1988), Chapter VI §3, impressa pp.144–145 / PDF Biblioteca pp.153–154. A página PDF 153 foi inspecionada visualmente e sustenta o uso da escala J = VA/(nD); a página PDF 154 apresenta curvas de ensaio em água aberta e J. A §4.1 distingue VA da velocidade do navio V por efeito da esteira.
- Override: data/question-restorations/manobrabilidade-auditoria-man1770.json; blob a84ccda6725c6b3b26a2086d134e5ebff3152751.
- Aplicação numérica: VA=6,0 m/s; D=2,0 m; n=3,0 rev/s; J=1,0; gabarito E preservado. Cinco alternativas distintas; E é a única que aplica J=VA/(nD) corretamente.
- A main tem 49 registros na família Razão de avanço; 47 usam o mesmo template genérico. MAN-1770 é um deles no canônico, mas o override o converte em questão numérica. Restam 46 IDs genéricos sem correção individual: MAN-1014, MAN-1068, MAN-1122, MAN-1176, MAN-1230, MAN-1284, MAN-1338, MAN-1392, MAN-1446, MAN-1500, MAN-1554, MAN-1608, MAN-1662, MAN-1716, MAN-1824, MAN-1878, MAN-1932, MAN-1986, MAN-2040, MAN-2094, MAN-2148, MAN-2202, MAN-2256, MAN-2310, MAN-2364, MAN-2418, MAN-2472, MAN-2526, MAN-2580, MAN-2634, MAN-2688, MAN-2742, MAN-2796, MAN-2850, MAN-2904, MAN-2958, MAN-3012, MAN-3066, MAN-3120, MAN-3174, MAN-3228, MAN-3282, MAN-3336, MAN-3390, MAN-3444, MAN-3498.
- Exemplos comparados: MAN-1014, 2310, 2094, 2742, 2850, 1338, 2526, 1122, 1446, 1608, 1662, 1878, 1986 e 2418 repetem o mesmo enunciado-base, definição, distratores e justificativa, variando contexto e letra. Achado comprova duplicação editorial/template; não autoriza excluir IDs ou mudar estados. MAN-312 tem formulação e fonte distintas e precisa de cotejo individual.

## Correções anteriores revalidadas (não contabilizadas novamente)
| ID | Correção já registrada | Fonte/localizador | Gabarito |
|---|---|---|---|
| MAN-1744 | Definição de squat reescrita como sinkage + trim bow-up, com ressalva de trim negativo em algumas condições; Fig. 120 inspecionada. | Lewis PNA Vol. III, Ch. IX §13.5, p.290 / PDF 299. | D |
| MAN-1754 | Pilot card, wheelhouse poster e manoeuvring booklet diferenciados; override servido B; canônico D preservado. | IMO A.601(15), Annex §§1.2 e 3.1–3.3. | B |
| MAN-1759 | Wave-making resistance definida como resultante longitudinal das forças de pressão, não energia das ondas. | Larsson & Raven (2010), Ch.5 §5.5, p.31 / Library PDF p.50, Eq.5.31. | D |
| MAN-1775 | Eficiência quase-propulsiva como produto de eficiência do casco, rotativa relativa e água aberta; taxonomia alinhada. | Lewis PNA Vol. II, Ch.VI §§4.6–4.7, p.153 / PDF 162, Eq.39. | E |
| MAN-1776 | Finalidade hidrodinâmica de propulsores contra-rotativos; recuperação de energia rotacional e contrapartida mecânica. | Lewis PNA Vol. II, Ch.VI §10.7, p.233 / PDF 242–243. | A |

## Testes e baseline
- Gate Manobrabilidade MAN-1741–1776, run 52026125364, SHA 2af48973439de6870c0b89b311d39a820d065459: SUCCESS; npm ci, teste Node de serving/filtros e npm run build SUCCESS.
- Full Question Bank Audit: SUCCESS; Audit Main Question Banks: SUCCESS no HEAD documental de915b6.
- CI: FAILURE em ANV-0006 no passo Complete assertion stems and shared component regression. Hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f vs esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454.
- Baseline main confirmado: run 51626842121, job 159576126812, falhou no mesmo passo e com os mesmos hashes em 2026-12-24. Esta falha é preexistente, não regressão deste PR.
- PSCPP Integral Bank Audit: FAILURE em Taxonomy validation, com problemas ANV/Arte Naval. Não foi obtido run push equivalente da main para baseline dessa auditoria; não atribuir regressão nem declarar aprovação integral.
- Teste dedicado cobre MAN-1744, 1754, 1759, 1770, 1775 e 1776, serving, filtros, catálogo e estados; não substitui revisão semântica dos 46 itens genéricos.

## PRs e integração
- PR #432 permanece OPEN/DRAFT/mergeable, não mesclado. PRs concorrentes abertos incluem #430, #419, #428, #431, #429, #426, #427, #425, #424, #422, #423, #402, #420, #421, #415, #413, #412, #417, #414, #411, #408, #407, #410, #406, #404 e #399.
- PR #432 tem 68 arquivos e histórico amplo; alterações sobrepostas em loader, workflow e packs precisam ser reconciliadas antes de integrar.
- O corpo do PR ainda registra escopo MAN-1741–1760 e dependência antiga de cópia de terceiro para MAN-1759; comentários recentes registram as correções/confirmacões posteriores. Atualizar a descrição após reconciliar escopos.
- Nenhum merge executado.

## Vercel
- Preview SHA exato de915b6bd7abfd3a355331f05ed2720285529090 READY, deployment dpl_DdThX7wRaW1TaZbVD2eGfWbhaUQY.
- Production READY apenas para main ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc; não contém correções do PR.
- Sem promoção ou deploy de produção das correções.

## Biblioteca
- Busca semântica e listagem recursiva foram realizadas para PSCPP_Auditoria_Banco_a_Banco; nenhum arquivo com esse prefixo foi encontrado. Checkpoints antigos de outros projetos não substituem o solicitado.
- Este checkpoint está gravado no GitHub; upload à Biblioteca ainda precisa ser confirmado.

## Próximo lote
Permanecer em Manobrabilidade. Revisar individualmente MAN-1014, MAN-1068 e MAN-1122, cotejando enunciado, alternativas, gabarito e justificativa com Lewis PNA Vol. II Chapter VI §3 e a bibliografia oficial vigente. Reescrever somente defeitos comprovados, preservando IDs, gabaritos corretos e estados. Continuar os outros 43 IDs genéricos em execuções posteriores. Não iniciar NAR antes de concluir e publicar Manobrabilidade; depois seguir NAR, Legislação e Regulamentação, Meteorologia e Oceanografia, Comunicações, Conhecimentos Gerais e, por último, Arte Naval residual.

Nenhuma alteração em dados de alunos, histórico, estados active/quarantined, Neon, banco separado do Simulado PSCPP ou banco canônico.
