# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — PSCPP-MAN-172

Data: 14/12/2026

## Reconciliação
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js`; restaurações/overrides: `lib/question-restorations.js`; filtros: `lib/question-filters.js`; catálogo runtime/fonte: `data/study/bibliography.js`.
- PR #422: OPEN, branch `audit/manobrabilidade-1634-1643`, HEAD `3e5dfd8e81e26ada3108755bc856c291f5e6f485`, base `main`; sem merge.
- O inventário do checkpoint da Biblioteca com prefixo exato não foi encontrado nesta busca; a série cumulativa está em Issue #418 e nos relatórios do PR.

## Lote individual: MAN-1664, MAN-1665, MAN-1667 e MAN-1668
Fonte primária: Lewis (ed.), *Principles of Naval Architecture*, Volume II, Second Revision, 1988. Biblioteca file_id `file_00000000ef94820e8f9ae0718efd9071`; Library record `libfile_016a134222c08191acaaf65643ed7673`; Google Drive ID `12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA`.

| ID | Gabarito | Cotejo e localizador |
|---|---:|---|
| MAN-1664 | D | §10.6, pp. impressas 230–231 (PDF 239–240). CPP: pás montadas separadamente no cubo; passo alterável/invertível em funcionamento; permite empuxo a ré mantendo o sentido de rotação da máquina. |
| MAN-1665 | E | §4.1, p. impressa 145 (PDF 154). O propulsor trabalha na esteira do casco (VA menor que V); aceleração da água reduz pressão na popa e aumenta a resistência relativamente ao casco rebocado. |
| MAN-1667 | B | §4.7, p. impressa 153 (PDF 162). QPC = eficiência do casco × eficiência rotativa relativa × eficiência do propulsor em águas abertas. |
| MAN-1668 | C | §10.7, pp. impressas 231–232 (PDF 240–241). Tandem: mesmo eixo/sentido; contra-rotativos: eixos coaxiais em sentidos opostos, recuperando parte da energia rotacional da esteira anterior. |

### Reconciliação de overrides e histórico
- Pack 163 já continha as quatro reconstruções editoriais completas.
- Pack 166 introduzia um override posterior parcial apenas para MAN-1668, substituindo o localizador/página e a proveniência por uma referência ampla e marcada como revisão editorial pendente. Como a ordem da Map faz o último registro prevalecer, o conteúdo efetivamente servido perdia o localizador preciso do pack 163.
- MAN-1667 no pack 163 alterava o `topic_id` canônico `I-pna-v2-ch6-s1-2-19-eficiencia-propulsiva` para um ID novo de “coeficiente quasi-propulsivo”. O pack 172 restaura o `topic_id`, o rótulo e o identificador de tópico do canônico, mantendo `chapter_id`/tracking em §4.7, onde a fonte efetivamente está. Isso evita fragmentar o histórico do aluno.
- O pack 172 é a camada final de conteúdo para os quatro IDs. Os packs históricos 163 e 166 não foram apagados.

### Catálogo e taxonomia
- Catálogo PNA II §4: páginas impressas 145–153; cobre MAN-1665 e MAN-1667.
- Catálogo PNA II §10: páginas impressas 225–239; cobre MAN-1664 e MAN-1668 (pp.230–232).
- Obra, edição, capítulo, seção, páginas impressa/PDF e localizador/tracking foram reconciliados.
- Módulo, `topic_code`, tópico, `topic_id`, dificuldade e estilo permanecem os do canônico; somente o capítulo de proveniência de MAN-1667 permanece em §4 para refletir a fonte.
- Não foi identificada duplicidade exata de enunciado desses quatro itens no banco canônico.

## Implementação
- Novo pack: `data/question-restorations/manobrabilidade-audit-lote-172.json`.
- Loader: `lib/question-restorations.js` importa e aplica lote 172 por último.
- Teste cumulativo: `scripts/test-manobrabilidade-audit-lote-140.mjs` verifica proveniência final, gabarito, página impressa/PDF, locator=tracking.section, identidade de tópico, módulo, topic_code, atividade/quarentena e filtros.
- Workflow dedicado: `.github/workflows/manobrabilidade-audit-lote-172.yml`.
- Banco canônico não alterado; nenhum dado de aluno, estado de atividade ou quarentena foi modificado; banco separado do Simulado PSCPP não foi alterado; Neon não utilizado.

## Validação e publicação
- O workflow do lote 172 foi criado e será acionado pelo commit no PR; ainda não há resultado de Actions para o novo SHA nesta execução.
- Gates globais previamente reportados para o PR #422: CI falha em Arte Naval/ANV-0003; Integral Audit falha em taxonomia/expansões de Arte Naval. Full Bank Audit, Main Bank Audit e PIANC quarantine estavam SUCCESS no SHA anterior. Não declarar aprovação global nem fazer merge enquanto gates requeridos falharem.
- Produção anteriormente READY apenas para main `b3db0c3...`; Preview do PR precisa ser confirmado para o novo SHA. Nenhuma correção está publicada em produção.

## Próximo passo
Aguardar e recolher Actions do novo HEAD; corrigir apenas falhas introduzidas por este lote. Reconciliar Preview Vercel com o SHA correto. Permanecer em Manobrabilidade e continuar o próximo lote não concluído do checkpoint cumulativo; não iniciar Navegação em Águas Restritas até fechar o banco.
