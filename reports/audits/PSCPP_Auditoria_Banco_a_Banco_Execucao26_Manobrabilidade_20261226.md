# PSCPP_Auditoria_Banco_a_Banco — execução 26 — Manobrabilidade — 26/12/2026

## Reconciliação da versão
- Repositório: noconvescomdavi/simulado-pscpp; branch padrão main.
- Último commit da main confirmado: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico data/questions/manobrabilidade.json: blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros; nenhum write no banco canônico.
- Catálogo data/study/bibliography.js: blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Loader em main, lib/question-restorations.js: blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- PR #432 OPEN/DRAFT, base ed166b3cab90597c527b286c8fe526d873f1260d, head 64daef7ded5fba3b1c19d4e00218f7e5c0ee4c38; compare main...head: 121 commits ahead, 0 behind, mergeable true, não merged.
- Biblioteca pesquisada pelo prefixo PSCPP_Auditoria_Banco_a_Banco: nenhum resultado. Pasta /PSCPP_Auditoria/Checkpoints contém checkpoints antigos de novembro, nenhum com o prefixo novo.

## Lote individual — MAN-1759
- Fonte primária lida diretamente da Biblioteca: LARSSON C. Ship resistance and flow..pdf, 243 páginas.
- Inspeção textual e visual da página PDF 50/243: página impressa 31, Chapter 5 §5.5, Wave Resistance, Eq. (5.31). Citação Files: turn47file0.
- Conferência de páginas PDF 48–49: páginas impressas 29–30; demonstram que a paginação anterior PDF p.48 estava deslocada em duas páginas e não continha §5.5/Eq. (5.31). Citação Files: turn41file0.
- A página impressa 31 define a resistência de formação de ondas como a força longitudinal resultante da distribuição de pressão sobre o casco na presença do padrão de ondas; a integração usa a área molhada até a linha d'água ondulada, a componente longitudinal da normal externa e a pressão hidrostática e hidrodinâmica. A fonte distingue a formulação de pressão no casco da representação por fluxo de energia no campo distante; são duas formas de representar a mesma grandeza, não duas parcelas de resistência.
- Enunciado, cinco alternativas, justificativa e gabarito D foram cotejados e permanecem coerentes com §5.5/Eq. (5.31). A falha comprovada era o localizador PDF incorreto e a dependência de cópia hospedada em terceiro.
- Corrigido o override data/question-restorations/manobrabilidade-auditoria-man1759.json: printed p.31 (Library PDF p.50), removido URL de terceiro e registrado o nome exato do PDF da Biblioteca como repository_reference; provenance atualizado para revisão direta do PDF primário da Biblioteca.
- Teste atualizado em scripts/test-manobrabilidade-1741-1743.mjs para exigir PDF p.50 no localizador.
- Commits: override 175b20f62f05a48444aab11767fed3702dcf3062; teste 64daef7ded5fba3b1c19d4e00218f7e5c0ee4c38.
- Não alterados: ID MAN-1759, gabarito D, taxonomia, módulo, topic_code, estado de atividade, histórico de aluno, banco canônico e banco separado do Simulado PSCPP.
- Acesso ao PDF oficial da bibliografia DPC via web falhou (erro interno/URL inacessível); não alego conferência adicional dessa publicação nesta execução. A evidência primária é a cópia integral da obra armazenada na Biblioteca.

## Testes e deploy
- fetch_commit_workflow_runs para evento push, SHA 64daef7: workflow dedicado Manobrabilidade MAN-1741–1762 IN_PROGRESS na última consulta.
- fetch_commit_workflow_runs para evento pull_request não retornou runs para esse SHA.
- Vercel project estibordo-pscpp, ID prj_Mh3oj4yvjVE0PcYiuvPcv839sejY.
- Preview SHA exato 64daef7: deployment dpl_7BKivEji6YR6YrxDoLVeoy7jqy1H, estado QUEUED; URL https://estibordo-pscpp-ichskr8tu-estibordo.vercel.app.
- Production READY no SHA ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc, alias https://estibordo-pscpp.vercel.app. Nenhuma alteração desta auditoria está em produção.
- Não houve merge, promoção ou alteração de produção.

## Estado cumulativo e pendências de Manobrabilidade
- MAN-1759: correção documental do localizador aplicada; conteúdo/gabarito D confirmados na fonte primária da Biblioteca.
- MAN-1754: revisão individual já registrada no PR, mas análise de sobreposição semântica com itens adjacentes ainda pendente; não declarar aprovação final.
- MAN-1744: texto/localizador §13.5 p.290 (PDF p.299) corrigidos; inspeção visual das figuras 117–120 permanece pendente somente se forem usadas como evidência.
- MAN-1762 e MAN-1763: correções individuais previamente implementadas; gates associados em SHAs anteriores passaram, mas publicação em produção não ocorreu.
- Restante do PR #432 e PRs concorrentes: requer reconciliação item a item antes de fechar o banco e integrar.
- Próximo lote: concluir MAN-1754 (análise de redundância/independência das assertivas e correspondência com a A.601(15)); depois continuar o próximo ID ainda não revisado, sem iniciar Navegação em Águas Restritas.

## Checkpoint e preservações
- Este relatório é o checkpoint cumulativo da execução 26. Biblioteca pesquisada e pasta de checkpoints conferida; não foi encontrado checkpoint anterior com o prefixo novo.
- Nenhum dado de usuário, histórico, estado de atividade/quarentena, questão em quarentena, banco separado do Simulado PSCPP ou Neon foi alterado. Nenhuma questão foi reativada.
