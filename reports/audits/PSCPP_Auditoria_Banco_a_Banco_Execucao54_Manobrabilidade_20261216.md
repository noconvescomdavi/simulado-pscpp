# PSCPP — Auditoria banco a banco — Execução 54 — Manobrabilidade
Data: 16/12/2026

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json
- Blob canônico: 7d91a960b5901e1595e723d0382ddd3693616a62; validation.total = 4.089.
- Serving: lib/question-banks-source.js (blob main 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed).
- Loader/overrides: lib/question-restorations.js (blob main a337a1ae264aec158c7e7926e7f331070b40e4a4).
- Filtros: lib/question-filters.js (blob main 33acbc43bb55efea1a43e0257fcac5939dc87615).
- Catálogo: data/study/bibliography.js (blob main e5ab2901f77987859aa4148b8b08189a508e7472).
- PR #422 branch audit/manobrabilidade-1634-1643 está 308 commits à frente e zero atrás da main, sem merge.
- PR #422 branch contém pack 183 (blob 71f4f39e9eaecad795efb4369b3bf935f247da8d), loader atualizado (blob 4653fa67e3fe1e5b7dbdec8322bc2caba4792a92) e teste cumulativo (blob b9cdbb567709802951d4f02c9f7ed674d311ce01).
- Preview Vercel READY para SHA 2a40777fe4ee914fddca534bb16797e09ea46604 (deployment dpl_DcbFjBiRbH2sq3xeWZJVDm2AY3eE). Produção READY para main b3db0c3, sem as correções do PR.

## Fonte primária consultada nesta execução
Lewis, Principles of Naval Architecture, Volume II, Second Revision, 1988, PDF da Biblioteca (file_id file_00000000ef94820e8f9ae0718efd9071; library_file_id libfile_016a134222c08191acaaf65643ed7673).
- PDF pp.239–240, páginas impressas 230–231: Chapter VI §10.6, Controllable-Pitch Propellers. A definição descreve pás montadas individualmente no cubo, passo alterável e reversível enquanto o propulsor gira; a reversão do passo permite full-astern power mantendo o motor no mesmo sentido de rotação.
- PDF pp.163–170, páginas impressas 154–161: Chapter VI §4, Interaction Between Hull and Propeller, incluindo wake, thrust deduction e relative rotative efficiency.
- PDF p.162, página impressa 153: §4.7, equação (39), ηD = ηH × ηR × ηO.
A leitura foi textual; não se declara inspeção visual completa de figuras/tabelas.

## Revisão individual e decisão — MAN-1664
- Registro canônico confirmado: gabarito D; taxonomy/tracking Chapter VI §10; tópico 2.16.
- O núcleo técnico de D é confirmado pela §10.6, pp.230–231.
- Defeito editorial confirmado: preâmbulo metalinguístico “ao preparar uma nota técnica para uma prova de aceitação” repetido no enunciado, em todas as alternativas e na explicação; distratores absolutos; source.locator canônico é amplo e não aponta §10.6.
- Comparação semântica: MAN-3284 repete a mesma proposição correta e o mesmo conjunto de quatro distratores essenciais, em ordem diferente e com contexto substituído. MAN-1880 e MAN-2420 também repetem o mesmo núcleo sobre CPP. Não é duplicidade textual exata, mas há redundância do objetivo de aprendizagem.
- Decisão: não homologar nem criar nova questão paralela nesta execução. Manter IDs, gabarito e estado sem alteração enquanto a deduplicação editorial do grupo MAN-1664/MAN-3284/MAN-1880/MAN-2420 não for resolvida.

## Revisão individual e decisão — MAN-1665
- Registro canônico confirmado: gabarito E; taxonomy/tracking Chapter VI §4; tópico 2.17.
- A fonte §4, pp.154–161 sustenta a interação recíproca casco/propulsor: o casco condiciona o escoamento de entrada; a operação do propulsor altera o escoamento e as forças associadas ao casco.
- Defeito editorial confirmado: mesmo preâmbulo metalinguístico repetido no enunciado, nas cinco alternativas e na explicação; distratores absolutos; locator não específico.
- Comparação semântica: MAN-3285, MAN-1017 e MAN-2205 reproduzem o mesmo núcleo e a mesma estrutura de alternativas, com contextos superficiais diferentes. Não são duplicatas textuais exatas; constituem candidatos fortes de redundância do mesmo objetivo de aprendizagem.
- Decisão: não homologar nem criar questão paralela. Manter ID, gabarito e estado sem alteração até decisão editorial cruzada do grupo MAN-1665/MAN-3285/MAN-1017/MAN-2205.

## Catálogo e conteúdo servido
- Na main, a entrada pna-v2::ch6-s10 em data/study/bibliography.js usa pageStart 234/pageEnd 248, o que exclui as páginas impressas 230–231 que contêm §10.6.
- No branch do PR #422, a entrada foi ajustada para pageStart 225/pageEnd 239, cobrindo as páginas impressas 230–231 e o restante do recorte da Section 10. Esta alteração está no PR e ainda não foi publicada em main.
- A restauração/serving do branch carrega os packs 171–183. Não foi localizado override individual para MAN-1664 ou MAN-1665; portanto, estes dois itens continuam chegando pelo conteúdo canônico, com os defeitos acima, até correção futura.
- O banco separado do Simulado PSCPP não foi usado como fonte de serving dos cadernos nem alterado.

## Testes e status
- Para o head documental 2a40777fe4ee914fddca534bb16797e09ea46604: Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; lotes 171, 172, 174, 175, 176, 180, 181, 182 e 183 SUCCESS; PIANC quarantine SUCCESS.
- CI FAILURE e PSCPP Integral Bank Audit FAILURE. O CI reporta falha de Arte Naval ANV-0003 no gate de notebook completo; o Integral Audit falha em validação de taxonomia Arte Naval fora do diff Manobrabilidade. Não foi demonstrada baseline equivalente do workflow integral em main nesta rodada; não rotular esse gate como regressão nem contorná-lo.
- Vercel Preview READY para SHA exato 2a40777...; Production READY para main b3db0c3 apenas.
- Nenhuma alteração de questão aplicada nesta execução; nenhum gabarito/ID/atividade/histórico/quarentena alterado; nenhum merge ou publicação.
- Neon não utilizado.

## Próximo lote
Permanecer em Manobrabilidade. Resolver formalmente a deduplicação dos dois grupos sem apagar histórico nem reativar questões em quarentena; em seguida reconstruir somente o item/itens que permanecerem necessários, com alternativas independentes e localizadores específicos. Depois continuar os IDs pendentes da fila. Não iniciar Navegação em Águas Restritas nesta execução.
