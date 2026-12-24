# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 27
Data: 2026-12-21

## Reconciliação da versão publicada
- Repositório: noconvescomdavi/simulado-pscpp.
- Main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Loader main: lib/question-restorations.js; blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Catálogo: data/study/bibliography.js; blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Banco separado do Simulado PSCPP não alterado.
- Biblioteca: busca pelo título exato do checkpoint Exec26 não retornou correspondência; os checkpoints históricos localizados foram consultados como histórico, não como prova da versão vigente.

## Lote individual examinado: MAN-1685
Registro lido diretamente da main, com enunciado, alternativas A–E, gabarito E, justificativa, fonte e taxonomia.
- ID: MAN-1685.
- Gabarito vigente: E.
- Fonte declarada no registro: IMO Resolution MSC.137(76), 2002, “Annex — Sections 1–6”.
- Achado documental: a fonte citada não é adequada para fundamentar a proposição específica sobre movimento a ré/backing. A bibliografia prescrita e o mapa de conteúdo indicam Lewis, Principles of Naval Architecture, Volume III, Chapter IX, §10 “Accelerating, Stopping and Backing”, especialmente §10.9 “Backing Times, Distances, and Velocities”.
- A redação contém molde situacional repetitivo e distratores absolutos (“hidrodinamicamente idêntico”, “garante a mesma ação do leme”, “elimina forças laterais”, “não depende da configuração propulsiva”). A chave E é plausível em termos gerais, mas não foi homologada como resposta única sem cotejo direto da fonte.
- Fonte primária: a referência Google Drive de Lewis Volume III foi identificada (https://drive.google.com/file/d/1Za6N1Cbbo6v_ZZ-g1UxFWQ82SLsMrOjp/view), mas a leitura direta das páginas §10.1/§10.9 não foi concluída nesta execução. Portanto: 0 homologações, 0 correções aplicadas para MAN-1685. Dependência explícita: cotejo primário direto das páginas de Lewis antes de reescrever questão ou preservar gabarito como aprovado.
- Taxonomia canônica: pna-v3::ch9-s14 e topic I-pna-v3-ch9-s14-4-37-movimento-a-re. Há incompatibilidade temática aparente entre Chapter IX §14 (Hydrodynamics of Control Surfaces) e o tópico de backing, que deve ser confrontada com o catálogo vigente antes de qualquer alteração.

## PRs de auditoria e serving
- PR #419: OPEN, DRAFT, base main SHA b3db0c3ddda46c7deb87ae239a0ef33f848c8341; head ec3504d80ad4f1ae09af750fdf5ac13f4db7b823. Diff contém packs editoriais e alterações de loader, mas nada está integrado à main. Não presumir que correções anunciadas em checkpoints anteriores estejam servidas em produção.
- PR #427: OPEN, não draft, head 5da2b275a1f8da54260cba557f4bcca536de1138; correção individual MAN-1681 com pack, loader e teste. Concorrência de alteração do loader exige consolidação cuidadosa.
- PR #422: OPEN; checkpoint histórico informa teste sem packs importados no diff verificado. Não contabilizar lotes apenas descritos em comentários como serving.
- O banco canônico main continua sem alterações; overrides em PR não equivalem a conteúdo servido pela produção.

## Workflows verificados para checkpoint Exec26 (commit ec3504d80ad4f1ae09af750fdf5ac13f4db7b823)
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- PSCPP Integral Bank Audit: FAILURE na etapa Taxonomy validation. Log reporta 3.523 falhas em expansões de Arte Naval AN-C10: IDs esperados ANV-1520 em diante e ausência de question_type/provenance. Falha está em Arte Naval, não é evidência de regressão causada por Manobrabilidade.
- CI: FAILURE em test:notebook-complete-stems, hash de opções de ANV-0006 atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f versus esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454. Não atribuir à alteração de Manobrabilidade; baseline comparativa conclusiva não foi executada nesta rodada.

## Vercel
- Preview do checkpoint Exec25: READY, deployment dpl_Dfn4ygQ9iBePKGFHrfvxUDNdUtNo, SHA bc320892e54b5328c7ea5a2c4bfc6dfecc56b224, branch audit/manobrabilidade-lemes-1669-1673-20261210.
- Produção mais recente consultada: READY, SHA main b3db0c3ddda46c7deb87ae239a0ef33f848c8341 (deployment dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX).
- Nenhuma correção do PR #419/#427 publicada em produção.

## IDs e estado técnico
- MAN-1685: registro canônico e defeitos de referência/localização identificados; cotejo primário e resposta única pendentes; não corrigido.
- MAN-1681: revisão e correção documentadas no PR #427; não integrada; execução do teste e validação de serving ainda dependem de CI bem-sucedido.
- MAN-1675–1678 e MAN-1682: packs/documentação no PR #419; não integrados à main. A proveniência de pack não substitui nova validação de runtime.
- MAN-1683–1684: relatórios anteriores dizem corrigidos, mas esta rodada não revalidou seus packs/serving; manter como “alegados em PR/checkpoint, publicação não comprovada”, não como homologados.
- MAN-1674, MAN-1679–1680, MAN-3915 e famílias históricas MAN-896..905: pendentes de revisão/serving conforme checkpoints anteriores; não foram reavaliados aqui.

## Próximo lote
1. Ler diretamente no PDF Lewis Volume III, Chapter IX §§10.1 e 10.9 (paginação impressa indicada no plano bibliográfico: pp.260–272) e então decidir se MAN-1685 pode ser reescrita mantendo E.
2. Verificar a taxonomia/catálogo de MAN-1685 e corrigir capítulo/topic apenas com evidência.
3. Consolidar PR #419 e #427 sem perder packs e executar testes individuais/loader/filtros.
4. Investigar separadamente as falhas AN-C10 e ANV-0006; não atribuir a Manobrabilidade.
5. Não avançar para Navegação em Águas Restritas até concluir Manobrabilidade.
6. Não recalcular Arte Naval nesta rodada; permanece no final da fila.

## Integridade
Nenhum dado de aluno, histórico, estado de atividade, quarentena, banco separado do Simulado PSCPP ou Neon foi alterado. Nenhum merge foi realizado. Nenhuma homologação técnica de MAN-1685 foi declarada.
