# PSCPP_Auditoria_Banco_a_Banco — Execução 16 — Manobrabilidade
Data: 2026-12-15

## Reconciliação da versão
- Repositório: noconvescomdavi/simulado-pscpp
- PR: #422 — OPEN, sem merge
- Branch: audit/manobrabilidade-1634-1643
- Último commit funcional/testes após reversão da duplicata MAN-1666: 4f5160ba11d672cf8d78301f413b7f796270e4c6
- Último commit de dados/documentação: 23b062e666d696274861b046e6edd146943ea634
- Commit do checkpoint documental anterior: 07c53fbeaa30e9e548768a2eeb0cd9abe5ee3de3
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
- data/question-restorations/manobrabilidade-audit-lote-180.json: 353a35e8407b67a45eb6ab88ac9e9e88ec3eaa57
- data/question-restorations/manobrabilidade-audit-lote-181.json: fab8ff00110874fcb524a10932b2ed0531a78688
- lib/question-restorations.js: e70c45762a0c213d59b5d588301768efa8b80462
- data/study/bibliography.js: 9d0d531cb4bcb89f73580b09789d2091ff1b6ee8
- scripts/test-manobrabilidade-audit-lote-140.mjs: 4cdaf4ff5c62e0c2e3d59ca8d5f820f854d92a0e
- .github/workflows/manobrabilidade-audit-lote-180.yml: df2923e5fc6b0bb218f95250298c33b1e079f000
- Pack/workflow 181: removidos; nenhuma referência residual no loader ou no teste.

## MAN-1666 — verificação de não repetição
O teste cumulativo já continha uma asserção dedicada a MAN-1666: a restauração editorial existente deve apontar para a página impressa 152, preservar o gabarito A e oferecer a sequência V-F-F-F, mantendo a questão fora do banco ativo por causa da proveniência de quarentena herdada. Esta execução inicialmente tentou abrir um pack adicional, mas a asserção existente demonstrou que a revisão já estava implementada. O pack 181, seu workflow e suas alterações de teste/loader foram removidos para não sobrepor a revisão anterior. Nenhum dado, gabarito ou estado de MAN-1666 foi alterado nesta execução.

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
- Manobrabilidade Audit Lote 180, run 49618441841: falhou inicialmente porque tracking.section tinha paginação adicional. Packs 180 foram corrigidos para tracking.section = source.locator.
- Runs seguintes dos lotes 180/181 e do teste cumulativo falharam porque o pack 181 criado nesta execução sobrepunha a restauração preexistente de MAN-1666; a falha apontou divergência de página e sequência. Pack 181, workflow 181 e referências correspondentes foram removidos. O teste existente de MAN-1666 foi preservado. Reexecução após a reversão ainda pendente.
- Em SHA 68a51db: Full Question Bank Audit, Audit Main Question Banks e PIANC quarantine SUCCESS; CI FAILURE por ANV-0003 em test-notebook-complete-stems; PSCPP Integral Bank Audit FAILURE no teste cumulativo de Manobrabilidade devido à sobreposição MAN-1666 agora revertida.
- O novo SHA funcional após a reversão é 4f5160ba11d672cf8d78301f413b7f796270e4c6; a consulta de Actions ainda não retornou runs associados a esse SHA.
- Preview Vercel para o último SHA 23b062e: QUEUED, deployment dpl_83KRoneWMrpBV4ASDJmqb63c1bDq. A execução de Actions para esse SHA ainda não retornou.
- Produção: READY somente para main b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Sem merge; gates globais pendentes.
- Upload do checkpoint à Biblioteca recusado com library_storage_limit_exceeded. Relatório e comentários cumulativos preservados no GitHub.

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
