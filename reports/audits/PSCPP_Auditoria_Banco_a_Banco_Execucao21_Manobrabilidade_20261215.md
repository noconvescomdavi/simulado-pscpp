# PSCPP_Auditoria_Banco_a_Banco — Execução 21 — Manobrabilidade

Data: 15/12/2026

## Reconciliação da versão vigente

- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js`.
- Restaurações e overrides: `lib/question-restorations.js`.
- Catálogo: `data/study/bibliography.js`; obra `pna-v3`, Chapter IX §13 cadastrada no catálogo.
- PR #422 OPEN, base main, sem merge. A branch contém commits anteriores até o lote 181 e as alterações deste lote.
- A biblioteca foi consultada pelo prefixo solicitado; não foi localizado checkpoint anterior com esse prefixo. O checkpoint desta execução foi versionado no repositório.

## Fonte primária

LEWIS, Edward V. (ed.). *Principles of Naval Architecture*, Volume III, Second Revision (third edition), SNAME, copyright 1989, first printing November 1989. Arquivo da Biblioteca: `file_00000000cc94820e96e089a66666040b`; cadastro `libfile_a1e618858e888191ad2c56aa36d4ad01`.

Páginas conferidas diretamente no PDF:
- §13.3, *Effects of Narrow Channels*: páginas impressas 282–283; PDF 291–292.
- §13.4, *Interaction Between Two Vessels*: páginas impressas 287–289; PDF 296–298.

## Lote individual concluído — MAN-1691 e MAN-1692

| ID | Foco reconstruído | Referência | Gabarito antes/depois |
|---|---|---|---|
| MAN-1691 | Estabilidade posicional com controles fixos e realimentação de distância às margens em canal simétrico | Lewis, Chapter IX §13.3, pp.282–283 / PDF 291–292 | A / A |
| MAN-1692 | Posições de maior risco (3 e 5) na ultrapassagem, inversão de leme e limitação pela separação transversal | Lewis, Chapter IX §13.4, pp.287–289 / PDF 296–298 | B / B |

### Evidência e duplicidade semântica

- MAN-1691: §13.3 afirma que nenhum navio possui estabilidade posicional com controles fixos em relação ao eixo do canal; manter a trajetória requer controles manuais ou automáticos, e o automático precisa receber sinal contínuo da distância às margens. O item foi diferenciado de MAN-259/260 (almofada de pressão/sucção e compensação do efeito de banco) e dos registros que apenas repetiam a formulação genérica de forças laterais/momentos.
- MAN-1692: §13.4 descreve a dependência das forças/momentos em relação às separações longitudinal e transversal, aos ângulos de guinada e aos portes relativos. A discussão de Newton identifica as posições 3 e 5 como fases de maior risco, com atração/momento de interação e necessidade de inversão rápida do leme. O item foi diferenciado dos IDs MAN-3312, MAN-1044, MAN-2772, MAN-1152, MAN-2232, MAN-1908, MAN-1476, MAN-2016, MAN-2448 e MAN-2664, que repetem a afirmação genérica sobre sucção/repulsão em encontros e ultrapassagens.
- As cinco alternativas foram reconstruídas para cada item; justificativas individualizam o fundamento e os distratores.
- Gabaritos A e B preservados; nenhum answer-key change.
- IDs, topic_id, topic_code, módulo, dificuldade, estilo e tracking.topic.id preservados.
- `chapter_id`/tracking.chapter mantidos em `pna-v3::ch9-s13`; tracking.section individualiza §§13.3 e 13.4.
- A camada de restauração herda o estado de atividade/quarentena do canônico; nenhum item foi reativado.

## Implementação

- Pack: `data/question-restorations/manobrabilidade-audit-lote-182.json`.
- Loader: import e integração do pack em `lib/question-restorations.js`, mapa `auditedContentEdits.manobrabilidade`.
- Teste cumulativo: `scripts/test-manobrabilidade-audit-lote-140.mjs`, agora inclui IDs, gabaritos, locators, taxonomia, filtro por obra/capítulo, serving, duplicidade exata e preservação de atividade/quarentena.
- Workflow: `.github/workflows/manobrabilidade-audit-lote-182.yml`, executa o teste cumulativo e `npm run build`.
- Banco canônico não foi alterado.

## Commits do lote 182

- Pack: `86753249253d35f9c568430ed40ca289913af391`.
- Loader: `ca82905a1da0fab5e3e9a400c2eb851a9175819b`.
- Teste: `3c256c31215ded465b21a2c49a89fcdb82604587`.
- Correção da expressão de normalização de whitespace no teste: `1d96f3d46f5d959a07ca4296fab751d39b691fa2`.
- Workflow: `73b8d30f3851bbc2288c94a0ccaebe3a00d203a0`.

## Testes e deploy

Antes deste lote, no SHA `7f3fe49b33bd769bea59eb395d9f8204f7030ac3`:
- Manobrabilidade Lote 181: SUCCESS.
- Lotes 171, 172, 174, 175, 176 e 180: SUCCESS.
- Full Question Bank Audit: SUCCESS (triagem automatizada, não homologação técnica).
- Audit Main Question Banks: SUCCESS.
- PIANC CGE Quarantine: SUCCESS.
- CI: FAILURE.
- PSCPP Integral Bank Audit: FAILURE.

CI e auditoria integral permanecem bloqueios globais associados a Arte Naval (ANV-0003 e expansões AN-C10); o diff deste lote não altera Arte Naval. O baseline da causa não foi reexecutado nesta rodada, portanto não se declara falha preexistente comprovada para o SHA novo.

Vercel Preview do SHA anterior `7f3fe49...` está READY (deployment `dpl_8hqenyJ1AeNCTvguZPC4KF8Cw3dQ`). Produção permanece READY somente para main `b3db0c3...`. O novo SHA do lote 182 ainda precisa de checks e Preview próprios. PR #422 permanece OPEN, sem merge.

PRs concorrentes verificados: #404 (MAN-1646), #411/#417 (MAN-1624–1633), #419 (MAN-1669–1678), além de #420/#421 e PRs anteriores de Manobrabilidade. Não há sobreposição de IDs com MAN-1691/1692 identificada, mas todos compartilham potencialmente arquivos de loader/infraestrutura; reconciliar antes de qualquer merge.

## Pendências e próximo lote

- Aguardar workflow do lote 182, testes cumulativos, CI e PSCPP Integral Bank Audit para o novo HEAD.
- Aguardar Preview Vercel READY para o SHA final ou descendente comprovado.
- Continuar no mesmo banco: MAN-1693, MAN-1694, MAN-1695 e MAN-1696.
- Só depois de concluir Manobrabilidade iniciar Navegação em Águas Restritas.
- Arte Naval continua reservada para o fim; saldo dos 1.497 gabaritos deve ser recalculado na versão vigente.

## Preservações

Banco canônico não alterado; banco separado do Simulado PSCPP não alterado; dados/históricos de alunos, estados de atividade/quarentena e Neon não alterados.
