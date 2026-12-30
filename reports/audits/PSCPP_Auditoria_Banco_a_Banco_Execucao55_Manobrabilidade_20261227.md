# PSCPP — Auditoria Banco a Banco — Execução 55
## Manobrabilidade — lote MAN-1664/1665/1667/1668 (reconciliação e revisão parcial)
Data: 2026-12-27

## 1. Reconciliação de continuidade e versão
- Repositório: `noconvescomdavi/simulado-pscpp`; branch `audit/manobrabilidade-1741-1743-fontes-20261224`; PR #432 OPEN/DRAFT.
- Base da PR/main: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Serving editorial: `lib/question-restorations.js` → `applyContentEditorialRestoration()` → `lib/question-banks-source.js`; filtros após restauração. Banco canônico intacto.
- HEAD do lote: `6f875f6de64cd04c4121c3620d8b7e52e4f05a5a`. Commits: pack `c7af1c48982eab90f416468cd930e9091ba81126`; loader `f72ce0a4f2b2ff410f01eab14713083149b9c8bb`; teste `92255da81aa8555c8f1f772baf2407ed157c39fe`; workflow `6f875f6de64cd04c4121c3620d8b7e52e4f05a5a`.
- PR #422 já registra MAN-1659–1663 e indicou MAN-1664, MAN-1665, MAN-1667 e MAN-1668 como sequência. PR #419 cobre MAN-1669–1678. MAN-1662 não foi refeito; sugestão anterior MAN-1716/1824 descartada por não respeitar a sequência documentada.
- PR #432 contém lotes 1741–1776 e execuções 52–54; Draft e não integrado. PRs #419/#422 são sobreposições a reconciliar antes do merge.

## 2. Fonte primária
Lewis, Edward V. (ed.), *Principles of Naval Architecture*, Volume II, Second Revision (third edition), 1988, SNAME. PDF localizado na Biblioteca.
- MAN-1665: Chapter VI §4.1, impressas pp.154–155/PDF pp.163–164. Leitura direta: ensaios de autopropulsão, escoamento incidente alterado pelo casco e determinação conjunta de esteira, dedução de empuxo e eficiências.
- MAN-1668: Chapter VI §10.7, impressas pp.232–233/PDF pp.241–242. Leitura direta: recuperação da maior parte da energia rotacional da esteira, cerca de 7% menos potência que a referência twin-screw específica do ensaio e contrapartidas mecânicas.
- Fonte da Biblioteca, não cópia de terceiro. Nenhum conector Google Drive estava disponível nesta sessão; não se alegou consulta ao Drive.

## 3. Resultado individual por ID
| ID | Gabarito | Estado | Evidência/decisão |
|---|---|---|---|
| MAN-1664 | D | PENDENTE — fonte | Propulsor de passo controlável. Busca no Lewis II da Biblioteca não localizou seção/página suficiente para fundamentar reversão por passo variável. Sem correção inventada. Dependência: fonte primária autorizada do catálogo/Drive ou manual oficial previsto na bibliografia. |
| MAN-1665 | E | CORRIGIDA via override | Enunciado refeito como comparação entre água aberta e propulsor instalado. Resposta E descreve interação recíproca: casco altera o escoamento incidente e propulsor altera forças no casco. Distratores absolutos removidos. Lewis II §4.1, pp.154–155/PDF 163–164. ID, gabarito, módulo/topic_code, histórico e estados preservados. |
| MAN-1667 | B | PENDENTE — localizador/taxonomia | A afirmação canônica relaciona eficiência ao desempenho do propulsor e à interação casco-propulsor, mas a leitura desta rodada não estabeleceu localizador específico para definição/decomposição da eficiência. Taxonomia canônica `ch6-s1` não alterada sem cotejo. |
| MAN-1668 | C | CORRIGIDA via override | Enunciado refeito para avaliar resultado específico do estudo de modelo contra-rotativo: recuperação de energia rotacional e cerca de 7% menos potência que a referência twin-screw daquele estudo. Explicação limita o resultado e registra custos mecânicos. Lewis II §10.7, pp.232–233/PDF 241–242. ID, gabarito, módulo/topic_code, histórico e estados preservados. |

Não houve homologação de Manobrabilidade nem certificação de ausência de duplicidade global. A comparação foi limitada aos vizinhos temáticos acessíveis.

## 4. Implementação e serving
- Pack `data/question-restorations/manobrabilidade-auditoria-man1665-1668.json`, com overrides de MAN-1665 e MAN-1668.
- Loader atualizado para incluir o pack em `auditedContentEdits.manobrabilidade`; serving aplica a restauração antes dos filtros.
- Teste `scripts/test-manobrabilidade-1665-1668.mjs`: IDs, gabaritos, cinco alternativas distintas, provenance, localizador, taxonomia, filtros, serving e preservação de active/status.
- Workflow `.github/workflows/manobrabilidade-1665-1668.yml`: npm ci, teste Node e npm run build.

## 5. Testes, PR e deploy
- Actions run `52063771144`: checkout/setup/npm ci/teste Node SUCCESS; `npm run build` IN_PROGRESS na última consulta. Gate não declarado completo.
- PR #432 OPEN/DRAFT; mergeable=true reportado, mas integração não segura enquanto Draft, gates globais pendentes e PRs concorrentes sem reconciliação.
- Vercel Preview HEAD `6f875f6de64cd04c4121c3620d8b7e52e4f05a5a`: `dpl_Cm9SHAS8msYPWSQ682mydPgeSzus`, QUEUED.
- Production ainda no deployment da main anterior; correções não publicadas.

