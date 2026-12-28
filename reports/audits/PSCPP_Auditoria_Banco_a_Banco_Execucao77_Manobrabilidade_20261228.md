# PSCPP_Auditoria_Banco_a_Banco — Execução 77 — Manobrabilidade
Data: 2026-12-28

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main lida nesta execução: ed166b3cab90597c527b286c8fe526d873f1260d
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 questões.
- Catálogo: data/study/bibliography.js; blob SHA e5ab2901f77987859aa4148b8b08189a508e7472.
- Loader: lib/question-restorations.js; blob SHA a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Serving: lib/question-banks-source.js; blob SHA 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed.
- PRs de auditoria abertos conferidos: #432, #436, #437.
- Busca dirigida na Biblioteca pelo prefixo exato não encontrou checkpoint desse fluxo; buscas alternativas retornaram documentos históricos de auditoria e a cópia integral de Lewis Volume III.

## Revisão individual nova — MAN-1781
**Defeito comprovado:** o registro canônico atribui o assunto “Escoamento do propulsor sobre o leme” à seção PNA III §14, mas a fonte primária situa o efeito descrito em Chapter IX §17.2, “Rudder Types and Location”. O enunciado e as alternativas eram formulações artificiais e a fonte indicava um conjunto genérico de seções, sem localizador específico.

**Fonte primária:** Lewis, E. V. (ed.), *Principles of Naval Architecture*, Volume III, Second Revision, 1988, Chapter IX, §17.2, pp. impressas 366–367, PDF pp. 375–376. Cópia integral consultada na Biblioteca, arquivo “Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf”. Leitura textual direta das páginas 375–376 do PDF. A renderização visual dessas páginas não foi disponibilizada pelo serviço de leitura; nenhuma figura foi usada como fundamento.

**Evidência textual:** p. impressa 366, §17.2: recomenda posicionar o leme próximo à popa e na corrente do propulsor; afirma que a corrente do hélice aumenta muito a efetividade do leme em velocidade nula ou baixa. p. impressa 367: explica que a corrente adiciona velocidade ao leme tanto em avanço normal quanto com velocidade do navio igual a zero.

**Correção proposta em override:** enunciado reconstruído para a condição operacional exata; cinco alternativas independentes; A única correta; gabarito A preservado; justificativa vinculada ao §17.2; edition corrigida para 1988, conforme a folha de rosto/identificação da cópia da obra; capítulo e tópico bibliográfico corrigidos de §14 para §17.2. ID MAN-1781, módulo, topic_code 3.25, dificuldade e estilo preservados. Banco canônico não alterado. Estado de atividade copiado sem alteração.

## Alterações na branch
- Novo override: data/question-restorations/manobrabilidade-pna-v3-man1781.json
- Loader: importa e inclui MAN-1781 em auditedContentEdits.manobrabilidade.
- Catálogo: acrescenta pna-v3::ch9-s17-2, PDF pp. 375–376.
- Teste individual: scripts/test-manobrabilidade-1781.mjs.
- CI: step individual MAN-1781.
- Este checkpoint.

## Testes e PR
- Teste individual foi adicionado ao CI, mas ainda não executado nesta execução; não declarar aprovação técnica.
- Branch: audit/manobrabilidade-man1781-pna-v3-20261228.
- PR a abrir após commits.
- Sem merge. CI global anterior do PR #437: MAN-1780 SUCCESS; Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE em “Complete assertion stems and shared component regression”; PSCPP Integral Bank Audit FAILURE em “Taxonomy validation” (Arte Naval).
- Falha CI global exige comparação com baseline; execução main 51626842121 já foi reportada anteriormente com a mesma falha ANV-0006, mas a execução 77 não reexecutou esse baseline.
- Vercel: Preview #437 SHA ce2bd9e389fe9ac6f96c3b0f76d595719300a5cb READY (dpl_EsNWYuE8warJ5RSAMGheKvkgYLev). Production permanece READY para main SHA ed166b3cab90597c527b286c8fe526d873f1260d (dpl_D8raSBukkJzgsTe3TZXR3vEHoixc); nenhum PR de correção está publicado.

## Questões com revisão individual tecnicamente documentada
- MAN-1754: fonte IMO A.601(15), sobreposição semântica ainda pendente.
- MAN-1755: fonte IMO A.601(15), Annex Appendix 2, p.6.
- MAN-1759: Larsson & Raven (2010), Ch.5 §5.5, Eq.5.31; confirmação em cópia primária autorizada da Biblioteca concluída nesta sequência anterior.
- MAN-1780: Lewis PNA III §14.1–14.3, PR #437, teste individual SUCCESS; não publicada.
- MAN-3918: Lewis PNA III §6.1–6.3, PR #436, teste individual corrigido/retestado; não publicada.
- MAN-1781: fonte primária §17.2 cotejada nesta execução; correção proposta, teste ainda pendente.

## Pendências Manobrabilidade
- MAN-1781: validar o novo teste e revisar o diff do PR.
- MAN-3915: fonte primária autorizada a reconciliar.
- MAN-1744: proveniência e inspeção visual pendentes.
- MAN-1754: resolver sobreposição semântica.
- Reconciliar PRs #432, #436 e #437 e demais alterações concorrentes antes de integração.
- Não iniciar NAR até concluir e publicar Manobrabilidade.

## Segurança e escopo
Nenhum dado de usuário, histórico, Neon, estado de atividade/quarentena ou banco separado do Simulado PSCPP foi alterado. Nenhuma questão em quarentena foi reativada.


## Reteste — correção do teste de tags
- Primeiro CI do PR #438: o step individual MAN-1781 falhou apenas na asserção de ordem do array de tags. O conteúdo servido continha o mesmo conjunto de tags esperado, com o marcador de capítulo substituído; a comparação deepEqual sensível à ordem gerou falso negativo.
- Ajuste do teste: comparar conjuntos ordenados, mantendo a exigência de que somente `pna-v3::ch9-s14` seja substituído por `pna-v3::ch9-s17-2`.
- Reteste ainda pendente após o novo commit; não declarar aprovado até nova execução do step.


## Estado final desta rodada
- Após o primeiro teste falhar por ordem dos elementos de `tags`, o teste foi corrigido para comparar o conjunto ordenado, sem relaxar a exigência de preservar todos os marcadores e substituir apenas o capítulo.
- Commit de ajuste do teste: 429180cb5e12435d86a4506c26e4e4ba17312ecb.
- Commit final do checkpoint cumulativo desta rodada: 25271c3eb1d9e63a45b752793da63b611b640b17.
- PR #438 permanece OPEN e mergeable, mas os checks do novo HEAD ainda estão QUEUED. O teste MAN-1781 do primeiro HEAD falhou na asserção de ordem; o reteste após o ajuste ainda não terminou.
- Preview Vercel associado a commits intermediários da branch permanece QUEUED/BUILDING; não há deployment READY confirmado para o HEAD final 25271c3. Production continua READY apenas para main ed166b3cab90597c527b286c8fe526d873f1260d.
- Nenhum merge foi realizado. A revisão MAN-1781 está corrigida em PR, mas não aprovada até o reteste.
