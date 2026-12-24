# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Execução 30
Data: 2026-12-21

## Escopo e reconciliação
- Banco ativo: Manobrabilidade. Nenhum outro banco foi iniciado.
- Main/base: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js`, blob main `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`.
- Restaurações/overrides: `lib/question-restorations.js`, blob main `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`; entrada `pna-v3`, seção `pna-v3::ch9-s10`, páginas impressas 260–272.
- A main não foi alterada nesta execução.

## Lote individual — MAN-1685
Estado: revisão individual e correção implementadas em PR, aguardando CI/Preview; não homologada em produção.

### Fonte primária
Lewis, Edward V. (ed.), *Principles of Naval Architecture*, Volume III, Second Revision (third edition), first printing, November 1989. PDF primário localizado na Biblioteca e lido diretamente:
https://drive.google.com/file/d/1Za6N1Cbbo6v_ZZ-g1UxFWQ82SLsMrOjp/view

- Chapter IX §10.1, página impressa 260 / PDF p.269: backing a ship é acelerar o navio a partir do repouso até uma velocidade ou distância a ré; backing propeller é a condição em que as pás giram com ângulo de ataque negativo e produzem empuxo a ré. A seção também afirma que as interações casco–propulsor durante aceleração, parada e backing são complexas; em navios de um hélice ou hélices unirotating, a rotação do propulsor tende a guinar a popa, com direção dependente do sentido de rotação e possibilidade de outros fatores inverterem a tendência.
- Chapter IX §10.9, página impressa 263 / PDF p.272: trata de tempos, distâncias e velocidades de backing. A velocidade a ré após percorrer um comprimento de navio pode servir como critério operacional, mas a fonte não define velocidade universal; experiência e condições hidrográficas orientam a velocidade desejável.

### Antes/depois
- Registro canônico: MAN-1685, gabarito E. Stem template; alternativas A–D genéricas/absolutas; alternativa E afirmava alteração de escoamento sobre casco, propulsor e leme e redução de previsibilidade/efetividade de governo, afirmação mais ampla do que os localizadores anteriormente indicados. Fonte antiga MSC.137(76), Annex 6, inadequada para o conteúdo específico de backing.
- Correção no override: pergunta agora distingue backing a ship de backing propeller; E reproduz as duas definições de §10.1. Distratores confundem backing com stopping/coasting, ou invertem o sinal do ângulo de ataque. Justificativa usa §10.9 apenas para a ressalva operacional sobre tempo/distância/velocidade e dependência das condições hidrográficas.
- ID MAN-1685 e gabarito E preservados.
- Taxonomia e tracking corrigidos para `pna-v3::ch9-s10`; módulo e topic_code originais preservados.
- O banco canônico permanece inalterado. Nenhum dado/histórico de aluno ou estado de atividade foi alterado.

### Implementação
PR #428: https://github.com/noconvescomdavi/simulado-pscpp/pull/428
Branch: `audit/manobrabilidade-man1685-pna-20261221`
HEAD após abertura do PR: `f1ad780d385b1685bb7eb01aaa618be4c8887a35` (antes da inclusão deste relatório; atualizar SHA após o commit do relatório).
Arquivos:
- `data/question-restorations/manobrabilidade-pna-1685.json`
- `lib/question-restorations.js` — import e inclusão do pack em `auditedContentEdits.manobrabilidade`
- `scripts/test-manobrabilidade-man1685.mjs`
- `package.json` — script dedicado incluído em `validate`

O teste verifica serving ativo e único, cinco alternativas A–E, unicidade das chaves, gabarito E, fonte/localizador/taxonomia e remoção do stem template. Ainda não foi executado; o resultado depende dos workflows disparados após a abertura/atualização do PR.

## PRs concorrentes e reconciliação
- #419: branch de Manobrabilidade contém packs/overrides para MAN-1669–1680 e revisão de MAN-1683 com MSC/Circ.1053 Appendix 4; ainda OPEN e não publicado em main.
- #427: correção de MAN-1681, ainda OPEN; checks anteriores falharam em CI/Integral Audit. Não publicado.
- #428: MAN-1685, recém-aberto; mergeable=false no retorno inicial; checks ainda não retornados.
- Os PRs alteram o mesmo loader. A precedência final entre branches e os testes combinados ainda precisam ser reconciliados; não fazer merge isolado se isso sobrescrever imports concorrentes.
- MAN-1684 permanece em quarentena; não reativada.

## CI e Vercel
- GitHub Actions para HEAD inicial do PR #428: nenhum workflow retornado no primeiro polling.
- Status combinado: Vercel pending.
- Preview Vercel: deployment `dpl_EGsJUQQ43p4ixZmcWqmK2b9NDFoy`, QUEUED, SHA `f1ad780d385b1685bb7eb01aaa618be4c8887a35`.
- Produção: READY apenas para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`, deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`. Nenhuma correção deste PR está publicada.
- Não houve merge.

## Biblioteca/checkpoint
A busca na Biblioteca por `PSCPP_Auditoria_Banco_a_Banco` não encontrou checkpoint com o prefixo exato. Checkpoints alternativos permanecem nos comentários da issue #418 e PRs anteriores. Não foi possível persistir novo arquivo na Biblioteca nesta execução; o relatório está versionado no PR #428.

## Próximo lote
1. Retomar Manobrabilidade; aguardar Actions e Preview do SHA atualizado do PR #428.
2. Confirmar execução do teste dedicado e comparar falhas globais com a baseline main.
3. Reconciliar os loaders de #419, #427 e #428 sem perder packs ou overrides; executar testes combinados de serving e filtros.
4. Continuar MAN-1686 em diante e resolver dependências pendentes já registradas; não avançar para Navegação em Águas Restritas enquanto Manobrabilidade não estiver concluída.
5. Ao concluir a fila, avançar para NAR, Legislação, Meteorologia/Oceanografia, Comunicações, Conhecimentos Gerais e, por último, Arte Naval; recalcular então o saldo residual dos 1.497 gabaritos históricos.

## Preservações
Banco separado do Simulado PSCPP, dados/histórico de alunos, estados de atividade, questões em quarentena e Neon não foram alterados. Nenhum merge ou publicação em produção foi realizado.
