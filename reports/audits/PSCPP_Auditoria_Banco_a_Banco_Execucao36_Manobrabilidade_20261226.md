# PSCPP_Auditoria_Banco_a_Banco — Execução 36 — Manobrabilidade — 2026-12-26

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp; default branch main.
- Main/base de auditoria conhecida: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- PR #432 OPEN/DRAFT; branch `audit/manobrabilidade-1741-1743-fontes-20261224`.
- HEAD desta execução: `bf3202e1d1ae3faf9a679d0ca033893db0b0c546`, 176 commits à frente e 0 atrás de main.
- Biblioteca: busca pelo prefixo não retornou checkpoints. Os relatórios Exec17–Exec35 existem no PR/branch; isso não substitui a Biblioteca.

## MAN-1770 — revisão individual e correção
Defeito no registro canônico: enunciado templated sobre segurança antes de manobra em baixa velocidade; alternativas artificiais e explicação genérica; fonte ampla sem localizador preciso. O gabarito E já correspondia à fórmula correta e foi preservado.
Fonte primária inspecionada na Biblioteca: Lewis (ed.), *Principles of Naval Architecture*, Volume II, Second Revision (1988), Chapter VI, §3, página impressa 145 / PDF p.154. A página imprime explicitamente `J = VA/(nD)`. A página impressa 146 / PDF p.155 esclarece que VA é a velocidade de avanço relativa à água e pode diferir da velocidade do navio V por causa da esteira.
Nova questão: ensaio em água aberta com VA=6,0 m/s, n=3,0 rev/s e D=2,0 m; J=6/(3×2)=1,0; alternativa E. Cinco alternativas distintas e distratores que testam omissão do diâmetro, troca de variáveis e uso incorreto do raio/velocidade do navio.
- ID MAN-1770 preservado; gabarito E preservado; módulo 2; topic_code 2.14; taxonomia pna-v2::ch6-s2 preservada; banco canônico inalterado.
- Override: `data/question-restorations/manobrabilidade-auditoria-man1770.json`, commit `4f7681bb462ec11f4d8035090fbe2997bed4d024`.
- Loader: `lib/question-restorations.js`, commit `a9b840cc00de5585092c550578b92ba6d7e80874`.
- Teste: `scripts/test-manobrabilidade-1741-1743.mjs`, commit `624db6c47aedea642be32e0b52547e882478a2e2`.
- Workflow: `.github/workflows/manobrabilidade-1741-1743.yml`, HEAD `bf3202e1d1ae3faf9a679d0ca033893db0b0c546`.
- A matriz inclui MAN-1770, expected E, capítulo pna-v2::ch6-s2, pack e asserções de fórmula/localizador/filtros.
- Resultado do novo workflow ainda não confirmado; consulta de runs por evento pull_request retornou vazio. Consultar push e Actions do SHA.

## Validação anterior
Gate dedicado do HEAD `4a45374cf48ee5683f749ecdae27ef549e84af79` SUCCESS: npm ci, teste Node e npm run build (run 51929445783). Isso cobre até MAN-1769, não MAN-1770.

## PRs concorrentes e pendências
PRs concorrentes abertos: #430, #431, #419, #428, #429, #426, #427, #425, #424, #422, #423, #402 e outros lotes. Reconciliar antes da integração. PR #432 está 176 commits à frente e zero atrás de main; não mesclar cegamente.
Pendências de conteúdo: MAN-1759 depende de confirmação em cópia primária autorizada; MAN-1744 requer inspeção visual; MAN-1754 requer análise de sobreposição semântica.
Gates globais do HEAD anterior 4a45374: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; PSCPP Integral Bank Audit FAILURE em taxonomia de Arte Naval; CI FAILURE em ANV-0006. Não atribuir esses resultados ao HEAD atual.

## Vercel
- Preview do checkpoint 4a45374 READY: `dpl_9Xkpmpybcg69oZAPv94H4DKK2bw8`.
- Previews de código anteriores READY.
- Production READY somente para main `ed166b3cab90597c527b286c8fe526d873f1260d`, deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`. Nenhuma correção MAN-1766–1770 está publicada.
- Projeto `estibordo-pscpp`, ID `prj_Mh3oj4yvjVE0PcYiuvPcv839sejY`; latestDeployment consultado é Preview (target null), não produção.

## Próximo passo
1. Confirmar workflows push/PR do SHA `bf3202e1d1ae3faf9a679d0ca033893db0b0c546`.
2. Corrigir regressões do harness se houver sem enfraquecer asserções.
3. Confirmar Preview desse SHA READY.
4. Continuar em Manobrabilidade, próximo candidato MAN-1771; não avançar para NAR.
5. Resolver MAN-1759, MAN-1744 e MAN-1754 e reconciliar PRs concorrentes antes de merge.

Nenhum dado de aluno, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado.
