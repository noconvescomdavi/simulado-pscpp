Turno 31 — reconciliação cumulativa (2026-12-08).

Main/produção continuam em b3db0c3ddda46c7deb87ae239a0ef33f848c8341. Banco canônico data/questions/manobrabilidade.json: blob 7d91a960b5901e1595e723d0382ddd3693616a62, 4.089 registros. Bibliografia e catálogo permanecem nos blobs e5ab2901f77987859aa4148b8b08189a508e7472 e 2ac17757ee52cc2c9b36156f2b07f9692c5d3744.

Confirmação do loader: a versão de main (lib/question-restorations.js, blob a337a1ae264aec158c7e7926e7f331070b40e4a4) lista lotes auditados de Manobrabilidade até 138; não contém lote 227. A branch deste PR contém restauração MAN-1109 no lote 227 e integração no loader nos commits bec032b9 e ca2d289; não está em produção.

MAN-1109: restauração primária já existente, Larsson & Raven (2010), Chapter 4 §4.1.2, Figure 4.1, pp.13–14 (PDF pp.30–32), gabarito A. MAN-1110: revisão primária do lote 226 existente; entrega autenticada ainda pendente. MAN-1094 permanece com localizador não resolvido. MAN-1095–1108 têm restaurações anteriores, mas runtime/filtros/catálogo ainda não homologados.

Checks no SHA 9695ae1: Audit Main Question Banks SUCCESS (47981136786); Full Question Bank Audit SUCCESS (47981136804); CI FAILURE (47981136797), falha ANV-0006 / Complete assertion stems and shared component regression, já observada na baseline main. A falha não autoriza declarar aprovação integral.

Vercel: preview do SHA 09a5156 READY (dpl_G9brt5sEC89RRLubhkE1bUx9Gxyx), mas checksConclusion=failed. Produção READY somente para main SHA b3db0c3 (dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX); lote 227 ausente em produção.

PRs concorrentes #402 e #406 devem ser reconciliados com #407. Não houve merge. Não foram alterados banco canônico, dados de usuários, histórico, estados de atividade, banco separado do Simulado PSCPP ou quarentena.

Próximo passo: permanecer em Manobrabilidade; reconciliar loader/PRs, validar MAN-1109 e MAN-1110 em runtime autenticado e filtros, resolver MAN-1094 com fonte autorizada e executar gates completos. Biblioteca: tentativa de upload do checkpoint turno 31 falhou com library_storage_limit_exceeded; este registro fica versionado no GitHub.