## 6. Checkpoint anterior e Biblioteca
- Execução 54 fornecida nesta rodada foi lida em `/mnt/data/PSCPP_Auditoria_Banco_a_Banco_Execucao54_Manobrabilidade_20261227.md`.
- Listagem de `/PSCPP_Auditoria/Checkpoints` por data e busca pelo prefixo solicitado não localizaram checkpoint `PSCPP_Auditoria_Banco_a_Banco`. Execução 54 no PR #432 é o checkpoint anterior confirmado.
- Este arquivo é o checkpoint 55; cópia local pronta para upload à Biblioteca.

## 7. Pendências e próximo lote
- MAN-1664: localizar fonte primária autorizada. MAN-1667: fechar localizador e taxonomia.
- Reconciliar #419/#422/#432 e selecionar o próximo ID não coberto; não avançar a NAR enquanto Manobrabilidade tiver pendências.
- Pendências anteriores no PR #432: MAN-1744 inspeção visual; MAN-1754 sobreposição semântica; MAN-1759 confirmação de cópia primária autorizada; investigar gate MAN-1741–1776.
- Nenhum dado de aluno, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado. Nenhuma questão em quarentena reativada.


## Regressões/gates globais identificados após a validação do lote
- No evento pull_request do commit `6f875f6`, o gate dedicado MAN-1665/1668 (run `52063773322`) concluiu SUCCESS, assim como Full Question Bank Audit e Audit Main Question Banks.
- O gate antigo MAN-1741–1776 (run `52063773369`) falhou em `scripts/test-manobrabilidade-1741-1743.mjs:437`: o teste ainda esperava 6 questões no pack de razão de avanço, mas o pack já contém 9 após a execução 54. Isso é regressão do harness introduzida pela expansão anterior do pack, não defeito de MAN-1665/1668. Corrigido nesta rodada no commit `cd47b3898c8fd1c85c2c2db1635486469d77caf4`: esperado atualizado para 9, gabaritos de MAN-1500/1554/1608 incluídos e capítulos §3 alinhados. Reexecuções do gate MAN-1741–1776 (`52064015210`) e dos gates de PR (`52064015133`) estão em andamento; ainda sem resultado final.
- CI (run `52063773326`) falhou em `test-notebook-complete-stems` para ANV-0006: hash atual `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f` versus hash esperado `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`. A mesma divergência foi documentada na baseline main anterior; classificada como preexistente.
- PSCPP Integral Bank Audit (run `52063773333`) falhou na validação de taxonomia de Arte Naval, com IDs `AN-C10-*` no lugar dos `ANV-*` e expansões sem `question_type/provenance`, mais 3.523 falhas reportadas. Não é alteração do diff Manobrabilidade; baseline integral equivalente não foi executada nesta rodada, portanto não se afirma formalmente preexistente.
- Vercel Preview do HEAD atual precisa ser acompanhado após os commits de correção do harness/checkpoint. Production permanece na main anterior.


## Retificação obrigatória — gabaritos MAN-1500/1554/1608
- A reconciliação direta do banco canônico com o pack de overrides revelou que os gabaritos das três questões reescritas na execução 54 não foram preservados: canônicos E/D/C; respostas das novas alternativas C/B/B. A afirmação anterior de que E/D/C foram preservados estava incorreta.
- A alteração das letras decorre da reconstrução integral dos enunciados e das alternativas, e não de simples reordenação. As respostas semânticas novas são: MAN-1500 C (J adimensional), MAN-1554 B (igualdade de J nos pontos correspondentes de similitude) e MAN-1608 B (máximo aproximado J=0,85 para o propulsor específico da Figura 16).
- Acrescentei em cada provenance os campos `canonical_answer`, `answer_key_changed=true` e a justificativa da mudança, sem alterar o banco canônico, IDs ou histórico. Corrigi também o mapa de gabaritos do teste cumulativo MAN-1741–1776. A primeira reexecução após corrigir a contagem 6→9 falhou ao revelar a divergência C≠E; a causa foi corrigida explicitamente, sem ocultar a mudança.
- Reexecuções atuais após esta retificação: MAN-1741–1776 run `52064158686`, MAN-1500/1554/1608 run `52064158792`, MAN-1665/1668 run `52064158731`; todos QUEUED na última consulta. Não há aprovação final desses gates nesta atualização.


## Estado de reteste após a última correção do harness
- O gate MAN-1741–1776 falhou novamente no run `52064158686` por uma asserção antiga que exigia literalmente `Chapter VI` no locator; MAN-1500/1554/1608 usam localizadores específicos `§3.1/§3.2`. A asserção foi corrigida para aceitar os dois formatos no commit `d8a4148ee223982199177d6a483213a769dc5b76`.
- Retestes após essa correção: MAN-1741–1776 run `52064229318` em execução; MAN-1665/1668 run `52064229372` em execução; MAN-1500/1554/1608 run `52064229505` em fila. Os testes Node de MAN-1500/1554/1608 e MAN-1665/1668 passaram em execuções anteriores (runs `52064158792` e `52064158731`); builds ainda estavam em andamento na última consulta. A validação final do HEAD permanece pendente.
