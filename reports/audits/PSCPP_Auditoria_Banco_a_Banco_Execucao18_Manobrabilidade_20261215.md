# PSCPP_Auditoria_Banco_a_Banco — Execução 18 — Manobrabilidade
Data: 2026-12-15
PR: #422 — branch audit/manobrabilidade-1634-1643
Main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
Banco canônico: data/questions/manobrabilidade.json
Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
Registros: 4.089

## Escopo desta rodada
Revisão individual de MAN-1689 e MAN-1690. O banco canônico, banco separado do Simulado PSCPP, dados dos alunos e estados de atividade/quarentena não foram modificados.

## Evidência primária
Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision, 1988/1989, Chapter IX, Section 13 — Vessel Waterway Interactions. PDF da Biblioteca: Lewis E.V. Principles of Naval Architecture Second Revision, Volume III, 1988.pdf.
- Sumário do próprio volume: §13.2 Shallow-Water Effects, página impressa 289; §13.3 Effects of Narrow Channels, página 291; §13.4 Interaction Between Two Vessels, página 296; §13.5 Sinkage and Trim, página 299.
- Página física 299 do PDF (página impressa 290) inicia §13.5. O texto define sinkage como deslocamento vertical descendente do centro de gravidade; trim positivo como rotação bow-up; e squat como movimento resultante de sinkage e rotação bow-up. Também observa que trim pode ser negativo em certas condições de baixa velocidade em água rasa.
- Páginas físicas 298–299 (impressas 289–290) contêm a discussão de interação entre navios e o início de §13.5. O sumário e a seção delimitam sem ambiguidade os localizadores por tópico.
- Texto extraído consultado; figuras/equações do capítulo não foram integralmente inspecionadas visualmente nesta rodada.

## Revisão por ID

| ID | Conteúdo e gabarito observado na main | Defeito comprovado | Referência correta | Decisão |
|---|---|---|---|---|
| MAN-1689 | Águas rasas; D | Enunciado e todas as alternativas contêm a moldura artificial repetida “ao preparar uma nota técnica para uma prova de aceitação”. O locator do source abrange seções não específicas; chapter_id aponta §13 genérica. O conceito de D é compatível em termos gerais, mas a questão precisa reconstrução editorial e revisão de distratores. | Lewis III, Chapter IX §13.2, Shallow-Water Effects, página impressa 289 e seguintes. | Gabarito D mantido provisoriamente; não homologada. Sem alteração de código. |
| MAN-1690 | Squat; E | Mesmo defeito editorial. Além disso, o locator atual não individualiza a seção e o taxonomy/tracking apontam §13.2, embora o tratamento de sinkage, trim e squat esteja especificamente em §13.5. A justificativa não distingue sinkage, trim positivo/negativo e squat resultante. | Lewis III, Chapter IX §13.5, Sinkage and Trim, página impressa 299 e seguintes. | Gabarito E mantido provisoriamente; corrigir locator, chapter_id e tracking para §13.5 na restauração futura. Não homologada. |

## Limites e não conformidades
- Não houve correção funcional nesta rodada: a estrutura de restauração e seus testes ainda precisam ser usados para reconstruir os dois itens sem alterar IDs, histórico ou estado.
- MAN-1689: alternativas A–C são negações absolutas; E confunde águas rasas com largura. D é a única defensável, mas a questão mede reconhecimento superficial e não demonstra domínio de efeitos específicos.
- MAN-1690: E é a única defensável; A–D são distratores grosseiros. A fonte admite trim negativo em algumas condições, então qualquer reconstrução deve evitar afirmar que todo squat é necessariamente bow-up em qualquer regime.
- A inspeção de texto não substitui a conferência visual de gráficos/equações, nem uma segunda revisão independente.
- MAN-1691–MAN-1696 permanecem pendentes; não foram contabilizadas como revisadas nesta execução.
- Banco separado do Simulado PSCPP não foi alterado.

## Testes, PR e publicação
- Não foi disparado novo workflow porque não houve alteração funcional nesta rodada.
- PR #422 permanece aberto e sem merge.
- A consulta de workflows do SHA documental anterior mostrou: lotes 171, 172, 174, 175, 176 e 180 SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE; Audit Main Question Banks e Full Question Bank Audit SUCCESS; PIANC quarantine SUCCESS.
- CI falha em ANV-0003 (Arte Naval) e a auditoria integral falha na taxonomia AN-C10/Arte Naval. São bloqueios prévios e não foram alterados nesta rodada.
- Produção READY apenas para main b3db0c3; nenhum commit desta auditoria está publicado.
- Checkpoint persistido nesta branch/PR e Issue #418. O salvamento na Biblioteca não foi confirmado nesta rodada.

## Próximo lote
Permanecer em Manobrabilidade. Reconstruir MAN-1689 e MAN-1690 em restaurações/overrides com locator e taxonomia específicos, preservar D/E e estados, implementar testes individuais de serving, filtros e resposta única. Depois avançar sequencialmente para MAN-1691–MAN-1696.