# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Execução 28

Data: 2026-12-21
Status: revisão individual de MAN-1685 documentada; correção não aplicada; sem merge/deploy.

## Reconciliação da main
- Repositório: noconvescomdavi/simulado-pscpp
- Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco: data/questions/manobrabilidade.json
- Blob do banco: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros: 4.089 (metadado validation.total e banco recuperado)
- Loader: lib/question-restorations.js — blob a337a1ae264aec158c7e7926e7f331070b40e4a4
- Catálogo: data/study/bibliography.js — blob e5ab2901f77987859aa4148b8b08189a508e7472
- package.json — blob ae3842c548f40dc85110057a2a4284d7d3777268

## MAN-1685 — snapshot vigente e diagnóstico
O registro integral recuperado da main contém:
- ID MAN-1685; tópico Movimento a ré; módulo 4; topic_code 4.37.
- Gabarito vigente E.
- Fonte declarada: IMO Resolution MSC.137(76), 2002, Annex — Sections 1–6.
- Taxonomia: msc137::annex6 / I-msc137-annex6-4-37-movimento-a-re.
- O enunciado atual contém construção editorial quebrada: “Ao concluir a análise, ao preparar uma nota técnica para uma prova de aceitação...” e a pergunta genérica “qual afirmação representa corretamente o princípio aplicável?”.
- Alternativas A–D fazem afirmações absolutas de equivalência entre marcha a ré e avante ou independência de configuração propulsiva; E descreve alteração do escoamento sobre casco, propulsor e leme e possível redução de previsibilidade/efetividade de governo.

### Evidência bibliográfica já preservada na Biblioteca
O relatório PSCPP_BLOCO_081_FRAGMENTACAO_PNAIII_5_ITENS_20261026_RELATORIO.txt registra leitura por extração textual direta do PDF original no Google Drive:
Lewis (ed.), Principles of Naval Architecture, Volume III, Second Revision (1989), Chapter IX, §10.9, “Backing Times, Distances, and Velocities”, página impressa aproximada 263. A paráfrase registrada informa que velocidade e distâncias a ré são tratadas como processo dinâmico e que desenvolver seguimento a ré é relevante em manobras próximas a cais.
Esse relatório NÃO registra análise individual de MAN-1685 e não prova que a afirmação específica da alternativa E decorra integralmente da §10.9. Portanto, é evidência contextual, não homologação da questão.
A §10.1 (p. impressa aprox. 251) diferencia aceleração, parada e marcha a ré como manobras transitórias. O relatório também adverte que paginação é aproximada e que figuras/equações não foram inspecionadas visualmente.

### Conclusão técnica desta execução
1. A atribuição da questão à MSC.137(76), Annex Sections 1–6, não está demonstrada como fonte específica do fenômeno descrito; a bibliografia adequada para a discussão de backing é Lewis, Chapter IX, §10.
2. A §10.9 é o candidato bibliográfico específico, mas a leitura primária integral e a conferência de página impressa/PDF não foram repetidas nesta execução.
3. Não há base suficiente para afirmar que E seja incorreta; tampouco há evidência suficiente para homologá-la.
4. A redação atual é defeituosa e as alternativas A–D são excessivamente absolutas. Proposta de reescrita deve aguardar cotejo direto da passagem e verificação da configuração propulsiva assumida.
5. Nenhum patch de questão foi aplicado. ID, gabarito, estado e histórico permanecem inalterados.

## PR e branch
- Branch audit/manobrabilidade-lemes-1669-1673-20261210.
- Compare main...branch: branch ahead 36, behind 0.
- Arquivos adicionados na branch incluem packs MAN-1674–1684 e testes MAN-1682–1684.
- Loader na branch contém imports/edições para MAN-1682, MAN-1683 e MAN-1684; não contém MAN-1685.
- Não foi executado teste nesta rodada. Não inferir aprovação por presença de scripts.
- PRs conhecidos a reconciliar: #419 e #427 (alteram loader); #422 permanece no inventário anterior, sem estado revalidado nesta rodada.
- Nenhum merge foi feito.

## Estado de produção
- Último estado documentado: main b3db0c3ddda46c7deb87ae239a0ef33f848c8341 em produção READY.
- Preview bc320892e54b5328c7ea5a2c4bfc6dfecc56b224 foi READY, mas não equivale a produção.
- Não foi consultado um estado Vercel novo nesta rodada; produção atual não revalidada além do histórico.

## IDs
- MAN-1682, MAN-1683, MAN-1684: packs presentes na branch auditada; validação de serving e testes reais continuam pendentes.
- MAN-1685: cotejo parcial/contextual; não corrigida; pendente de leitura primária individual e revisão de alternativa única.
- MAN-1674–1681: preservados como trabalho em PR; integração/CI pendentes.
- MAN-1675–1678: dependência de segunda revisão individual conforme checkpoints anteriores.
- MAN-3915: fonte Larsson & Raven e revisão individual pendentes.

## Próximo lote
1. Ler diretamente o PDF Lewis Vol. III, Chapter IX, §§10.1 e 10.9 (páginas impressas aprox. 251 e 263; confirmar paginação no próprio PDF).
2. Reavaliar cada alternativa de MAN-1685 contra a passagem e o cenário propulsivo explícito; reescrever somente com suporte literal suficiente.
3. Reconciliar loaders #419/#427, executar testes dedicados e gates integrais; classificar falhas baseline vs regressões.
4. Manter Manobrabilidade como banco ativo; não iniciar Navegação em Águas Restritas.
5. Não alterar dados de alunos, banco separado, estados de atividade ou quarentena.

## Limitações
A Biblioteca foi consultada em /PSCPP_Auditoria/Checkpoints; a listagem não apresentou checkpoint com o prefixo PSCPP_Auditoria_Banco_a_Banco. O relatório do bloco 081 foi localizado e lido, mas é um registro histórico e não substitui releitura do PDF original nesta execução. Nenhuma escrita foi feita na main, nenhum dado Neon foi alterado e não há novo deploy de produção comprovado.


## Addendum de estado de CI e Vercel — verificado após o commit do checkpoint
- Vercel Preview do checkpoint SHA `ab03cfc694a188d96981980fdf0554f1b1ce5068`: deployment `dpl_ArBpwZwVkvVVDLt1KBjSgX33w3a2`, estado `BUILDING` (não READY). URL: https://vercel.com/estibordo/estibordo-pscpp/ArBpwZwVkvVVDLt1KBjSgX33w3a2
- Workflows para o SHA do checkpoint: CI `in_progress`; PSCPP Integral Bank Audit `in_progress`; Audit Main Question Banks `success`; Full Question Bank Audit `success`.
- Produção mais recente consultada no projeto estibordo/estibordo-pscpp: deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`, `READY`, target production, SHA `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`. Portanto, nenhuma correção da branch está publicada em produção.
