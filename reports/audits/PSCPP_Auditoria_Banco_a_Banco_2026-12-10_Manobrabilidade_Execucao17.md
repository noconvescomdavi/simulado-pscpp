# PSCPP — Auditoria Manobrabilidade — execução 17 / lote 140

Data: 10/12/2026

## Base
Main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; banco canônico `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros; loader `lib/question-restorations.js`, blob main `a337a1ae264aec158c7e7926e7f331070b40e4a4`; catálogo `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`. O checkpoint do lote 139 indicou MAN-1041–1045 como próximo lote. PR #419 continua independente e não integrado.

## Fonte primária
Lewis, Edward V. (ed.), *Principles of Naval Architecture*, Volume III, Second Revision, First Printing, November 1989. PDF da Biblioteca. O catálogo vigente contém `pna-v3::ch9-s13`.
- MAN-1041: §§13.1–13.2, pp. impressas 279–282 / PDF 288–291.
- MAN-1042: §13.5, p. impressa 290 / PDF 299.
- MAN-1043: §13.3, pp. impressas 282–284 / PDF 291–293.
- MAN-1044: §13.4, pp. impressas 287–289 / PDF 296–298.
- MAN-1045: §13.1, p. impressa 279 / PDF 288.
Texto dessas páginas lido diretamente; figuras não foram necessárias às cinco proposições.

## Revisão individual
| ID | Gabarito preservado | Evidência |
|---|---:|---|
| MAN-1041 | A | §13.1 define água rasa por profundidade/calado ≤3; §13.2 documenta alteração de forças/momentos e aumento do diâmetro de giro em profundidade reduzida. |
| MAN-1042 | B | §13.5 define sinkage, trim e squat como movimento resultante; ressalva que trim pode ter sinal negativo em certas condições. |
| MAN-1043 | C | §13.3: escoamento mais rápido junto à margem próxima atrai o navio para ela e cria momento que tende a levar a proa para a margem distante. |
| MAN-1044 | D | §13.4: interação navio-navio depende de separação longitudinal e transversal, ângulos de guinada e dimensões relativas. |
| MAN-1045 | E | §13.1: restricted waters incluem canais estreitos, vias com margens verticais/salientes e áreas com píeres/quebra-mares que mudam substancialmente as condições de manobra. |

## Duplicidades
As cinco questões originais pertenciam a famílias de moldura e alternativas quase idênticas. Candidatos mais próximos comparados manualmente:
- 1041: MAN-2661, 1581, 2121, 1905, 1689.
- 1042: MAN-2662, 1906, 1582, 3310, 1690.
- 1043: MAN-2663, 1583, 2123, 2339, 3203.
- 1044: MAN-1692, 2664, 1584, 1908, 2124.
- 1045: MAN-2665, 1585, 3205, 2341, 2125.
Os candidatos não foram alterados. A triagem lexical localiza famílias, mas não prova unicidade semântica global ou validação psicométrica.

## Alterações e preservação
Pack `data/question-restorations/manobrabilidade-fontes-lote-140.json`; loader conectado a `auditedContentEdits.manobrabilidade`. IDs, gabaritos, módulo, topic_code, topic, dificuldade, taxonomy, tracking e estados de atividade preservados. Banco canônico, banco separado do Simulado PSCPP, dados de alunos, histórico, Neon e quarentena inalterados.

## CI, PR e produção
O lote foi acrescentado ao PR #420, já aberto e em draft, sem merge. CI anterior #420 falhou no teste compartilhado ANV-0006; os workflows de auditoria automática SUCCESS são triagem, não aprovação técnica. Novo CI/Preview será acompanhado no HEAD resultante. Build/runtime/filtros/HTTP smoke ainda não homologados. Produção comprovada somente para main SHA `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.

## Próximo lote
Permanecer em Manobrabilidade; próximo bloco MAN-1046–MAN-1048 após reconciliar PRs concorrentes. MAN-1674 continua bloqueada pela autorização bibliográfica de §17.1. Não iniciar NAR.
