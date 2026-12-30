# PSCPP — Auditoria banco a banco | Execução 75
Data: 2026-12-28
Banco ativo: Manobrabilidade
Status: MAN-3918 corrigida individualmente e conectada ao serving; teste e build aguardando GitHub Actions; PR #432 aberto; nenhuma integração à main ou publicação em produção.

## Reconciliação
- Main: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo: data/study/bibliography.js; blob e5ab2901f77987859aa4148b8b08189a508e7472; pna-v3 e pna-v3::ch9-s6 confirmados.
- Serving: lib/question-banks-source.js; blob 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed; aplica applyContentEditorialRestoration no fluxo servido.
- Loader branch: lib/question-restorations.js; blob 60082c143248a59246e99f05f9ba76754be0aa5c antes dos últimos commits.
- PR #432: branch audit/manobrabilidade-1741-1743-fontes-20261224; HEAD após workflow f8cfd506f4642a00d5037ac75dbeede7e1251ae1; 354 commits ahead, 0 behind da main.
- Branch audit/manobrabilidade-lote-74 era antiga e não é a cabeça do PR #432; nenhuma escrita foi feita nela.

## MAN-3918 — fonte primária e evidência
E. V. Lewis (ed.), Principles of Naval Architecture, Volume III, Second Revision, 1988, Chapter IX, Section 6.
Cópia integral da Biblioteca: “Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf”.
- §6.1, página impressa 209 / PDF 218: advance é medido longitudinalmente desde execute até a posição de 90°; transfer é lateral até 90°; tactical diameter é lateral até 180°.
- Fig. 20, p. 209 / PDF 218, inspecionada visualmente: confirma os marcos geométricos de advance, transfer, tactical diameter e steady turning radius.
- §6.2 e Fig. 21, p. 210 / PDF 219, inspecionadas: distinguem as fases transitórias da terceira fase estacionária.
- §6.1–6.2: na fase estacionária, taxa de guinada e velocidade de avanço são constantes e a trajetória é circular na ausência de forças externas significativas.
- §6.3, p. 211 / PDF 220: equilíbrio final, raio constante, r' = rL/V e R = V/r; para magnitude, R=V/|r| com r em rad/s.
- Equações (25)–(27), PDF p. 220.

Diagnóstico original:
- I misturava rótulo “fase estacionária” com descrição da fase transitória.
- II tinha cabeçalho “força lateral do leme” e descrevia transferência após 180°, que é diâmetro tático.
- III usava “centro instantâneo” e “ponto de referência” sem delimitar o ponto do navio.
- IV omitia o marco de 90° na transferência.
- Verdadeiro/falso original F-F-V-V; gabarito D não estava comprovadamente errado.
- Bloco 094 identificou seis fragmentos reutilizados em alternativas de MAN-3626, 3629, 3632, 3635 e 3638, sem afirmativa integral duplicada.

## Correção aplicada
- Novo arquivo: data/question-restorations/manobrabilidade-pna-v3-man3918.json.
- ID MAN-3918 preservado; gabarito D preservado; cinco alternativas; enunciado reconstruído para testar as definições sem permutas de rótulos.
- Justificativa explica I/II falsas e III/IV verdadeiras; explicita R=V/|r| e unidades.
- Source locator e tracking.section atualizados para Chapter IX §§6.1–6.3, pp. impressas 209–211 / PDF 218–220, Figs. 20–21, Eqs. (25)–(27).
- Taxonomia pna-v3 / pna-v3::ch9-s6, topic_code PSCPP.V4.AST.10019, module, difficulty, style e provenance preservados.
- Tags originais, inclusive cobertura-v2, preservadas. Nenhum active/status foi alterado; questionQualityState deve continuar inativa por legacy-tag:cobertura-v2. Nenhuma questão foi reativada.
- Loader importa manPnaIII3918 e adiciona seu registro a auditedContentEdits; serving usa applyContentEditorialRestoration.

## Teste e CI
- scripts/test-manobrabilidade-3918.mjs: verifica conteúdo servido, ID, D, 5 alternativas, fonte, taxonomia, filtros corretos/incorretos, provenance e preservação da inatividade.
- .github/workflows/manobrabilidade-3918.yml: npm ci, teste individual e npm run build.
- Commits: 99099ac (override), 8799201 (loader), 99b8600 (teste), f8cfd50 (workflow).
- Após f8cfd50, runs MAN-1777–1780 e MAN-1787 estavam QUEUED. O workflow MAN-3918 ainda não apareceu na consulta push; o commit deste checkpoint deve disparar nova execução. Nenhum PASS foi alegado.
- PR #432 permanece OPEN/DRAFT: https://github.com/noconvescomdavi/simulado-pscpp/pull/432.
- PRs concorrentes #431, #433, #434, #435 ainda requerem reconciliação. Nenhum merge.

## Vercel
- Preview f8cfd50: dpl_FSHW5gKaXQaX2unPjJNZLHmaPGmH, QUEUED.
- Preview 99099ac: dpl_F8q326NHH5RFTxdB4uXm2SrQMxDv, BUILDING.
- Preview 8799201: dpl_B3n4kS5a1M4gdAwDE2skitbc1akc, QUEUED.
- Preview 99b8600: dpl_AuCQzVypYsiH4V5RidSDZb7QyVhW, QUEUED.
- Production READY somente para main ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc. MAN-3918 corrigida ainda não publicada.

## Biblioteca
- Busca/listagem não encontrou arquivo com prefixo PSCPP_Auditoria_Banco_a_Banco. O documento cumulativo mais recente com esse prefixo está no GitHub (execução 74). Foi encontrado PSCPP_BLOCO_094_FECHAMENTO_TRIAGEM_PNAIII_20261026_PROPOSTAS.json, status PROPOSTA_NAO_APLICADA, contendo o diagnóstico anterior de MAN-3918.
- Salvar este checkpoint na Biblioteca continua pendente; não foram excluídos arquivos.

## Próximo lote
Continuar somente Manobrabilidade. Aguardar workflow MAN-3918/build; comparar com baseline; reconciliar PR #432 e concorrentes antes de merge. Próximos IDs: MAN-1781 (fonte §17.9), MAN-3915 (fonte primária), MAN-1744 (reconciliar inspeção visual/proveniência), MAN-1754 (sobreposição semântica). Não iniciar Navegação em Águas Restritas até concluir e publicar Manobrabilidade. Preservar banco separado do Simulado PSCPP, dados de alunos, histórico, estados de atividade e quarentena; Neon sem necessidade de leitura não deve ser usado.
