# PSCPP_Auditoria_Banco_a_Banco — Execução 33 — Manobrabilidade — 2026-12-26

## Reconciliação da versão
- main atual confirmada pela referência GitHub `refs/heads/main`: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- PR de trabalho #432, branch `audit/manobrabilidade-1741-1743-fontes-20261224`, base main. PRs concorrentes ainda abertos: #430, #419, #431, #428, #429, #426, #427, #425, #424, #422, #423, #402 e outros listados na busca GitHub desta execução.
- Último checkpoint da automação conferido: execução 32, HEAD documental `bf6da5981805464243dbef9bdb2cb6ca3073cd00`. Preview desse checkpoint foi reconsultado na Vercel e está READY; continua sendo Preview, não produção.
- A busca de Library por `PSCPP_Auditoria_Banco_a_Banco` não retornou checkpoint com esse prefixo. A listagem recursiva também não identificou checkpoint correspondente. Relatórios/checkpoints alternativos de blocos históricos não substituem o prefixo exigido.

## Questão corrigida nesta execução
| ID | Defeito comprovado | Correção concreta | Fonte primária e localizador | Gabarito |
|---|---|---|---|---|
| MAN-1768 | Enunciado e alternativas eram molde genérico com cenário artificial; referência abrangia §§1,2,4,6,7,10 sem localizar o fundamento; justificativa apenas repetia a definição e não distinguia torque de empuxo/potência. | Enunciado refeito para avaliar o significado de dQ na teoria dos elementos de pá; cinco alternativas mutuamente distinguíveis; justificativa explica o momento da componente tangencial com braço radial e integração de dQ/dr para obter Q. ID, módulo, topic_code e gabarito original C preservados. | Lewis (ed.), *Principles of Naval Architecture*, Vol. II, 2nd Revision (1988), Chapter VI §2.5, impressas pp.135 e 139–140 / PDF pp.144 e 148–149. Arquivo da Biblioteca `Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf`; páginas e figuras inspecionadas. | C mantido; resposta única sustentada pela passagem e equações de blade-element. |

## Distinção de MAN-1767
MAN-1767 permanece aplicação numérica do princípio de impulso/momentum (§§2.1 e 2.3, pp.131–132); MAN-1768 avalia o momento tangencial das forças elementares e sua integração (§2.5). Não são tarefas equivalentes.

## Implementação
- Novo override: `data/question-restorations/manobrabilidade-auditoria-man1768.json`.
- Loader/serving: `lib/question-restorations.js`, import e inclusão de MAN-1768 no mapa de edições auditadas.
- Teste: `scripts/test-manobrabilidade-1741-1743.mjs`, asserções para ID, gabarito, cinco opções distintas, fonte, taxonomia e distinção de MAN-1767.
- Workflow: `.github/workflows/manobrabilidade-1741-1743.yml`, filtros de pull_request e push atualizados.
- Banco canônico não alterado; nenhum dado de aluno, histórico, atividade, quarentena, banco separado do Simulado PSCPP ou Neon alterado.
- Commits: override `83c8780643f6eaf6ea145a45f7b5d5bca62d63ed`; loader `5b48664ed62e04cdac732aced2f776651fd342e7`; teste `26e21f9677d55505851fd750b5abafb9302a316c`; workflow `263a8cdbaafc78674f5ac803af2e3009d79710c2`.

## Validação
- Teste Node e build para o novo HEAD ainda precisam de execução/resultado Actions nesta captura; não declarar gate aprovado.
- A falha CI preexistente ANV-0006 e a falha integral de taxonomia Arte Naval continuam dependências separadas; não foram corrigidas neste lote.
- A reconciliação de conflitos entre PRs concorrentes, principalmente imports/lista do loader, é obrigatória antes de integração.

## Vercel
- Deployment `dpl_C42pLNKr52aDu4FPcfxcGzBcesMW`, SHA `bf6da5981805464243dbef9bdb2cb6ca3073cd00`: READY em Preview.
- Production `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`: READY somente para main `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Nenhuma correção do PR #432 foi publicada em produção até a última consulta.

## Próximo lote
1. Consultar Actions para o novo HEAD após MAN-1768 e confirmar gate dedicado (npm ci, teste Node, npm run build).
2. Aguardar Preview do novo HEAD até READY.
3. Reconciliar PRs concorrentes e verificar conflitos de loader/IDs antes de qualquer merge.
4. Continuar Manobrabilidade com MAN-1769; não avançar para Navegação em Águas Restritas antes de concluir/publicar Manobrabilidade.
5. Manter pendências históricas MAN-1759 (cópia primária autorizada) e inspeção visual de MAN-1744 explícitas.


## Addendum de validação — 2026-12-26
- O primeiro gate dedicado do commit `263a8cdb` falhou no teste Node: o novo registro estava no loader, mas o harness ainda não havia incluído o pack MAN-1768 no vetor `allPackQuestions` e em `expected`. Erro observado: `Cannot read properties of undefined (reading 'correct_answer')` na asserção de MAN-1768. `npm ci` passou; build foi pulado em razão da falha no teste.
- Corrigido no commit `5f9d13259151d5e2cd0e25434c5c19d5000f7bc1`: o teste agora carrega `pack1768`, inclui o ID em `expected` e no conjunto de overrides, e mantém as asserções de serving/filtros.
- O novo run deve ser consultado; até esta atualização não há resultado de teste/build aprovado para o commit de correção. Não declarar gate aprovado.
