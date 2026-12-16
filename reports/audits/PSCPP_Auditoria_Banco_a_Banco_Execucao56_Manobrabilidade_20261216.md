# PSCPP_Auditoria_Banco_a_Banco — execução 56 — Manobrabilidade
Data: 2026-12-16 (BRT)

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros: 4.089
- Serving: lib/question-banks-source.js (blob 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed)
- Restaurações: lib/question-restorations.js (blob a337a1ae264aec158c7e7926e7f331070b40e4a4)
- Filtros: lib/question-filters.js (blob 33acbc43bb55efea1a43e0257fcac5939dc87615)
- Catálogo: data/study/bibliography.js (blob e5ab2901f77987859aa4148b8b08189a508e7472)
- PR #422 permanece OPEN, mergeable=true, não merged. Head de referência Vercel: 2bca51b3869ed386f56d1e65f29222b1ca3953b5.
- Produção Vercel: READY somente para main SHA b3db0c3. Preview do SHA 2bca51b: READY.

## Revisão individual — oito registros canônicos
Os oito objetos foram lidos diretamente da main em data/questions/manobrabilidade.json. Todos têm enunciados templáticos, contexto artificial inserido no meio da proposição, cinco alternativas que repetem a mesma sentença correta com distratores absolutos, e explicações que repetem o mesmo molde. A resposta correta é a mesma proposição física, com ordem variável.

### Família 1 — CPP
- MAN-1664: gabarito D.
- MAN-3284: gabarito D.
- MAN-1880: gabarito E.
- MAN-2420: gabarito E.
Os quatro itens afirmam que CPP permite variar/reverter o passo das pás e controlar empuxo sem necessariamente inverter a rotação do eixo. Os conjuntos de alternativas são equivalentes, apenas reordenados; cenários artificiais distintos não constituem objetivos de aprendizagem distintos.
Fonte primária: Lewis, Principles of Naval Architecture, Volume II, Chapter VI §10.6, páginas impressas 230–231 (PDF 239–240). A leitura direta do PDF confirma pás montadas separadamente no cubo, passo alterável/reversível durante o funcionamento e full-astern power com o motor mantendo o mesmo sentido de rotação. Isso sustenta o núcleo do gabarito, mas não a qualidade editorial nem a resposta única dos itens como redigidos.
Link da fonte primária no Drive: https://drive.google.com/file/d/12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA/view

### Família 2 — interação casco-propulsor
- MAN-1665: gabarito E.
- MAN-1017: gabarito B.
- MAN-2205: gabarito E.
- MAN-3285: gabarito E.
Os quatro itens repetem a proposição de que o propulsor opera em escoamento alterado pelo casco e sua ação modifica forças no casco; opções equivalentes foram reordenadas e os cenários artificiais não alteram o construto.
Fonte primária: Lewis, Volume II, Chapter VI §4.2–§4.6, páginas impressas 150–153 no recorte lido para wake, eficiência rotativa relativa, aumento de resistência/dedução de empuxo e eficiência do casco. A edição consultada também apresenta a seção 4.1–4.6 ao longo do capítulo, com referências de paginação variáveis conforme o recorte. O texto de §4.5 explica que a aceleração da água pelo propulsor reduz pressão na popa, reduz a componente favorável de pressão, aumenta a resistência e o empuxo necessário. O gabarito é conceitualmente compatível com o núcleo, mas a redação atual não é homologável.
Fonte: mesmo PDF primário no Drive acima.

## Catálogo
Na main, pna-v2::ch6-s4 está cadastrado como páginas 154–162; o trecho de interação casco-propulsor foi lido no PDF em páginas 150–153 (impressas), com §4.5 claramente localizado. Há divergência de paginação/recorte que deve ser reconciliada antes de alterar a entrada.
pna-v2::ch6-s10 está cadastrado como páginas 234–248, mas a definição CPP (§10.6) está nas páginas impressas 230–231. A cobertura atual não inclui o localizador efetivamente usado. Não alterei o catálogo sem confirmar a convenção editorial de paginação de toda a entrada.

## Serving / overrides
O loader importa o banco canônico e chama applyQuestionRestorations("manobrabilidade", manobrabilidade), agrega extensões de caderno, e depois aplica normalizações/reparos editoriais no fluxo de serving. A auditoria ainda precisa mapear os IDs acima em cada arquivo de restauração/override e executar o caminho runtime para comprovar exatamente qual versão de cada texto chega ao aluno. A leitura canônica por si só não é prova do payload final.
Nenhuma evidência suficiente nesta execução para afirmar que há ou não override específico desses oito IDs.

## Resultado técnico
- IDs individualmente lidos: MAN-1017, MAN-1664, MAN-1665, MAN-1880, MAN-2205, MAN-2420, MAN-3284, MAN-3285.
- Núcleo conceitual cotejado diretamente: duas famílias.
- Gabaritos canônicos: D, E, E, E, B, E, D, E respectivamente conforme a ordem acima no banco.
- Homologados: 0.
- Corrigidos no banco: 0.
- Overrides alterados: 0.
- Dados de usuários, histórico, status de atividade e quarentena: intocados.
- Banco separado do Simulado PSCPP: intocado.

## Testes / CI / Vercel
Para SHA 2bca51b3869ed386f56d1e65f29222b1ca3953b5, 12 workflows SUCCESS; CI FAILURE e PSCPP Integral Bank Audit FAILURE. Os lotes específicos de Manobrabilidade e os audits gerais retornaram SUCCESS. As duas falhas são gates existentes de Arte Naval e não foram atribuídas a regressão deste banco.
Preview Vercel: READY para SHA exato 2bca51b.
Produção: READY para main SHA b3db0c3, não contém alterações do PR #422.
PR #422: OPEN, mergeable, não merged. Não houve merge porque os gates obrigatórios continuam falhando.

## Próximo lote
1. Inspecionar o caminho runtime de serving e cada restauração/override dos oito IDs; comparar o payload final com o canônico.
2. Reconciliar a paginação de §4 e §10 com o PDF primário e a bibliografia oficial vigente.
3. Decidir editorialmente se um item por família será preservado e os demais reconstruídos com construtos distintos; não reativar itens em quarentena.
4. Criar correções verificadas em branch/PR separado ou no PR #422 apenas após revisar conflitos/concorrência.
5. Executar testes de carregamento, filtros, unicidade e regressão contra main; não merge até os gates obrigatórios estarem verdes.
6. Continuar exclusivamente Manobrabilidade.
