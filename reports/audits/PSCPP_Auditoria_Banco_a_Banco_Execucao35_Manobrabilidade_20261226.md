# PSCPP_Auditoria_Banco_a_Banco — execução 35 — Manobrabilidade — 2026-12-26

## Reconciliação
- Repositório: https://github.com/noconvescomdavi/simulado-pscpp
- Base do PR #432: main `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros; preservado.
- Catálogo em main `data/study/bibliography.js`: blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader em main `lib/question-restorations.js`: blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Serving em main `lib/question-banks-source.js`: blob `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`.
- PR #432 OPEN/DRAFT, base main, head `d03ec4d44a1a5e095a3707a7f1836ba28635a4aa`; não integrado.
- Busca na Biblioteca por `PSCPP_Auditoria_Banco_a_Banco`: nenhum arquivo retornado nesta execução. Os checkpoints anteriores registram falha `library_storage_limit_exceeded`; não declarar gravação na Biblioteca.

## Lote desta execução
MAN-1769 já teve revisão individual e override na execução anterior. O gate do SHA `2bdab7b8554ba4e1eb8e0c83f230330e62deaf09` falhou por defeito do próprio teste:
`assert.ok(man1769.source.locator.includes("§6.2"))`.
O registro usa o localizador `Chapter VI — Propulsion, §6 Geometry of the Screw Propeller, §§6.1–6.2`; logo o teste estava procurando forma textual que não consta do campo, apesar de o intervalo cobrir a seção 6.2. Corrigida a asserção para `§§6.1–6.2` no commit `d03ec4d44a1a5e095a3707a7f1836ba28635a4aa`. Trata-se de correção de teste, não mudança no conteúdo nem no gabarito.

## Itens revisados nesta fila
- MAN-1767: impulso axial; Lewis PNA Vol. II (1988), Chapter VI §§2.1 e 2.3, pp. impressas 131–132; gabarito C.
- MAN-1768: torque pela teoria dos elementos de pá; Lewis PNA Vol. II, Chapter VI §2.5, pp. impressas 135 e 139–140; gabarito C.
- MAN-1769: passo geométrico da hélice; Lewis PNA Vol. II, Chapter VI §6.2, pp. impressas 164–165; gabarito D.
Todos preservam IDs, módulo/tópico e estados de atividade. Overrides separados, conectados ao loader. Banco canônico não foi editado.

## Testes do SHA anterior
Run dedicado `51923674030`: npm ci SUCCESS; teste Node FAILURE por asserção acima; build SKIPPED. Log do job confirmou precisamente a divergência lexical.
Run `51923673996`: PSCPP Integral Bank Audit FAILURE na validação de taxonomia Arte Naval.
Run `51923674014`: CI FAILURE em Complete assertion stems and shared component regression.
Run `51923673996`/global taxonomy: AN-C10-* vs ANV-* e expansões sem question_type/provenance são baseline pendente de Arte Naval; não atribuir a Manobrabilidade.
Full Question Bank Audit e Audit Main Question Banks: SUCCESS no SHA anterior.

## Novo gate
SHA corrigido: `d03ec4d44a1a5e095a3707a7f1836ba28635a4aa`.
Runs PR:
- PSCPP Integral Bank Audit: in_progress/pending — undefined
- Manobrabilidade MAN-1741–1769: in_progress/pending — undefined
- CI: in_progress/pending — undefined
- Audit Main Question Banks: in_progress/pending — undefined
- Full Question Bank Audit: in_progress/pending — undefined

## Deploy
Último Preview observado antes da correção: `dpl_2mrqdonHPHD6Zg2L3dZBC4ZF153f`, READY para SHA `2bdab7b8554ba4e1eb8e0c83f230330e62deaf09`; não cobre o novo SHA.
Production: deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`, READY para main `ed166b3cab90597c527b286c8fe526d873f1260d`; nenhum override da auditoria publicado.

## PRs concorrentes
Permanecem abertos, entre outros: #431, #430, #429, #428, #427, #426, #425, #424, #423, #422 e #419. #430 depende da branch do #429. Necessária reconciliação de conflitos/duplicidade e baseline dos testes antes de integração. PR #432 permanece draft.

## Próximo lote
Retomar o gate do SHA `d03ec4d`; se teste e build passarem, iniciar revisão individual MAN-1770 na mesma fila Manobrabilidade. Não iniciar Navegação em Águas Restritas até concluir, reconciliar e publicar Manobrabilidade.

## Integridade
Nenhum dado de usuário, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado. Nenhuma questão em quarentena foi reativada.
