# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 24

Data: 2026-12-21

## Baseline
- main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- question-banks-source.js: 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed.
- Loader main: a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Catálogo main: e5ab2901f77987859aa4148b8b08189a508e7472.
- Biblioteca /PSCPP_Auditoria/Checkpoints não contém checkpoint com o prefixo requerido; execução 23 recuperada no GitHub.

## MAN-1684 — revisão e correção
- Fonte primária oficial: IMO Resolution MSC.137(76), adotada 4 December 2002, Annex 6 §§4.2.2–4.2.6, PDF pp.3–4.
- URL: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
- §4.2.2: turning circle para ambos os bordos, 35° ou máximo permitido, após aproximação estável e yaw rate zero. §4.2.3: advance é distância percorrida pelo ponto médio na direção do rumo original até mudança de 90°. §§4.2.5–4.2.6: zig-zag e procedimento 10°/10°; §§4.2.7–4.2.8 definem overshoot.
- I falsa (advance não é diâmetro do hélice); II falsa (overshoot não é calado); III verdadeira (turning circle); IV verdadeira (zig-zag). Gabarito D preservado e resposta única.
- Enunciado genérico/truncado e localizador amplo corrigidos. Taxonomia msc137::annex6 preservada; catálogo main contém essa entrada.
- ID, gabarito, banco canônico, tracking, taxonomia e atividade preservados.

## Implementação
- Pack data/question-restorations/manobrabilidade-msc137-1684.json, blob 6fb6371cdc0fb57aff31e4af03afd89b49d8bbae.
- Loader branch lib/question-restorations.js, blob cd2c48d5fe58d1d100b675b0a2f4aeb9978e6cd0; novo pack servido em auditedContentEdits.manobrabilidade.
- Teste scripts/test-manobrabilidade-man1684.mjs, blob b1d1a321fb081ecb971203825eac7976eaafa7dd.
- package.json blob d131b34508c79377e6f6cd9bcd46f78cab698776; scripts de MAN-1682 e MAN-1684 incluídos em validate.
- Commits: pack e5a6107db414c1354b0f9a054602edfe40e1677a; loader 618a13e8f920e21ffc7e3a4480786ec594bc0643; teste eea7f87aff70102cde6c6a846df2c377a007b522; package 3954b03e4417e0a3b54cd2e22c5afe1ba47cfe98.
- Read-back dos arquivos confirmado; teste ainda sem resultado de execução. Não declarar PASS.

## PRs, checks e publicação
- PR #419 OPEN/DRAFT; branch 28 commits ahead, 0 behind; PR #427 OPEN e altera o mesmo loader, requer reconciliação antes do merge.
- Commit e6d15d342123b7514f1f8a023f859caa89ec3990: CI FAILURE em ANV-0006; Audit Main e Full Question Bank Audit SUCCESS; PSCPP Integral Audit FAILURE em taxonomy arte-naval/AN-C10. Falha integral não classificada como preexistente sem baseline equivalente.
- Main baseline b3db0c3... também tem CI FAILURE na mesma etapa; comparar logs completos no próximo ciclo.
- Após commits desta execução, workflows estavam QUEUED.
- Preview e6d15d... READY (não produção). Preview do SHA 3954b03... QUEUED. Production READY somente em main b3db0c3...; sem correção do PR publicada.

## Pendências e próximo lote
- MAN-1683: próximo ID; investigar IMO MSC/Circ.1053 Appendix 4 (curva espiral) na fonte primária.
- MAN-1685: movimento a ré; localizar fonte primária.
- MAN-3915: Larsson & Raven Chapter 1, fonte primária indisponível na busca atual da Biblioteca; manter dependência.
- MAN-1675–1678: proveniência corrigida, revisão individual completa pendente.
- MAN-1674, 1679, 1680, 1681 e 1682: revisão documentada em checkpoints/PR, ainda não publicada; validar serving e integrar loader concorrente.
- Manobrabilidade continua aberta; não iniciar Navegação.
- Arte Naval: 1.497 é saldo histórico; recálculo reservado para o fim da fila.

Nenhum merge, deploy de produção, alteração de banco canônico, dados de alunos, histórico, atividade, quarentena, Neon ou banco separado do Simulado PSCPP foi realizado.