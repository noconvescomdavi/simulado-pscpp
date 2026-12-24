# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 11
Data: 2026-12-21

## Resultado desta rodada
**Lote individual revisado: MAN-1674.** A correção existente no PR #419 foi cotejada com a fonte primária, o catálogo bibliográfico e o loader da branch. Não foi necessário alterar o conteúdo do pack nesta rodada. A questão está tecnicamente sustentada no escopo individual abaixo; o banco Manobrabilidade como um todo continua NÃO homologado.

## Baseline reconciliada
- Repositório: noconvescomdavi/simulado-pscpp
- main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob canônico: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Registros: 4.089
- Loader main: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`
- Fonte dos bancos: `lib/question-banks-source.js`, blob `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`
- Catálogo: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`

## MAN-1674 — cotejo técnico individual
- Registro canônico lido no blob vigente: ID MAN-1674, gabarito D.
- Defeito do original: enunciado metalinguístico/repetitivo; distratores vagos e justificativa genérica.
- Fonte primária inspecionada: Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision, First Printing, November 1989, Chapter IX, §14.7, página impressa 310 (PDF p.319), arquivo Library “Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf”.
- Evidência textual na p.310: na configuração prática, a parte móvel incorpora área de compensação à vante da linha de centro da madre para reduzir o torque no leme.
- Catálogo vigente: entrada `pna-v3`; seção `ch9-s14`, “Chapter IX — Section 14: Hydrodynamics of Control Surfaces”, pp.300–324. §14.7 e p.310 estão dentro do intervalo catalogado. Não foi necessário ampliar catálogo nem criar seção fora do recorte.
- Pack do PR #419: `data/question-restorations/manobrabilidade-leme-compensado-1674.json`, blob `68179026f11ad66b046171de80765a53a4699a30`.
- Enunciado revisado: pergunta direta sobre qual característica geométrica reduz o torque vencido pela máquina do leme.
- Alternativa D: parte da área à vante da linha de centro da madre, com distribuição de forças reduzindo o momento resultante.
- Distratores A, B, C e E foram diferenciados entre posição integralmente a ré, eliminação indevida de força lateral, transferência do mecanismo ao propulsor e irrelevância da posição da área.
- Gabarito D preservado.
- Justificativa explica por que D corresponde ao texto e por que os quatro distratores não o fazem.
- Resposta única: sustentada pelo trecho primário consultado; não há segunda alternativa compatível com a definição.
- ID preservado. Banco canônico intocado.

## Serving e preservação
Na branch do PR #419, o loader importa o pack MAN-1674 e o inclui no mapa `auditedContentEdits.manobrabilidade`. A função `applyContentEditorialRestoration` faz merge sobre o registro original (`...question`) e mescla `source` e `provenance`; assim os demais campos canônicos, incluindo módulo/taxonomia/tracking e estado, permanecem herdados quando não substituídos pelo pack. O serving em produção ainda não foi validado, pois a branch não foi integrada à main.

## PRs concorrentes — estado reconciliado
- PR #419: OPEN, DRAFT, head `f082fea19c3bd060fcd0ffa54520dcc6b35960ec`, base main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`. Contém MAN-1674, MAN-1679, MAN-1680 e o loader que agrega os packs.
- PR #422: OPEN, não draft; diff efetivo consultado contém apenas `scripts/test-manobrabilidade-audit-lote-140.mjs`. Não há packs de questões nem alteração de loader nesse diff. O texto do PR não basta para declarar lotes 140–174 integrados.
- PR #427: OPEN, não draft; head `5da2b275a1f8da54260cba557f4bcca536de1138`, base main. Contém override MAN-1681 e alteração concorrente do mesmo `lib/question-restorations.js`. Deve ser reconciliado com #419 antes de merge; nenhum merge foi feito.

## Testes e deploy
- Main baseline: CI run 47036549408 FAILURE em `Complete assertion stems and shared component regression`; auditorias `Audit Main Question Banks` e `Full Question Bank Audit` SUCCESS. A falha baseline é anterior às branches.
- PR #419 head f082fea: CI FAILURE; auditorias de bancos SUCCESS.
- Preview Vercel do PR #419: READY, deployment `dpl_996Wbm8v8H4DVvYkxEQc9LsykFXM`, SHA f082fea. É Preview, não produção.
- Produção Vercel: READY somente para main SHA b3db0c3ddda46c7deb87ae239a0ef33f848c8341. MAN-1674 ainda não está publicada.
- PR #427 head 5da2b: CI FAILURE e PSCPP Integral Bank Audit FAILURE; auditorias estruturais SUCCESS. Preview READY, não produção.
- Nenhum merge ou promoção de deployment foi executado.

## Estado acumulado e próximo lote
- MAN-1674: cotejo primário individual concluído; correção existente em PR #419; aguardando gates, reconciliação dos PRs e publicação.
- MAN-1679: correção documentada no PR #419; serving não publicado.
- MAN-1680: correção documentada no PR #419; serving não publicado.
- MAN-1681: correção em PR #427; loader concorrente precisa ser reconciliado.
- MAN-1675–1678: pack no PR #419; não reavaliados individualmente nesta rodada.
- MAN-1682 e MAN-3915: pendentes.
- MAN-1674 fonte: Lewis PNA III, §14.7, p.310 (PDF p.319), diretamente inspecionada nesta rodada.
- Próximo lote: continuar Manobrabilidade; priorizar MAN-1680/MAN-1681 serving e reconciliação dos loaders, depois retomar IDs pendentes. Não avançar para Navegação em Águas Restritas antes de fechar Manobrabilidade.

## Integridade
Não houve alteração do banco canônico, banco separado do Simulado PSCPP, dados/histórico de alunos, estados de atividade, quarentena ou Neon.
