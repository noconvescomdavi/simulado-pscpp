# PSCPP — checkpoint cumulativo — Manobrabilidade — 08/12/2026

- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; banco canônico `data/questions/manobrabilidade.json` blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Loader main: `lib/question-restorations.js` blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`; catálogo `data/study/bibliography.js` blob `e5ab2901f77987859aa4148b8b08189a508e7472`, inclui `a601::s1`.
- Biblioteca: listagem de `/PSCPP_Auditoria/Checkpoints` não encontrou prefixo `PSCPP_Auditoria_Banco_a_Banco`; arquivo de checkpoint novo foi recusado por `library_storage_limit_exceeded`.
- Não repetição: MAN-1384–1393 já consta na issue #232; MAN-1394–1403 na #233. PR #408 aberto/draft para MAN-1117; PRs #402/#406 concorrentes no loader.
- MAN-1376: fonte corrigida de IMO MSC.1/Circ.1228 para IMO A.601(15). Fonte oficial https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.601(15).pdf ; Anexo §1.2, p. impressa 3, lista pilot card, wheelhouse poster e manoeuvring booklet; §§3.1–3.3, p. impressa 4, descrevem os formatos. Enunciado/alternativas reconstruídos; ID, gabarito A, módulo e topic_code preservados; taxonomia `a601::s1`.
- PR #410: https://github.com/noconvescomdavi/simulado-pscpp/pull/410; draft, branch `audit/manobrabilidade-man1376-a601-lote-196-20261208`; head inicial `7acc937dff0ddee4937f5b0151115b26f67ee718`. Arquivos: `data/question-restorations/manobrabilidade-a601-man1376.json`, `lib/question-restorations.js`.
- CI/build/runtime/filtros ainda não verificados; status Vercel do HEAD inicial pending. Produção permanece na main anterior; sem merge.
- Pendentes: revisão independente MAN-1376; cotejo de MAN-1374–1375 e MAN-1377–1383; reconciliação PRs #402/#406/#408/#410; continuar apenas Manobrabilidade.
- Integridade: banco canônico, banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade e quarentena não alterados.
