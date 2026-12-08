# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 17

Data: 2026-12-08

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main/base confirmada pelo PR #411: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, validação declara 4.089 registros.
- Loader em main: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Bibliografia em main: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- PR #411 permanece OPEN/DRAFT, head `b167db383fb9278a61a5b746e015446481aedf9a`, base main. PR #410 também OPEN/DRAFT, head `1c1c512f707d64f052a1809500d73e5118cda08b`; altera loader e exige reconciliação antes de qualquer merge.

## Trabalho efetivo desta execução
- Releitura direta da fonte primária IMO MSC/Circ.1053, cópia PDF da Biblioteca, especialmente Annex §1.2.2.3–1.2.2.12 e §1.2.3.1–1.2.3.6.
- A fonte distingue estabilidade dinâmica inerente em rumo reto (§1.2.2.3), estabilidade dinâmica e braço de estabilidade (§1.2.2.5), estabilidade direcional/controle em malha fechada (§1.2.2.9), além de course-keeping ability e inherent dynamic stability (§1.2.3.1–1.2.3.2).
- A fonte não autoriza tratar estabilidade direcional, estabilidade dinâmica inerente e capacidade de manter rumo como sinônimos irrestritos. MAN-1628 continua sem homologação: o registro canônico integral vigente não foi recuperado isoladamente nesta execução para cotejar enunciado e alternativas; não houve alteração especulativa.
- MAN-1632 não foi alterada. MAN-1633 segue pendente de reconciliação de edição/localizador de Lewis III.
- A restauração do PR #411 foi inspecionada: blob `f30fb3f695d51f199caccfead592f76b022c63a0`; lote identifica MAN-1624–1627 como reconstruções e mantém MAN-1628–1633 com pendências declaradas.

## CI e deploy
- SHA #411 `b167db383fb9278a61a5b746e015446481aedf9a`:
  - Audit Main Question Banks run `48133681798`: SUCCESS.
  - Full Question Bank Audit run `48133681813`: SUCCESS.
  - CI run `48133681613`: FAILURE, job `validate`, etapa `Complete assertion stems and shared component regression`.
  - Erro: `Options changed: ANV-0006`; atual `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f`, esperado `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`.
  - Build e HTTP smoke foram pulados após a falha.
- Vercel preview para SHA exato `b167db383fb9278a61a5b746e015446481aedf9a`: deployment `dpl_BmtHAXmP7mzHPYHpjZCZUhxgkuVA`, READY. Isto é preview, não produção.
- Produção permanece comprovada somente na main/base `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; nenhuma alteração do PR #411 foi integrada/publicada.

## Decisão
- Nenhuma correção adicional aplicada neste turno; fonte primária examinada, mas o texto integral vigente de MAN-1628 não foi recuperado para justificar mudança de conteúdo.
- Não houve merge. Não foram alterados banco canônico, banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade ou quarentena.

## Próximo lote
1. Recuperar individualmente o objeto vigente MAN-1628 e confrontar texto, cinco alternativas, gabarito e justificativa com MSC/Circ.1053 Annex §1.2.2.3–1.2.3.2 e Lewis III conforme edição cadastrada.
2. Revisar MAN-1632 e MAN-1633 com fontes específicas; resolver paginação/edição de Lewis III.
3. Reconciliar PR #410 e #411, executar CI completo, build, runtime, filtros e smoke; não avançar para Navegação antes de concluir Manobrabilidade.
