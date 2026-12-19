# PSCPP_Auditoria_Banco_a_Banco — execução 62 — Manobrabilidade
Data: 17/12/2026

## Reconciliação
- Main/base do PR #422: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- PR #422: OPEN, não merged; branch `audit/manobrabilidade-1634-1643`; HEAD de código desta execução `f75d734d752e07d8d8175fab81617549e384c667`.
- Serving/restaurações/filtros/catálogo conferidos: `lib/question-banks-source.js`, `lib/question-restorations.js`, `lib/question-quality-policy.js`, `lib/question-filters.js`, `data/study/bibliography.js`.

## Revisão individual — MAN-1691
Fonte primária lida diretamente na Biblioteca: Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision (terceira edição), copyright 1989. PDF páginas 291–292; páginas impressas 282–283; Chapter IX, §13.3, “Effects of Narrow Channels”. O catálogo vigente `pna-v3::ch9-s13` cobre as páginas impressas 279–290.

A fonte descreve o caso específico: navio simétrico paralelo ao eixo do canal, mas deslocado lateralmente; o escoamento acelera entre casco e parede próxima e diminui no vão oposto; a força atrai o navio para a parede próxima e o momento tende a girar a proa para a parede distante. O caso centrado e simétrico não produz força lateral nem momento de guinada.

- ID: MAN-1691 preservado.
- Gabarito: A preservado.
- Enunciado reconstruído para testar a configuração geométrica e a direção da força/momento.
- Cinco alternativas reconstruídas e distintas; uma única combinação compatível com §13.3.
- Justificativa individualizada e localizador específico §13.3, pp. 282–283 (PDF pp. 291–292).
- Módulo, topic_code, topic_id, chapter_id, dificuldade, estilo e bibliografia preservados.
- Comparação direcionada com família de itens de efeito de banco; não é busca exaustiva de todas as duplicidades semânticas.
- Figuras 105–106 não foram usadas; a conclusão decorre do texto explícito da §13.3.

## Implementação
- Novo pack: `data/question-restorations/manobrabilidade-audit-lote-185.json`.
- Commit do pack: `f878f10aa7ac576532b4a9c22a5d1851f95b8f66`.
- Loader atualizado: `lib/question-restorations.js`, import e registro no mapa `auditedContentEdits.manobrabilidade`.
- Commit do loader: `57e0654a30fe3936796c6051ed81b7e2c3ce36ee`; pack revisto para reduzir sobreposição semântica: `241ec7c6fbd0464724dc21471ea1b6b710900f97`.
- Teste cumulativo do lote 184 ampliado para verificar MAN-1691: ID, gabarito, cinco opções, localizador, taxonomia, serving e preservação do estado de qualidade/quarentena.
- Commit do teste inicial: `f75d734d752e07d8d8175fab81617549e384c667`; teste ajustado ao objetivo mais específico: `feca3d972a5619eae04927741c9e11c85bdd93bf`.

Nenhuma questão foi reativada por esta alteração: o teste compara o estado de qualidade do registro canônico com a restauração e exige que itens inativos/em quarentena permaneçam fora do serving.

## Gates e deploy
- No início desta execução, o HEAD anterior `271f3f7` tinha Lote 184 SUCCESS, Full Question Bank Audit SUCCESS, Audit Main Question Banks SUCCESS e PIANC Quarantine SUCCESS.
- CI anterior falhava em `test:notebook-complete-stems` por ausência de MAN-B003-13 no runtime.
- PSCPP Integral Bank Audit anterior falhava em `validate:taxonomy:arte-naval` (expansões AN-C10 sem IDs/proveniência).
- Para o novo HEAD `f75d734`, GitHub Actions ainda não retornou runs no momento da consulta; status combinado reportou Vercel pending.
- Preview Vercel do SHA `f75d734`: QUEUED, deployment `dpl_CBfpWaTbLXMjVQWWoPGCDh4KWPYj`.
- Produção: READY apenas para main SHA `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; nenhum código deste PR publicado.
- PR #422 não foi merged.

## Pendências mantidas
1. MAN-B003-13: extensão `pscpp-caderno-bloco-003.json` e restauração `notebook-complete-stems.json` localizadas; causa efetiva da ausência no runtime ainda não comprovada. PDF Bertram não localizado/aberto; sem homologação bibliográfica.
2. Divergência de 2.887 questões entre runtime da main (12.157) e PR (9.270) permanece sem reconciliação por banco/extensão/quarentena.
3. MAN-1664/1665 e famílias de redundância continuam em fila; não alteradas nesta execução.
4. PRs concorrentes #404, #411, #417, #419, #420 e #421 precisam de reconciliação de sobreposições.
5. CI e Integral Audit devem ser comparados com baseline antes de qualquer merge.
6. Biblioteca: busca por checkpoint com prefixo solicitado não encontrou arquivo recente; a pasta de checkpoints tem somente registros antigos. O checkpoint desta execução foi persistido no GitHub porque a Biblioteca não apresenta um artefato recente com esse prefixo.

## Preservações
Banco canônico não editado; banco separado do Simulado PSCPP não editado; nenhum dado/histórico de aluno ou estado de atividade alterado; nenhuma questão em quarentena reativada; Neon não utilizado.

## Próximo lote
Permanecer em Manobrabilidade: recolher Actions e Preview do SHA `f75d734`; resolver MAN-B003-13 com instrumentação da cadeia e fonte Bertram; reconciliar a diferença de runtime; continuar MAN-1664/1665 e respectivas famílias somente após cotejo e teste de serving.
