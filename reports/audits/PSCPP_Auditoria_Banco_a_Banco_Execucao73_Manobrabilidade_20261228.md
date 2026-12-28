# PSCPP — Checkpoint cumulativo — Execução 73

Data: 2026-12-28 (America/Sao_Paulo)
Banco ativo: Manobrabilidade
PR principal: #432 — OPEN/DRAFT; base main `ed166b3cab90597c527b286c8fe526d873f1260d`.
Checkpoint commit inicial `92e37761895a01fedbb1a070baf3690c97be3bd3`; esta revisão do checkpoint corrige o registro de delta editorial após comparação direta com o canônico.

## Reconciliação
- Main/base do PR #432: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico `data/questions/manobrabilidade.json`: blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros (validation.total).
- Catálogo `data/study/bibliography.js`; loader `lib/question-restorations.js`; serving `lib/question-banks-source.js`.
- Override `data/question-restorations/manobrabilidade-auditoria-man1755.json`, blob SHA `9b403135f62eb198fa16a756e760f724aee22880`, está conectado no loader da branch.
- PRs abertos consultados: #432, #431, #433, #434, #435. Reconciliar diffs/branches antes de merge; nenhum merge nesta execução.

## Lote individual: MAN-1755 — correção editorial servida confirmada
Comparação direta do registro canônico da main com o override servido:
- Canônico anterior: enunciado genérico sobre “causas de aumento de esforço propulsivo / condições de carregamento”; gabarito E; fonte MSC.1/Circ.1228, Sections 1, 3 and 4.2. Esse texto não formulava uma questão específica sobre o wheelhouse poster.
- Override: enunciado específico para identificar o conjunto de curvas do Apêndice 2 da IMO A.601(15); cinco alternativas A–E; gabarito E; justificativa descreve as três condições exibidas.
- Portanto, delta editorial efetivo: enunciado, alternativas, explicação, obra e localizador foram reconstruídos no override; ID MAN-1755 e gabarito E preservados. O banco canônico não foi alterado.
- Fonte primária aberta diretamente: IMO Resolution A.601(15), adotada 19/11/1987, emitida 04/01/1988; Annex, Appendix 2 — Wheelhouse poster, painel “Turning circles at max. rudder angle”, página impressa 6 / PDF p.7.
- PDF textual e imagem da página PDF índice 6 inspecionados. A prancha contém três curvas: Loaded / Deep water (Estimated/Trial); Loaded / Shallow water (Estimated/Approximate); Ballast / Deep water (Estimated/Trial). Não mostra curva Ballast / Shallow water nesse conjunto. Alternativa E é a única correspondência.
- Ressalva do rodapé: desempenho pode diferir por condições ambientais, casco e carregamento.
- Taxonomia/tracking: `bibliography_id=a601`, `chapter_id=a601::s1`, módulo 6, tópico específico “Curvas de giro no wheelhouse poster”.
- Resultado: correção editorial no override tecnicamente sustentada pela fonte oficial; não houve alteração nesta execução porque o override já contém a correção. Revisão individual de MAN-1755 concluída para o cotejo acima; isso não aprova o banco inteiro.
- Fonte: https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.601(15).pdf

## Testes / gates
No SHA de código anterior `7e6fd12cb50ded9ca43879f9aac886f8f0913d74`: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; MAN-1780 individual SUCCESS; MAN-1777–1780 SUCCESS; MAN-1787 SUCCESS; demais gates individuais listados no run SUCCESS. PSCPP Integral Bank Audit FAILURE na etapa Taxonomy validation (run `52258749241`). CI FAILURE em “Complete assertion stems and shared component regression” (run `52258749133`). O workflow MAN-1777–1780 (run `52258749200`) SUCCESS.
- O commit documental `92e37761895a01fedbb1a070baf3690c97be3bd3` disparou nova série de workflows; na consulta estavam QUEUED. Não confundir os gates verdes do SHA anterior com os novos gates.
- Não houve aprovação global: CI e auditoria integral têm falhas distintas.

## Vercel
- Preview do SHA anterior `7e6fd12...`: deployment `dpl_9F1ukv28iwgQm1M5rrGT64vYNEf2`, READY.
- Novo commit documental `92e3776...`: Preview `dpl_6cWjwsPxbjLdCTSZtBxY1a8KtVeB`, BUILDING na última consulta.
- Production: deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`, target production, READY, SHA `ed166b3cab90597c527b286c8fe526d873f1260d`. Correções do PR #432 não publicadas em Production.

## Biblioteca
Listagem de `/PSCPP_Auditoria/Checkpoints` e busca pelo prefixo exato não localizaram checkpoint anterior `PSCPP_Auditoria_Banco_a_Banco`. Upload deste checkpoint foi tentado e falhou com `library_storage_limit_exceeded`; arquivo continua versionado no GitHub e disponível como artefato local.

## Próximo lote
Continuar exclusivamente Manobrabilidade. Prioridade MAN-1759: confirmar/obter cópia primária autorizada de Larsson & Raven (2010), Chapter 5 §5.5, Eq. 5.31. Materiais compilados encontrados na Biblioteca trazem referências amplas a Chapters 1–8, mas não substituem a página primária da edição citada. Depois: MAN-1744 (figuras/equações) e MAN-1781 (fonte §17.9). Não reabrir MAN-1755 sem nova evidência.

## Proteção
Nenhum dado de usuário, histórico, active/status, quarentena, Neon ou banco separado do Simulado PSCPP foi alterado. Nenhum merge nem deploy Production realizado. PR #432 permanece draft. Manobrabilidade não está concluída.
