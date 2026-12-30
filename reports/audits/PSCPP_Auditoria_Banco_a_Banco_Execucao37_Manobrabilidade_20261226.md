# PSCPP_Auditoria_Banco_a_Banco — Execução 37 — Manobrabilidade — 2026-12-26

## Reconciliação
- Repositório noconvescomdavi/simulado-pscpp; default branch main.
- Main vigente: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- PR #432 OPEN/DRAFT, base main ed166b3; HEAD inicial f512e871a854874f2c79873ff630311c7e672cb2.
- Tree do HEAD contém overrides MAN-1767–1770 e checkpoints Exec34–36. Busca específica na Biblioteca não encontrou checkpoint com o prefixo.
- Catálogo main data/study/bibliography.js SHA e5ab2901f77987859aa4148b8b08189a508e7472; pna-v2 e pna-v2::ch6-s7 já cadastrados.
- Serving: lib/question-restorations.js (auditedContentEdits) e lib/question-banks-source.js; override aplicado antes do filtro de atividade. Banco canônico intacto.

## MAN-1771 — revisão individual
- Canônico: gabarito A, topic_code 2.15, Cavitação; molde genérico de segurança/manobra, alternativas e explicação repetitivas, localizador amplo.
- Fonte primária na Biblioteca: Lewis (ed.), Principles of Naval Architecture, Volume II, Second Revision (1988), Chapter VI, §7.2 Types of Cavitation.
- Páginas impressas 174–175 / PDF 183–184. Página impressa 175: sheet cavitation começa na aresta de ataque do dorso/face de sucção em ângulo de ataque positivo; na face de pressão em ângulo negativo. Bubble cavitation inicia no meio da corda/espessura máxima.
- Nova questão discrimina localização da sheet cavitation sob ângulo positivo; cinco alternativas distintas; A é a única compatível; gabarito A e ID preservados.
- Taxonomia preservada: pna-v2::ch6-s7; módulo 2; topic_code 2.15.
- Override data/question-restorations/manobrabilidade-auditoria-man1771.json; loader import/map, teste expected/pack/assertions e workflow PR/push filters atualizados.
- Catálogo sem alteração: obra e capítulo já cadastrados.

## Validação anterior
- HEAD f512e871 gate dedicado MAN-1741–1770 SUCCESS (run 51936382580): npm ci, teste Node, npm run build SUCCESS. Não cobre MAN-1771.
- Audit Main Question Banks SUCCESS (51936382596); Full Question Bank Audit SUCCESS (51936382608).
- CI FAILURE (51936382607) em ANV-0006; PSCPP Integral Bank Audit FAILURE (51936382633) em taxonomia Arte Naval. Não atribuídos ao lote Manobrabilidade.
- Novo gate MAN-1771 ainda precisa concluir após o commit.

## Vercel
- Production READY somente para main SHA ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc. Correções do PR não publicadas.
- Preview checkpoint f512e871 READY, deployment dpl_BBE4waWCjiFW3oMarpTP77P62fSj. Novo HEAD ainda precisa Preview READY.

## Pendências
1. Aguardar Actions do novo HEAD: npm ci, teste serving/filtros, build.
2. Confirmar Preview READY para SHA exato ou descendente.
3. Reconciliar PRs concorrentes de Manobrabilidade antes do merge.
4. MAN-1759: cópia primária autorizada; MAN-1744: inspeção visual; MAN-1754: análise de sobreposição semântica.
5. Próximo lote MAN-1772; permanecer neste banco.
6. Não alterar dados de alunos, histórico, estados de atividade/quarentena, banco separado do Simulado PSCPP ou Neon.