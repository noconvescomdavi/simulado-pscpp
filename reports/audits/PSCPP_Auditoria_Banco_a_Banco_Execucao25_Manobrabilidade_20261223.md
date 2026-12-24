# PSCPP_Auditoria_Banco_a_Banco — execução 25 — Manobrabilidade — 23/12/2026

## Reconciliação
- Main consultada: banco canônico `data/questions/manobrabilidade.json`, blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- O registro de serving e os overrides são os packs em `data/question-restorations/`, aplicados por `lib/question-restorations.js` e `lib/question-banks-source.js`; filtros em `lib/question-filters.js`.
- PR #430 permanece Draft/OPEN na branch `audit/manobrabilidade-preservar-atividade-1703-20261222`. PR #422 permanece OPEN e contém lotes anteriores, com outras PRs sobrepostas a reconciliar.
- Biblioteca: busca específica pelo prefixo `PSCPP_Auditoria_Banco_a_Banco` não retornou checkpoint com esse prefixo. A fonte primária Lewis Volume II está disponível (Library file `file_00000000ef94820e8f9ae0718efd9071`).

## Revisão e fonte
- Não foi feita nova revisão de enunciado/gabarito nesta execução; os dois itens MAN-1713 e MAN-1714 já tinham sido corrigidos na execução 24, com evidência no PR.
- MAN-1715–1722 foram inspecionadas no banco canônico. Há defeitos editoriais evidentes de template no enunciado e justificativa, além de locators amplos sem seção/página específica. Não foram alteradas sem completar o cotejo individual de cada tópico com a fonte.
- O PDF Lewis PNA Volume II foi aberto nas páginas PDF 181–190, conteúdo de Chapter VI/Propulsion. Trechos confirmam teoria de cavitação, tipos, similitude e requisitos de teste; não bastam para validar todos os oito itens MAN-1715–1722.
- Fonte editorial de MAN-1713/1714: Lewis, PNA Volume II, Second Revision, Chapter VI §2, páginas impressas 139–141. IDs e gabaritos C/D preservados no pack146.

## Correção de infraestrutura
- Run `51323248738` do teste dedicado MAN-1713–1714 falhou antes de executar as asserções: Node v22 exige import attribute JSON.
- Log de job `158551553298`: `ERR_IMPORT_ATTRIBUTE_MISSING` em import de `data/questions/manobrabilidade.json`.
- Corrigido o teste para `import canonical from "../data/questions/manobrabilidade.json" with { type: "json" };`.
- Commit: `747b83038692d0cda7e18f7caa4b1e86cd41efcf`.
- Após o commit, a consulta de runs por SHA ainda retornou zero; novo run ainda não confirmado. Build do Preview Vercel do SHA `747b830...` está INITIALIZING (deployment `dpl_4GmuGTZtM8ZJ8q34aGFUz7n1BiaK`).

## Deploy
- Preview anterior para SHA `4c0f50e98c8124837b6e8e8cd9705bf1a96d7521` está READY, deployment `dpl_BQKL9cXcCDgHpex9CV2AS59bEvCY`.
- Produção continua na main anterior `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; nenhuma correção do PR #430 foi integrada ou publicada.
- Vercel distingue Preview de Production; READY do preview não comprova publicação no domínio de produção.

## Pendências e próximo lote
1. Confirmar workflow disparado para `747b830...`; repetir teste dedicado e build.
2. Resolver a falha do teste import JSON antes de qualquer homologação de MAN-1713/1714.
3. Revisar individualmente MAN-1715–1722 com locators específicos na fonte Lewis Volume II, reconstruindo enunciados/alternativas/justificativas e conferindo resposta única e taxonomia.
4. Reconciliar PRs #422, #425, #426, #429, #430 e #431 antes de integrar.
5. Manter Manobrabilidade como único banco ativo; não iniciar NAR enquanto houver pendências.

## Integridade
Banco canônico não alterado. Banco separado do Simulado PSCPP, dados/histórico de usuários, Neon, estados de atividade e quarentena não alterados. Nenhuma questão reativada. Nenhum merge ou promoção para produção.


## Atualização de validação — 23/12/2026
- Run `51333749379` repetiu a falha após corrigir apenas o import do banco canônico: o import transitivo de `data/question-restorations/arte-naval.json` em `lib/question-restorations.js` também não tinha atributo JSON.
- Evidência: job `158587272576`, Node v22.24.0, `ERR_IMPORT_ATTRIBUTE_MISSING` em `arte-naval.json`; as asserções do teste não foram executadas.
- Correção aplicada em `lib/question-restorations.js`: 167 imports estáticos de arquivos JSON receberam `with { type: "json" }`, preservando destinos/objetos importados. Commit `072dcb5606e3781c2dd378d092c9582ed76e1653`.
- Consulta de workflows para esse SHA ainda retornou zero runs no instante da consulta. Vercel Preview para o SHA exato está QUEUED, deployment `dpl_83P69DjAzw6ZMKwBjgGgQLEJnQcX`.
- A correção é de compatibilidade de carregamento do módulo compartilhado, não altera conteúdo de questões nem banco canônico. Ainda não validada por teste/build; não homologar.
