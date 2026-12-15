# PSCPP_Auditoria_Banco_a_Banco — execução 14 — Manobrabilidade

**Data:** 15/12/2026  
**Repositório:** noconvescomdavi/simulado-pscpp  
**PR:** #422 — `audit/manobrabilidade-1634-1643`  
**Main consultada:** `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`  
**HEAD após implementação:** `b5fe5c707bab1739940a82c6cb8a10036981593b` (teste cumulativo e serving)

## Reconciliação
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 questões declaradas no checkpoint vigente.
- Serving: `lib/question-banks-source.js`.
- Restaurações: `lib/question-restorations.js`.
- Filtros: `lib/question-filters.js`.
- Catálogo: `data/study/bibliography.js`, entrada `msc137`.
- Banco canônico, banco separado do Simulado PSCPP e dados de usuários não foram alterados.

## Revisão individual MAN-1679
O registro canônico foi lido diretamente por ID. O objetivo taxonômico é **Avanço**, mas o enunciado original era uma composição genérica de avanço, sobressinal, curva de giro, zigue-zague e critérios IMO. Isso não isolava o objetivo catalogado.

### Fonte primária
IMO Resolution MSC.137(76), adotada em 04/12/2002, Annex 6, §4.2.3, página impressa 3 / PDF p.3. Fonte oficial consultada: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf

A definição oficial de advance é a distância percorrida pelo ponto de meia-nau na direção do rumo original, desde a posição da ordem de leme até a posição em que o rumo mudou 90°. §§4.2.4, 4.2.7, 4.2.10–4.2.11 sustentam os distratores de diâmetro tático, primeiro overshoot e track reach; §4.2.2 distingue a manobra de giro da grandeza advance.

### Correção implementada na branch
- Pack: `data/question-restorations/manobrabilidade-audit-lote-179.json`.
- Loader: `lib/question-restorations.js` importa e inclui o pack 179 no mapa de restaurações.
- Teste cumulativo: `scripts/test-manobrabilidade-audit-lote-140.mjs` acrescenta asserções de identidade, gabarito, fonte/página, taxonomia, unicidade de alternativas, filtro do catálogo, serving e preservação de atividade/quarentena.
- Enunciado reconstruído para testar somente a definição de avanço.
- Alternativas A–E distinguem advance, tactical diameter, track reach, first overshoot e turning-circle manoeuvre.
- Gabarito mudou de D para A. A alteração está explicitamente registrada no pack, pois a questão foi reconstruída como pergunta direta de definição; não é uma preservação silenciosa do gabarito.
- ID MAN-1679, `taxonomy.topic_id`, `tracking.topic.id`, módulo e `topic_code` preservados. Estado de atividade/quarentena herdado do canônico.

### Duplicidades e sobreposição
MAN-218 é cálculo de critério numérico, não duplicata direta de uma definição de advance. MAN-1680 e MAN-1681 tratam de sequência zig-zag/sobressinal, objetivos distintos. Alertas históricos MAN-337, MAN-538, MAN-803, MAN-807 e MAN-972 permanecem candidatos sem confirmação de duplicidade semântica. O conjunto de 133 candidatos textuais relacionados a overshoot não foi tratado como 133 duplicatas.

## Testes e deploy
A correção e as asserções foram commitadas. A execução dos workflows disparados pelo novo HEAD ainda precisa ser recolhida; não se declara aprovação técnica antes do resultado. O Preview para o SHA anterior `3d4bbdf...` está READY, mas não valida este novo HEAD. Produção permanece READY apenas para main `b3db0c3...`.

## Pendências
1. Recolher CI, Full Question Bank Audit, Audit Main Question Banks, PSCPP Integral Bank Audit e testes específicos no novo HEAD.
2. Verificar Preview READY para o SHA exato.
3. Reconciliar PRs concorrentes #402, #404, #411, #417 e #419 antes de qualquer merge.
4. Prosseguir com a revisão individual da lista de candidatos de sobreposição; não iniciar outro banco enquanto Manobrabilidade tiver pendências.
5. Resolver falhas globais de Arte Naval sem alterar quarentena nem banco separado.

**Estado:** correção individual MAN-1679 implementada na branch; aprovação dos testes, merge e publicação ainda não confirmados.
