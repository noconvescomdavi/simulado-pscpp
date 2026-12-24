# PSCPP — Auditoria banco a banco — Manobrabilidade — Turno 16

Data: 2026-12-08
Status: correções editoriais e bibliográficas implementadas na branch; NÃO homologado; aguardando CI, runtime e revisão independente.

## Baseline e integridade

- Main/base: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Loader da main `lib/question-restorations.js`: blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo da main `data/study/bibliography.js`: blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- PR #411 head antes deste lote: `0fa1edfc69078e325c79f7da7183680ea917b07d`.
- PR #411 continua aberto e draft; branch `audit/manobrabilidade-man1624-1633-locators-20261208`.

A leitura direta do loader da branch confirma o import de `manobrabilidade-audit-lote-197.json` (linha 12), inclusão de `manAudit197.questions` em `contentEdits.manobrabilidade` e aplicação pelo caminho `applyContentEditorialRestoration`. Corrige-se a afirmação incorreta do relatório anterior que dizia não existir conexão com o loader. Ainda falta comprovar em runtime a resposta efetivamente entregue ao aluno e seus filtros.

## Questões revistas/corrigidas neste lote

| ID | Gabarito mantido | Defeito confirmado | Correção |
|---|---:|---|---|
| MAN-1629 | D | Explicação genérica não justificava cada distrator; fonte estava corrigida no PR mas a explicação não demonstrava o vínculo entre espiral, estabilidade dinâmica e relação taxa de guinada/lemes. | Explicação reescrita com MSC/Circ.1053, Appendix 4 §§1.2, 2.1.1, 2.1.3–2.1.5; justificativas específicas para A–E. |
| MAN-1630 | E | Explicação genérica não demonstrava cada proposição nem por que A–D eram incompletas. | Explicação reescrita com MSC.137(76), Annex 6 §§4.2.2, 4.2.3, 4.2.5 e 4.2.7; corrigida a expressão para “aproamento” (não “proa”) na afirmação I. |
| MAN-1631 | A | Localizador de Lewis III estava incorreto: a cópia primária e o sumário do próprio livro colocam Section 10 em p.251, não p.260. Edição indicada sem o ano/identificação editorial precisa. Explicação não analisava individualmente todos os distratores. | Locator corrigido para Chapter IX, §10.1, printed p.251; edição para “Second Revision (3rd edition), 1989”; explicação individualiza B (coasting), C (turning circle), D (station keeping) e E (acceleration ahead). |

### Evidência primária

- MSC/Circ.1053, Annex, Appendix 4, printed pp.29–30 (PDF pp.31–32): o §1.2 recomenda espiral como ensaio adicional para análise detalhada de estabilidade dinâmica; §2.1.1 define a espiral direta como sequência de ensaios de giro para obter relação taxa de guinada em regime × ângulo de leme; §§2.1.3–2.1.5 descrevem identificação do grau de instabilidade e laço espiral. Cópia primária lida na Biblioteca.
- Lewis, *Principles of Naval Architecture*, Volume III, Second Revision (third edition): o prefácio identifica a Second Revision como third edition, copyright 1989 e first printing November 1989; o sumário coloca Chapter IX §10 em p.251 e §12 em p.268. A seção 10.1, p.251, define backing como acelerar do repouso até velocidade ou distância determinada em marcha a ré. Cópia primária lida na Biblioteca e confronto com a cópia digital disponível.

## Catálogo bibliográfico corrigido

O registro `pna-v3` em `data/study/bibliography.js` apresentava todos os localizadores do Chapter IX deslocados em +9 páginas em relação ao sumário do próprio Volume III. Corrigidos os intervalos com base no sumário da edição consultada:

| Seção | Antes | Agora |
|---|---:|---:|
| §1 Introduction | 200–200 | 191–191 |
| §3 Motion Stability | 204–207 | 195–198 |
| §4 Course Keeping / Controls-fixed Stability | 208–213 | 199–204 |
| §5 Stability and Control | 214–217 | 205–208 |
| §6 Analysis of Turning Ability | 218–223 | 209–214 |
| §10 Accelerating, Stopping and Backing | 260–272 | 251–263 |
| §12 Effects of the Environment | 277–287 | 268–278 |
| §13 Vessel Waterway Interactions | 288–299 | 279–290 |
| §14 Hydrodynamics of Control Surfaces | 300–324 | 291–315 |

Essa correção é do catálogo usado pelo caderno Manobrabilidade. Não altera IDs de questões, gabaritos, histórico de alunos, estados de atividade ou banco separado do Simulado PSCPP. A edição/ano de cada registro individual deve continuar sendo cotejada com a cópia efetivamente usada.

## Preservação e validações

- IDs MAN-1629, MAN-1630 e MAN-1631 preservados.
- Gabaritos D, E e A preservados.
- Cinco alternativas por questão.
- Nenhuma escrita no banco canônico.
- Nenhuma escrita no banco separado do Simulado PSCPP.
- Nenhuma alteração em dados de alunos, histórico, atividade ou quarentena.
- JSON parseado e campos estruturais verificados após a edição.
- Loader import/map conferidos estaticamente; validação de runtime e filtros ainda pendente.
- Full Question Bank Audit e Audit Main Question Banks haviam passado no SHA anterior do PR; CI geral falhou. A falha de CI da main anterior foi observada em ANV-0006 (notebook-complete-stems), mas o novo SHA precisa de nova execução para comparação atualizada.

## PR, CI e deploy

- PR: https://github.com/noconvescomdavi/simulado-pscpp/pull/411 — OPEN, DRAFT.
- PR #410 também modifica `lib/question-restorations.js`; reconciliação sequencial necessária antes do merge.
- O preview do SHA anterior `0fa1edfc69078e325c79f7da7183680ea917b07d` está READY, mas seus checks agregados estão FAILED.
- O novo SHA após este lote ainda precisa de CI e deployment Vercel próprios.
- Produção permanece READY somente para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; nenhuma correção deste lote está publicada.

## Pendências por ID

- MAN-1628: estabilidade direcional; cotejo específico com Lewis III §4 e fontes IMO ainda pendente.
- MAN-1632: critérios IMO; revisar a formulação e o localizador individual.
- MAN-1633: vento sobre o navio; revisar a formulação e o localizador Lewis III §12 (o sumário consultado coloca a seção a partir da p.268).
- MAN-1624–1627: correções normativas anteriores do lote 197; manter sem recontagem, ainda sujeitas a validação funcional conjunta.
- MAN-1629–1631: corrigidas neste lote; ainda não homologadas/publicadas.

## Próximo lote

Continuar em Manobrabilidade com MAN-1628, MAN-1632 e MAN-1633; depois reconciliar PR #410/#411, validar runtime, filtros, CI e preview. Não avançar para Navegação em Águas Restritas até concluir Manobrabilidade.
