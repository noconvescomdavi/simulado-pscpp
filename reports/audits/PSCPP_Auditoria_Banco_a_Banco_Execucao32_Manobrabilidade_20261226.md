# PSCPP_Auditoria_Banco_a_Banco — Execução 32 — Manobrabilidade

Data: 2026-12-26  
Banco ativo: Manobrabilidade  
Lote individual: MAN-1767  
Repositório: noconvescomdavi/simulado-pscpp  
PR: #432 (OPEN/DRAFT; mergeable; base main)  
Branch: audit/manobrabilidade-1741-1743-fontes-20261224  
HEAD de código/checkpoint antes deste relatório: edecbdd03f22cfc73ed11c1750f2bc1dcd4f5f74  
Main/base SHA: ed166b3cab90597c527b286c8fe526d873f1260d

## Reconciliação da main

- Banco canônico: data/questions/manobrabilidade.json
- SHA do banco: 7d91a960b5901e1595e723d0382ddd3693616a62
- Total: 4.089 questões
- Catálogo main: data/study/bibliography.js — e5ab2901f77987859aa4148b8b08189a508e7472
- Loader main: lib/question-restorations.js — a337a1ae264aec158c7e7926e7f331070b40e4a4
- Serving: lib/question-banks-source.js; caminho conferido, sem alteração nesta execução.
- A main ainda não contém os overrides MAN-1766/1767; o PR os mantém em branch e os conecta ao serving editorial.
- O catálogo main já possui pna-v2 e pna-v2::ch6-s2, PDF pp.140–151. Não foi necessária alteração do catálogo.

## MAN-1767 — evidência técnica

Defeito: enunciado artificial e genérico; cinco alternativas reciclam os mesmos distratores (empuxo independente do escoamento, torque, potência e atuação necessariamente a ré); justificativa repete a definição axial. Comparados MAN-1011, 1065, 1119, 1173, 1227, 1281, 1335, 1389, 1443, 1497, 1551, 1605, 1659 e 1713: repetem o mesmo conceito com cenários superficiais e rotação do gabarito.

Fonte primária da Biblioteca: Lewis (ed.), Principles of Naval Architecture, Volume II, Second Revision, 1988, arquivo “Lewis E.V.  Principles of Naval Architecture Second Revision. Volume II, 1988.pdf”.
- Chapter VI, §2.1 Momentum Principle: impulso é integral da força no intervalo e igual à variação do momentum; para força constante, variação do momentum por unidade de tempo equivale à força.
- Chapter VI, §2.3 The Momentum Theory of Propeller Action: propulsor acelera o fluido; variação do momentum por unidade de tempo corresponde ao empuxo no disco; ação e reação são iguais e opostas.
- Páginas impressas 131–132; PDF pp.140–141. Texto e imagens dessas páginas foram inspecionados.

Correção: novo item aplicado — força axial média 12 kN por 2,0 s; impulso = 24 kN·s; gabarito C. As alternativas são cinco valores distintos. A justificativa demonstra I = F̄·Δt e explica que a reação igual e oposta não duplica o impulso transferido ao fluido.
- ID MAN-1767 preservado; gabarito B→C; module e topic_code 2.11 preservados.
- Taxonomia existente pna-v2::ch6-s2 reutilizada.
- Override editorial; banco canônico, histórico e estados de atividade/quarentena não alterados.

## Arquivos do PR e hashes

- data/question-restorations/manobrabilidade-auditoria-man1767.json — 31717fcb03de6521f79f1194ff467b8626aced84
- lib/question-restorations.js — df3b5194cfce15e6d71ab407a8dda710c1b948de
- scripts/test-manobrabilidade-1741-1743.mjs — 9066ef456e1b7ebe8a9b15716a8c30b509f76732
- .github/workflows/manobrabilidade-1741-1743.yml — b4a0fda757e4be78856268793e0789b70c1620e3

Loader inclui manAudit1767; teste inclui o pack, vetor expected, cinco alternativas, gabarito, fonte, filtros por obra/capítulo/termo e preservação de estados. Workflow renomeado MAN-1741–1767; filtros push e pull_request sincronizados, incluindo MAN-1766 e MAN-1767; removida duplicação do path MAN-1760.

## Testes e baseline

- Gate dedicado push 51910754547: SUCCESS — npm ci, teste Node e npm run build.
- Gate dedicado PR 51910759630: SUCCESS — npm ci, teste Node e npm run build.
- Audit Main Question Banks 51910759655: SUCCESS.
- Full Question Bank Audit 51910759742: SUCCESS.
- CI 51910759628: FAILURE em test-notebook-complete-stems.mjs, Options changed: ANV-0006; hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f vs esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454.
- Baseline main ed166b3, run CI 51626842121: a mesma etapa falhou com o mesmo ID ANV-0006 e os mesmos hashes. Portanto, falha preexistente, não regressão de MAN-1767.
- PSCPP Integral Bank Audit 51910759598: FAILURE em validate-arte-naval-taxonomy.mjs; IDs AN-C10-* em vez de ANV-* e expansões sem question_type/provenance; 3.523 falhas reportadas. É falha localizada em Arte Naval; baseline integral equivalente na main não foi confirmado nesta execução, logo não classificada como preexistente.

## PRs concorrentes

Busca atual encontrou PRs abertos de Manobrabilidade: #430, #419, #428, #431, #429, #426, #427, #425, #424, #422, #423, #402, #420 e #421, além de lotes anteriores. #432 continua OPEN/DRAFT; não houve merge.

## Vercel

- Preview do commit de código c20848f556ec1309d2a3931c95cde0d04a89d62a: READY, deployment dpl_9sMiAa84mGDTwqYKNMwySfzBZHox.
- Preview do HEAD edecbdd03f22cfc73ed11c1750f2bc1dcd4f5f74: BUILDING na última consulta, deployment dpl_785qFE1pxDmKodaR1JseH8Xvwnh6.
- Production READY apenas para main ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc. Nenhuma correção deste PR está publicada.

## Checkpoint e próximo lote

- Pesquisa na Biblioteca por PSCPP_Auditoria_Banco_a_Banco: nenhum resultado encontrado.
- Upload deste checkpoint à Biblioteca falhou com library_storage_limit_exceeded; não foram apagados arquivos.
- Banco ativo permanece Manobrabilidade. MAN-1767 corrigida; gate dedicado SUCCESS.
- Pendências: reconciliar PRs concorrentes; inspeção visual pendente de MAN-1744; concluir itens/fontes ainda não revisados; resolver gates globais.
- Próximo lote: MAN-1768. Não avançar para NAR antes de concluir e publicar Manobrabilidade.
- Nenhum dado de aluno, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou dado Neon foi alterado.
