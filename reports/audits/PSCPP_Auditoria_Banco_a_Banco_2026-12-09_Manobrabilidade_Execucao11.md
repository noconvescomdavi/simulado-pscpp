# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 11 (2026-12-09)

## Base vigente
- main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json` (4.089 registros; blob `7d91a960b5901e1595e723d0382ddd3693616a62`).
- Loader: `lib/question-restorations.js` (blob previamente reconciliado `a337a1ae264aec158c7e7926e7f331070b40e4a4`).
- Restauração MAN-963: `data/question-restorations/manobrabilidade-05.json`; importada por RESTORATIONS/manobrabilidade e aplicada por applyQuestionRestorations. A edição canônica V5 difere; a restauração é a camada que prevalece antes de content editorial.
- Catálogo: `data/study/bibliography.js`, entrada `msc137`, capítulo `msc137::annex6`.

## Questão revisada nesta execução
| ID | Defeito comprovado | Correção concreta | Fonte/localizador |
|---|---|---|---|
| MAN-963 | Enunciado genérico; alternativas A, C e E implausíveis; justificativa circular; fonte citava Annex sections 4–6 sem localizar a definição usada. | Enunciado vinculado à definição normativa; distratores agora distinguem transfer, tactical diameter e distância ao longo da trajetória; justificativa diferencia essas grandezas; gabarito D, ID, módulo, topic_code e taxonomia preservados. | IMO Resolution MSC.137(76), Annex 6, §4.2.3, p. 3 (PDF oficial USCG). |

A definição oficial de advance: distância na direção do rumo original, do ponto da ordem de leme até a mudança de rumo de 90°. Evidência: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf ; também resultado oficial indexado: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf#page=3

## Implementação
- Branch: `audit/manobrabilidade-man963-msc137-20261209`
- Commit: `e80e424cc116d85976f4a31bf09eb1cb56c6e26a`
- Arquivo alterado: `data/question-restorations/manobrabilidade-05.json`
- Novo blob: `2c9f92708056dfcdb9689e7698419e4cf5f1875d`
- PR: #414 https://github.com/noconvescomdavi/simulado-pscpp/pull/414 (OPEN, DRAFT).
- Apenas MAN-963 alterada. Sem mudança de IDs, histórico, atividade, banco do Simulado ou dados de usuário.

## Testes e publicação
- Verificação estática do JSON e diff individual: realizada durante a alteração.
- Carregamento runtime, filtros, testes automatizados e comparação de CI com main: pendentes.
- Preview Vercel do SHA PR: pendente de confirmação.
- Main/produção ainda em `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; não houve merge nem deploy desta correção.

## Pendências acumuladas
- MAN-951–956: PR #412 aberto; não integrado.
- MAN-957: cotejo parcial anterior.
- MAN-958: PR #413 aberto; não integrado.
- MAN-959–962: revisões individuais registradas anteriormente.
- MAN-963: corrigida no PR #414; validação de runtime/checks pendente.
- MAN-964 em diante: pendentes.
- PRs concorrentes #410–#413 e #407/#408/#411 continuam exigindo reconciliação; não fazer merge cruzado sem análise de conflitos e regressões.
- Main CI tem falha preexistente conhecida relacionada a ANV-0006; comparar o mesmo workflow na base antes de atribuir regressão.

## Próximo lote
MAN-964: cotejar a restauração efetiva, definição de diâmetro tático em MSC.137(76) Annex 6 §4.2.4, alternativas, gabarito e justificativa. Depois continuar Manobrabilidade em ordem, sem iniciar outro banco antes de concluir este.
