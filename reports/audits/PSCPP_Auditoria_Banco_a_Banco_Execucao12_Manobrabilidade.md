# PSCPP_Auditoria_Banco_a_Banco — execução 12 — Manobrabilidade

Data: 12/12/2026. Banco único: Manobrabilidade. PR #422, branch `audit/manobrabilidade-1634-1643`.

## Reconciliação
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js`; loader: `lib/question-restorations.js`; catálogo: `data/study/bibliography.js`.
- O catálogo já contém MSC.137(76) e MSC/Circ.1053. O banco canônico e o banco separado do Simulado PSCPP não foram editados.

## Lote individual

| ID | Gabarito | Fonte/localizador | Resultado |
|---|---|---|---|
| MAN-1680 | E | MSC.137(76), Annex 6 §§4.2.5–4.2.6; MSC/Circ.1053 §1.3.2 | Enunciado e alternativas reconstruídos para sequência 10°/10° e reversão do leme. |
| MAN-1681 | A | MSC.137(76), Annex 6 §4.2.7 e §5.3.3.1 | Definição corrigida: excursão adicional de aproamento após a segunda execução. |
| MAN-1682 | B | MSC/Circ.1053, Annex Ch.1 §§1.2.2.3, 1.2.2.9 e 1.2.3.2 | Separada estabilidade dinâmica inerente de course-keeping/directional stability; taxonomia alinhada a MSC/Circ.1053 Ch.1. |
| MAN-1683 | C | MSC/Circ.1053, Annex Appendix 4 §§1.2 e 2.1.1–2.1.5 | Fonte/taxonomia alinhadas ao ensaio de espiral e à relação taxa de guinada/ângulo de leme em regime. |
| MAN-1684 | D | MSC.137(76), Annex 6 §§4.2.3–4.2.8 e 5.3.1–5.3.3 | I e II falsas; III e IV verdadeiras; justificativa individualizada. |
| MAN-1685 | E | Fonte primária específica indisponível | PENDENTE. MSC.137 cobre teste de parada a ré/track reach, mas não sustenta a alegação ampla sobre fluxo sobre casco, hélice e leme durante movimento a ré. Não alterado. |
| MAN-1686 | A | MSC.137(76), Annex 6 §§4.2, 5.2 e 5.3 | Enunciado/distratores reconstruídos para distinguir critérios e condições normativas. |

Os seis itens corrigidos preservam IDs, gabaritos, módulo, topic_code e estado de atividade. Nenhuma questão foi reativada.

## Fontes primárias
- IMO Resolution MSC.137(76), adotada em 4 dez. 2002: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
  - §4.2.3 avanço; §§4.2.5–4.2.6 zigue-zague/reversões; §4.2.7 primeiro sobressinal; §§5.2–5.3 condições e critérios.
- IMO MSC/Circ.1053, 16 dez. 2002: https://www.register-iri.com/wp-content/uploads/MSC.1-Circ.1053.pdf
  - §1.2.2.9 estabilidade direcional/sistema em malha fechada; §1.2.3.2 course-keeping; Appendix 4 §§1.2 e 2.1 manobra de espiral.

## Implementação no PR #422
- Pack `data/question-restorations/manobrabilidade-audit-lote-152.json`: commit `8bc37f3dd9581b40ffd1a9183e92edef9efb1f32`.
- Loader `lib/question-restorations.js`: commit `bb1174bbd9b783a4cec78dba652562f2e82f313b`.
- Teste cumulativo `scripts/test-manobrabilidade-audit-lote-140.mjs`: commit `6a281ec6f692688459f2b617c57a196ab0db5fc7`.
- Teste foi ampliado de 53 para 59 IDs e inclui facetas/capítulos MSC/Circ.1053. A execução efetiva do teste/gates precisa ser confirmada por Actions.

## Deploy e pendências
- PR #422 OPEN, sem merge.
- Preview para SHA final desta execução ainda precisa ser confirmado.
- Production continua no SHA main `b3db0c3...`; correções não publicadas.
- Próximo: confirmar Actions/Preview do HEAD final e localizar fonte primária específica para MAN-1685. Permanecer em Manobrabilidade; não iniciar NAR.
