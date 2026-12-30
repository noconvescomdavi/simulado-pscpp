# PSCPP_Auditoria_Banco_a_Banco — execução 16 — Manobrabilidade
Data: 2026-12-27

## Reconciliação da versão
- Repositório: noconvescomdavi/simulado-pscpp
- Branch padrão: main
- Base SHA do PR #432: ed166b3cab90597c527b286c8fe526d873f1260d
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- Quantidade: 4.089 questões
- Bibliografia main: data/study/bibliography.js, blob e5ab2901f77987859aa4148b8b08189a508e7472
- Loader main: lib/question-restorations.js, blob a337a1ae264aec158c7e7926e7f331070b40e4a4
- PR #432: OPEN/DRAFT, head b1d05a274f5053ceff99cda88fa7cd759a88c4e9.
- Os blobs canônicos e o conteúdo do banco permanecem idênticos aos checkpoints anteriores.

## Revisão técnica individual — MAN-1781
- Registro canônico relido diretamente na main: MAN-1781; gabarito A; módulo 3; topic_code 3.25.
- Enunciado e distratores artificiais; preâmbulo operacional repetido sem função avaliativa.
- Source declara 2nd Revision, 1989 e Chapter IX selected Sections 1,3,4,5,6,10,12,13,14; tags/taxonomy/tracking apontam pna-v3::ch9-s14.
- A proposição sobre a race do propulsor elevando a velocidade local do leme é compatível com PNA III §17.9, conforme a localização descrita no checkpoint anterior.

## Bloqueio bibliográfico
A fonte primária da Biblioteca foi localizada como Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf. O texto do prefácio recuperado pelo índice confirma November 1989 e que Second Revision corresponde à terceira edição.
O inventário PSCPP_INVENTARIO_FONTES_20261019.csv identifica a obra como LEW-III-1989, status localizado_recorte_pendente, e autoriza para Chapter IX somente §§1,3,4,5,6,10,12,13,14. Section 17.9 não consta do recorte autorizado.
A bibliografia da main e da branch não contém entrada específica de Chapter IX §17.9. O caminho candidato do pack MAN-1781 retornou 404; o loader da branch não contém referência a man1781.
Conclusão: a execução 15 identificou corretamente que §14 não sustenta o tópico, mas não demonstrou que §17.9 é fonte autorizada pelo recorte vigente do PSCPP. Não reconstruí alternativas nem alterei gabarito ou catálogo com base em seção fora do recorte. É necessária decisão documental/editorial para ampliar formalmente o recorte ou indicar fonte autorizada alternativa. Gabarito A permanece provisório; questão não homologada.

## PR #432 e testes
- OPEN/DRAFT; head b1d05a274f5053ceff99cda88fa7cd759a88c4e9; base main ed166b3cab90597c527b286c8fe526d873f1260d.
- Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; gate dedicado MAN-1777–1780 SUCCESS; outros gates individuais SUCCESS.
- CI FAILURE (ANV-0006) e PSCPP Integral Bank Audit FAILURE (taxonomia/proveniência de Arte Naval). Não atribuir ao lote MAN-1781.
- PRs concorrentes #433, #434, #435 e diversos PRs antigos permanecem abertos; reconciliar antes de merge. Nenhum merge nesta execução.

## Vercel
- Preview do HEAD b1d05a274f5053ceff99cda88fa7cd759a88c4e9: deployment dpl_ADfjTumYB69CEMTwnTf6u7Humktp, READY. É Preview, target não Production.
- Production não recebeu as correções desta branch.
- Documentação: https://vercel.com/docs/deployments

## Biblioteca
- Busca nominal pelo checkpoint da execução 15 não retornou o artefato.
- Listagem de /PSCPP_Auditoria/Checkpoints contém muitos checkpoints antigos; a primeira página não apresentou checkpoint recente deste prefixo. Uploads anteriores foram recusados por library_storage_limit_exceeded.
- Esta execução foi registrada no GitHub/PR #432; não afirmar upload à Biblioteca.

## Próximo lote
Permanecer em Manobrabilidade. Resolver a autorização bibliográfica de PNA III §17.9 no recorte oficial do PSCPP ou identificar fonte alternativa autorizada. Depois revisar MAN-1782 e demais IDs pendentes. Não iniciar NAR antes de Manobrabilidade estar tecnicamente concluída e integrada/publicada.

Nenhum dado de aluno, histórico, estado active/quarantine, banco separado do Simulado PSCPP ou banco Neon foi alterado.

## Complemento de evidência direta nesta execução
O PDF foi lido nesta execução nas páginas PDF 410–412 (páginas impressas 401–403). A p.410 impressa 401 descreve a componente tangencial do jato do propulsor incidindo obliquamente na parte superior do leme e o momento de guinada resultante. A p.411 impressa 402 descreve a postergação do estol do leme na race, menor pronunciamento do estol, e o aumento da velocidade média sobre a área do leme em função do slip, com razão Vr/V; a p.412 impressa 403 continua a discussão. O leitor de arquivos não disponibilizou imagens renderizadas dessas páginas, portanto figuras 248–250 não foram inspecionadas visualmente nesta execução. O texto reforça a pertinência técnica da seção, mas não remove a restrição de escopo do inventário bibliográfico.

## Verificação Vercel final desta execução
- Preview SHA b1d05a274f5053ceff99cda88fa7cd759a88c4e9: READY, deployment dpl_ADfjTumYB69CEMTwnTf6u7Humktp; target não é Production.
- Consulta explícita ao ambiente Production retornou READY apenas para SHA main ed166b3cab90597c527b286c8fe526d873f1260d (deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc). Nenhuma correção desta branch está em produção.
