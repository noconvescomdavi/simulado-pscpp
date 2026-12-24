# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 11
Data: 2026-12-08 13:40 BRT

## Main e hashes reconciliados
- Repositório: noconvescomdavi/simulado-pscpp; base main SHA referenciada pelos PRs: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 questões.
- Loader: lib/question-restorations.js; blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Catálogo: data/study/bibliography.js; blob e5ab2901f77987859aa4148b8b08189a508e7472.

## Bloqueio material do PR #411
PR #411 permanece OPEN/DRAFT. Seu diff contém apenas um novo JSON de auditoria/restauração. O loader da main não importa o arquivo do lote 197, não contém referência a lote-197 e não o inclui em contentEdits nem auditedContentEdits. Assim, as alterações propostas para MAN-1624–1627 não chegam ao aluno. O banco canônico continua com MAN-1624–1629 usando locator genérico “Annex — Sections 1–6”. MAN-1631 associa “Movimento a ré” à MSC.137(76), fonte que não fundamenta por si só esse tema. Comentário bloqueador registrado no PR #411, GitHub comment 7523876122: incluir no loader efetivo, testar conteúdo servido e reconciliar com PR #410 antes de merge.

## IDs / estado
- MAN-1624 D, MAN-1625 E, MAN-1626 A, MAN-1627 B: PR propõe conteúdo reescrito e locadores §§4.2.3, 4.2.4, 4.2.5 e 4.2.7, mas não está servido pela main; não homologados nesta execução.
- MAN-1628 C: estabilidade direcional; fonte/localizador específico pendente.
- MAN-1629 D: curva espiral; requer cotejo com MSC/Circ.1053/Explanatory Notes.
- MAN-1630 E: questão combinada; verificar proposições e resposta única individualmente.
- MAN-1631 A: fonte/taxonomia incompatíveis com movimento a ré; pendente.
- MAN-1632 B: revisão individual pendente.
- MAN-1633 C: Lewis Volume III, 2nd Revision 1989, Chapter IX §12; edição/paginação divergente do catálogo.
Nenhuma questão homologada ou corrigida na main nesta execução. IDs/gabaritos, banco separado do Simulado PSCPP, dados de usuário, histórico, atividade e quarentena preservados.

## PRs
- #411 OPEN/DRAFT; não integrado; loader não alterado no diff observado.
- #410 OPEN/DRAFT; também envolve lib/question-restorations.js; reconciliar precedência/diff antes de integração.

## CI
SHA 773e84c4092bfe29cf6a8840ab732e76042def65:
- Full Question Bank Audit: SUCCESS.
- Audit Main Question Banks: SUCCESS.
- CI: FAILURE, run 48095615529, job validate 147580775002.
- Falha em test:notebook-complete-stems: AssertionError “Options changed: ANV-0006”; hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f, esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454. Falha aponta fixture de Arte Naval, não questão Manobrabilidade; comparar com CI de main para classificar baseline/regressão.
- Status agregado GitHub: Vercel pending, target https://vercel.com/estibordo/estibordo-pscpp/FoR5ZYqHXCoAXqgBHcZEQytnRqHz. Produção não revalidada nesta execução.

## Biblioteca
A listagem de /PSCPP_Auditoria/Checkpoints/ contém arquivos históricos até 2026-11-02, nenhum com prefixo PSCPP_Auditoria_Banco_a_Banco. Upload do checkpoint novo falhou com library_storage_limit_exceeded. Esta cópia no GitHub é o backup durável; a cópia na Biblioteca continua pendente.

## Próximo lote
Permanecer em Manobrabilidade. Primeiro corrigir a integração real do lote 197 ao loader, após reconciliar PR #410/#411; executar teste de aplicação e conferir payload final servido. Depois revisar MAN-1628–1633 com fonte/catálogo individualizados. Não avançar para Navegação em Águas Restritas até concluir Manobrabilidade.
