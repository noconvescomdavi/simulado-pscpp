# PSCPP_Auditoria_Banco_a_Banco — execução 11 — Manobrabilidade
Data: 11/12/2026

## Reconciliação
- Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Serving: lib/question-banks-source.js; blob original 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed.
- Restaurações: lib/question-restorations.js; no head PR conteúdo importa packs 146–148 e auditedContentEdits.
- Filtros: lib/question-filters.js; catálogo runtime montado por collectActiveQuestionBanks() e filtros.
- PR #422, branch audit/manobrabilidade-1634-1643, base main b3db0c3.
- PRs abertos sobrepostos: #404 MAN-1646; #411/#417 MAN-1624–1633; #419 MAN-1669–1678. Não integrados.

## Retomada e evidência nova
O workflow PSCPP Integral Bank Audit falhou no teste test:manobrabilidade-audit-lote-140. Log do job 150327347434 demonstrou:
- MAN-1717 servido: enunciado canônico antigo “De acordo com 2. Propulsão do navio e propulsores, sobre ‘Cavitação’...”
- esperado pelo pack 148: “Qual condição física caracteriza o início da cavitação em uma seção de pá de propulsor?”
A inspeção do loader mostrou a ordem:
applyContentEditorialRestoration → reformulateLeakingStem → normalizeEditorialStem → restoreCompleteNotebookStem → applyMiguensCap45Review → repairMiguensRadarAndChart12000.
A restauração genérica posterior sobrescrevia o texto auditado. Foi feita correção estreita em lib/question-banks-source.js: reaplicar applyContentEditorialRestoration somente para slug manobrabilidade após as transformações posteriores, imediatamente antes do filtro de atividade. Isso preserva o banco canônico e mantém o restante dos bancos sem alteração.

## Estado de testes anterior ao patch
SHA a550d7311bb5c6bbe4b7c9165d66f4edfb36c89b:
- Full Question Bank Audit: SUCCESS.
- Audit Main Question Banks: SUCCESS.
- PSCPP Integral Bank Audit: FAILURE em MAN-1717, divergência runtime comprovada acima.
- CI: FAILURE em ANV-0006; actual options hash 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f; expected 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454. Falha fora do diff Manobrabilidade; ainda precisa comparação por reexecução na main para classificá-la definitivamente nesta rodada.
- Preview a550d73 READY; Production READY somente main b3db0c3.

## Novo patch
Commit: b94bb16e04a5e16076269515cd66d3415a56017e
Arquivo alterado: lib/question-banks-source.js
Mudança: reaplicação final dos overrides individuais de Manobrabilidade depois das restaurações genéricas.
Testes do novo SHA e Preview ainda aguardando; não declarar aprovação.

## Revisão técnica e pendências
- Lotes com revisão documental previamente registrada: MAN-1634–1653; MAN-1697–1702; MAN-1713–1715; MAN-1717–1726.
- Dependências ainda explícitas: MAN-1703–1712 (Larsson & Raven, *Ship Resistance and Flow*, Chapters 1–8, cópia integral primária não localizada); MAN-1716 (Lewis PNA II §3.1 fora do recorte autorizado da bibliografia PSCPP).
- Pendências anteriores: MAN-1662, MAN-1664–1668, MAN-1679–1686; além dos itens não revisados dos lotes anteriores e PRs sobrepostos.
- Próximo lote após validar patch: retomar IDs pendentes de menor faixa numérica em Manobrabilidade, reconciliando #404/#411/#417/#419 e os lotes existentes; não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade.

## Preservações
Nenhuma edição do banco canônico, banco separado do Simulado PSCPP, dados de usuários, histórico, estado de atividade, quarentena ou Neon. Nenhum merge ou deploy de produção nesta execução.
Biblioteca pesquisada pelo prefixo PSCPP_Auditoria_Banco_a_Banco: zero resultados. Upload não realizado; checkpoint persistido no GitHub.
