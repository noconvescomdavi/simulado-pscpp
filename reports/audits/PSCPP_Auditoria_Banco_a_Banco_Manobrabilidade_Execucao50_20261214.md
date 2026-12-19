# PSCPP_Auditoria_Banco_a_Banco — execução 50

## Banco ativo: Manobrabilidade
Data: 14/12/2026
Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 questões.
Serving: `lib/question-banks-source.js`; restaurações/overrides: `lib/question-restorations.js`; filtros: `lib/question-filters.js`; catálogo: `data/study/bibliography.js`.

## Lote 175 — MAN-1683–MAN-1686
Revisão individual e correções editoriais/bibliográficas preparadas em `data/question-restorations/manobrabilidade-audit-lote-175.json`.
- MAN-1683, gabarito C preservado: Dieudonné spiral; Lewis PNA III, Chapter IX §4.3, páginas impressas 202–204 / PDF 211–213. Corrigida a atribuição indevida à IMO MSC.137, que não define o ensaio espiral direto; reescrito procedimento com sequência de ângulos de leme e taxa de guinada em regime.
- MAN-1684, gabarito D preservado: questão assertiva restrita à definição de avanço; IMO MSC.137(76), Annex 6 §4.2.3, p.3. Separados avanço (90°) e diâmetro tático (180°), removidas proposições de outros tópicos.
- MAN-1685, gabarito E preservado: movimento a ré/backing; Lewis PNA III, Chapter IX §10.9, p.263 / PDF p.272. Reescrito para refletir a relação trabalho–energia e a cautela de que não há velocidade a ré universal fixada pelo texto.
- MAN-1686, gabarito A preservado: condições de aplicação e critérios de manobrabilidade; IMO MSC.137(76), Annex 6 §§5.2–5.3, p.5. Reescrito com condições de ensaio e grupos de critérios concretos.

Fontes primárias: PDF da Biblioteca `Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf` (Drive ID `1Za6N1Cbbo6v_ZZ-g1UxFWQ82SLsMrOjp`); IMO MSC.137(76) oficial: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf. Bibliografia DPC 2026 consultada para escopo de capítulos e obras.

Duplicidade: busca literal normalizada no canônico não encontrou cópias exatas para os quatro enunciados originais. Contagens por tópico são grupos amplos, não prova de duplicidade semântica. MAN-1679 e MAN-1681 permanecem pendentes de análise de famílias candidatas, sem alteração.

## Implementação
PR #422, branch `audit/manobrabilidade-1634-1643`, head `8b0600208fb8bc23bc8538637e4a1155cf78ffed`.
- Pack 175 criado; loader atualizado para aplicar o pack por último; teste cumulativo atualizado; workflow dedicado `.github/workflows/manobrabilidade-audit-lote-175.yml` criado.
- Commits: pack `c8cee2d2b78a585cfd6d57c16b73613cc4216875`; loader `41c7cd071533d2123979eebbbae4aa0bad2c168d`; teste `26b5ec11eb8eb068949b11e4ffd1fa2ef2ea0b0d`; workflow/head `8b0600208fb8bc23bc8538637e4a1155cf78ffed`.
- Gabaritos, IDs, módulo, topic_code, dificuldade, estilo, topic_id histórico e estados foram preservados no pack. Banco canônico não alterado.

## Testes/deploy no SHA 8b0600208fb8bc23bc8538637e4a1155cf78ffed
- Workflow dedicado Lote 175 run `49400111438`: IN_PROGRESS; `npm ci` passou; teste runtime/serving/taxonomia/filtros em execução; build pendente.
- PSCPP Integral Bank Audit run `49400111224`: IN_PROGRESS em auditoria semântica; gates posteriores ainda pendentes.
- Vercel Preview deployment `dpl_5VTCaHRffWMrCVWZSVS3GPvY3tVW`: QUEUED para SHA exato.
- Produção continua READY somente para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; nenhuma correção do lote publicada.
- Nenhum merge executado; não contornar proteções ou gates.

## Pendências e próximo passo
1. Recolher resultado do workflow 175, build, Integral Audit, CI global e Vercel Preview para SHA `8b06002...`.
2. Corrigir somente falhas comprovadas no lote, mantendo proteção de quarentena.
3. Tratar MAN-1679 e MAN-1681, pendentes por duplicidade semântica candidata.
4. Continuar Manobrabilidade; não iniciar Navegação em Águas Restritas antes de concluir todos os IDs pendentes.
5. Reconciliar PRs concorrentes #419, #404, #411 e #417 antes de eventual integração.

## Integridade
Nenhuma alteração em banco separado do Simulado PSCPP, dados/histórico de alunos, estado de atividade/quarentena ou Neon. Banco canônico preservado. PR aberto, sem merge. Produção sem atualização.
