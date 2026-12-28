# PSCPP — Checkpoint cumulativo — Execução 73

Data: 2026-12-28 (America/Sao_Paulo)
Banco ativo: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp
PR principal: #432 — OPEN, DRAFT, mergeable; head `7e6fd12cb50ded9ca43879f9aac886f8f0913d74`; base `main` em `ed166b3cab90597c527b286c8fe526d873f1260d`.

## Reconciliação
- `main` continua em `ed166b3cab90597c527b286c8fe526d873f1260d` (base SHA reportado pelo PR #432).
- Banco canônico `data/questions/manobrabilidade.json`: blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros conforme metadados `validation.total` do JSON consultado.
- Catálogo: `data/study/bibliography.js`.
- Loader editorial: `lib/question-restorations.js`; serving: `lib/question-banks-source.js`.
- PR #432 lista override específico `data/question-restorations/manobrabilidade-auditoria-man1755.json`; loader no head inclui esse pack.
- PRs concorrentes abertos consultados: #431 (MAN-1697/1698), #433 (MAN-1664/1667), #434 (MAN-3916), #435 (MAN-3920), além de #432. Todos devem ser reconciliados por diff antes de merge. Não houve merge.

## Lote individual desta execução: MAN-1755
- ID: `MAN-1755`.
- Override no head do PR #432: blob SHA `9b403135f62eb198fa16a756e760f724aee22880`.
- Enunciado: identificar as três curvas de giro representadas no modelo de wheelhouse poster do Apêndice 2 da IMO A.601(15).
- Gabarito: E.
- Alternativas: A–E, cinco opções distintas.
- Fonte primária aberta diretamente: IMO Resolution A.601(15), adotada 19/11/1987, emitida 04/01/1988; Annex, Appendix 2 — Wheelhouse poster, painel “Turning circles at max. rudder angle”, página impressa 6 / PDF página 7.
- Verificação textual e visual: PDF oficial aberto e imagem da página PDF índice 6 inspecionada. A prancha mostra exatamente três diagramas: Loaded / Deep water (Estimated/Trial); Loaded / Shallow water (Estimated/Approximate); Ballast / Deep water (Estimated/Trial). Não mostra curva de ballast em shallow water nesse conjunto. Portanto E é a única alternativa correspondente.
- Ressalva do documento também aparece no rodapé: desempenho pode diferir por condições ambientais, casco e carregamento.
- Taxonomia e tracking do override apontam `bibliography_id=a601`, `chapter_id=a601::s1`, módulo 6; localizador específico presente.
- Resultado: revisão individual de MAN-1755 concluída para o escopo cotejado; nenhuma correção necessária nesta execução. Isso não equivale à aprovação integral do banco.
- Fonte oficial: https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.601(15).pdf

## Testes / gates
No commit `7e6fd12...`, os workflows recuperados via GitHub Actions: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; MAN-1780 individual SUCCESS; MAN-1777–1780 SUCCESS; MAN-1787 SUCCESS; demais gates individuais listados no run SUCCESS. `PSCPP Integral Bank Audit` FAILURE na etapa Taxonomy validation. `CI` FAILURE na etapa “Complete assertion stems and shared component regression”. Os logs/jobs indicam falhas distintas; não declarar todos os gates verdes. Run integral `52258749241`; run CI `52258749133`; run MAN-1777–1780 `52258749200`.

## Vercel
- Preview do SHA `7e6fd12...`: deployment `dpl_9F1ukv28iwgQm1M5rrGT64vYNEf2`, estado READY.
- Production confirmado por leitura: `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`, target production, READY, SHA `ed166b3cab90597c527b286c8fe526d873f1260d`. Portanto as correções do PR #432 ainda não estão em produção.

## Biblioteca
A listagem de `/PSCPP_Auditoria/Checkpoints` e a busca pelo prefixo exato `PSCPP_Auditoria_Banco_a_Banco` não localizaram checkpoint com esse prefixo; os documentos de execução 70–72 estão preservados no GitHub/arquivos da conversa, não na listagem da Biblioteca. Esta execução cria checkpoint novo com o prefixo exigido.

## Próximo lote
Continuar Manobrabilidade. Prioridade: MAN-1759 — confirmar ou manter explícita a dependência de cópia primária autorizada de Larsson & Raven (2010), Chapter 5 §5.5, Eq. 5.31. Os arquivos de banco/compilação localizados na Biblioteca fornecem referências amplas (Chapters 1–8), mas não substituem a página primária da edição citada. Depois, MAN-1744 (figuras/equações) e MAN-1781 (fonte §17.9), sem reabrir MAN-1755 já cotejada.

## Integridade e proteção
Nenhum dado de usuário, histórico, status/active, questão em quarentena, Neon ou banco separado do Simulado PSCPP foi alterado. Nenhum merge ou deploy de Production realizado. O PR permanece draft. Não houve aprovação integral de Manobrabilidade.
