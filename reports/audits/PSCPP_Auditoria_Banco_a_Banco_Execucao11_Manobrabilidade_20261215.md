# PSCPP — Auditoria banco a banco — execução 11

**Banco:** Manobrabilidade  
**Data:** 15/12/2026  
**Repositório:** `noconvescomdavi/simulado-pscpp`  
**PR:** [#422](https://github.com/noconvescomdavi/simulado-pscpp/pull/422)  
**Branch:** `audit/manobrabilidade-1634-1643`  
**Main/base SHA:** `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`  
**Banco canônico:** `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.

## Reconciliação e fontes

O PR #422 permanece OPEN, não merged, base `main` no SHA acima. O loader canônico em main é `lib/question-restorations.js`; nele são definidos os packs/restaurações efetivos e o serving passa por `lib/question-banks-source.js`, com filtros em `lib/question-filters.js`. O catálogo está em `data/study/bibliography.js`. A main consultada não contém os packs de auditoria mais recentes; estes existem na branch do PR.

O checkpoint/PR registra o cotejo de MAN-1664 e MAN-1665 com Lewis, *Principles of Naval Architecture*, Volume II, Second Revision / third edition, primeira impressão novembro de 1988: §10.6, pp. impressas 230–231 (PDF 239–240); §4.2, pp. 154–155 e §5.3, pp. 158–161 (PDF 163–164 e 167–170). O arquivo da Biblioteca/Google Drive identificado no checkpoint tem ID `12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA`. Esta execução não repetiu o cotejo do conteúdo do livro; concentrou-se em diagnosticar o teste que bloqueava o lote.

## Resultado do lote 176

IDs de conteúdo incluídos no pack `data/question-restorations/manobrabilidade-audit-lote-176.json`:

| ID | Gabarito | Estado desta execução |
|---|---:|---|
| MAN-1664 | D | Correção editorial e fonte constam do pack; sem nova alteração de conteúdo nesta execução. |
| MAN-1665 | E | Stem foi ajustado no commit `67eeb754` para reduzir sobreposição lexical com a alternativa; sem nova alteração de conteúdo nesta execução. |

O workflow `Manobrabilidade Audit Lote 176`, run `49464858105`, falhou na asserção de edição bibliográfica em `scripts/test-manobrabilidade-audit-lote-140.mjs:241`. O pack 176 usa para MAN-1664/MAN-1665 a forma bibliográfica detalhada `Second Revision / third edition, first printing November 1988`, enquanto o teste exigia literalmente `Second Revision, 1988`. A falha é do contrato de teste, não evidência de gabarito incorreto.

## Correção implementada nesta execução

Commit `79df1a6b98a71e522492349e10351b6769aa250b` altera somente o teste cumulativo: para MAN-1664 e MAN-1665 exige a forma detalhada de edição declarada pelo pack; para os demais itens PNA II mantém a expectativa histórica `Second Revision, 1988`. Nenhuma questão, gabarito, justificativa, estado de atividade ou dado de aluno foi alterado neste commit.

## Testes e deploy

No SHA `67eeb754c43b06348103b1ee06225d5755a0aab0`:
- Manobrabilidade Lote 176: FAILURE, causa acima.
- Full Question Bank Audit: SUCCESS.
- Audit Main Question Banks: SUCCESS.
- PIANC 121 CGE Quarantine: SUCCESS.
- Manobrabilidade Lotes 171, 172, 174 e 175: FAILURE nesta execução agregada.
- CI: FAILURE em `arte-naval/ANV-0003` (`Inactive or missing corrected question`); fora do diff de Manobrabilidade.
- PSCPP Integral Bank Audit: FAILURE; gate global permanece bloqueado por Arte Naval.

Após o commit `79df1a6`, novos workflows estão em execução: Lote 176 run `49471876326`, CI `49471876273`, Lote 172 `49471876329`, Audit Main `49471876380`, Lote 171 `49471876316`, Integral Audit `49471876319` (queued), Full Audit `49471876353`, PIANC `49471876338`, Lote 175 `49471876235` e Lote 174 `49471876271`. Não foram recolhidos resultados finais destes novos runs nesta execução.

Vercel Preview do SHA `67eeb754...` está READY no deployment `dpl_B2yPfCuFtxwvRWrdomgSkKerEBSa`, mas não representa o novo HEAD `79df1a6...`. Preview para `79df1a6...` foi observado BUILDING no deployment `dpl_75MXqY4ui89qSS6FfUh1zokXtsRM`. Produção continua READY somente para a main anterior `b3db0c3...`; nenhuma correção deste PR foi publicada em produção.

## Pendências e próximo lote

1. Recolher os resultados dos novos workflows, sobretudo lote 176 e CI/Integral Audit.
2. Se o lote 176 passar, prosseguir para MAN-1667 e MAN-1668 com cotejo individual, sem antecipar aprovação.
3. Resolver dependências/duplicidades MAN-1674, MAN-1679 e MAN-1681.
4. Reconciliar PRs concorrentes #404, #411, #417 e #419 antes de merge.
5. Não iniciar Navegação em Águas Restritas até concluir Manobrabilidade.

## Integridade

Banco canônico preservado; banco separado do Simulado PSCPP preservado; nenhum dado/histórico de aluno, estado de atividade ou registro Neon alterado; nenhuma questão em quarentena reativada; nenhum merge realizado.