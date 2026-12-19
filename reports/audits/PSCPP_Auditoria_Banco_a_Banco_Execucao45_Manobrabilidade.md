# PSCPP — Auditoria banco a banco — Execução 45 — Manobrabilidade

Data: 2026-12-11  
Banco único: Manobrabilidade  
Main confirmada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.

## Reconciliação

- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA-1: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros: 4.089
- Serving: lib/question-banks-source.js, blob 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed
- Restaurações: lib/question-restorations.js, blob a337a1ae264aec158c7e7926e7f331070b40e4a4
- Filtros: lib/question-filters.js, blob 33acbc43bb55efea1a43e0257fcac5939dc87615
- Catálogo/facetas gerados no build a partir da coleta dos bancos ativos e dos filtros.
- Banco separado do Simulado PSCPP não alterado.

A restauração integra o caminho efetivo de serving; correções futuras devem validar o conteúdo pós-restauração, não apenas o JSON canônico.

## Progresso persistente e PRs

- Checkpoint cumulativo: Issue #418; último estado anterior: execução 44, MAN-1679–1686.
- PR #422, branch audit/manobrabilidade-1634-1643, head anterior 1428e3ab27d093f3b2cdce60fd97ae6c774345d6, OPEN, não merged.
- PR #422 contém packs de lotes anteriores até MAN-1658 e relatórios/checkpoints. Comentários de revisão não significam que MAN-1664–1686 estejam corrigidos.
- PRs concorrentes a reconciliar antes de integração: #404, #411, #417, #419 e demais PRs abertos de Manobrabilidade.
- Nenhum PR integrado nesta execução.

## Lote individual MAN-1687–1696

Os dez objetos foram lidos diretamente do banco canônico, incluindo enunciado, cinco alternativas, chave, justificativa, fonte e taxonomia. Todos repetem o molde textual “nota técnica para uma prova de aceitação”. É defeito editorial comprovado, mas não prova isolada de duplicidade semântica.

| ID | Chave | Fonte cotejada | Resultado |
|---|---:|---|---|
| MAN-1687 | B | Lewis PNA III, Chapter IX §12.2 — Dynamic Behavior in Wind | O núcleo de B é compatível: forças/momentos aerodinâmicos variam com velocidade relativa e direção do vento e área acima d’água. Lewis também identifica distância do centro da área lateral ao LCG e coeficientes de arrasto como fatores. B é plausível, mas stem, distratores e justificativa genérica precisam ser reconstruídos. Página impressa exata não fechada nesta rodada. |
| MAN-1688 | C | Lewis PNA III, Chapter IX §12.3 — Current Effects | Considerar a velocidade relativa navio-água é consistente. A frase sobre corrente uniforme e trajetória sobre o fundo é plausível, mas precisa distinguir corrente uniforme de gradientes espaciais e correntes em águas restritas. C provisória; reconstruir e explicitar o referencial. |
| MAN-1689 | D | Lewis PNA III, Chapter IX §13.2 — Shallow-Water Effects, páginas impressas 280–282 | A seção documenta forças laterais, momentos de guinada e alteração de trajetórias de giro em função da profundidade/calado. D acumula campo de pressão, resistência, trim, afundamento e características de manobra; esse pacote não é demonstrado integralmente pela passagem consultada. Chave D não homologada até separar efeitos por seção/fonte. |
| MAN-1690 | E | Lewis PNA III, Chapter IX §13.5 — Sinkage and Trim, a partir da página impressa 290 | A fonte define squat como movimento resultante de sinkage (deslocamento vertical descendente do CG) e trim (rotação longitudinal, convenção positiva bow-up). E é compatível no núcleo, mas deve evitar sugerir sentido/magnitude universal; a seção admite trim negativo em determinadas condições. |
| MAN-1691 | A | Lewis PNA III, Chapter IX §13.3 — Effects of Narrow Channels, a partir da página impressa 282 | A seção descreve assimetria de escoamento junto à margem, força lateral em direção à margem próxima e momento que tende a levar a proa para longe. A é correta no núcleo, mas genérica; reconstruir distinguindo sucção lateral, momento, direção e convenção de sinais. |
| MAN-1692 | B | Lewis PNA III, Chapter IX §13.4 — Interaction Between Two Vessels, páginas impressas aprox. 286–289 | Forças laterais e momentos dependem das separações longitudinal/transversal, ângulos de guinada e dimensões relativas. A seção evidencia posições com atração; B usa “sucções, repulsões” como descrição universal. Restringir a forças/momentos variáveis durante a passagem; não homologar “repulsões” sem localizador específico. |
| MAN-1693 | C | Lewis PNA III, Chapter IX §13.1 — General, páginas impressas aprox. 279–280 | A seção define águas restritas e descreve alterações nas forças e momentos hidrodinâmicos. C é compatível no núcleo; justificar separadamente profundidade, largura e topografia. |
| MAN-1694 | D | Lewis PNA III, Chapter IX §§13.1, 13.2 e 13.5 | Relação geral entre profundidade/calado, confinamento, sinkage/trim e squat é sustentada. O item usa “folga sob a quilha” sem definir UKC estática/dinâmica e sem separar profundidade relativa ao calado de folga residual. D plausível, não homologada até reconstrução terminológica e cotejo dos distratores. |
| MAN-1695 | E | IMO MSC.1/Circ.1228 (11 Jan 2007), Annex §3.1.1 | Fonte oficial: em mar de popa/alheta, na face íngreme de onda alta, o navio pode ser acelerado e passar a acompanhar a onda; isso é surf-riding. E expressa o núcleo, mas deve incluir condição de face íngreme/onda alta e não transformar possibilidade em regra automática. |
| MAN-1696 | A | IMO MSC.1/Circ.1228 (11 Jan 2007), Annex §3.1.1 | A seção diz que no contexto de surf-riding pode ocorrer broaching-to, com mudança súbita de aproamento e adernamento inesperado de grande amplitude, com risco de emborcamento. A cobre a guinada súbita, mas omite heel e risco; reformular. |

