# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 15

Data: 2026-12-08
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação

- Main confirmada pela API GitHub: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 questões.
- Loader na main: `lib/question-restorations.js`; blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo na main: `data/study/bibliography.js`; blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Branch de trabalho: `audit/manobrabilidade-man1624-1633-locators-20261208`.
- Não houve alteração do banco canônico nem do banco separado do Simulado PSCPP.

## Lote individual concluído: MAN-1624–1627

Fonte primária consultada diretamente: IMO Resolution MSC.137(76), Annex 6, §4.2.2–4.2.7, cópia oficial hospedada pelo USCG:
https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf

- MAN-1624 — gabarito D preservado. Enunciado e alternativas reconstruídos para testar advance; localizador §4.2.3. A definição exige ponto de meia-nau, direção do rumo original, início na ordem de leme e término na mudança de aproamento de 90°.
- MAN-1625 — gabarito E preservado. Reconstruída a definição de tactical diameter; localizador §4.2.4. Ponto de meia-nau, ordem de leme, mudança de aproamento de 180° e medição perpendicular ao rumo original.
- MAN-1626 — gabarito A preservado. Reconstruída a definição geral do zig-zag test; localizador §4.2.5. Quantidade conhecida de leme aplicada alternadamente quando se alcança desvio conhecido de aproamento.
- MAN-1627 — gabarito B preservado. Reconstruída a definição de first overshoot angle; localizador §4.2.7. Desvio adicional de aproamento após a segunda execução.

Cada explicação agora discrimina os motivos de incorreção dos quatro distratores. IDs, letras de gabarito, módulo, códigos de tópico e taxonomia foram preservados. As questões foram editadas somente na restauração já consumida pelo loader; banco canônico intacto.

## Pendências explícitas

- MAN-1628: estabilidade direcional; exige cotejo com Lewis e IMO MSC/Circ.1053.
- MAN-1629: curva espiral; MSC.137(76) §6.2 remete às explanatory notes; conferir MSC/Circ.1053 Appendix 4.
- MAN-1630: conferir cada proposição e a unicidade da combinação.
- MAN-1631: reconciliar edição/ano de Lewis e taxonomia.
- MAN-1632: revisão individual ainda não executada.
- MAN-1633: reconciliar edição e paginação de Lewis Volume III.
- CI geral, runtime, filtros e conteúdo efetivamente servido ainda não validados nesta execução.
- PR #410 e #411 alteram o mesmo loader; requerem reconciliação de diff antes de merge.
- PR #411 contém registros anteriores MAN-1629–1631 que foram retirados da homologação desta rodada; somente MAN-1624–1627 foram reescritos neste lote.

## PR e deploy

- PR #411 permanece aberto/draft; não houve merge.
- PR #410 permanece aberto/draft.
- O commit atualizado desta rodada aciona nova execução de CI/preview; resultados ainda não disponíveis no momento do checkpoint.
- Produção permanece READY para main SHA `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`, deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`.
- O preview anterior de PR #411 não é produção. A execução Cloudflare Workers para o head anterior `b100a310` falhou; a causa não foi corrigida nem mascarada.

## Biblioteca

- A listagem da pasta `/PSCPP_Auditoria/Checkpoints` mostrou checkpoints históricos, sem arquivo com o prefixo solicitado.
- Esta rodada tentará salvar uma cópia durável deste relatório na Biblioteca. Se o armazenamento recusar, o checkpoint no GitHub permanece a cópia de contingência, e a falha será registrada.

## Próximo lote

Continuar em Manobrabilidade: MAN-1628, MAN-1629, MAN-1630, MAN-1631, MAN-1632 e MAN-1633. Não iniciar Navegação em Águas Restritas antes de encerrar Manobrabilidade.

## Integridade

Nenhuma alteração em dados de usuários, histórico, estados de atividade, questões em quarentena ou banco separado do Simulado PSCPP.
