# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 21

Data: 2026-12-09

## Reconciliação
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62` (4.089 registros).
- Loader main: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Bibliografia: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader na branch PR #412: blob `7059879b745a273dcb5f13be051b7870cb7c3557`; já importa o lote 139 e o inclui em `auditedContentEdits.manobrabilidade`.
- Restauração lote 139 na branch: blob `4fa0cabda8fe304f32afee2d11b810ab36dddccd`; contém MAN-951 a MAN-954.

## Revisão individual MAN-954
- Fonte primária: Lewis, *Principles of Naval Architecture*, Volume II, Second Revision, 1988.
- Localizador conferido diretamente: Chapter VI — Propulsion, §10.6 (Controllable-Pitch Propellers) e §10.7 (Tandem and Contrarotating Propellers), páginas impressas 231–232, PDF pp.240–241.
- §10.6: pás montadas individualmente no cubo; o passo pode ser alterado e invertido durante o funcionamento.
- §10.7: propulsores contra-rotativos usam eixos coaxiais de rotação contrária e recuperam parte da energia rotacional da esteira da hélice a vante.
- Defeito: redação anterior misturava assertivas sem demonstração individual e apresentava justificativa genérica; fonte indicava seis seções quando o item se concentra em §§10.6–10.7.
- Correção: quatro proposições reconstruídas, duas verdadeiras (I e II) e duas falsas (III e IV); alternativas A–E únicas; gabarito A preservado; justificativa individualizada; ID, módulo, topic_code e taxonomia preservados.
- Conteúdo implementado em `data/question-restorations/manobrabilidade-fontes-lote-139.json`, sem alterar o banco canônico.
- Fonte Biblioteca: `libfile_016a134222c08191acaaf65643ed7673`.

## IDs e estado
- MAN-951: revisada e corrigida no lote 139; gabarito C preservado.
- MAN-952: revisada e corrigida no lote 139; gabarito C preservado.
- MAN-953: revisada e corrigida no lote 139; gabarito override D (antes B).
- MAN-954: revisada e corrigida neste turno; gabarito A preservado.
- MAN-955–MAN-964: pendentes de revisão individual.
- MAN-1628, MAN-1632 e MAN-1633 permanecem pendências documentadas no PR #411.

## PRs e integração
- PR #412: OPEN/DRAFT, branch `audit/manobrabilidade-man951-964-20261208`, HEAD `61de7336b3e85475b46ef224885b4bb05a347d81`.
- PRs concorrentes no loader: #410 (MAN-1376) e #411 (MAN-1624–1633); PRs #408 e #407 também permanecem abertos e devem ser considerados na reconciliação.
- Nenhum merge realizado. Não marcar pronto nem integrar até CI, revisão de diff, validação de runtime/filtros, build e smoke.
- PR #412 ainda draft; Vercel deployment do HEAD anterior `8f4c6cf73b84623a1cc7fdefe8e40b410d808ca2` ficou READY como preview, target não identificado como produção. Produção continua confirmada somente na main `b3db0c3...`.
- GitHub Actions do SHA anterior `8f4c6cf`: Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE no job `validate`. Checks do novo HEAD `61de733` ainda precisam ser consultados.
- Cloudflare Worker reportou deployment failed para commit `8f4c6cf`; não confundir esse evento com Vercel. Vercel preview do SHA anterior READY.

## Preservação
Banco canônico não alterado; banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade e Neon não alterados; nenhuma questão em quarentena reativada.

## Próximo lote
Permanecer em Manobrabilidade. Próximo item: MAN-955. Continuar MAN-955–MAN-964. Depois reconciliar PRs concorrentes, sanar CI, validar runtime/filtros/build/smoke e confirmar Vercel READY para o SHA correto. Não avançar para Navegação em Águas Restritas até concluir Manobrabilidade.


## Achado de catálogo — paginação de PNA II Section 10
A inspeção do PDF confirma que Section 10 começa na página impressa 225 (PDF p.234), e Section 11 começa na página impressa 249 (PDF p.258). O conteúdo usado por MAN-954 está nas páginas impressas 231–232 (PDF pp.240–241). A entrada do catálogo na main estava com `pageStart:234,pageEnd:248`, misturando a página PDF inicial com a página impressa final. Corrigido no PR #411 em `data/study/bibliography.js`: `pageStart:225,pageEnd:248`; commit `f616fb73becb984f6bac8db2b45d4ae9a3d66334`, blob `e0366afcc628682144fe7e29f6a79391a464e10b`. A alteração está em branch/PR e ainda aguarda CI e revisão; main permanece inalterada.

## CI — comparação com baseline
No SHA anterior do PR #412, o job `Complete assertion stems and shared component regression` falhou em `test:notebook-complete-stems` por ANV-0006, com hashes atual/esperado `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f` / `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`. A mesma falha foi reproduzida no workflow baseline da main (run 47036549408, job 144014079623), com os mesmos hashes; classificada como falha preexistente, não regressão dos lotes MAN-951–954. No HEAD atual 72f2c069, CI/Audit Main/Full Audit estão em andamento; no PR #411 head f616fb7, Audit Main e Full Audit SUCCESS, CI IN_PROGRESS.
