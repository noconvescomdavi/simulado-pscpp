# PSCPP_Auditoria_Banco_a_Banco — execução 60 — Manobrabilidade
Data: 2026-12-27

## Reconciliação vigente
- Main confirmada pela produção Vercel: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 questões.
- Catálogo: `data/study/bibliography.js`; blob SHA `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader da branch PR #432: `lib/question-restorations.js`; blob antes desta execução `3badcdc414485516678ec6be4ddc81429ca83992`.
- A main e a branch do PR divergem: a main contém imports de packs MAN-1777–1780 sem que os respectivos arquivos estejam presentes na main; a branch #432 contém os packs e os registra em `auditedContentEdits.manobrabilidade`. O lote foi acrescentado à branch de trabalho existente, sem editar main.

## Lote individual — MAN-1782
Estado: correção editorial implementada no PR #432; aguardando gates.
- Gabarito canônico B, preservado.
- Enunciado reconstruído para cobrar a finalidade da área de compensação à vante da linha de centro da madre.
- Cinco alternativas reescritas; uma única alternativa descreve a redução do torque no leme.
- Justificativa reconstruída e localizada.
- ID, módulo, topic_code 3.26, tópico, dificuldade, estilo, taxonomy, tracking e active/status preservados.
- Fonte primária: Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision / 3rd edition, copyright 1989; Chapter IX, §14.7, “Influence of Fixed Structure and Flapped Control Surfaces”, página impressa 310 / PDF 319; Fig. 143, impressa 309 / PDF 318. PDF original da Biblioteca lido nas páginas PDF 318–320.
- Catálogo vigente pna-v3 já cobre Chapter IX, §14; nenhuma ampliação do recorte foi necessária.
- Busca lexical de termos de área de compensação/balance area no banco canônico: zero ocorrências; busca literal da formulação correta proposta: zero. Isso não substitui revisão semântica global de duplicidade.

## Arquivos e commits na branch
- Pack: `data/question-restorations/manobrabilidade-auditoria-man1782.json`; commit `9da807dcccd4af3aabca5e3f5e3bf175691edbe6`.
- Loader: `lib/question-restorations.js`; registra `manAudit1782.questions` em `auditedContentEdits.manobrabilidade`; commit `4d5a1831e507505e3897bdbf11ca3aeb2f86908a`.
- Teste: `scripts/test-manobrabilidade-1782.mjs`; commit `a8b2553b36628a0df45dd2d4a87e5388289b58e6`.
- Workflow: `.github/workflows/manobrabilidade-1782.yml`; commit `ebc862a96357798982b532d9a0b285faedf39473`.
- Branch: `audit/manobrabilidade-1741-1743-fontes-20261224`.
- PR: #432, OPEN/DRAFT. Nenhum merge.

## Testes e deploy
- Workflow individual MAN-1782 run `52168991695`: IN_PROGRESS na última consulta; npm ci, teste e build ainda sem conclusão.
- Teste individual verifica ID/gabarito, cinco alternativas, unicidade textual, fonte §14.7, taxonomia/tracking, preservação de estado, serving e filtros.
- Full Question Bank Audit run `52168991664`: SUCCESS; Audit Main run `52168991637`: SUCCESS; CI run `52168991655`: FAILURE; PSCPP Integral Bank Audit run `52168991681`: FAILURE. Nenhuma aprovação global declarada.
- Preview do HEAD `ebc862a96357798982b532d9a0b285faedf39473`: QUEUED, deployment `dpl_95ZdYhyQbkHyQT8L98JJkCRjTpVu`.
- Preview anterior SHA `32cadad3250f76167d6b6eec191bac5cec6c9403`: READY, não é produção.
- Production: READY somente para SHA main `ed166b3cab90597c527b286c8fe526d873f1260d`; não contém a correção MAN-1782.

## Pendências técnicas
- MAN-1781: §17.9 fora do recorte autorizado de LEW-III-1989; não alterar sem autorização documental.
- MAN-3915: PDF primário Larsson & Raven (2010), Drive ID `13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ`, ainda precisa de cotejo específico.
- MAN-1782: aguardando gate de serving/filtros/build e Preview READY.
- PRs #433 (MAN-1664/1667), #434 (MAN-3916), #435 (MAN-3920) permanecem concorrentes e abertos; gates globais falharam em rodadas anteriores. Reconciliar antes de merge.
- Biblioteca: busca e listagem em `/PSCPP_Auditoria/Checkpoints` não encontraram checkpoint recente com o prefixo exigido. Tentativa de upload ainda precisa ser confirmada nesta execução.

## Próximo lote
Permanecer em Manobrabilidade. Confirmar run MAN-1782 e Preview; depois revisar MAN-1783 com fonte própria. Não iniciar Navegação em Águas Restritas antes da conclusão técnica e publicação segura de Manobrabilidade.

Nenhum dado de usuário, histórico, Neon, estado de quarentena, banco separado do Simulado PSCPP ou banco canônico foi alterado.
