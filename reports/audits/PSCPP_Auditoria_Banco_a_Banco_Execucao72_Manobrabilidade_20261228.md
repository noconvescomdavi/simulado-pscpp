# PSCPP_Auditoria_Banco_a_Banco — execução 72 — Manobrabilidade
Data: 2026-12-28
Repositório: noconvescomdavi/simulado-pscpp
Banco ativo: Manobrabilidade
PR de trabalho: #432 (OPEN / DRAFT)
Branch: audit/manobrabilidade-1741-1743-fontes-20261224

## Reconciliação
- Main confirmada pelo histórico de commits: ed166b3cab90597c527b286c8fe526d873f1260d.
- HEAD de auditoria confirmado pela implantação Vercel Preview: 3e8c9ca14170c47e22781e892924de11920067a8.
- Banco canônico: data/questions/manobrabilidade.json; 4.089 registros; blob previamente confirmado 7d91a960b5901e1595e723d0382ddd3693616a62.
- Catálogo: data/study/bibliography.js; no HEAD da branch, blob e6ba0390468d868bee53b78cb590bbc3bdc3f43f.
- Loader: lib/question-restorations.js; blob 309978026241a14d4e1992ca493488c21d2dc114.
- Política de qualidade na main: lib/question-quality-policy.js, blob 08ad978c12094de7f3504a0e542e328fae7741b4. A função explicitAnswerExplanationMismatch ainda existe na main; não foi alterada nesta execução.
- A busca da Biblioteca pelo nome exato do checkpoint anterior não retornou um documento PSCPP_Auditoria_Banco_a_Banco; os checkpoints de execuções 69–71 permanecem acessíveis no PR/GitHub.

## Revisão individual desta execução: MAN-1754
Fonte primária consultada: IMO Resolution A.601(15), adotada em 19/11/1987, Annex §§1.1–1.2 e §§3.1–3.3. Fonte oficial IMO:
https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.601%2815%29.pdf
Localizadores: §§1.1–1.2, página impressa 3 / PDF p.5; §§3.1–3.3, página impressa 4 / PDF p.6.

Cotejo:
- §1.2 identifica três formatos distintos: pilot card, wheelhouse poster e manoeuvring booklet.
- §3.1: pilot card preenchido pelo comandante, informa ao prático a condição atual do navio, incluindo carregamento, propulsão e equipamentos.
- §3.2: wheelhouse poster permanentemente exposto no passadiço, com características de manobra; o desempenho pode diferir em função de ambiente, casco e carregamento.
- §3.3: manoeuvring booklet disponível a bordo, contendo detalhes abrangentes e dados relevantes, incluindo as informações do poster.

Resultado:
- ID MAN-1754, gabarito B: tecnicamente consistente com a fonte primária.
- A alternativa B é a única que combina corretamente as funções dos três documentos e a ressalva de variação do desempenho.
- A, C, D e E contradizem diretamente os §§3.1–3.3.
- Enunciado, cinco alternativas e justificativa não requerem correção factual após o cotejo.
- A questão já está em override individual e conectada ao loader no PR #432.
- Nenhuma alteração de conteúdo foi aplicada nesta execução; revisão técnica individual registrada como confirmada, não como nova correção.

## Estado dos testes
No commit 3e8c9ca14170c47e22781e892924de11920067a8, os workflows associados foram consultados:
- MAN-1787: SUCCESS.
- MAN-1777–1780: SUCCESS.
- MAN-1780 individual: SUCCESS.
- MAN-1741–1776: SUCCESS.
- MAN-1782/1783/1784, MAN-1786, MAN-1665/1668 e os demais gates individuais listados no histórico: SUCCESS.
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- CI: FAILURE, histórico de ANV-0006 (hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f versus esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454); baseline equivalente precisa continuar documentada.
- PSCPP Integral Bank Audit: FAILURE em taxonomia de Arte Naval (AN-C10-* versus ANV-* e expansões sem question_type/provenance; 3.523 falhas reportadas). Fora do banco ativo desta execução.

## PR e deploy
- PR #432 continua OPEN/DRAFT; não houve merge.
- PRs concorrentes de Manobrabilidade continuam abertos e exigem reconciliação de diffs antes da integração.
- Vercel Preview dpl_J38oYMDcG9k5hY8nYVo5oMvHGFfd: READY, SHA 3e8c9ca14170c47e22781e892924de11920067a8.
- Preview anterior dpl_G9uHUfsCQAfhu2ajwSNhGRu58sqs: READY, SHA 8e410c7163bcc42d9bed9ec57e9506f9e1d77824.
- Production não foi verificada como contendo correções; main permanece ed166b3. Nenhum merge ou promoção foi realizado.

## Pendências e próximo lote
- MAN-1759: confirmar a fonte em cópia primária autorizada de Larsson & Raven.
- MAN-1744: inspeção visual das figuras/equações.
- MAN-1754: revisão factual concluída; sobreposição semântica com itens de contexto deve ser tratada como análise de duplicidade, não como erro factual.
- MAN-1781 e MAN-3915: recuperar e conferir as fontes específicas.
- Reconciliar PRs concorrentes antes de integrar.
- Permanecer em Manobrabilidade; não iniciar Navegação em Águas Restritas até concluir e publicar o banco atual.

## Integridade
Nenhuma alteração no banco canônico, histórico de alunos, estados active/status/quarantine, Neon ou banco separado do Simulado PSCPP.
