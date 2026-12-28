# PSCPP_Auditoria_Banco_a_Banco — execução 64 — Manobrabilidade
Data: 27/12/2026

## Reconciliação
- Main: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js` aplica `applyContentEditorialRestoration` de `lib/question-restorations.js`; catálogo de filtros é gerado no build.
- Catálogo bibliográfico `data/study/bibliography.js`: entrada `msc137` já existe; nenhuma alteração de catálogo necessária.
- PR de continuidade: #432, branch `audit/manobrabilidade-1741-1743-fontes-20261224`. PRs concorrentes #433 (MAN-1664/1667), #434 (MAN-3916) e #435 (MAN-3920) foram mantidos separados.

## Revisão individual — MAN-1786
- Registro canônico: gabarito A; módulo 4, topic_code 4.30, tópico “Avanço na curva de giro”.
- Fonte primária oficial: IMO Resolution MSC.137(76), adotada em 04/12/2002, Annex 6, §4.2.3, página impressa 3 / PDF 3. Texto consultado diretamente no PDF oficial USCG: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf#page=3
- A definição exige ponto de meia-nau, deslocamento na direção do rumo original, início na ordem de leme e término quando o rumo mudou 90°.
- A alternativa A foi reconstruída para conter os quatro elementos. B confunde o marco angular de 180°; C troca a direção pela transversal; D mede o comprimento da trajetória e não a projeção longitudinal; E confunde com o ensaio de parada a ré/track reach.
- Gabarito A preservado. ID, módulo, topic_code, tópico, taxonomia, tracking de capítulo/tópico, active/status e histórico canônico preservados; tracking.section refinado para §4.2.3.
- Comparação dirigida com avanço, diâmetro tático e track reach; varredura semântica global ainda pendente.

## Implementação
- Novo override: `data/question-restorations/manobrabilidade-auditoria-man1786.json`.
- Loader: registro no mapa `auditedContentEdits.manobrabilidade`.
- Novo teste: `scripts/test-manobrabilidade-1786.mjs`, cobrindo serving, chave, cinco alternativas, fonte, taxonomia, filtros e estados.
- Novo workflow: `.github/workflows/manobrabilidade-1786.yml`, executa `npm ci`, teste individual e `npm run build`.
- Banco canônico não foi alterado.

## Testes e publicação
- Teste e build serão considerados aprovados somente após resultado SUCCESS do workflow no SHA final.
- CI global e PSCPP Integral Bank Audit continuam pendentes de reavaliação no SHA atualizado; falha global de Arte Naval não deve ser atribuída a este lote sem comparação de baseline.
- Preview e Production serão reconciliados após os commits.
- Nenhum merge nesta execução: PR #432 permanece Draft e os gates globais não foram liberados.
- Production continua confirmada no SHA main anterior até que haja deployment para o SHA integrado.

## Próximo lote
Continuar Manobrabilidade, sem iniciar NAR. MAN-1781 segue bloqueada pelo recorte bibliográfico de §17.9; MAN-3915 depende da cópia primária autorizada de Larsson & Raven. Próximo ID sequencial independente: MAN-1787, após conferir concorrência.

Nenhum dado/histórico de aluno, banco separado do Simulado PSCPP, Neon, quarentena ou estado de atividade foi alterado.


## Fechamento da execução — reconciliação após os commits
- Commit de código/validação mais recente: `50b64c48d863aeb3e3ffab920ea281eea4692d70` (ajuste final do teste de invariantes).
- Commits de implementação: pack `6ae30e3bc296e7f32f3e095b390ae5dc774ebc03`; loader `9a6481225ebd7fab02a2e6f02af05780e3df92a8`; teste inicial `0d589eccdc399017ba31f9ff8aef1d536989d0b8`; workflow `8ce1ab55cc6d986b2618a259c835d18cdee1abd9`; teste reforçado `50b64c48d863aeb3e3ffab920ea281eea4692d70`.
- GitHub Actions no SHA de código: gate MAN-1786 run `52196620923` QUEUED; gate amplo MAN-1782–1785 run `52196620926` QUEUED; Audit Main `52196620991` QUEUED; Full Bank Audit `52196621041` QUEUED; CI `52196620960` QUEUED; PSCPP Integral Bank Audit `52196620961` IN_PROGRESS (ainda sem conclusão).
- Vercel Preview `dpl_3ciNL5PA6tv4GHmFse1WJnXN7pHZ` QUEUED, branch `audit/manobrabilidade-1741-1743-fontes-20261224`, SHA `50b64c48d863aeb3e3ffab920ea281eea4692d70`, target null (Preview).
- Vercel Production consultada: deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc` READY, target production, SHA main `ed166b3cab90597c527b286c8fe526d873f1260d`. Não contém MAN-1786; não houve merge.
- PR #432 permanece OPEN/DRAFT. Não executar merge enquanto os checks obrigatórios estiverem pendentes/falhos e as pendências anteriores de Manobrabilidade não estiverem resolvidas.
- Busca dirigida na Biblioteca pelo prefixo `PSCPP_Auditoria_Banco_a_Banco` não localizou checkpoint recente. A tentativa de upload do checkpoint desta execução será registrada separadamente; não excluir arquivos existentes.
- Próximo lote obrigatório: voltar a MAN-1780 (pendente em checkpoint anterior; fonte Lewis PNA III §14.2 acessível, mas requer delimitação correta entre ângulo de leme e ângulo de ataque); manter MAN-1781 pendente pelo recorte bibliográfico §17.9; MAN-3915 pendente da cópia primária Larsson & Raven. Não iniciar NAR.
