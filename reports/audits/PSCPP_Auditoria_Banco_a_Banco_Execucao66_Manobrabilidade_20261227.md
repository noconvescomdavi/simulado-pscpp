# PSCPP_Auditoria_Banco_a_Banco — execução 66 — Manobrabilidade

Data: 2026-12-27 (America/Sao_Paulo)
Banco ativo: Manobrabilidade
Main conferida: `ed166b3cab90597c527b286c8fe526d873f1260d`
Banco canônico: `data/questions/manobrabilidade.json`
Blob canônico: `7d91a960b5901e1595e723d0382ddd3693616a62`
Registros canônicos reportados: 4.089
Branch: `audit/manobrabilidade-1741-1743-fontes-20261224`
PR: #432 OPEN/DRAFT; não integrado
HEAD ao fechar este checkpoint: `717444b8fcf5997e937a5131c0a2d6c2f796943b`

## Escopo e reconciliação

A main atual permanece em `ed166b3`; o blob canônico Manobrabilidade continua `7d91a960...`. A restauração editorial é aplicada por ID no serving; o arquivo canônico não foi modificado. O PR #432 está OPEN/DRAFT e mantém como base a main atual. PRs concorrentes abertos identificados nesta consulta incluem #433, #434, #435, #430, #419, #431, #428, #429, #426, #427, #425, #424, #422, #423, #402, #420 e #421. A reconciliação de todos os diffs sobrepostos ainda não foi concluída; portanto não integrar.

## Lote concreto desta execução — correções de harness, sem nova alteração editorial

| ID(s) | Defeito confirmado | Correção concreta | Fonte / localizador |
|---|---|---|---|
| MAN-1780 | O teste usava regex escapada em excesso e rejeitava o localizador válido `§14.2` e a paginação impressa. | Corrigido para regex literal `/§14\.2/` e `/printed pp\.293–294/`. Nenhuma mudança no conteúdo do override nesta execução. | Lewis, PNA Vol. III, Chapter IX §14.2, printed pp.293–294 / PDF pp.302–303 (fonte e conteúdo editorial já documentados no checkpoint 65). |
| MAN-1777–1780 | Teste exigia literalmente “Section 14”, embora os localizadores de fonte usem também a forma específica `§14.x`. | A asserção agora aceita `Section 14` ou `§14.`, mantendo a verificação de taxonomia, fonte, filtros e serving. | Lewis, PNA Vol. III, Chapter IX, Section 14; MAN-1780 em §14.2. |
| MAN-1785 | Teste comparava todo o objeto `tracking` com o canônico, embora a seção específica `Annex 6, §4.2.2` seja deliberadamente refinada no override. | Comparação substituída por invariantes dos IDs de obra, capítulo e tópico, com asserção específica de §4.2.2. O refinamento do localizador foi mantido; não houve alteração do conteúdo da questão. | IMO Resolution MSC.137(76), Annex 6 §4.2.2, printed p.3 / PDF p.4. |

### Commits desta execução

- `948ec2f477dba6f3deaf639bae81b6f76a249568` — correção regex MAN-1780.
- `5d7f1b071edb39c00c559ec1a1bafb3d08253b21` — aceitar localizadores §14 no lote 1777–1780.
- `717444b8fcf5997e937a5131c0a2d6c2f796943b` — validar seção específica no tracking MAN-1785.

## Evidência dos testes

Execuções anteriores no HEAD `f7ccd2b5`:

