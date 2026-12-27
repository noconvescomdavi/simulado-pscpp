# PSCPP — Auditoria Banco a Banco — Execução 54
## Manobrabilidade — MAN-1500, MAN-1554 e MAN-1608
Data: 2026-12-27

### Reconciliação e proveniência
- Repositório: `noconvescomdavi/simulado-pscpp`; branch padrão `main`.
- SHA atual de `main`: `ed166b3cab90597c527b286c8fe526d873f1260d` (fetch_commit(main)).
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 questões.
- PR de auditoria: #432, base main, branch `audit/manobrabilidade-1741-1743-fontes-20261224`; OPEN/DRAFT, não merged.
- HEAD de código após as alterações desta execução: `40bb060272fd7294e252c6f6a27a8a9ea6b112a8`.
- Pack canônico de overrides: `data/question-restorations/manobrabilidade-auditoria-razao-avanco-1014-1068-1122.json`; blob atualizado `bae3bfc77c25cbc1d7c1979473cd22b7f364d5ea`; nove IDs: MAN-1014, MAN-1068, MAN-1122, MAN-1176, MAN-1230, MAN-1284, MAN-1500, MAN-1554 e MAN-1608.
- Loader: `lib/question-restorations.js`, blob `a3b63ce6f6b946d69a708a1ac6115fd13e5485c3`; já importa o pack e inclui `manAuditAdvanceRatio.questions` em `auditedContentEdits.manobrabilidade`. Não foi necessária nova alteração no loader.
- Serving: `lib/question-banks-source.js` aplica `applyContentEditorialRestoration` antes da seleção/filtros do caderno.
- Catálogo: `data/study/bibliography.js`, blob base `e5ab2901f77987859aa4148b8b08189a508e7472`; contém `pna-v2::ch6-s3`, Section 3 — Law of Similitude for Propellers.

### Fonte primária inspecionada
Lewis, Edward V. (ed.), *Principles of Naval Architecture*, Volume II, Second Revision, 1988; PDF da Biblioteca `Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf`.
- Leitura direta PDF pp.152–154 (páginas impressas 143–145); nesta execução foram lidas pp.149–154 e inspecionada visualmente a página PDF 154/Fig.16.
- §3.1, impressa p.144/PDF p.153: ensaio em água aberta, análise dimensional e J = V_A/(nD).
- §3.1, impressas pp.144–145/PDF pp.153–154: similitude de propulsores e coeficientes adimensionais em função de J; seção ressalva efeitos de Reynolds, escala e cavitação.
- §3.2, impressa p.145/PDF p.154, Fig.16: curvas típicas de empuxo, torque e eficiência para propulsor de quatro pás e face pitch ratio 1,00; eficiência máxima em J aproximadamente 0,85 para o propulsor ilustrado, não valor universal.

### Lote individual — três correções
| ID | Gabarito canônico preservado | Correção servida | Localizador |
|---|---|---|---|
| MAN-1500 | E | Avalia análise dimensional de J; demonstra que nD e V_A têm dimensão m/s e que J é adimensional. | Lewis II §3.1, impressa p.144/PDF p.153. |
| MAN-1554 | D | Avalia uso de J para comparar pontos correspondentes das curvas de água aberta em propulsores geometricamente semelhantes, com ressalvas explícitas sobre outras condições de similitude. | Lewis II §3.1, impressas pp.144–145/PDF pp.153–154, Eq. (24). |
| MAN-1608 | C | Interpreta Fig.16: eficiência máxima perto de J=0,85 para o propulsor específico da figura; proíbe generalização universal. | Lewis II §3.2, impressa p.145/PDF p.154, Fig.16. |

Os IDs e gabaritos canônicos foram conferidos diretamente em `data/questions/manobrabilidade.json`. As novas questões têm cinco alternativas distintas e uma única resposta apoiada no localizador. As tarefas são distintas entre si e dos overrides anteriores: análise dimensional, similitude modelo–navio e leitura de curva experimental. Não alterei `active`, `status`, histórico, gabaritos ou IDs no banco canônico.

### Correção comprovada no catálogo
A entrada `pna-v2::ch6-s3` declarava `pageStart:152,pageEnd:154`, embora o cabeçalho da obra nas páginas PDF 152–154 indique páginas impressas 143–145. O comentário do próprio catálogo declara que as faixas são páginas impressas. Corrigi somente o intervalo de Section 3 para `pageStart:143,pageEnd:145`; não alterei as outras seções nem outras obras. O teste dedicado verifica essa correspondência.

