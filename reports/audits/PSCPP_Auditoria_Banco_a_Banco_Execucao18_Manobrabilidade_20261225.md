# PSCPP_Auditoria_Banco_a_Banco — execução 18
Data: 25/12/2026
Banco: Manobrabilidade
Lote individual: MAN-1759
Status: override e serving implementados no PR #432; gates novos QUEUED; Preview QUEUED; produção permanece na main anterior. Aprovação técnica final pendente de confirmação da fonte primária autorizada.

## Reconciliação
- Main: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo: data/study/bibliography.js; blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Serving: lib/question-banks-source.js aplica applyContentEditorialRestoration de lib/question-restorations.js antes da seleção ativa; filtros/facetas em lib/question-filters.js.
- PR #432 aberto, draft, mergeable, não merged; branch audit/manobrabilidade-1741-1743-fontes-20261224.
- HEAD do código: 5ca11f23777d0876eeecc373d3ee0a32711de8b1.

## Estado anterior reconciliado
- MAN-1758 pack presente, blob 8eb91f3d53b91091f17c06922ddfece6670664fe; loader/teste incluem o ID.
- Preview do SHA f7c8a2d3: READY, dpl_GiYwoTK1kkCYW2kH3FsfwLigSE8X.
- Gate dedicado MAN-1741–1758, Audit Main e Full Question Bank Audit: SUCCESS.
- CI: FAILURE em ANV-0006, falha já reproduzida na main.
- PSCPP Integral Bank Audit: FAILURE em Arte Naval, sem baseline equivalente comprovada.
- Production READY apenas para main ed166b3cab90597c527b286c8fe526d873f1260d, dpl_D8raSBukkJzgsTe3TZXR3vEHoixc.

## MAN-1759 — revisão
- Registro canônico: MAN-1759, gabarito D, módulo 1, topic_code 1.3, Resistência de ondas.
- Defeitos: preâmbulo artificial sobre segurança/manobra em baixa velocidade, alternativas-template, justificativa tautológica e localizador Chapters 1–8.
- Obra: Larsson & Raven, Ship Resistance and Flow (SNAME, 2010), Chapter 5 §5.5, printed p.31/PDF p.48, Eq. (5.31).
- A bibliografia oficial DPC/NORMAM-311 lista a obra e Chapter 5 na seção Resistência do Navio. A página da Eq. (5.31) foi lida em cópia integral hospedada por terceiro, não na Biblioteca/Drive do usuário nem em host oficial da SNAME. Permanece dependência de confirmação da página/eq. em cópia primária autorizada; não declarar aprovação final.
- Correção: enunciado pergunta o significado físico da resistência de formação de ondas; alternativa D define a resultante longitudinal das forças de pressão sobre o casco na presença do padrão de ondas. Distratores separam resistência viscosa, resistência do ar, forças hidrostáticas e energia de ondas. Gabarito D preservado.
- Justificativa distingue força de resistência da energia transferida às ondas e explica a integração de pressão com componente longitudinal da normal.
- Taxonomia refinada para larsson-resistance::ch5; ID, módulo, topic_code, tópico e estados preservados.

## Implementação
- Pack data/question-restorations/manobrabilidade-auditoria-man1759.json — commit a6079a869207e265d911adcc958c466f76aede2b.
- Loader lib/question-restorations.js — commit 1260a25e6c03806956b12194b67215cbbaf06ff7.
- Teste scripts/test-manobrabilidade-1741-1743.mjs — commit bf0fefedcf6acce0643b21bb4f7ef3332befee60.
- Workflow .github/workflows/manobrabilidade-1741-1743.yml — commit 5ca11f23777d0876eeecc373d3ee0a32711de8b1.
- Paths de push agora incluem MAN-1757–1759; pull_request inclui MAN-1759.
- Canônico e catálogo não alterados.

## Gates e produção
- Push gate 51816407084 QUEUED.
- PR: Audit Main 51816412802 QUEUED; gate MAN 51816412824 QUEUED; Full Audit 51816412773 QUEUED; CI 51816412799 QUEUED; Integral Audit 51816412892 QUEUED.
- Não houve execução local do Node/build; nenhum teste novo declarado PASS.
- Preview SHA 5ca11f2: QUEUED, dpl_6qCnCxJ18Y7acYosJd3T58yDR9TM.
- Production READY apenas para main ed166b3.
- Sem merge ou publicação.

## Biblioteca
Busca por PSCPP_Auditoria_Banco_a_Banco não encontrou resultados. Upload tentado separadamente.

## Próximo lote
Retomar gates/Preview do SHA 5ca11f2; confirmar fonte primária autorizada de MAN-1759; atualizar descrição do PR #432; reconciliar PRs concorrentes; depois seguir no próximo ID de Manobrabilidade. MAN-1744 (figuras/equações) e MAN-1754 (sobreposição semântica) continuam pendentes. Não iniciar NAR antes de concluir Manobrabilidade.
Nenhum dado de aluno, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado.