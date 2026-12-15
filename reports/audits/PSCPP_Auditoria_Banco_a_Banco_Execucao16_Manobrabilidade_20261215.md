# PSCPP_Auditoria_Banco_a_Banco — Execução 16 — Manobrabilidade
Data: 2026-12-15

## Reconciliação da versão
- Repositório: noconvescomdavi/simulado-pscpp
- PR: #422 — OPEN, sem merge
- Branch: audit/manobrabilidade-1634-1643
- Último commit funcional/testes: 68a51db767aab9dbc3fb91757234027aee859a79
- Commit do checkpoint documental: f836fbaa56e86c69a0a74bac29792d0a49f2f708
- Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob do banco: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros canônicos: 4.089

### Caminhos e hashes
Main:
- lib/question-banks-source.js: 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed
- lib/question-restorations.js: a337a1ae264aec158c7e7926e7f331070b40e4a4
- lib/question-filters.js: 33acbc43bb55efea1a43e0257fcac5939dc87615
- data/study/bibliography.js: e5ab2901f77987859aa4148b8b08189a508e7472

Branch:
- data/question-restorations/manobrabilidade-audit-lote-180.json: fa4f7a33659c4fa135167dc57944342f996dd4a5
- data/question-restorations/manobrabilidade-audit-lote-181.json: fab8ff00110874fcb524a10932b2ed0531a78688
- lib/question-restorations.js: e70c45762a0c213d59b5d588301768efa8b80462
- data/study/bibliography.js: 9d0d531cb4bcb89f73580b09789d2091ff1b6ee8
- scripts/test-manobrabilidade-audit-lote-140.mjs: 4cdaf4ff5c62e0c2e3d59ca8d5f820f854d92a0e
- .github/workflows/manobrabilidade-audit-lote-180.yml: df2923e5fc6b0bb218f95250298c33b1e079f000
- .github/workflows/manobrabilidade-audit-lote-181.yml: criada no commit 7e18b66; blob a confirmar na próxima reconciliação.

## Lote 181 — MAN-1666
Fonte primária: Lewis (ed.), Principles of Naval Architecture, Volume II, Second Revision, 1988, Chapter VI §4.5, páginas impressas 151–152 / PDF 160–161; também §4.1, página impressa 145 / PDF 154.
Arquivo da Biblioteca: file_00000000ef94820e8f9ae0718efd9071; library_file_id libfile_016a134222c08191acaaf65643ed7673; Drive ID 12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA.

Defeito comprovado: o enunciado original afirmava que thrust deduction representava o aumento da resistência. Lewis distingue a fração de augmento de resistência (a) da fração de dedução de empuxo (t). A sequência factual do enunciado original era V-F-F-F, sem alternativa correspondente; o gabarito A não podia ser escolhido corretamente.

Correção: reconstrução de quatro proposições para avaliar as definições de §4.5:
- I: augmento de resistência = aumento da resistência do casco autopropelido frente ao casco rebocado à mesma velocidade — V.
- II: thrust deduction = fração do empuxo perdido/não disponível para vencer a resistência — V.
- III: fator de dedução de empuxo = (1+a) — F; (1+a) é o fator de augmento, enquanto (1-t) é o fator de dedução.
- IV: augmento de resistência e dedução de empuxo são sinônimos — F.
Sequência V-V-F-F; alternativa A. Gabarito A preservado.
MAN-1665 foi comparada: ela avalia a interação geral casco/esteira/propulsor (§4.1); MAN-1666 agora testa as definições quantitativas de §4.5, sem repetir o objetivo.
ID, módulo, topic_code, dificuldade, estilo, topic_id, estado de atividade/quarentena e histórico do aluno preservados.

## Lote 180 — MAN-1687 e MAN-1688
Fonte primária: Lewis (ed.), Principles of Naval Architecture, Volume III, Second Revision, primeira impressão novembro de 1989. Arquivo da Biblioteca file_00000000cc94820e96e089a66666040b; library_file_id libfile_a1e618858e888191ad2c56aa36d4ad01.

