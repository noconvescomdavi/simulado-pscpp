# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 13

Data: 2026-12-10  
Repositório: `noconvescomdavi/simulado-pscpp`  
Branch: `audit/manobrabilidade-lemes-1669-1673-20261210`  
Main de referência: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`

## Reconciliação da fonte de verdade

- Banco canônico: `data/questions/manobrabilidade.json`
- Blob do banco: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Quantidade: 4.089 registros.
- Loader main: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Catálogo contém `pna-v3::ch9-s14`, Chapter IX §14, páginas PDF 300–324; a paginação impressa efetiva no trecho usado é 291–315.
- No loader da main, a camada `auditedContentEdits.manobrabilidade` terminava no lote 138; MAN-1669–1673 não tinham override na main e eram servidas pelo banco canônico.
- A camada de restauração efetiva é aplicada por `applyContentEditorialRestoration`, que mescla o override auditado sobre o registro canônico. O banco canônico não foi editado.

## Fonte primária consultada

Lewis, Edward V. (editor), *Principles of Naval Architecture*, Volume III, Second Revision, First Printing, November 1989. PDF da Biblioteca: `Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf`.

A folha de rosto e os dados editoriais foram lidos: copyright © 1989, First Printing November 1989. O nome do arquivo e o Library of Congress Card No. 88-60829 não indicam o ano de publicação.

Trechos lidos diretamente:
- Chapter IX §14.1, printed pp.291–293 (PDF pp.300–302): circulação e sustentação do leme; componentes da força; componente lateral de controle; centro de pressão, braço longitudinal e momento sobre o eixo vertical do navio.
- Chapter IX §14.2, printed pp.293–295 (PDF pp.302–304): estol, avanço da separação, ângulo crítico; influência do casco e do propeller race sobre velocidade/direção do escoamento no leme.
- Chapter IX §14.4, printed pp.298–299 (PDF pp.307–308): aspecto finito, crossflow em raiz/ponta e redução de sustentação para o mesmo ângulo de ataque.

O catálogo vigente foi mantido: os cinco itens permanecem em `pna-v3::ch9-s14`. Nenhuma nova obra ou seção fora do catálogo foi inventada.

## Revisão individual por ID

| ID | Gabarito antes/depois | Localizador primário | Decisão |
|---|---|---|---|
| MAN-1669 | D → D | §14.1, pp.291–293 | Enunciado, alternativas e justificativa reconstruídos para testar circulação, sustentação e componente lateral de controle. |
| MAN-1670 | E → E | §14.1, Eqs. (121a)–(121b), pp.292–293 | Item reconstruído sobre força lateral e braço longitudinal (x_R) no momento de guinada; distingue momento do navio do torque no estoque do leme. |
| MAN-1671 | A → A | §§14.1 e 14.4, pp.291–292 e 298–299 | Item reconstruído sobre crossflow em raiz/ponta e redução da sustentação em aspecto finito. |
| MAN-1672 | B → B | §14.2, pp.293–294 | Item reconstruído sobre progressão da separação e estol; enunciado fixa a direção de entrada para distinguir deflexão do leme de ângulo de ataque efetivo. |
| MAN-1673 | C → C | §14.2, p.295 | Item reconstruído sobre aumento da velocidade local pela esteira do propulsor, sem extrapolar para uma afirmação universal de aumento de efetividade. |

As cinco questões passaram a usar estilo `Conceitual`; a classificação anterior `Situacional` não era sustentada por um cenário operacional real. ID, gabarito, módulo, topic_code, topic, taxonomy, tracking e estado de atividade foram preservados. As cinco alternativas foram reconstruídas e as justificativas passaram a distinguir os distratores.

## Duplicidades semânticas detectadas

Comparação lexical/semântica em todo o banco apontou famílias com o mesmo núcleo proposicional e conjunto de distratores muito próximo, variando principalmente a moldura de contexto:
- MAN-1669 ↔ MAN-1129, MAN-3289 e MAN-2209.
- MAN-1670 ↔ MAN-2210, MAN-2750 e MAN-3290.
- MAN-1671 ↔ MAN-1131, MAN-2211 e MAN-3291.
- MAN-1672 ↔ MAN-1132, MAN-2212 e MAN-2752.
- MAN-1673 ↔ MAN-1133, MAN-2753 e MAN-3293.

Os cinco itens-alvo foram reconstruídos para isolar subafirmações distintas da fonte. Os demais IDs relacionados não foram alterados nesta rodada; MAN-2750 permanece no estado de quarentena que já possuía. A família residual exige auditoria individual posterior. Não houve alteração de estado ou reativação.

## Implementação

- Novo arquivo: `data/question-restorations/manobrabilidade-fontes-lemes-1669-1673.json`.
- Blob do novo pack: criado no commit `af34530ea3fbb2a98501e8ba20f5e79a4741e032`.
- Loader: `lib/question-restorations.js` atualizado para importar o pack e incluí-lo em `auditedContentEdits.manobrabilidade`.
- Blob do loader atualizado: `96328a0aaa280d2faaabc49edace43399e98e642`.
- Commit do loader: `92cbaf47d62c751f9df244571cdf4b8469f56abe`.
- Validação estática local do artefato: 5 IDs únicos; exatamente cinco alternativas A–E por item; textos das cinco alternativas distintos; cada gabarito existe e corresponde à chave preservada; cada registro contém localizador de fonte.
- Read-back do loader e do pack na branch ainda será conferido após a criação do PR; testes de runtime/filtros/build/HTTP ainda não foram executados.

## PR, CI e produção

- PR será criado contra `main`, sem merge automático.
- Nenhuma alteração foi feita na main.
- Nenhum merge ou deployment de produção foi executado.
- A produção READY conhecida permanece na main anterior; não representa publicação deste lote.
- Os checks GitHub Actions e o Vercel Preview do HEAD desta branch precisam concluir antes de qualquer decisão de integração.
- A falha histórica ANV-0006 deve ser comparada com a baseline atual; não será desabilitada nem alterada para contornar falha.

## Biblioteca e checkpoint persistente

A busca dirigida pelo prefixo `PSCPP_Auditoria_Banco_a_Banco` não localizou um checkpoint de execução recente na Biblioteca. A listagem visível de `/PSCPP_Auditoria/Checkpoints` tem como arquivo mais recente `PSCPP_CHECKPOINT_REGEX_20261102T0951Z.json`; os checkpoints mais recentes de Manobrabilidade encontrados estão em branches/PRs do GitHub. Tentativas anteriores de upload foram recusadas por `library_storage_limit_exceeded`. Este relatório versionado no GitHub é o checkpoint durável desta execução.

## Próximo lote e invariantes

- Continuar exclusivamente Manobrabilidade.
- Revisar a família residual de duplicidades associadas aos cinco IDs, começando pelos pares ainda ativos e confirmando estados antes de qualquer mudança.
- Depois prosseguir para MAN-1674–1678, reconciliando sempre overrides e catálogo.
- Não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade.
- Banco canônico preservado; banco separado do Simulado PSCPP preservado; nenhum dado de usuário, histórico do aluno, estado de atividade ou quarentena alterado.
