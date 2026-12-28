# PSCPP — Auditoria banco a banco | Execução 75
Data: 2026-12-28
Banco ativo: Manobrabilidade
Questão revisada: MAN-3918.
Status: correção individual implementada em PR dedicado; CI em validação; sem merge ou publicação em produção.

## Versões e caminhos
- Main: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo: data/study/bibliography.js; blob e5ab2901f77987859aa4148b8b08189a508e7472; entrada pna-v3 e capítulo pna-v3::ch9-s6 confirmados.
- Loader main: lib/question-restorations.js; blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Serving main: lib/question-banks-source.js; blob 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed; aplica applyContentEditorialRestoration na linha 218.
- PR amplo #432 continua aberto, 356 commits à frente, 0 atrás; não será integrado em bloco sem concluir/reconciliar os demais IDs.
- Branch isolada: audit/manobrabilidade-man3918-20261228, criada a partir da main vigente para permitir revisão/merge focalizados.

## MAN-3918 — evidência primária
Fonte: E. V. Lewis (ed.), Principles of Naval Architecture, Volume III, Second Revision, 1988, Chapter IX, Section 6.
Cópia integral da Biblioteca: Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf.
- §6.1, p. impressa 209 / PDF p. 218: advance longitudinalmente até a posição correspondente a 90°; transfer lateralmente até 90°; tactical diameter lateralmente até 180°.
- Fig. 20, p. 209 / PDF 218, inspecionada visualmente; confirma as referências geométricas.
- §6.2 e Fig. 21, p. 210 / PDF 219, inspecionadas visualmente; distinguem as fases transitórias da terceira fase estacionária.
- §6.1–6.2: fase estacionária com taxa de guinada e velocidade de avanço constantes, trajetória circular sem forças externas significativas.
- §6.3, p. 211 / PDF 220: após equilíbrio final, raio constante; r' = rL/V e R = V/r; para magnitude, R = V/|r| com r em rad/s.
- Eq. (25)–(27), PDF p. 220.
- A proposta não aplicada do Bloco 094 foi conferida contra o PDF primário e as figuras; a reconstrução foi ajustada para explicitar os marcos e retirar cabeçalhos tematicamente trocados.
- Original: I contraditória entre fase estacionária/transitória; II trocava transferência por diâmetro tático e tinha cabeçalho alheio; III vaga no ponto de referência; IV omitia o marco de 90°. Vetor F-F-V-V, gabarito D sem erro de letra confirmado.
- Bloco 094 apontou seis fragmentos de alternativas reutilizados em MAN-3626, 3629, 3632, 3635 e 3638, sem afirmativa integral duplicada.

## Correção
- Novo override: data/question-restorations/manobrabilidade-pna-v3-man3918.json.
- ID MAN-3918 e gabarito D preservados; cinco alternativas mantidas como combinações F-F-V-V.
- Enunciado e justificativa reconstruídos para avaliar fase estacionária, advance, transfer, tactical diameter e R=V/|r|.
- Source locator: Chapter IX §§6.1–6.3, pp. impressas 209–211 / PDF 218–220, Figs. 20–21, Eqs. (25)–(27).
- Taxonomia pna-v3 / pna-v3::ch9-s6, topic_id I-pna-v3-ch9-s6-fase-estacionaria, topic_code PSCPP.V4.AST.10019, módulo, dificuldade, estilo e provenance preservados.
- Tags originais preservadas, inclusive cobertura-v2. Nenhum active/status alterado. questionQualityState deve continuar inativa por legacy-tag:cobertura-v2; não reativar por padrão.
- Loader importa o pack e inclui o registro em auditedContentEdits; serving chama applyContentEditorialRestoration.

## Testes e PR
- scripts/test-manobrabilidade-3918.mjs verifica serving, gabarito, alternativas, fonte, taxonomia, filtros e preservação da quarentena.
- .github/workflows/ci.yml recebe step dedicado para executar o teste no CI já existente.
- Commits da branch: 5c358b2 (pack), 3a707c3 (loader), 57b03bc (teste), 1f773bc (CI).
- PR #432 foi atualizado em branch paralela com o mesmo pack/teste/workflow, mas continua amplo; não foi mergeado.
- O PR dedicado #436 será criado para este único item, evitando integrar 356 commits não homologados.
- Teste ainda sem resultado na última consulta; nenhum PASS foi declarado.