- MAN-1687 — §12.2 Dynamic Behavior in Wind, páginas impressas 268–271 / PDF 277–280. Gabarito B preservado. O item foi reconstruído para avaliar os fatores que aumentam diretamente o efeito do vento: área acima d’água, distância entre o centro da área lateral e o LCG, e coeficientes de arrasto aerodinâmico. A questão anterior repetia de forma ampla o tema de MAN-922; o novo objetivo é distinto.
- MAN-1688 — §12.3 Current Effects, páginas impressas 271–272 / PDF 280–281. Gabarito C preservado. O item foi reconstruído para avaliar corrente significativa e não uniforme em rios/canais, especialmente curvas, e a insuficiência de força de governo quando a velocidade relativa à água é baixa. MAN-921/922 foram comparadas; a nova questão não repete apenas a relação uniforme corrente/velocidade sobre o fundo.
- A obra tem offset constante de 9 páginas entre o número PDF e a paginação impressa, confirmado em páginas PDF 200/277/288/300/325 e nos cabeçalhos impressos 191/268/279/291/316.

## Correção do catálogo PNA Volume III
O catálogo branch usava páginas do PDF, enquanto o restante do catálogo e os localizadores de fonte usam páginas impressas. A conversão PDF→impressa (−9) foi aplicada em todas as seções do PNA III:
- ch9-s1: 191–191
- ch9-s3: 195–198
- ch9-s4: 199–204
- ch9-s5: 205–208
- ch9-s6: 209–214
- ch9-s10: 251–263
- ch9-s12: 268–278
- ch9-s13: 279–290
- ch9-s14: 291–315

O teste cumulativo passou a conferir todas essas faixas. IDs de banco, banco canônico e banco separado do Simulado PSCPP não foram alterados.

## Testes e deploy
- Workflow Manobrabilidade Audit Lote 180, run 49618441841: FAILURE por divergência entre tracking.section e source.locator nos itens MAN-1687/1688. Corrigido nos commits 8a8ae5a e 68a51db; novo resultado para o SHA final ainda não retornou.
- Workflow Manobrabilidade Audit Lote 181, run 49618749298: QUEUED no SHA 7e18b66; correção de tracking.section aplicada depois, novo resultado pendente.
- CI, Full Question Bank Audit, Audit Main Question Banks, PSCPP Integral Bank Audit e lotes anteriores ainda precisam concluir no SHA final. Nenhuma aprovação técnica declarada.
- Preview Vercel mais recente para SHA 68a51db: QUEUED, deployment dpl_DHE1pxw6k3b5mxhEB861ETw7M3SQ.
- Produção: READY somente para main b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Sem merge; os gates globais continuam pendentes.

## Preservações
- Banco canônico não alterado.
- Banco separado do Simulado PSCPP não alterado.
- Dados e histórico dos alunos não alterados.
- Estados de atividade/quarentena preservados; MAN-1684 permanece em quarentena.
- Neon não utilizado.

## Próximo lote
Permanecer em Manobrabilidade. Revisar MAN-1689 a MAN-1696 individualmente contra PNA III Chapter IX §§13.2–13.5 e a fonte IMO MSC.1/Circ.1228 quando aplicável. Manter MAN-1684 em quarentena e reavaliar os gates globais sem contorná-los.


## Addendum — checkpoint e armazenamento
- O relatório foi commitado no GitHub em f836fbaa56e86c69a0a74bac29792d0a49f2f708.
- O upload para a Biblioteca foi tentado em /PSCPP_Auditoria/Checkpoints/ e recusado com library_storage_limit_exceeded. O checkpoint durável alternativo permanece no GitHub (este relatório e comentários da Issue #418/PR #422).
- O Preview para o SHA funcional 68a51db ainda estava QUEUED na última consulta; o deployment do commit documental f836fbaa será reconciliado separadamente. Produção permanece na main b3db0c3.
