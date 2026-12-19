# PSCPP_Auditoria_Banco_a_Banco — execução 13 — Manobrabilidade
**Data:** 15/12/2026  
**PR:** #422 — `audit/manobrabilidade-1634-1643`  
**SHA de código validado:** `592169290ca7bb33e0666f42271b5a512217bb75`

## Reconciliação da versão
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js`.
- Restaurações e overrides: `lib/question-restorations.js`.
- Filtros: `lib/question-filters.js`.
- Catálogo: `data/study/bibliography.js`.
- O canônico não foi alterado.

## Correção individual deste checkpoint

| ID | Defeito comprovado | Correção | Gabarito |
|---|---|---|---|
| MAN-1681 | A definição canônica posicionava o primeiro sobressinal após a primeira inversão do leme. A IMO MSC.137(76) §4.2.7 define o desvio adicional após o segundo execute. Enunciado genérico e distratores sem discriminação técnica. | Pack `data/question-restorations/manobrabilidade-audit-lote-178.json); enunciado e alternativas A–E reconstruídos; A identifica o primeiro overshoot após o segundo execute; B distingue o segundo overshoot após o terceiro execute; C track reach; D advance; E tactical diameter. Justificativa discrimina cada alternativa. | A preservado |

**Fonte primária:** IMO Resolution MSC.137(76), adotada em 04/12/2002, Annex 6 §§4.2.3–4.2.4, 4.2.7–4.2.8 e 4.2.10–4.2.11; página impressa 4 / PDF 5.  
URL oficial: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf

O catálogo vigente contém a entrada `msc137`. A taxonomia `bibliography_id=msc137` e `chapter_id=msc137::annex6` foi conferida; `topic_id` histórico e `tracking.topic.id` foram preservados.

### Sobreposição e duplicidade
Comparação direta: MAN-1679, MAN-1680, MAN-218, MAN-753 e MAN-813. MAN-218 é cálculo do limite; MAN-1680 trata da sequência do teste; não são duplicatas diretas de MAN-1681. Uma busca textual no canônico encontrou 133 registros com menções a primeiro overshoot/sobressinal em enunciados, justificativas ou alternativas. São candidatos textuais, não 133 duplicatas comprovadas. A revisão semântica individual do conjunto permanece pendente.

## Commits
- Pack 178: `3abd4b87ddbb6807f1ce1d9bd12fb9114798fb00`.
- Loader: `1f2e645e58a8d5f370904811483452c37ff9f4b4`.
- Teste cumulativo: `592169290ca7bb33e0666f42271b5a512217bb75`.

## Testes para SHA 5921692
- SUCCESS: Full Question Bank Audit.
- SUCCESS: Audit Main Question Banks.
- SUCCESS: Validate PIANC 121 CGE Quarantine.
- SUCCESS: Manobrabilidade Audit Lote 171.
- SUCCESS: Manobrabilidade Audit Lote 172.
- SUCCESS: Manobrabilidade Audit Lote 174 — inclui a asserção individual de MAN-1681, serving, taxonomia e filtros.
- SUCCESS: Manobrabilidade Audit Lote 175.
- SUCCESS: Manobrabilidade Audit Lote 176.
- FAILURE: CI no gate “Complete assertion stems and shared component regression”, com `ANV-0003` (“Inactive or missing corrected question”). A baseline main run 47036549408 falhou no mesmo gate, porém por `ANV-0006` e hashes diferentes; não está demonstrado que a falha específica ANV-0003 seja preexistente.
- FAILURE: PSCPP Integral Bank Audit em `validate:taxonomy:arte-naval`, expansões AN-C10 com IDs esperados ANV-1520 em diante; fora do diff de Manobrabilidade.

## Deploy
- Preview `dpl_8wqt8j4QAQdCjL2Rc4vpJnC8bUjJ` para SHA exato `5921692...`: BUILDING no último recolhimento.
- Produção READY apenas para main `b3db0c3...`, deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`; nenhuma correção deste PR publicada.

## Estado dos IDs
- MAN-1681: correção normativa implementada; teste dedicado 174 SUCCESS.
- MAN-1674: pack 177 com Lewis PNA III §14.7 e gabarito D; correção do índice do teste no commit 693bacdb; lotes 171/172/174/175/176 passaram no SHA atual.
- MAN-1679: pendente; questão composta, sobreposição temática e precisão de B exigem revisão individual.
- MAN-218: gabarito C (15° para L/V=20s) confirmado em MSC.137(76) §5.3.3.1.
- MAN-1684: quarentena preservada.

## PRs concorrentes
#402, #404, #411, #417 e #419 permanecem abertos e devem ser reconciliados antes de merge.

## Preservações
Banco canônico e banco separado do Simulado PSCPP não alterados; IDs e gabaritos preservados; nenhum dado/histórico de aluno alterado; estados de atividade/quarentena preservados; Neon não utilizado.

## Próximo lote
Continuar exclusivamente em Manobrabilidade: revisar MAN-1679 e reconciliar os candidatos textuais de primeiro overshoot; aguardar Preview READY; resolver gates globais sem alterar Arte Naval nem reativar quarentena; reconciliar PRs concorrentes. Não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade.
