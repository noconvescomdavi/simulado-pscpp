# PSCPP_Auditoria_Banco_a_Banco — execução 67 — Manobrabilidade

Data: 2026-12-28 (America/Sao_Paulo)
Banco ativo: Manobrabilidade
Main conferida: ed166b3cab90597c527b286c8fe526d873f1260d
Banco canônico: data/questions/manobrabilidade.json
Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
Registros: 4.089
Branch: audit/manobrabilidade-1741-1743-fontes-20261224
PR: #432 OPEN/DRAFT, não integrado
HEAD inicial: 431f96740e8a540669dca0456650fefdd903d7c1
HEAD final desta execução: b2500be79d4cdbe86d6a08011e76ea98516d883f

## Reconciliação
A main continua em ed166b3 e o blob do banco canônico permanece 7d91a960... (4.089 registros). MAN-1780 na main ainda contém o enunciado legado; a versão editorial corrigida está apenas no override da branch. Os IDs, gabaritos e estados canônicos não foram alterados.

PRs concorrentes verificados: #433 (5ad491c), #434 (bddfd56), #435 (89ceb2c), todos OPEN/DRAFT e baseados na mesma main. PR #432 contém 332 commits e 114 arquivos; é maior que o lote indicado no título e tem escopo acumulado que requer reconciliação cuidadosa antes de qualquer merge.

## Lote concreto — MAN-1780 / harness
O workflow MAN-1777–1780 run 52210956740 falhou na etapa de teste Node, após npm ci SUCCESS. Log exato: a asserção /estol do leme/i não correspondia ao enunciado servido “Segundo Lewis, qual grandeza caracteriza diretamente o estol de um leme?”. A questão usa “estol de um leme”, portanto a falha era a expectativa textual do teste, não evidência de erro no enunciado.

Correção aplicada no commit b2500be79d4cdbe86d6a08011e76ea98516d883f: teste agora usa /estol.*leme/i, mantendo a verificação da pergunta, gabarito, fonte, taxonomia, filtros e serving. Nenhum conteúdo da questão foi alterado nesta execução.

Arquivo alterado: scripts/test-manobrabilidade-1777-1779.mjs
Blob anterior: 8fcdd58866db5c533c7886981689d09ffc9d90df
Blob novo: 346e84397fa22e541d73cf2560f710475478abc2

## Estado dos itens
- MAN-1780: override presente na branch; gabarito E preservado; teste individual no SHA 431f967 SUCCESS; gate agregado MAN-1777–1780 falhou por asserção textual acima; correção do harness commitada em b2500be; nova execução ainda não observada.
- MAN-1785: teste do lote foi ajustado em execução anterior para validar IDs estruturais e seção específica §4.2.2; gate agregado precisa ser reexecutado no HEAD atual.
- MAN-1786: gate individual no SHA 431f967 SUCCESS.
- MAN-1781: dependência bibliográfica do recorte §17.9 permanece.
- MAN-3915: cópia primária autorizada de Larsson & Raven permanece pendente.
- MAN-1741–1776: workflow dedicado no SHA 431f967 SUCCESS.
- MAN-1782–1784: workflow dedicado no SHA 431f967 SUCCESS.
A lista acima registra gates observados, não homologação técnica de todos os itens. A revisão bibliográfica individual e a varredura semântica global continuam incompletas.

## Workflows do SHA 431f967
- MAN-1777–1780 run 52210956740: FAILURE na asserção de enunciado MAN-1780; npm ci SUCCESS.
- PSCPP Integral Bank Audit run 52210956717: FAILURE em Taxonomy validation; não foi demonstrada baseline equivalente nesta rodada.
- CI run 52210956681: FAILURE em “Complete assertion stems and shared component regression”; histórico anterior documenta reprodução na main para ANV-0006, mas esta execução não repetiu a comparação.
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- MAN-1782/1783/1784/1785: SUCCESS.
- MAN-1780 individual: SUCCESS.
- MAN-1665/1668: SUCCESS.
- MAN-1786: SUCCESS.
- MAN-1741–1776: SUCCESS.
- MAN-1500/1554/1608: SUCCESS.
- MAN-1338/1392/1446: SUCCESS.

## Vercel
Preview SHA 431f967: READY, deployment dpl_ZmfHw6mK1BsnsLMTa78Y8RPKzqom. É preview, não Production.
Production observada em execução anterior permanece no SHA main ed166b3. Não houve merge nem promoção desta correção.
O novo SHA b2500be ainda precisa de workflow e Preview próprios.

## Biblioteca
A busca por checkpoint com prefixo PSCPP_Auditoria_Banco_a_Banco na Biblioteca e a listagem recursiva não retornaram checkpoint correspondente nesta execução. Há registro anterior de falha de upload por limite de armazenamento, mas não foi feita nova tentativa de upload nesta rodada. Este arquivo GitHub é o checkpoint durável desta execução.

## Próximo lote
1. Consultar workflows do SHA b2500be e confirmar MAN-1777–1780 e build.
2. Reexecutar/confirmar gates atualizados de MAN-1780 e MAN-1782–1785.
3. Inspecionar falha integral de taxonomia e distinguir baseline/regressão.
4. Reconciliar integralmente diffs e dependências dos PRs concorrentes #433–#435 e demais PRs de Manobrabilidade.
5. Continuar revisão individual em Manobrabilidade; não iniciar NAR enquanto este banco não estiver concluído e publicado.
6. Só então preparar PR pronto, merge protegido e confirmar Production READY para SHA integrado ou descendente.

Nenhum dado de aluno, histórico, estado de atividade/quarentena, Neon ou banco separado do Simulado PSCPP foi alterado.
