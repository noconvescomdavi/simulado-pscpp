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
