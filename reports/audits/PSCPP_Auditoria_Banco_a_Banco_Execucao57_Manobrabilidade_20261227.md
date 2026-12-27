# PSCPP_Auditoria_Banco_a_Banco — Execução 57 — Manobrabilidade
Data: 2026-12-27

## Reconciliação
- Main consultada: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- PR #433 continua aberto em Draft, branch `audit/manobrabilidade-man1664-cpp-20261227`; o deployment de Preview do HEAD anterior `dd61072fb4a51fb224ed7383f0dfc73b454a19ca` está READY.
- Production permanece READY no SHA main `ed166b3cab90597c527b286c8fe526d873f1260d`; não contém as alterações desta auditoria.
- Biblioteca: busca por prefixo e busca do checkpoint 56 não localizaram arquivo persistente correspondente. Checkpoint anterior recuperado do arquivo de conversa.

## Revisão individual — MAN-1667
- Canônico: gabarito B; módulo 2; topic_code 2.19; tópico Eficiência propulsiva; taxonomy.chapter_id `pna-v2::ch6-s1`.
- Defeito comprovado: enunciado-template de “nota técnica para prova de aceitação”; alternativas repetitivas e explicação genérica que não distinguia eficiência propulsiva de coeficiente quase-propulsivo.
- Override reescrito com cinco alternativas distintas. A resposta B define eficiência propulsiva como coeficiente quase-propulsivo multiplicado pela eficiência de transmissão do eixo.
- Gabarito B preservado; ID, módulo, topic_code, taxonomia, tracking e estado de atividade preservados.
- Fonte primária: Lewis, *Principles of Naval Architecture*, Volume II, Second Revision, 1988, Chapter VI §1.4, página impressa 139 (PDF 148). O texto define eficiência como razão entre potência útil e potência despendida e explicita propulsive efficiency = quasi-propulsive coefficient × shaft transmission efficiency. Conferência cruzada em §4.7, página impressa 153 (PDF 162), que decompõe o QPC em eficiência do casco × eficiência rotativa relativa × eficiência do propulsor em águas abertas.
- Catálogo: `pna-v2::ch6-s1` já abrange páginas impressas 136–139; nenhuma alteração necessária.

## Arquivos nesta extensão do PR #433
- Adicionado `data/question-restorations/manobrabilidade-audit-man1667.json`.
- Atualizado `lib/question-restorations.js` para incluir MAN-1667 no mapa `auditedContentEdits.manobrabilidade`.
- Atualizado `scripts/test-manobrabilidade-man1664.mjs` para validar MAN-1664 e MAN-1667, serving editorial, gabaritos canônicos, cinco alternativas, taxonomia, fonte, catálogo e invariantes active/status.
- Atualizado `.github/workflows/manobrabilidade-man1664.yml` para disparar também com o novo pack.
- Commits: pack `aa9ce6435f6737202b9e6128148f994e15e0e16a`; loader `58d4d941b96192377e7a9f0d09f5f983c2154927`; teste `96465a4e9562d8a22e56ea473be36f09c240cbf0`; workflow `2b03ab2da139e4d154c31486924aa91e2b7181cf`; teste/catalogo `02f630ff834b2d55aa60ac167a24183e3c6ef714`.

## Testes e publicação
- Teste Node e build do novo HEAD ainda aguardando Actions; não há aprovação técnica declarada nesta gravação.
- PR #433 permanece Draft; sem merge.
- Preview do HEAD anterior READY; novo HEAD requer deployment próprio.
- Production permanece no SHA antigo da main.
- Vercel: Preview e Production são ambientes distintos; documentação consultada em 2026-12-27: https://vercel.com/docs/deployments/environments.

## Pendências
- MAN-1664: override implementado, gate dedicado SUCCESS no HEAD anterior `dd61072`; aguardando revalidação no novo HEAD.
- MAN-1667: override implementado, aguardando gate e build.
- MAN-1664 e MAN-1667 não estão publicados em Production.
- MAN-3915: pendente de auditoria individual, conforme checkpoint anterior.
- Próximo item após confirmar os gates: reconciliar MAN-1664/MAN-1667 e revisar próximo ID sequencial ainda não coberto por PR; não repetir IDs cobertos por #419, #422, #427 e #432.
- Não reativar quarentena; não alterar dados de alunos, histórico, banco separado do Simulado PSCPP ou Neon.

## Escopo de fila
Manobrabilidade continua sendo o único banco ativo. Navegação em Águas Restritas, Legislação e Regulamentação, Meteorologia e Oceanografia, Comunicações, Conhecimentos Gerais e revisão residual de Arte Naval permanecem pendentes.
