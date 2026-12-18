# PSCPP — Checkpoint cumulativo — Execução 76 — Manobrabilidade

Data: 18/12/2026. Banco ativo: **Manobrabilidade**. Escopo desta execução: revisão individual de MAN-3909, reconciliação de MAN-3903/MAN-3906, PR #422, gates e Vercel.

## Versão e integridade
- Repositório: `noconvescomdavi/simulado-pscpp`.
- `main`: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- PR: #422, branch `audit/manobrabilidade-1634-1643`, base `main`, HEAD após correção MAN-3909: `06dfc18215a317516fd3dca8e2c862d3bc5d92c1`.
- Compare GitHub: branch 402 commits à frente, 0 atrás da main; merge base = main. PR aberto, não merged, mergeable=true.
- Caminhos efetivos: `lib/question-banks-source.js`, `lib/question-restorations.js`, `lib/question-quality-policy.js`, `lib/question-filters.js`, `data/study/bibliography.js`, `package.json` e workflows individuais.

## Lote técnico — MAN-3909
O registro canônico foi relido no blob vigente. ID MAN-3909, gabarito E, taxonomia `msc137::annex6`, módulo `4. Controlabilidade e padrões de manobrabilidade`, topic code `PSCPP.V4.AST.10010`; gabarito e metadados históricos preservados.

### Cotejo primário
1. IMO Resolution MSC.137(76), adotada em 04/12/2002, Annex 6:
   - §§4.2.2–4.2.4: turning circle, advance e tactical diameter (página impressa 3).
   - §§4.2.5–4.2.9: zig-zag, reversões de leme e overshoot angles (páginas impressas 3–4).
   - §§4.2.10–4.2.11: full astern stopping test e track reach (página impressa 4).
   - §5.3.1, §5.3.3 e §5.3.4: critérios de turning, yaw-checking/course-keeping e stopping (página impressa 5).
   - §6.2 remete expressamente a testes espiral alternativos às Explanatory Notes.
   Fonte: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
2. IMO MSC/Circ.1053, de 16/12/2002, Annex:
   - Chapter 1 §1.2.2.9 (p. impressa 3): course-keeping/directional stability.
   - Appendix 4 §1.2 (p. impressa 29): espiral como ensaio adicional quando se exige análise mais detalhada da estabilidade dinâmica.
   - Appendix 4 §§2.1.1–2.1.5 (pp. impressas 29–30): espiral direto, relação yaw-rate/rudder-angle em regime e informação sobre instabilidade dinâmica.
   Fonte: https://www.register-iri.com/wp-content/uploads/MSC.1-Circ.1053.pdf

### Resultado individual
- I verdadeira: full astern stopping test e track reach, MSC.137 §§4.2.10–4.2.11.
- II verdadeira: turning circle, advance e tactical diameter, MSC.137 §§4.2.2–4.2.4.
- III verdadeira: zig-zag e overshoot angles, MSC.137 §§4.2.5–4.2.9 e §5.3.3.
- IV verdadeira: ensaio espiral direto, MSC/Circ.1053 Appendix 4 §§1.2 e 2.1.1–2.1.5.
- Vetor: V–V–V–V; única alternativa compatível: E. Gabarito E preservado.
- Defeito comprovado: o localizador anterior citava apenas MSC.137 Annex §§1–6 e não individualizava a fonte complementar necessária para IV. Correção implementada com a circular explicativa da IMO, sem alteração do gabarito.

## Implementação no PR #422
- Criado `data/question-restorations/manobrabilidade-audit-lote-189.json`.
- Criado `scripts/test-manobrabilidade-audit-lote-189.mjs`.
- Criado `.github/workflows/manobrabilidade-audit-lote-189.yml`.
- `lib/question-restorations.js`: import e inclusão do lote 189 em `auditedContentEdits.manobrabilidade`.
- `package.json`: script `test:manobrabilidade-audit-lote-189`.
- Commits sequenciais: `b4c1546`, `24ed0ad`, `4bc2663`, `881d6c0`, `06dfc18`.
- Teste dedicado ainda sem execução retornada nesta consulta; status combinado informa Vercel pending.

## Reconciliação de itens
- MAN-3903: teste individual run `50383796153` SUCCESS; lote 187. Gabarito D e quarentena preservados.
- MAN-3906: teste individual run `50383796644` SUCCESS; lote 188. Gabarito B e estado de qualidade preservados.
- MAN-3909: cotejo concluído e correção implementada no lote 189; teste individual pendente.
- MAN-3912: pendente de revisão individual e cotejo paginado Larsson & Raven.

## Testes globais e baseline
- Full Question Bank Audit run `50383796181`: SUCCESS.
- Audit Main Question Banks run `50383796133`: SUCCESS.
- Lotes individuais 171, 172, 174–176, 180–184, 186–188: SUCCESS nos runs consultados.
- CI PR run `50383796434`: FAILURE em `Complete assertion stems and shared component regression`, erro `Active corrected question missing from runtime: arte-naval/ANV-0001`; estado efetivo active=true e estado bruto active=false, reason `answer-leak:stem_answer_overlap`.
- CI main baseline run `47036549408`: FAILURE em `Options changed: ANV-0006`. É falha diferente da ANV-0001 do PR; não classificar a falha atual como preexistente sem comparação específica.
- PSCPP Integral Bank Audit run `50383795921`: FAILURE em `Taxonomy validation`; exemplos de expansão AN-C10 sem `question_type`/`provenance` e IDs esperados ANV-1553 em diante. Workflow integral correspondente na main não foi encontrado; baseline não comprovada.
- Nenhum arquivo de Arte Naval foi alterado nesta execução.

## PRs concorrentes
Todos abertos e não merged, base main `b3db0c3`, mergeable=true:
- #404 MAN-1646, head `2ac91847`.
- #411 MAN-1624–1631 (locators), head `f616fb73`.
- #417 MAN-1624–1633, head `15179ba3`.
- #419 MAN-1669–1678, head `2c8dbdd6`.
- #420 MAN-1036–1040, head `2f99df57`.
- #421 MAN-1082–1086, head `1ab13b2d`.
- #422 inclui MAN-1634–1653 e lotes subsequentes; PR aberto, não merged. #411/#417 têm sobreposição potencial entre si e exigem reconciliação antes da integração.

## Vercel
- Preview do HEAD `06dfc18215a317516fd3dca8e2c862d3bc5d92c1`: deployment `dpl_3JSup6WqyP2NY2WFh5iiGvQHj4WF`, QUEUED.
- Production: READY na main `b3db0c3`; nenhuma correção do PR #422 publicada.

## Preservações e próximo lote
Banco canônico não alterado; somente restaurações/overrides. Banco separado do Simulado PSCPP, dados/histórico de alunos, atividade e quarentena preservados. MAN-3909 permanece em quarentena conforme política; nenhuma reativação. Neon não utilizado. Próximo: aguardar workflow MAN-3909 e Preview; depois revisar MAN-3912 com fonte paginada. Não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade.

## Limitação de checkpoint
Não foi localizado checkpoint anterior com o prefixo exato `PSCPP_Auditoria_Banco_a_Banco` na pasta `/PSCPP_Auditoria/Checkpoints`. Este registro está versionado no PR #422; o upload à Biblioteca deve ser confirmado separadamente.