- MAN-1780 individual, run 52203907147: FAILURE no teste Node. Log identifica regex `/§14\\.2/` incompatível com string real `§14.2`; npm ci SUCCESS.
- MAN-1777–1780, run 52203907222: FAILURE na asserção que exigia `Section 14`; localizadores específicos válidos usam §14.x.
- MAN-1782–1785, run 52203907128: testes anteriores de MAN-1782/1783/1784 avançaram até MAN-1785; falha em deepEqual do tracking porque o campo `section` foi refinado para §4.2.2. Corrigida a expectativa do teste, sem apagar a seção específica.
- MAN-1786, run 52203907078: SUCCESS.
- MAN-1741–1776, run 52203907079: SUCCESS.
- Audit Main Question Banks, run 52203907045: SUCCESS.
- Full Question Bank Audit, run 52203907130: SUCCESS.
- CI, run 52203907002: FAILURE em `Complete assertion stems and shared component regression`; baseline main anteriormente reproduziu a falha ANV-0006, portanto classificada como preexistente.
- PSCPP Integral Bank Audit, run 52203907191: FAILURE em validação taxonômica de Arte Naval. Não há baseline integral equivalente comprovada nesta execução; não classificar como regressão de Manobrabilidade.

Novo gate após as alterações: workflow `Manobrabilidade MAN-1777–1780`, run 52210744112, estava IN_PROGRESS (setup-node em andamento; npm ci, teste e build ainda pendentes). As correções de MAN-1780 e MAN-1777–1780 ainda não podem ser declaradas aprovadas. Os testes de MAN-1785 no novo HEAD ainda aguardam nova execução em SHA atual.

## Vercel

- Preview do HEAD anterior `f7ccd2b5`: READY (deployment `dpl_Hu9F2aGr5VMEY38BpM2TtKxUxszZ`), mas não contém os três commits desta execução.
- Preview do SHA `948ec2f`: BUILDING na última consulta.
- Preview do SHA `5d7f1b0`: QUEUED.
- Preview do HEAD `717444b`: QUEUED (deployment `dpl_8E3Nn6HWxre54uFnFRSwDDQsBVJX`).
- Production: READY somente para `ed166b3cab90597c527b286c8fe526d873f1260d` (deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`). Nenhuma correção desta branch está publicada.

## Estado e próximo lote

Manobrabilidade permanece o único banco ativo. Não iniciar Navegação em Águas Restritas. Próximos passos:
1. Aguardar o run 52210744112 e confirmar MAN-1777–1780 + build.
2. Fazer executar os gates atualizados de MAN-1780 e MAN-1782–1785 no HEAD `717444b`; verificar se todos passam.
3. Reconciliar todos os PRs concorrentes de Manobrabilidade e os diffs sobrepostos antes de qualquer merge.
4. Manter MAN-1781 bloqueada pelo recorte bibliográfico autorizado de §17.9; MAN-3915 depende de cópia primária autorizada de Larsson & Raven.
5. Prosseguir pelo próximo ID individual ainda não revisado somente depois de reconciliar o estado cumulativo do banco.

Nenhum dado de aluno, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado.


## Complemento após nova execução do gate (HEAD 63a4526)

O run `52210831824` repetiu a falha em MAN-1777–1780: a primeira correção ainda deixou o ponto de escape duplicado na expressão regular. Log: `MAN-1780: localizador Section 14`; string real `Chapter IX, §14.2 ...`. Corrigido novamente no commit `0f8573ed1058f84e9a7c1da19bf1da56a2cb4e86`, agora com regex literal `/(Section 14|§14\.)/`.

Também reforcei MAN-1785 no commit `4cb6beff0f4554c8259acfb87ccbf2a225924b5a`: o teste valida IDs estruturais de obra/capítulo/tópico e a seção específica em ambos os objetos editado e servido, em vez de comparar o tracking inteiro com o canônico. O localizador específico é esperado, não regressão.

Novo HEAD da branch: `4cb6beff0f4554c8259acfb87ccbf2a225924b5a`. Novo gate MAN-1777–1780 run `52210918166` QUEUED; ainda não aprovado. Preview desse HEAD `dpl_2HdbBgQsCTHKjXgpAFx1sz7s2gRf` QUEUED. Production segue READY apenas para main `ed166b3`.

Upload à Biblioteca tentado em `/PSCPP_Auditoria_Banco_a_Banco_Execucao66_Manobrabilidade_20261227.md`; falhou com `library_storage_limit_exceeded`. O checkpoint durável permanece no GitHub/PR.
