# PSCPP_Auditoria_Banco_a_Banco — execução 73 — Manobrabilidade / MAN-3903

Data: 2026-12-18

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main SHA: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros canônicos: 4.089
- PR: #422, base main, branch audit/manobrabilidade-1634-1643
- Head observado antes deste checkpoint: e182fbb5ab2aab59ddafbb756b3cd12c88e1d0b8
- Novo commit: 8f988ee007673226454df95498536b4459b2a6d9 (workflow dedicado)

## Revisão individual — MAN-3903
- ID presente no banco canônico; gabarito canônico D.
- Extensão/restauração: data/question-restorations/manobrabilidade-audit-lote-187.json.
- Teste individual: scripts/test-manobrabilidade-audit-lote-187.mjs.
- Gabarito proposto D, preservado; cinco alternativas A–E distintas.
- Sequência: I falsa; II falsa; III verdadeira; IV verdadeira. D é a única alternativa que representa III e IV.
- Fonte primária: Lewis (ed.), Principles of Naval Architecture, Volume III, Second Revision, copyright 1989 / primeira impressão novembro 1989; Google Drive ID 1Za6N1Cbbo6v_ZZ-g1UxFWQ82SLsMrOjp.
- Chapter IX §6.1, página impressa 209 (PDF p.218): define diâmetro tático como distância associada à mudança de 180° do eixo longitudinal; não é squat.
- Chapter IX §13.2, pp. impressas 280–281 (PDF pp.289–290): profundidade afeta forças hidrodinâmicas, momentos e trajetória de giro.
- Chapter IX §13.3, pp. impressas 282–283 (PDF pp.291–292): escoamento sob o casco é restringido em águas rasas, o fluxo lateral aumenta e forças/momentos se alteram; em canal estreito, deslocamento do navio do eixo causa assimetria, força em direção à margem próxima e momento que leva a proa para a margem oposta.
- Chapter IX §13.5, p. impressa 290 (PDF p.299): squat é o movimento resultante de sinkage e trim.
- Catálogo branch data/study/bibliography.js: pna-v3::ch9-s6 = pp.209–214; pna-v3::ch9-s13 = pp.279–290. Os localizadores específicos estão dentro das faixas catalogadas.
- Taxonomia canônica preservada: subject_slug manobrabilidade; bibliography_id pna-v3; chapter_id pna-v3::ch9-s13; topic_id original de Squat; módulo 5.
- Qualidade/atividade: o teste verifica que o estado efetivo não muda e que item em quarentena/inativo continua fora do pool servido.
- Limite da inspeção: leitura textual das páginas do PDF; não foi necessária interpretação de equação ou figura para estas quatro proposições.

## Serving e testes
- lib/question-restorations.js importa manobrabilidade-audit-lote-187.json.
- lib/question-banks-source.js agrega extensões/restaurações ao banco de Manobrabilidade.
- O teste individual verifica registro canônico, cinco opções únicas, gabarito, proposições, edição/localizadores, catálogo, serving e facetas de filtro.
- package.json inclui test:manobrabilidade-audit-lote-187 em npm run validate.
- Na execução observada do SHA e182fbb, CI falhou antes de alcançar o teste MAN-3903: scripts/test-notebook-complete-stems.mjs falhou em Arte Naval ANV-0001 (raw quality inactive, effective state active, item ausente do runtime).
- PSCPP Integral Bank Audit falhou em validate:taxonomy:arte-naval, com 3.523 ocorrências AN-C10 sem question_type/provenance e IDs esperados ANV-1546 em diante. É falha fora do escopo Manobrabilidade, mas bloqueia merge.
- Full Question Bank Audit, Audit Main Question Banks, PIANC quarantine e lotes 171, 172, 174–176, 180–184, 186 passaram.
- Para tornar a prova de MAN-3903 independente da ordem de npm run validate, foi adicionado workflow dedicado .github/workflows/manobrabilidade-audit-lote-187.yml, commit 8f988ee. Resultado ainda pendente nesta gravação.

## PR e produção
- PR #422 permanece OPEN e não merged; 388 commits, 104 arquivos no diff antes do novo workflow.
- Não foi feito merge; gates globais não estão verdes.
- Vercel Preview para e182fbb estava READY em dpl_24CMo4tubYsvTiUYF6gpEYzX1jwJ. Novo commit de workflow exige nova confirmação de Preview.
- Produção READY para SHA main b3db0c3 em dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX; nenhuma alteração do PR publicada.

## Preservações
- Banco canônico não editado.
- Banco separado data/pscpp não editado.
- Nenhum dado ou histórico de aluno alterado.
- IDs e gabaritos preservados; nenhuma questão reativada; quarentena respeitada.
- Neon não utilizado.

## Próximo lote
Continuar exclusivamente Manobrabilidade. Retomar MAN-3906 (assertivas duplicadas), depois MAN-3909 (MSC/Circ.1053 como fonte complementar) e MAN-3912. Antes de considerar MAN-3903 validada, aguardar o workflow dedicado e conferir resultado do teste + build. Não avançar para Navegação em Águas Restritas até concluir Manobrabilidade.
