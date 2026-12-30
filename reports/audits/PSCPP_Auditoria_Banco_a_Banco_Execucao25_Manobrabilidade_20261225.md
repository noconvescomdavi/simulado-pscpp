# PSCPP_Auditoria_Banco_a_Banco — execução 25 — Manobrabilidade — 25/12/2026

## Reconciliação
- Main consultada: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros. MAN-1763 canônica: gabarito C, fonte genérica Chapters 1–8, justificativa atribui aumento de perdas/resistência de forma sem delimitar a fonte.
- Catálogo: `data/study/bibliography.js`; serving: `lib/question-banks-source.js`; overrides: `lib/question-restorations.js`.
- PR #432 OPEN/DRAFT, base main `ed166b3...`; head da branch atualizado nesta execução. Compare main...head: 118 commits ahead, 0 behind.
- Checkpoint mais recente pesquisado na Biblioteca pelo prefixo `PSCPP_Auditoria_Banco_a_Banco`: sem resultado; não foi possível confirmar checkpoint anterior na Biblioteca.

## Lote individual — MAN-1763
- Fonte primária: Larsson & Raven, `Ship Resistance and Flow` (2010), Chapter 6 §6.4.4, páginas impressas 60–61 (PDF pp.79–80); comparação com §§6.4.3 e 6.4.5.
- PDF da Biblioteca foi relido em texto e em imagem nas páginas PDF 79–80. §6.4.4 descreve o aumento de pressão na parte posterior, desaceleração do fluido próximo à superfície, cessação do movimento longitudinal, afastamento das linhas de corrente e formação de zona de escoamento reverso.
- O original MAN-1763 (gabarito C) usa template artificial, locator genérico e afirma que separação pode aumentar perdas viscosas e resistência de forma sem delimitar essa afirmação à fonte. A fonte primária permite uma definição mais direta, sem sustentar um aumento quantitativo de resistência total.
- Correção proposta no override: pergunta a definição física de separação; cinco alternativas distintas; gabarito B (única compatível com §6.4.4). ID e metadados de atividade não foram alterados.
- Localizador atualizado: Chapter 6 §6.4.4, printed pp.60–61/PDF pp.79–80.
- Catálogo recebeu sublocalizador `ch6-s6-4-4` com faixa impressa 60–61; taxonomia continua vinculada a `larsson-resistance::ch6`, chave já existente.
- Arquivo: `data/question-restorations/manobrabilidade-auditoria-man1763.json`.
- Commits sequenciais: pack `9f019d9b5f38453f46cc095278138eb353a6d586`; loader `39516ef0c632b03dcbb32542314a81bd74e4e75e`; catálogo `e5e6c3e8d1e9b9e7edd89c18f1c22b84ab973e24`; teste `f4f07929ef7bb3a741a5293e712eb0707ae07275`; workflow `f9b67c1b5674f7d065ca126cb2c28f609faadd94`.

## Testes e gates
- Teste dedicado atualizado para incluir MAN-1763 em expected, allPackQuestions, serving e filtros; preserva estados de atividade/quarentena.
- Workflow path filter atualizado para o novo pack.
- No SHA anterior `d389c370...`, gate dedicado Manobrabilidade SUCCESS (npm ci, teste Node, npm run build); Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS.
- No mesmo SHA, CI FAILURE em Complete assertion stems/shared component regression (ANV-0006) e PSCPP Integral Bank Audit FAILURE em validação de taxonomia Arte Naval. Essas falhas não são atribuídas a MAN-1763.
- Para o novo HEAD, execução dos workflows ainda não retornada no momento deste checkpoint. Não declarar aprovação de MAN-1763 antes do teste e build no novo SHA.

## Vercel
- Preview exato para SHA `d389c370...` confirmado READY: deployment `dpl_BcDtntZ1FzJbtUGtmTxVj78AvDh5`.
- Production continua READY para main `ed166b3...`: deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`, domínio `estibordo-pscpp.vercel.app`.
- Nenhuma alteração deste PR foi integrada ou publicada em produção.

## Pendências
1. Aguardar gate dedicado para MAN-1763 no novo HEAD e revisar eventuais falhas.
2. Aguardar Preview READY para o novo HEAD.
3. MAN-1759: confirmar Eq. (5.31) em cópia primária autorizada.
4. MAN-1754: concluir análise de sobreposição semântica.
5. MAN-1744: inspeção visual das figuras 117–120 somente se utilizadas como evidência adicional.
6. Reconciliar PRs concorrentes de Manobrabilidade (#422, #431 e outros) antes de integração.
7. Prosseguir em Manobrabilidade; não iniciar Navegação em Águas Restritas enquanto houver pendências no banco.

## Preservações
Banco canônico, banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade/quarentena e Neon não foram alterados. Nenhuma questão em quarentena foi reativada.