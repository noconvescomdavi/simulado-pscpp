# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 21

- Data: 2026-12-21
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Loader main: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo main: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- PR: #419, branch `audit/manobrabilidade-lemes-1669-1673-20261210`.

## Revisão individual MAN-1680

O registro canônico tinha enunciado metalinguístico repetitivo, quatro distratores implausíveis e localizador amplo. A fonte primária foi aberta e cotejada diretamente: IMO Resolution MSC.137(76), adotada em 04/12/2002, Annex 6 §§4.2.5–4.2.7, PDF pp.3–4. A §4.2.5 define o zigue-zague como aplicação alternada de leme após desvios predeterminados de rumo; §4.2.6 detalha a sequência 10°/10°; §4.2.7 define o primeiro overshoot após a segunda execução. O gabarito E é preservado.

- Pack novo: `data/question-restorations/manobrabilidade-msc137-1680.json`.
- Loader atualizado para integrar o item em `auditedContentEdits.manobrabilidade`.
- Commits: pack `0b4b28500fc6bf77f656f031c3b41eda36a4c872`; loader `16c576bcf27438700ab6ae41a1c673c168aea556`.
- Blob novo do loader: `c042f6ddbd48fee82ee42c8cc27c0b5babc37b5d`.
- ID MAN-1680 e gabarito E preservados; taxonomia/tracking/estado herdados do registro canônico.
- Banco canônico, banco separado do Simulado PSCPP, dados/histórico de alunos e quarentena não alterados.

## Fonte primária

[IMO MSC.137(76) — PDF oficial](https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf)

## Validação e publicação

A alteração foi escrita na branch do PR #419. CI, build, serving real e Preview para o novo HEAD ainda precisam ser consultados; não há aprovação técnica integral nem merge nesta etapa. Produção não contém esta correção até merge e deployment READY do SHA integrado.

## Próximo lote

Continuar Manobrabilidade em MAN-1681, sem iniciar Navegação em Águas Restritas antes de concluir este banco.
