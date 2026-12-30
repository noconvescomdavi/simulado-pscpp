# PSCPP_Auditoria_Banco_a_Banco — Execução 71 — Manobrabilidade
Data: 2026-12-28 (America/Sao_Paulo)

## Reconciliação de versão e continuidade
- Main consultada: `ed166b3cab90597c527b286c8fe526d873f1260d` (commit de 2026-12-24 16:40:16Z; branch protegida).
- PR de trabalho: #432, branch `audit/manobrabilidade-1741-1743-fontes-20261224`, HEAD consultado: `8e410c7163bcc42d9bed9ec57e9506f9e1d77824`; base SHA: main acima; OPEN/DRAFT, mergeable=true, 121 arquivos, +10.471/-4.
- Banco canônico main: `data/questions/manobrabilidade.json`, blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros (conferência herdada e reconfirmada nos checkpoints anteriores; sem mudança no SHA).
- Catálogo main: `data/study/bibliography.js`; entrada `msc137` já existe. Loader: `lib/question-restorations.js`; serving: `lib/question-banks-source.js`; política: `lib/question-quality-policy.js`.
- Checkpoint 70 recuperado do HEAD do PR: blob SHA `5020c1e0355555303163a8ca9dcd538c4b33aeaf`. A busca atual na Biblioteca não retornou checkpoint com o prefixo exato; não afirmar gravação na Biblioteca.
- Banco canônico, catálogo, Neon, dados de alunos, histórico, atividade/quarentena e banco independente Simulado PSCPP não foram alterados nesta execução.

## Revisão individual e correções acumuladas relevantes
- MAN-1787: revisão normativa individual documentada no checkpoint 70. Fonte primária: IMO Resolution MSC.137(76), adotada em 04/12/2002, Annex 6 §§4.1.2, 4.2.3 e 4.2.4, página impressa 3 / PDF p.3. A definição de diâmetro tático usa o ponto de meia-nau desde a ordem de leme até mudança de rumo de 180°, medida perpendicularmente ao rumo original. Gabarito B mantido; cinco alternativas distintas; módulo 4, topic_code 4.31 e taxonomia msc137::annex6 preservados.
- Defeito de serving identificado no checkpoint 70: `explicitAnswerExplanationMismatch()` em `lib/question-quality-policy.js` detectava menção explicativa a alternativa A como conflito com gabarito B, excluindo MAN-1787. A justificativa do override foi reescrita sem rótulos de letras, mantendo explicação técnica de avanço, transferência e track reach.
- Override branch: `data/question-restorations/manobrabilidade-auditoria-man1787.json`, blob SHA `6a35d38b1cdd9b8bfed654a4762caa04f520b32f`. Nenhuma alteração na função global de qualidade.
- Nesta execução 71: nenhuma nova questão ou gabarito corrigido. A correção de MAN-1787 foi validada pelo workflow dedicado, não repetida nem contabilizada como nova correção.

## Testes — HEAD 8e410c7163bcc42d9bed9ec57e9506f9e1d77824
- Run MAN-1787 `52240612886`: SUCCESS; npm ci SUCCESS; validação de fonte/serving/filtros SUCCESS; Build SUCCESS.
- MAN-1777–1780 `52240612833`: SUCCESS.
- MAN-1780 individual `52240612877`: SUCCESS.
- MAN-1741–1776 `52240612859`: SUCCESS.
- MAN-1786 `52240612873`: SUCCESS.
- MAN-1782/1783/1784 `52240612831`: SUCCESS.
- MAN-1338/1392/1446 `52240612940`: SUCCESS.
- MAN-1665/1668 `52240612920`: SUCCESS.
- MAN-1500/1554/1608 `52240614029`: SUCCESS.
- Audit Main Question Banks `52240612996`: SUCCESS.
- Full Question Bank Audit `52240612888`: SUCCESS.
- CI `52240612899`: FAILURE em `scripts/test-notebook-complete-stems.mjs:126`, ANV-0006. Hash atual `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f`; esperado pelo teste `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`. O log mostra a mesma divergência registrada em checkpoints anteriores; ainda é falha do gate global e não foi alterada por esta execução.
- PSCPP Integral Bank Audit `52240612845`: FAILURE no passo Taxonomy validation, com IDs `AN-C10-*` em lugar dos IDs esperados `ANV-*` e expansões sem `question_type/provenance`; log reporta 3.523 falhas adicionais. Falha está em Arte Naval, fora do banco ativo desta rodada; não foi modificada nem tratada como aprovação de Manobrabilidade.
- Assim, os gates específicos de Manobrabilidade e os dois audits gerais citados passaram, mas o conjunto global não está verde. Build global foi skipped após a falha anterior no job CI; build específico MAN-1787 passou.

## PRs de auditoria existentes
- #432 OPEN/DRAFT, HEAD acima.
- #433 OPEN/DRAFT, head SHA `5ad491ca81751223e7bf77477cefc36e6062c609`.
- #434 OPEN/DRAFT, head SHA `bddfd56d0cf17a1590ec7bd427f4a4ac7b2a4f97`.
- #435 OPEN/DRAFT, head SHA `89ceb2cbf79a5ea25a3007f791053e1159fc972b`.
- PRs anteriores ainda abertos incluem #431, #430, #429, #419, #417, #415 e outros listados no GitHub. #432 tem 121 arquivos alterados; é necessário reconciliar arquivos/diffs e dependências com os PRs concorrentes antes de integração. Não houve merge.

## Vercel — projeto estibordo/estibordo-pscpp
- Preview do SHA `8e410c7163bcc42d9bed9ec57e9506f9e1d77824`: deployment `dpl_G9uHUfsCQAfhu2ajwSNhGRu58sqs`, READY, target preview, checksConclusion failed. URL: https://estibordo-pscpp-mscvm03jo-estibordo.vercel.app
- Production: deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`, READY, SHA `ed166b3cab90597c527b286c8fe526d873f1260d`. Nenhuma correção do PR está publicada em produção.
- Preview READY não equivale a produção READY para o SHA corrigido.

## Pendências e próximo lote
1. Reconciliar 121 arquivos do PR #432 e diffs dos PRs concorrentes antes de qualquer merge.
2. Manobrabilidade continua ativa; próximo ID deve ser escolhido do checkpoint cumulativo anterior, sem pular dependências nem repetir MAN-1787.
3. Resolver dependências herdadas: MAN-1781 §17.9 (fonte específica), MAN-1754 (sobreposição semântica), MAN-1759 (cópia primária autorizada de Larsson & Raven 2010), MAN-1744 (inspeção visual de figuras/equações), MAN-3915 (fonte primária autorizada).
4. Comparar a falha ANV-0006 com execução equivalente da main para encerrar classificação baseline/regressão; não alterar teste ou dados de Arte Naval dentro deste lote de Manobrabilidade.
5. Não iniciar Navegação em Águas Restritas antes de concluir e publicar Manobrabilidade.
6. Não recalcular saldo de Arte Naval nesta etapa; a revisão individual residual permanece para a última fase, após os seis bancos.

## Resultado da execução 71
- Novas questões corrigidas: 0.
- Questões corrigidas em execução anterior e agora com gate dedicado SUCCESS: MAN-1787 (não recontar como correção nova).
- Questões com revisão técnica individual nesta rodada: 0; atividade desta rodada foi reconciliação de CI/PR/deploy e confirmação do gate já corrigido.
- Nenhuma aprovação técnica integral do banco.
- Nenhum merge ou deploy de produção.
