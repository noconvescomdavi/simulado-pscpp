# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Execução 26

Data: 2026-12-21
Repositório: noconvescomdavi/simulado-pscpp
Branch de trabalho: audit/manobrabilidade-lemes-1669-1673-20261210
PR: #419 (OPEN/DRAFT, conforme estado previamente registrado)
PRs concorrentes: #427 e #422 permanecem em análise; #419 e #427 alteram o loader de restaurações.

## Reconciliação da versão

- Main/produção: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json
- Blob canônico: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros: 4.089.
- Loader da main: lib/question-restorations.js, blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Catálogo: data/study/bibliography.js (blob registrado anteriormente: e5ab2901f77987859aa4148b8b08189a508e7472).
- Banco separado do Simulado PSCPP não foi tocado.

A leitura direta da main confirmou a estrutura do banco e o total de 4.089 registros. O arquivo canônico contém questões inativas/quarentenadas; nenhuma foi reativada.

## Progresso e checkpoints

A busca na Biblioteca pelo prefixo exato PSCPP_Auditoria_Banco_a_Banco não retornou checkpoint cumulativo correspondente. Há artefatos de auditoria relacionados, incluindo PSCPP_BLOCO_093_FRAGMENTACAO_CRENSHAW_PNAIII_PNAII_LARSSON_20261026_CHECKPOINT.json e a matriz PSCPP_matriz_revisao_bibliografica_12102.csv. O checkpoint Execução 25 está versionado no GitHub, não na Biblioteca devido ao limite de armazenamento previamente reportado.

## Revisão individual nesta execução

Nenhum novo item recebeu homologação técnica individual nesta rodada. MAN-1685 permanece pendente: o enunciado, alternativas e gabarito vigentes não puderam ser extraídos de forma confiável do conteúdo retornado pela interface GitHub nesta execução; a referência anteriormente indicada (Lewis, PNA Volume III, Chapter IX §10.9) não foi relida diretamente nesta rodada. Não foi inventado cotejo nem proposta alteração sem verificação completa.

MAN-1683 permanece documentada no pack da branch:
- data/question-restorations/manobrabilidade-msc1053-1683.json
- blob 85f98a90f6d2316e13e5b29fd9d411db031e0018
- ID MAN-1683, gabarito C preservado, fonte IMO MSC/Circ.1053, Appendix 4 §§1.2 e 2.1.1–2.1.4.
A inspeção do pack confirma que a versão na branch contém C. Não se presume que esteja publicada em produção.

## Estado de workflows do checkpoint Execução 25

Commit: bc320892e54b5328c7ea5a2c4bfc6dfecc56b224.
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- PSCPP Integral Bank Audit: FAILURE.
- CI: FAILURE.

Comparação com Execução 24 (a84b57b3610b080856f735a6738f138355caa308):
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- PSCPP Integral Bank Audit: FAILURE.
- CI: FAILURE.

Assim, as duas falhas de CI e auditoria integral já existiam no checkpoint anterior; não há evidência nesta comparação de regressão introduzida exclusivamente pelo último checkpoint. Os logs detalhados ainda precisam ser examinados para classificar a causa completa da falha integral.

## Vercel

- Preview: READY, deployment dpl_Dfn4ygQ9iBePKGFHrfvxUDNdUtNo, SHA bc320892e54b5328c7ea5a2c4bfc6dfecc56b224.
- Produção: READY, deployment dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX, SHA b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
O Preview READY não equivale a publicação em produção. Não houve merge nem deploy de produção das alterações do PR #419.

## Correções e alterações nesta execução

- Correções de questões: 0.
- Arquivos de banco/loader alterados: 0.
- Dados de alunos, histórico e estados de atividade alterados: 0.
- Quarentena alterada: 0.
- Neon consultado: não necessário.
- Merge: nenhum.

## Próximo lote

Permanecer em Manobrabilidade. Recuperar com leitura integral o registro canônico de MAN-1685 e o trecho primário do PNA Volume III Chapter IX §10.9 (ou identificar a seção correta antes de usar a fonte). Só então cotejar enunciado, alternativas, gabarito, justificativa e resposta única. Em paralelo, examinar os logs das falhas da auditoria integral e do CI e reconciliar os diffs dos PRs #419/#427/#422. Não avançar para Navegação em Águas Restritas até concluir a auditoria de Manobrabilidade.
