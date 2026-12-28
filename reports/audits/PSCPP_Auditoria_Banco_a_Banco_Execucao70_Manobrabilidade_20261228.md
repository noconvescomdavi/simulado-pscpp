# PSCPP_Auditoria_Banco_a_Banco — Execução 70 — Manobrabilidade
Data: 2026-12-28 (America/Sao_Paulo)

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main: ed166b3cab90597c527b286c8fe526d873f1260d (branch main consultada nesta execução)
- Banco canônico: data/questions/manobrabilidade.json; blob SHA 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Serving: lib/question-banks-source.js importa isQuestionActive de lib/question-quality-policy.js; collectActiveQuestionBanks aplica restauração editorial antes de isQuestionActive.
- Loader: lib/question-restorations.js contém import e registro de manAudit1787.
- Catálogo: data/study/bibliography.js; a entrada msc137 já existe.
- Checkpoint 69 do GitHub recuperado e lido integralmente. Busca/listagem da Biblioteca não encontrou arquivo com prefixo PSCPP_Auditoria_Banco_a_Banco; não alegar gravação na Biblioteca. A cópia da execução 68 está anexada à conversa.

## MAN-1787 — correção individual e causa do gate
- Banco canônico contém MAN-1787 com gabarito B, módulo 4, topic_code 4.31, taxonomia msc137::annex6. O objeto canônico não contém campos active/status; não está marcado como quarentenado explicitamente.
- Override já havia reconstruído o enunciado, cinco alternativas e justificativa com a IMO MSC.137(76), Annex 6 §§4.1.2 e 4.2.4.
- Fonte primária oficial aberta nesta execução: U.S. Coast Guard, PDF da IMO Resolution MSC.137(76), adotada em 04/12/2002. Página impressa 3 / PDF p.3. §4.1.2 define midship point; §4.2.3 define advance; §4.2.4 define tactical diameter como distância do ponto de meia-nau desde a posição da ordem de leme até a mudança de rumo de 180°, medida perpendicularmente ao rumo original. URL: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137(76).pdf
- O gate MAN-1787 run 52233451556 falhou em scripts/test-manobrabilidade-1787.mjs:44, assertion “MAN-1787 chega ao banco ativo servido ao aluno”; actual undefined. npm ci passou. A causa provável foi comprovada no código: question-quality-policy.js explicitAnswerExplanationMismatch procura qualquer expressão “alternativa/opção + letra” na explicação e compara a primeira letra com o gabarito. A explicação citava a alternativa A como distrator, mas o gabarito correto é B; o filtro classificava falsamente a questão como answer-explanation-mismatch, excluindo-a do banco ativo.
- Correção desta execução: reescrita da justificativa para explicar avanço, transferência e track reach sem rotular distratores com letras. Mantidos gabarito B, ID, cinco alternativas, módulo, topic_code, taxonomia, tracking e fonte. Nenhuma alteração a active/status; nenhum item em quarentena foi reativado.
- Arquivo alterado: data/question-restorations/manobrabilidade-auditoria-man1787.json. Novo blob SHA: 6a35d38b1cdd9b8bfed654a4762caa04f520b32f. Commit: 06ff5c88059068249bfb7467179bd5786c77ab02.
- O gate deve ser repetido no HEAD atualizado; a correção ainda não está aprovada até novo SUCCESS de teste e build.

## Outros gates do HEAD anterior
- MAN-1777–1780 run 52233451475: SUCCESS.
- MAN-1780 individual run 52233451497: SUCCESS.
- MAN-1786 run 52233451561: SUCCESS.
- MAN-1782/1783/1784 run 52233451589: SUCCESS.
- MAN-1741–1776 run 52233451541: SUCCESS.
- Audit Main Question Banks run 52233451549: SUCCESS.
- Full Question Bank Audit run 52233451558: SUCCESS.
- MAN-1787 run 52233451556: FAILURE (causa acima; aguarda rerun).
- CI run 52233451615: FAILURE; baseline de ANV-0006 previamente reproduzida na main.
- PSCPP Integral Bank Audit run 52233451520: FAILURE em taxonomia de Arte Naval; baseline integral equivalente ainda não comprovada.

## PRs existentes
- #432 Manobrabilidade MAN-1741–1776: OPEN/DRAFT, head anterior 6f11c210b8cb144586ebb5ecbb279f283dd27942, 120 arquivos reportados; branch audit/manobrabilidade-1741-1743-fontes-20261224.
- #433 MAN-1664/MAN-1667; #434 MAN-3916; #435 MAN-3920: OPEN/DRAFT.
- Também há PRs antigos concorrentes #431, #430, #429, #428, #427, #426, #425, #424, #423, #422, #421, #420, #419, #417, #415 e #414. Exigem reconciliação de diffs sobrepostos antes de merge.
- Não houve merge nesta execução.

## Vercel
- Projeto prj_Mh3oj4yvjVE0PcYiuvPcv839sejY (estibordo-pscpp), team estibordo.
- Preview do checkpoint anterior (SHA 6f11c21) não foi associado com precisão no filtro da última consulta; o projeto reporta latestDeployment dpl_9GjPxUbAcseDPJPKNt5EF3iKwNh4 READY, mas ainda confirmar gitSource SHA/target via get_deployment.
- Production publicada permanece main ed166b3; não contém correções do PR.
- Preview e Production são ambientes distintos; READY de Preview não significa publicação.

## Próximo lote
1. Confirmar workflow MAN-1787 após commit desta execução.
2. Confirmar preview do novo SHA e identificar target/commit.
3. Retomar o próximo ID pendente de Manobrabilidade; não iniciar NAR antes de concluir/publicar o banco.
4. Reconciliar PRs concorrentes e gates globais.
5. Pendências herdadas: MAN-1781 §17.9 (fonte fora do recorte), MAN-1754 sobreposição semântica, MAN-1759/Larsson & Raven 2010 cópia primária autorizada, MAN-1744 inspeção visual de figuras/equações, MAN-3915 cópia primária autorizada.
6. Arte Naval fica para o fim da fila; 1.497 gabaritos da fotografia antiga devem ser recalculados na versão vigente.

## Integridade
Sem alterações no banco canônico, dados de alunos, histórico, estados de atividade/quarentena, Neon ou banco separado do Simulado PSCPP. Nenhuma aprovação técnica global declarada.
