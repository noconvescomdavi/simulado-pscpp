# PSCPP_Auditoria_Banco_a_Banco — execução 15 — Manobrabilidade

Data: 2026-12-27. Banco único: Manobrabilidade.

## Versão reconciliada
- Main: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Loader `lib/question-restorations.js`: blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo `data/study/bibliography.js`: blob `e5ab2901f77987859aa4148b8b08189a508e7472`.

## Revisão individual MAN-1781
Registro canônico: gabarito A, topic_code 3.25, módulo 3, Escoamento do propulsor sobre o leme. O enunciado afirma que o escoamento do propulsor pode elevar a velocidade local e a efetividade do leme.

Fonte primária: Lewis, *Principles of Naval Architecture*, Volume III, Second Revision, 1988, Chapter IX, §17.9 “Effects of Propulsion Plant and Propellers”. PDF da Biblioteca: página PDF 411 / impressa 402 descreve aumento de velocidade média sobre a área do leme (`Vr/V`) devido ao slip; PDF 410 / impressa 401 descreve a componente tangencial do jato rotativo incidindo no leme e o momento de guinada. Página PDF 412 / impressa 403 desenvolve efeitos sobre estabilidade e giro.

Defeito comprovado: a fonte canônica de MAN-1781 aponta incorretamente Chapter IX §14 e edição “2nd Revision, 1989”. O PDF primário é 1988 e o conteúdo é de §17.9. O catálogo atual tem `pna-v3::ch9-s14` (pp.300–324), mas não seção específica `ch9-s17`/§17.9. A resposta A é a pretendida, porém os distratores são absolutos e fracos. Não foi aplicado código nesta execução; a correção deverá adicionar seção ao catálogo, reconstruir alternativas e alinhar source/taxonomy/tracking/tags. Gabarito permanece provisório, não homologado.

## Estado de PR, testes e produção
- PR #432 OPEN/DRAFT, HEAD `52a1bb881d85d1b11fa9f2ef2e3e1cad96eb991b`, base main `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Gate individual MAN-1777–1780 SUCCESS; Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS.
- CI FAILURE e PSCPP Integral Bank Audit FAILURE; não houve merge.
- Preview Vercel do SHA `52a1bb88` READY: `dpl_F3UVWgCYmXZoNjJV1E2J43GkLQqa`.
- Production READY apenas para main `ed166b3cab90597c527b286c8fe526d873f1260d`; não contém as correções do PR.
- PRs #432, #433, #434 e #435 permanecem abertos, sem merge.

## Próximo lote
1. Corrigir MAN-1781 com seção catalográfica §17.9 e teste de serving/filtros.
2. Revisar MAN-1782 com fonte própria.
3. Resolver MAN-3915 quando o PDF primário Larsson & Raven (2010) estiver acessível.
4. Continuar em Manobrabilidade; não iniciar NAR antes da conclusão e publicação segura do banco.

Nenhum dado de aluno, histórico, Neon, banco separado do Simulado PSCPP ou estado de quarentena foi alterado.
