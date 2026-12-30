# PSCPP_Auditoria_Banco_a_Banco — execução 18
Data: 25/12/2026
Banco: Manobrabilidade
Lote: MAN-1759
Status: override implementado; teste Node dedicado PASS; build ainda em andamento; auditorias gerais passaram; CI e auditoria integral falharam por problemas identificados fora deste lote; Preview do commit de código QUEUED e Preview do checkpoint documental BUILDING; produção continua na main anterior. Aprovação técnica final de MAN-1759 pendente de confirmação da fonte em cópia primária autorizada.

## Reconciliação
- Main: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo: data/study/bibliography.js; blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Serving: lib/question-banks-source.js aplica applyContentEditorialRestoration de lib/question-restorations.js antes da seleção ativa; facetas/filtros em lib/question-filters.js.
- PR #432 OPEN/DRAFT, mergeable, não merged; branch audit/manobrabilidade-1741-1743-fontes-20261224.
- HEAD de código: 5ca11f23777d0876eeecc373d3ee0a32711de8b1; checkpoint documental descendente: fc61326e7287fa63ebad87d7b42fe874714df9cd.
- Main protected=true; protection endpoint reporta enforcement off. Nenhum merge executado.

## Estado anterior reconciliado
- MAN-1758 pack presente, blob 8eb91f3d53b91091f17c06922ddfece6670664fe; loader/teste incluem o ID.
- Preview do SHA f7c8a2d3: READY, deployment dpl_GiYwoTK1kkCYW2kH3FsfwLigSE8X.
- Gate dedicado MAN-1741–1758, Audit Main e Full Question Bank Audit: SUCCESS.
- CI: FAILURE por divergência de hash ANV-0006; mesma falha reproduzida na main.
- PSCPP Integral Bank Audit: FAILURE em taxonomia de Arte Naval, sem baseline equivalente comprovada.
- Production READY apenas para main ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc.

## MAN-1759 — revisão individual
- Canônico: ID MAN-1759, gabarito D, módulo 1, topic_code 1.3, Resistência de ondas.
- Defeitos: contexto artificial sobre segurança/manobra em baixa velocidade; alternativas-template; justificativa tautológica; locator genérico Chapters 1–8.
- Fonte: Larsson & Raven, Ship Resistance and Flow (SNAME, 2010), Chapter 5 §5.5, printed p.31/PDF p.48, Eq. (5.31). Bibliografia oficial DPC/NORMAM-311 lista a obra e Chapter 5.
- A Eq. (5.31) foi consultada em cópia integral hospedada por terceiro, não na Biblioteca/Drive do usuário nem em host oficial SNAME. Dependência explícita: confirmar página/eq. em cópia primária autorizada. Não declarar aprovação técnica final até essa confirmação.
- Correção: enunciado direto sobre o significado físico da resistência de formação de ondas; alternativa D define a resultante longitudinal das forças de pressão sobre o casco na presença do padrão de ondas. Distratores distinguem resistência viscosa, resistência do ar, forças hidrostáticas e energia das ondas. Justificativa separa força de resistência do trabalho/energia transferida às ondas.
- Gabarito D, ID, módulo, topic_code, tópico e estados preservados. Taxonomia refinada para larsson-resistance::ch5.
- Fonte pública consultada: https://rexresearch1.com/BoatShipBuildingLibrary/PrinciplesNavalArchitShipResistanceFlow.pdf#page=48
- Bibliografia oficial: https://www.marinha.mil.br/dpc/sites/www.marinha.mil.br.dpc/files/2026-04/BIBLIOGRAFIA%20-%20FINAL.pdf#page=2

## Implementação
- Pack data/question-restorations/manobrabilidade-auditoria-man1759.json — commit a6079a869207e265d911adcc958c466f76aede2b.
- Loader lib/question-restorations.js — commit 1260a25e6c03806956b12194b67215cbbaf06ff7.
- Teste scripts/test-manobrabilidade-1741-1743.mjs — commit bf0fefedcf6acce0643b21bb4f7ef3332befee60.
- Workflow .github/workflows/manobrabilidade-1741-1743.yml — commit 5ca11f23777d0876eeecc373d3ee0a32711de8b1.
- Push paths incluem MAN-1757–1759; pull_request inclui MAN-1759. Banco canônico e catálogo não alterados.

## Gates SHA 5ca11f2
- Gate MAN-1741–1759 PR run 51816412824: npm ci PASS; teste Node dedicado PASS; npm run build ainda IN_PROGRESS.
- Audit Main Question Banks run 51816412802: SUCCESS.
- Full Question Bank Audit run 51816412773: SUCCESS.
- CI run 51816412799: FAILURE em Complete assertion stems and shared component regression. Log mostra hash atual ANV-0006 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f vs esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454; falha previamente reproduzida na main.
- PSCPP Integral Bank Audit run 51816412892: FAILURE em Taxonomy validation; exemplos AN-C10-1011-M3 esperado ANV-1552 e expansões sem question_type/provenance; log informa mais 3.523 falhas de Arte Naval.
- Push gate run 51816407084 ainda não confirmado como concluído.
- Não houve execução local do build.

## Vercel
- Preview SHA 5ca11f23777d0876eeecc373d3ee0a32711de8b1: QUEUED, dpl_6qCnCxJ18Y7acYosJd3T58yDR9TM.
- Preview do checkpoint documental descendente fc61326e7287fa63ebad87d7b42fe874714df9cd: BUILDING, dpl_6cj8Qf2PGYpKELGF3jhsqNRs9WgL.
- Preview anterior SHA f7c8a2d3: READY.
- Production READY apenas para main ed166b3cab90597c527b286c8fe526d873f1260d; sem merge/publicação.

## PRs concorrentes
Outros PRs abertos em Manobrabilidade: #430, #419, #431, #428, #429, #426, #427, #425, #424, #423, #422, #402, #420 e #421. PR #432 continua com título/body até MAN-1757. Reconciliar sobreposições antes de merge.

## Biblioteca
Busca por PSCPP_Auditoria_Banco_a_Banco retornou zero resultados. Upload do checkpoint local falhou por library_storage_limit_exceeded; nenhum arquivo anterior removido.

## Próximo lote
1. Retomar build e Preview dos SHAs 5ca11f2/fc61326.
2. Confirmar MAN-1759 em cópia primária autorizada.
3. Atualizar título/body do PR #432 e reconciliar PRs concorrentes.
4. Depois seguir para o próximo ID de Manobrabilidade; não iniciar NAR antes de concluir Manobrabilidade.
5. MAN-1744 (inspeção visual de figuras/equações) e MAN-1754 (sobreposição semântica) permanecem pendentes.
6. Não alterar dados de aluno, histórico, estados de atividade/quarentena, banco separado do Simulado PSCPP ou Neon.