## Fontes primárias e bibliografia

1. Lewis, Edward V. (ed.), Principles of Naval Architecture, Second Revision, Volume III (SNAME, 1989), PDF primário da Biblioteca. Foram lidos trechos de Chapter IX §§12.2–12.3 e §§13.1–13.5. Para §§13.1–13.5, páginas impressas identificadas a partir de 279, 280, 282, 286 e 290, respectivamente. O cotejo textual não substitui inspeção visual de figuras/equações se a redação futura depender delas.
2. IMO, MSC.1/Circ.1228, 11 January 2007, PDF oficial: https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Stability/MSC.1-CIRC.1228.pdf . Annex §3.1.1 define surf-riding e broaching-to.
3. Bibliografia oficial PSCPP, Anexo 2-B: https://www.marinha.mil.br/dpc/sites/www.marinha.mil.br.dpc/files/2026-04/BIBLIOGRAFIA%20-%20FINAL.pdf . Para MSC.1/Circ.1228, o recorte lista §§1, 3.1.1, 3.1.2, 3.2–3.4 e 4.2.1–4.2.3. Não ampliar a referência para partes não listadas.

## Taxonomia e serving

- MAN-1687/1688 apontam para PNA III Chapter IX §12; MAN-1689 para §13.2; MAN-1690 para §13.5; MAN-1691 para §13.3; MAN-1692 para §13.4; MAN-1693 para §13.1; MAN-1694 para §§13.1/13.2/13.5; MAN-1695/1696 para MSC.1/Circ.1228 §3.1.1.
- Módulo/tópico são coerentes em nível geral, mas os locators atuais são amplos (“selected sections”) e não coincidem com a seção específica da taxonomia. Alinhar source.locator, taxonomy.chapter_id, tracking.section e catálogo efetivamente servido.
- O molde repetitivo em stems, distratores e explicações cria sobreposição lexical e risco de answer-leak. Reescrever sem inserir chave ou continuação lexical da alternativa correta no stem.

## Duplicidade

- Nenhuma duplicidade exata demonstrada entre os dez.
- MAN-1695 e MAN-1696 são complementares, não duplicados: surf-riding e broaching-to.
- MAN-1687–1694 são conceitos distintos, mas o molde repetitivo impede homologação editorial.
- A busca semântica global com lotes anteriores permanece pendente; não excluir IDs por similaridade lexical.

## Saldo desta execução

- 10 IDs examinados individualmente: MAN-1687–1696.
- Chaves canônicas preservadas: B,C,D,E,A,B,C,D,E,A.
- Gabaritos homologados novos: 0.
- Correções aplicadas: 0.
- Overrides novos: 0.
- Testes runtime/filtros/build nesta rodada: 0.
- Nenhum dado/histórico de aluno, estado de atividade, quarentena, banco separado ou Neon alterado.
- MAN-1687, 1688, 1690, 1691, 1693, 1695 têm núcleo apoiado pela fonte, mas exigem reconstrução e segunda passagem de unicidade.
- MAN-1689, 1692 e 1694 exigem correção conceitual/terminológica adicional antes de fixar chave.

## Actions e Vercel

PR #422 OPEN, sem merge. Checks do SHA anterior 1428e3ab27d093f3b2cdce60fd97ae6c774345d6: Audit Main Question Banks e Full Question Bank Audit SUCCESS; CI FAILURE em ANV-0006 (atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f, esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454); PSCPP Integral Bank Audit FAILURE na taxonomia Arte Naval/AN-C10 fora do diff. Não suprimir gates vermelhos.

- Preview SHA 1428e3a: READY, deployment dpl_Ak6PjCK9xpg7iwFG2CopDaLDWTRt.
- Production: READY somente para main b3db0c3, deployment dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX.
- Nenhuma correção desta auditoria publicada.

## Próxima execução

Permanecer em Manobrabilidade:
1. Reconstruir MAN-1687–1696 em pack de overrides, com enunciados independentes, cinco distratores plausíveis, justificativa individual e localizador específico.
2. Resolver MAN-1689, 1692 e 1694 e fazer segunda passagem independente antes de fixar chave.
3. Teste dedicado dos dez IDs: resposta única, answer leakage, serving pós-restauração, facetas/filtros, taxonomia e estado de atividade.
4. Comparar com baseline main e reconciliar PRs concorrentes antes de merge.
5. Não iniciar Navegação em Águas Restritas enquanto houver IDs pendentes em Manobrabilidade.

Checkpoint cumulativo anterior: Issue #418 e PR #422. Busca na Biblioteca pelo prefixo exato PSCPP_Auditoria_Banco_a_Banco não encontrou arquivo correspondente; upload anterior recusado por library_storage_limit_exceeded. Este relatório fica versionado no GitHub, sem afirmar upload à Biblioteca.