### Arquivos desta execução
- Atualizado `data/question-restorations/manobrabilidade-auditoria-razao-avanco-1014-1068-1122.json` (incluídos MAN-1500/1554/1608).
- Atualizado `data/study/bibliography.js` (paginação impressa de ch6-s3).
- Criado `scripts/test-manobrabilidade-1500-1554-1608.mjs`: IDs, gabaritos, cinco alternativas, unicidade textual, capítulo, localizadores, filtros, facets, estados active/status e paginação do catálogo.
- Criado `.github/workflows/manobrabilidade-1500-1554-1608.yml`: npm ci, teste Node e npm run build em PR/push.
- Nenhuma mudança no banco canônico ou no banco separado do Simulado PSCPP.

### Testes e status observados
Para SHA de código `40bb060272fd7294e252c6f6a27a8a9ea6b112a8), os workflows foram iniciados e estavam IN_PROGRESS na última consulta:
- CI run 52057601492;
- Manobrabilidade — revisão MAN-1500/1554/1608 run 52057601512;
- PSCPP Integral Bank Audit run 52057601587;
- Full Question Bank Audit run 52057601613;
- Audit Main Question Banks run 52057601458;
- Manobrabilidade — revisão de esteira MAN-1338/1392/1446 run 52057601496;
- Manobrabilidade MAN-1741–1776 run 52057601498.
Status Vercel do commit: PENDING. Nenhuma aprovação técnica final declarada antes do término dos workflows.

### PRs e integração
- PR #432 segue OPEN/DRAFT, sem reviews submetidos e sem threads inline na última consulta; não merged.
- PRs concorrentes de Manobrabilidade seguem exigindo reconciliação. Não integrei enquanto os checks deste HEAD estão em andamento e a revisão global do banco permanece incompleta.
- Não alterei proteção, não forcei merge e não promovi Preview.

### Vercel
- Production observada: READY somente para SHA main `ed166b3cab90597c527b286c8fe526d873f1260d`; deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`. Não contém este lote.
- Preview do SHA de código `40bb060272fd7294e252c6f6a27a8a9ea6b112a8`: status PENDING na última consulta; acompanhar até READY.
- Preview anterior SHA `826ada4e224a143ecc49733563337e64450deef8`: READY, mas não representa o código desta execução.

### Biblioteca
- Listagem de `/PSCPP_Auditoria/Checkpoints` e busca por título com prefixo `PSCPP_Auditoria_Banco_a_Banco` não localizaram checkpoint correspondente na Biblioteca nesta execução.
- Checkpoints Execuções 17–53 existem no PR #432/GitHub. Este documento será registrado no GitHub e o upload à Biblioteca será tentado; qualquer falha será informada.

### Próximo lote e fila
- Continuar exclusivamente Manobrabilidade. Próximo lote previsto no checkpoint 53: MAN-1662, MAN-1716 e MAN-1824, após reconciliação dos IDs/overrides e revisão de duplicidade com os registros de razão de avanço. Não assumir que MAN-1500/1554/1608 estão homologadas até o gate final.
- Resolver pendências MAN-1744, MAN-1754, MAN-1759 (confirmar cópia primária autorizada) e MAN-1770; continuar revisão da família de razão de avanço e demais famílias de duplicidade.
- Não iniciar NAR até Manobrabilidade concluída, reconciliada, integrada e publicada em Production.

### Preservação
Nenhum dado de usuário, histórico, estado active/status/quarantine, banco separado do Simulado PSCPP ou dado do Neon foi alterado. Nenhuma questão em quarentena foi reativada.


## Saldo cumulativo da família Razão de avanço
- 48 registros canônicos identificados por topic.
- 13 IDs com overrides específicos: MAN-1014, MAN-1068, MAN-1122, MAN-1176, MAN-1230, MAN-1284, MAN-1338, MAN-1392, MAN-1446, MAN-1500, MAN-1554, MAN-1608 e MAN-1770.
- Saldo provisório: 35 IDs sem override específico nessa família. Esta contagem é estrutural, não aprovação técnica; confirmar todos os packs e a unicidade global antes de encerrar a família.
