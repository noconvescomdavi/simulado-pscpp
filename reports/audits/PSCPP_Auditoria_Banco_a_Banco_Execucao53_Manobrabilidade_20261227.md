# PSCPP — Auditoria Banco a Banco — Execução 53
## Manobrabilidade — MAN-1338, MAN-1392 e MAN-1446
Data: 2026-12-27

### Reconciliação da versão
- Repositório: `noconvescomdavi/simulado-pscpp`.
- `main`: `ed166b3cab90597c527b286c8fe526d873f1260d` (confirmado por fetch_commit(main)).
- Banco canônico: `data/questions/manobrabilidade.json`.
- Blob SHA do banco: `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- PR de trabalho: #432, aberto e Draft, base main. Sem reviews submetidos e sem threads inline na consulta.
- Branch: `audit/manobrabilidade-1741-1743-fontes-20261224`.
- Arquivos de serving conferidos: `lib/question-restorations.js` (auditedContentEdits), `lib/question-banks-source.js` (collectActiveQuestionBanks aplica applyContentEditorialRestoration antes dos filtros), `data/study/bibliography.js`.
- Banco canônico e banco separado do Simulado PSCPP não alterados.

### Fonte primária consultada
Lewis, Edward V. (ed.), *Principles of Naval Architecture*, Volume II, Second Revision, 1988. PDF da Biblioteca: `Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf`.
Leitura direta das páginas PDF 154–156 (páginas impressas 145–147), Chapter VI, §4.2:
- PDF 155 / impressa 146: definições de Froude e Taylor; Eq. (26) da fração de esteira de Taylor; distinção entre esteira nominal e efetiva; medições com tubos de Pitot.
- PDF 156 / impressa 147: dedução da esteira efetiva por identidade de empuxo e de torque; preferência por identidade de empuxo em ensaios de modelo e utilidade da identidade de torque para comparação com provas de mar.
O catálogo vigente em `data/study/bibliography.js` define `pna-v2::ch6-s4` como Chapter VI — Section 4: Interaction between Hull and Propeller, pp.154–162 impressas.

### Lote revisado e corrigido nesta execução
| ID | Gabarito canônico preservado | Defeito observado | Correção servida | Fonte/localizador |
|---|---|---|---|---|
| MAN-1338 | C | Template genérico não distinguia esteira nominal da efetiva e usava distratores genéricos. | Enunciado sobre levantamento com tubos de Pitot sem propulsor; alternativas distinguem nominal, efetiva, esteira de onda e dedução de empuxo. | Lewis II, §4.2, p.146 impressa / PDF p.155. |
| MAN-1392 | B | Template genérico não testava a convenção de Taylor nem diferenciava a definição de Froude. | Aplicação numérica V=10,0 m/s e VA=8,0 m/s; wT=(V−VA)/V=0,20. Alternativas incluem 0,25 como distrator da convenção de Froude. | Lewis II, §4.2, p.146 impressa / PDF p.155, Eq. (26). |
| MAN-1446 | A | Template genérico não avaliava a escolha metodológica entre identidade de empuxo e de torque. | Enunciado distingue ensaio de modelo (identidade de empuxo, medição mais precisa) e comparação com provas de mar (identidade de torque quando não há thrustmeter). | Lewis II, §4.2, p.147 impressa / PDF p.156. |

Cada item tem cinco alternativas A–E textualmente distintas, uma única resposta compatível com o localizador, justificativa e taxonomia corrigida para `pna-v2::ch6-s4`. Tópicos: MAN-1338 e MAN-1392 `Esteira` (2.4); MAN-1446 `Interação casco-propulsor` (2.17). IDs e gabaritos originais preservados. A camada de override não define active/status, de modo que o serving herda os estados canônicos.

### Implementação
- Novo pack: `data/question-restorations/manobrabilidade-auditoria-esteira-1338-1392-1446.json`.
- Loader atualizado: import `manAuditWakeBatch` e inclusão dos três registros no Map `auditedContentEdits.manobrabilidade`.
- Teste novo: `scripts/test-manobrabilidade-1338-1392-1446.mjs` cobre existência dos IDs, gabaritos, cinco alternativas, unicidade textual, edição/localizador, capítulo, filtros e preservação de active/status.
- Workflow novo: `.github/workflows/manobrabilidade-1338-1392-1446.yml` executa npm ci, teste Node e npm run build em PR/push.
- Commits do lote: pack `c2aae27157588cde34d6ccaac41f71bd4ce9d293`; loader `86e8e8145f7780bc45c3fce76bc0ede07a574816`; teste `b440c5a5741ae36f13912587d0b46ad82f3afbdd`; workflow `0df1410a929d50581a1673b39122cab88b98e9fa`.
- A integração foi verificada no código: `collectActiveQuestionBanks` chama `applyContentEditorialRestoration` antes de normalizar stems e filtrar questões ativas.

### Validação, baseline e deploy
- GitHub Actions dedicado criado no HEAD `0df1410a929d50581a1673b39122cab88b98e9fa`: run `52051796008`, status QUEUED na última consulta. Teste e build ainda não concluídos; sem aprovação técnica final.
- PR #432 sem reviews e sem threads inline; permanece OPEN/DRAFT.
- PRs concorrentes de Manobrabilidade seguem abertos; reconciliação necessária antes de qualquer merge.
- Vercel Preview para SHA `0df1410a929d50581a1673b39122cab88b98e9fa`: QUEUED (`dpl_Bz9jsQ8q1eLzRXCdzei9eCByUUyo`) na última consulta.
- Deployment do checkpoint anterior SHA `bda927e558acb6200c07b21ba40aaaac1b554216`: READY, mas Preview (target null), não Production.
- Production não foi comprovada para os commits da branch; main permanece `ed166b3`. Nenhum merge ou promoção efetuado.
- Falhas globais preexistentes ainda precisam de baseline/checks atualizados: CI falha em ANV-0006; PSCPP Integral Bank Audit falha em taxonomia Arte Naval. Não são tratadas como regressões deste lote.

### Saldo da família Razão de avanço
Contagem direta do banco canônico vigente:
- 48 registros com topic `Razão de avanço`.
- 9 IDs agora possuem overrides específicos no serving: MAN-1014, MAN-1068, MAN-1122, MAN-1176, MAN-1230, MAN-1284, MAN-1338, MAN-1392, MAN-1446.
- 39 registros da família continuam com template genérico. Esse saldo é da família temática, não homologação do restante do banco.

### Checkpoint anterior e Biblioteca
- PR #432 contém checkpoints cumulativos Execuções 17–52; o arquivo Execução 52 existe no branch.
- Busca da Biblioteca por título exato com prefixo `PSCPP_Auditoria_Banco_a_Banco` não retornou arquivo correspondente nesta execução. Não foi possível confirmar um checkpoint anterior armazenado na Biblioteca.
- Este documento foi salvo no GitHub. Upload à Biblioteca deve ser tentado separadamente; se falhar, registrar o código de erro.

### Próximo lote
Continuar exclusivamente Manobrabilidade com MAN-1500, MAN-1554 e MAN-1608. Antes de revisar, reconciliar overrides já existentes, conferir o enunciado canônico e obter fonte primária/localizador. Não iniciar NAR até concluir Manobrabilidade e publicar correções verificadas.

### Preservação
Nenhum dado de aluno, histórico, estado active/status/quarantine, banco separado do Simulado PSCPP ou dados Neon foi alterado. Nenhuma questão em quarentena foi reativada.


### Atualização de validação — 2026-12-27
- GitHub Actions run 52051796008: `npm ci` SUCCESS; teste Node MAN-1338/1392/1446 SUCCESS; `npm run build` IN_PROGRESS na última consulta.
- Vercel Preview do SHA 0df1410a: QUEUED; Preview do checkpoint SHA 71f9b46d: QUEUED.
- Production verificada com filtro target=production: READY apenas para main SHA ed166b3cab90597c527b286c8fe526d873f1260d. Nenhum deployment Production para os commits da branch.
- PR #432 permanece OPEN/DRAFT; sem merge.

### Baseline adicional — 2026-12-27
- Main SHA ed166b3: execução CI 51626842121 FAILURE; status combinado da main registra Vercel SUCCESS.
- HEAD de código do lote (0df1410a): status Vercel PENDING e execução dedicada 52051796008 com npm ci/teste SUCCESS e npm run build ainda IN_PROGRESS.
- A falha de CI é preexistente no SHA da main; a causa específica não foi reaberta nesta rodada, portanto não foi atribuída ao lote MAN-1338/1392/1446.
- Deployment Preview do checkpoint documental c9640dbae919ed4e2b07c5f6ea5a645c79e15e3e segue QUEUED; Production READY permanece apenas em ed166b3.
