# PSCPP_Auditoria_Banco_a_Banco — execução 22
## Manobrabilidade — MAN-1788 e MAN-1789 — 30/12/2026

Main `ed166b3cab90597c527b286c8fe526d873f1260d`; canônico `data/questions/manobrabilidade.json` blob `7d91a960b5901e1595e723d0382ddd3693616a62` (4.089 registros). Serving main `lib/question-banks-source.js` blob `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`; loader main `lib/question-restorations.js` blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`; catálogo `data/study/bibliography.js` blob `e5ab2901f77987859aa4148b8b08189a508e7472`.

### Achado
MAN-1788 duplicava semanticamente MAN-1734 (definição geral do zig-zag 10°/10°); MAN-1789 duplicava MAN-1735 (definição geral do primeiro sobressinal). IDs preservados e tarefas diferenciadas por aplicação: MAN-1788 identifica o terceiro execute em cenário; MAN-1789 calcula sobressinal numérico 17°−10°=7°.

### Fonte primária
IMO Resolution MSC.137(76), adopted 4 December 2002, Annex 6 §§4.2.5–4.2.6.3, pp. impressas 3–4 (MAN-1788); §§4.2.6.2 e 4.2.7, p.4 (MAN-1789). Fonte oficial: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf

### Resultado individual
- MAN-1788: gabarito C preservado; cinco alternativas; resposta única: terceiro execute quando o rumo alcança 10° para o lado oposto do rumo original, invertendo novamente o leme.
- MAN-1789: gabarito D preservado; cinco alternativas; resposta única: primeiro ângulo de sobressinal = 17°−10° = 7° após segundo execute.
- Localizadores específicos, taxonomy/tracking e proveniência incluídos.

### Implementação
Pack `data/question-restorations/manobrabilidade-auditoria-man1788-1789.json`; loader `lib/question-restorations.js`; teste `scripts/test-manobrabilidade-1788-1789.mjs`; workflow `.github/workflows/manobrabilidade-1788-1789.yml`.
Commits: pack `3cd848ea8c9b46e597ffd0ffd767cf71729d9994`; loader `85357fb4662449051e13a2a5b981a3d56ddc7c24`; teste `222e215b7ed00de75c8ad284417e3027d1238e65`; workflow/HEAD `e52f0eaded69a1cf888e7775ce3a70eadf94b0da`.

### Validação/publicação
Workflows push no HEAD: MAN-1788–1789 run 52794603244 QUEUED; MAN-1787 run 52794603176 QUEUED; MAN-1777–1780 run 52794603193 QUEUED. Vercel Preview exato `e52f0ead...`: `dpl_5GKU7iNpUVP25MfpbftwDHay6yXQ` QUEUED. Production `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc` READY para main `ed166b3...`; nenhuma correção publicada. PR #432 OPEN/DRAFT, sem merge.

### Preservação e pendências
Canônico, banco separado Simulado PSCPP, dados/histórico/atividade/quarentena e Neon não alterados. MAN-1790–1794 permanecem duplicidades semânticas candidatas de MAN-1736–1740 e exigem lote próprio. MAN-1781 continua bloqueada pela autorização de §17.9; MAN-3915 depende de fonte primária. Próximo lote: MAN-1790–1794. Não iniciar NAR.
