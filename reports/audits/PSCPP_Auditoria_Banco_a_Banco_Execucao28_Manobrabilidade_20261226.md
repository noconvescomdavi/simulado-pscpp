# PSCPP_Auditoria_Banco_a_Banco — execução 28
Data: 2026-12-26

## Escopo desta rodada
Banco único: Manobrabilidade. Nenhum item novo foi alterado nesta rodada; foi feita reconciliação do checkpoint anterior, da branch/PR, dos workflows e dos deployments. Não contabilizar MAN-1754 novamente como correção desta execução.

## Versões verificadas
- Main: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob `7d91a960b5901e1595e723d0382ddd3693616a62`; validação declarada no arquivo: 4.089 registros.
- Catálogo: `data/study/bibliography.js`; blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader: `lib/question-restorations.js`; blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Serving: `lib/question-banks-source.js`; blob `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`.
- PR #432: OPEN, DRAFT, mergeable; base main; HEAD `5b4ca680b71362400743463800e1b5d1d6adca7d`. Não houve merge.
- Override MAN-1754 lido no HEAD: `data/question-restorations/manobrabilidade-auditoria-man1754.json`, blob `9e8e1f4ce8940d2c83f84ed69c2a7861405bfdd6`.

## Itens e histórico acumulado
- MAN-1754: revisão técnica individual e análise de sobreposição concluídas no checkpoint 27; IMO A.601(15), Annex §§3.1–3.3, PDF p.5–6 conforme cópia da Biblioteca. Gabarito B; sobreposição temática com MAN-291–297 e MAN-351–353, sem equivalência de tarefa identificada no conjunto focal. Nenhuma alteração nesta execução.
- MAN-1759: localizador do PDF corrigido para PDF p.50 / impressa p.31, Chapter 5 §5.5 Eq. (5.31); gabarito D mantido. Correção anterior, não recontada.
- MAN-1763: correção anterior registrada com Larsson & Raven, Chapter 6 §6.4.4, impressas pp.60–61/PDF pp.79–80; gabarito B. Correção anterior, não recontada.
- MAN-1744: localizador anterior corrigido para Chapter IX §13.5, impressa p.290/PDF p.299; gabarito D. Inspeção visual das figuras 117–120 continua explicitamente não comprovada.
- MAN-1762: correção anterior validada por gate dedicado; Larsson & Raven Chapter 3 §3.2 Eq. (3.11), impressas pp.11–12/PDF pp.28–29; gabarito B.
- Nenhum item adicional foi corrigido ou tecnicamente aprovado nesta execução. Próximo lote individual: identificar o primeiro ID ainda não coberto no banco e cotejá-lo em sua fonte primária; não inferir o ID apenas pela numeração do PR.

## Testes no HEAD 5b4ca680
GitHub Actions para evento pull_request:
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- Manobrabilidade MAN-1741–1762: SUCCESS.
- CI: FAILURE.
- PSCPP Integral Bank Audit: FAILURE.
As duas falhas globais não foram atribuídas ao banco de Manobrabilidade nesta rodada. Gate dedicado cobre o conjunto indicado pelo workflow; não representa aprovação técnica de todo o banco.

## Vercel
- Preview exato do HEAD `5b4ca680b71362400743463800e1b5d1d6adca7d`: READY, deployment `dpl_FPC2d7rwArBsMxsSSa3W1a3UvbyK`.
- Production: READY, mas ainda no SHA main `ed166b3cab90597c527b286c8fe526d873f1260d`, deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`. Correções do PR não estão publicadas.
- Preview READY não equivale a publicação em produção.

## Biblioteca
Busca por `PSCPP_Auditoria_Banco_a_Banco` na Biblioteca não retornou arquivos. A listagem recursiva também não encontrou checkpoint com esse prefixo. Não foi possível confirmar gravação na Biblioteca nesta rodada; o relatório fica versionado neste repositório como registro alternativo.

## Próxima execução
Permanecer em Manobrabilidade. Inspecionar os arquivos de overrides e a lista de IDs revisados no HEAD para selecionar o próximo item efetivamente pendente; reconciliar PRs concorrentes e resolver os gates globais antes de qualquer integração. Não iniciar Navegação em Águas Restritas.