## Produção
- Production READY no SHA main ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc.
- Preview para branch dedicada ainda não consultado após checkpoint; nenhum conteúdo desta correção está publicado.
- Nenhum merge/promoção realizado.

## Biblioteca
- Busca/listagem não encontrou checkpoint com prefixo PSCPP_Auditoria_Banco_a_Banco.
- O documento mais recente desse prefixo está versionado no GitHub (execução 74); o registro de triagem mais relevante na Biblioteca é PSCPP_BLOCO_094_FECHAMENTO_TRIAGEM_PNAIII_20261026_PROPOSTAS.json, status PROPOSTA_NAO_APLICADA.
- Este checkpoint 75 deve ser salvo na Biblioteca; não foram excluídos arquivos.

## Próximo lote
Continuar apenas Manobrabilidade. Confirmar CI do PR #436 e comparar com baseline; mergear apenas o PR isolado se os gates passarem e a proteção permitir. Manter PR #432 amplo aberto sem merge até reconciliação. Depois revisar MAN-1781 (fonte §17.9), MAN-3915 (fonte primária), MAN-1744 (reconciliar proveniência/figuras) e MAN-1754 (sobreposição semântica). Não iniciar Navegação em Águas Restritas até concluir/publicar Manobrabilidade. Não alterar banco separado do Simulado PSCPP, dados de alunos, histórico, estados de atividade/quarentena ou Neon sem necessidade.

## Atualização após abertura do PR dedicado
- PR #436 criado e marcado READY FOR REVIEW: https://github.com/noconvescomdavi/simulado-pscpp/pull/436. Estado OPEN, mergeable=true na resposta de criação/atualização, base main SHA ed166b3..., head SHA 2749b9d1bd47206428e39310117f5c4499282da9.
- O CI principal e os audits globais foram enfileirados no evento pull_request para o HEAD do PR #436: CI run 52287963855, Full Question Bank Audit run 52287963820, Audit Main Question Banks run 52287963816, PSCPP Integral Bank Audit run 52287963898. Na última consulta todos estavam QUEUED; nenhum resultado de teste foi declarado.
- Status combinado do HEAD mostrava Vercel pending. Preview dpl_NRBRmN3g9AFy7YTrnSszeeMJs1tX, SHA 2749b9d1bd47206428e39310117f5c4499282da9, estava QUEUED. Production permanece READY para main ed166b3... (dpl_D8raSBukkJzgsTe3TZXR3vEHoixc).
- PR #432 também recebeu pack/test/workflow em branch própria, mas continua sendo um PR amplo e não foi integrado. O PR #436 é o caminho focalizado para MAN-3918.
- Upload deste checkpoint à Biblioteca foi tentado nesta execução e falhou com library_storage_limit_exceeded; não foram removidos arquivos.

## Atualização final desta execução
- Após a abertura do PR #436, o teste recebeu duas asserções adicionais: topic_code PSCPP.V4.AST.10019 e preservação explícita da tag cobertura-v2. Commit de teste: 495be49257bdeaedb72ee8ebfe00a86ffe4cd11c.
- A API de Actions retornou os runs do PR #436 para o HEAD anterior 2749b9d1bd47206428e39310117f5c4499282da9: CI 52287963855 QUEUED; Full Question Bank Audit 52287963820 QUEUED; Audit Main Question Banks 52287963816 QUEUED; PSCPP Integral Bank Audit 52287963898 IN_PROGRESS. O run CI tem job validate QUEUED. Não houve PASS e não foi feito merge.
- A API não retornou runs associados ao commit 495be... na consulta final; portanto, as duas asserções novas ainda não têm execução confirmada. O código de serving/override não mudou depois do HEAD 2749.
- Preview mais recente consultado: dpl_5xetXJBF1jwLRAaznWiKKRNZ8MzY, QUEUED, SHA 495be49257bdeaedb72ee8ebfe00a86ffe4cd11c. Production continua READY no SHA main ed166b3cab90597c527b286c8fe526d873f1260d.
- Upload à Biblioteca foi tentado nesta execução e falhou com library_storage_limit_exceeded; o checkpoint está preservado no GitHub e em cópia local.
