# PSCPP_Auditoria_Banco_a_Banco — Execução 60 — Manobrabilidade

Data: 17/12/2026

## Reconciliação
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- PR #422 OPEN, não merged; branch `audit/manobrabilidade-1634-1643`; HEAD auditado `cc106d8d52fe4869fc30d226f52e7f9ee9f8dcdd`.
- Serving/restaurações/filtros/catálogo: `lib/question-banks-source.js`, `lib/question-restorations.js`, `lib/question-quality-policy.js`, `lib/question-filters.js`, `data/study/bibliography.js`.

## Lote individual MAN-1664 e MAN-1665

**MAN-1664 — CPP**
- Gabarito D tecnicamente compatível com Lewis, Volume II, §10.6, PDF pp.239–240 / impressas 230–231.
- A fonte define CPP como pás montadas individualmente no cubo, com passo alterável e reversível em funcionamento. Para reboque/arrasto, reduzir o passo permite manter o motor em plena rotação e desenvolver potência sem aumentar a pressão média efetiva; em ferries, inverter o passo fornece potência plena a ré mantendo o sentido de rotação do motor.
- Duplicidade semântica confirmada com MAN-1880 (E), MAN-2420 (E) e MAN-3284 (D): mesmo núcleo de proposição, cinco opções equivalentes reordenadas e contexto superficialmente trocado.
- Resultado: gabarito sustentado, mas item sem objetivo discriminativo próprio. Reconstrução editorial indicada para testar aplicação operacional específica de §10.6. Não foi alterado nesta execução, pois seria necessário atualizar conjuntamente pack, loader e teste de serving.

**MAN-1665 — interação casco-propulsor**
- Gabarito E compatível com a definição geral, mas o item repete o mesmo núcleo, distratores e justificativa de MAN-1017 (B), MAN-2205 (E) e MAN-3285 (E), com cenário genérico e reordenação.
- Fonte declarada: Lewis II, Chapter VI, §4, catálogo pp.154–161. A seção abrange esteira, dedução de empuxo, eficiência rotativa relativa e eficiência do casco. A questão atual não discrimina nenhum desses efeitos.
- Resultado: gabarito não demonstrado incorreto; redundância editorial confirmada. Reconstrução deve testar um efeito específico da §4 e validar os cinco distratores. Não houve alteração nesta execução.

## Serving e integridade
- Lote 184 contém MAN-1693–1696; os testes de serving preservam IDs, gabaritos e estado de qualidade canônico/restaurado.
- `preserveCanonicalQualityState` continua impedindo que restaurações reativem questões inativas/quarentenadas.
- Banco canônico, banco separado do Simulado PSCPP, histórico dos alunos e estados de atividade intactos. Nenhuma questão em quarentena reativada.

## Testes — SHA exato cc106d8
- Lote 184 run 49953288221: SUCCESS.
- Lotes 171, 172, 174, 175, 176, 180, 181, 182, 183: SUCCESS.
- Full Question Bank Audit run 49953288303: SUCCESS.
- Audit Main Question Banks run 49953288244: SUCCESS.
- PIANC 121 CGE Quarantine run 49953288343: SUCCESS.
- CI run 49953288236: FAILURE em Complete assertion stems and shared component regression; erro `Active corrected question missing from runtime: manobrabilidade/MAN-B003-13`. Esse ID não existe no array de questões do banco canônico `data/questions/manobrabilidade.json`; a origem esperada no runtime de cadernos ainda precisa ser rastreada. Não classificar como regressão do banco sem localizar a origem e comparar baseline equivalente.
- PSCPP Integral Bank Audit run 49953288292: FAILURE em Taxonomy validation; expansões AN-C10 sem question_type/provenance e IDs esperados ANV-1541 em diante. Bloqueio de Arte Naval, fora do diff de Manobrabilidade.

## Vercel
- Preview READY para SHA exato `cc106d8d52fe4869fc30d226f52e7f9ee9f8dcdd`, deployment `dpl_EW9V9Jo2JYaLm8KwpwZTRvaqRKyL`.
- Produção READY apenas para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; PR #422 não publicado.

## Biblioteca
Busca por `PSCPP_Auditoria_Banco_a_Banco` não encontrou checkpoint cumulativo correspondente. Upload desta execução foi recusado com `library_storage_limit_exceeded`; nenhum arquivo foi apagado.

## Próximo lote
1. Rastrear MAN-B003-13 na geração do runtime de cadernos e comparar expectativa/teste com origem canônica e baseline main; não reativar quarentena.
2. Reconciliar PRs concorrentes #404, #411, #417, #419, #420 e #421 antes de alterar loader compartilhado.
3. Reconstruir MAN-1664 com foco em aplicação operacional de CPP conforme Lewis II §10.6; revisar MAN-1880, MAN-2420 e MAN-3284.
4. Reconstruir MAN-1665 para testar especificamente esteira, dedução de empuxo ou eficiência do casco; revisar MAN-1017, MAN-2205 e MAN-3285.
5. Adicionar restaurações apenas com teste dedicado de serving, taxonomia, filtros e estado de qualidade.

Manobrabilidade permanece em auditoria. Não iniciar Navegação em Águas Restritas. Nenhum merge, deploy de produção ou acesso de escrita ao Neon.
