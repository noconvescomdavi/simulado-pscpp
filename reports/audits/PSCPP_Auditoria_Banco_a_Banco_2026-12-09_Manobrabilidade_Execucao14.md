# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 14

Data: 2026-12-09
Repositório: noconvescomdavi/simulado-pscpp
Banco ativo: Manobrabilidade (nenhum outro banco iniciado)

## Reconciliação
- main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960...93616a62; 4.089 registros conforme reconciliação anterior; não alterado.
- Loader: lib/question-restorations.js; blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Restauração efetiva de MAN-959: data/question-restorations/manobrabilidade-fontes-lote-132.json; blob na main 4d60ba4247099e58e6b76c8b3069e145d078d2bc.
- Catálogo: data/study/bibliography.js; blob previamente reconciliado e5ab2901...a508e7472.
- O arquivo lote-132 existe na main e é importado pelo loader; o conteúdo restaurado é a camada relevante, não apenas o JSON canônico.

## MAN-959 — cotejo individual concluído, sem correção necessária
Registro efetivo na restauração lote-132:
A distingue força normal em corrente livre e no jato do propulsor; B define estol como descontinuidade abrupta da curva sustentação × ângulo associada à separação; C afirma que menor razão de aspecto intensifica escoamento cruzado e pode reduzir sustentação; D afirma que área de compensação fica obrigatoriamente a ré da madre e aumenta torque; E afirma que a interação casco-leme altera força total e centro de ação. Gabarito atual D.

Fonte primária: Lewis (ed.), Principles of Naval Architecture, Second Revision, Volume III, cap. IX.
- §14.1, PDF p.301 / impressa 292: interação casco-leme pode aumentar força Y do conjunto e deslocar o centro de ação para vante do centro de pressão do leme.
- §14.2, PDF p.302 / impressa 293: estol é descontinuidade abrupta na curva sustentação × ângulo; separação progride e sustentação pode cair. A mesma página descreve curvas de força normal em corrente livre e no jato do propulsor.
- §14.4, PDF pp.307–308 / impressas 298–299: escoamento cruzado aumenta com diminuição da razão de aspecto e reduz sustentação para dado ângulo.
- §14.7, PDF p.319 / impressa 310: área de balanceamento à vante da linha de centro da madre reduz o torque no leme.

Conclusão: A, B, C e E são sustentadas; D é a única incorreta. Gabarito D único e coerente. Explicação existente adequada; nenhuma correção necessária. Localizador §§14.1, 14.2, 14.4 e 14.7 / PDF pp.301–302, 307–308 e 319 confere. Edição/copyright 1989 previamente confirmados.
Evidência Biblioteca: PDF Lewis Volume III (file_00000000cc94820e96e089a66666040b); relatório histórico PSCPP_BLOCO_166_SEGUNDA_PASSAGEM_LEMES_ASPECTO_BRACO_LEWISIII_20261029_RELATORIO.txt (file_0000000003548230a19b8cd7436e96e7). Páginas lidas como texto extraído; inspeção visual de figuras/equações não necessária às proposições textuais.

## PRs, testes e deploy
- MAN-958 corrigida somente no PR #413, ainda não integrada.
- PR #413 OPEN, DRAFT; HEAD 433622d99fc18e5c54556d2f8d3a6c05f3e539ac; base b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Audit Main Question Banks SUCCESS; CI FAILURE (validate e Workers Builds falharam). Não mergear antes de triagem.
- Vercel preview READY para SHA 4cb3cead9e1c5887a56fb04206a59fd6f347051a, que não é o HEAD atual do PR; não certifica o HEAD.
- Produção Vercel READY para main SHA b3db0c3ddda46c7deb87ae239a0ef33f848c8341; correções do PR não publicadas.
- PRs #410, #411, #412, #407, #406 e #408 abertos na consulta. Nenhuma integração realizada.

## Estado por ID e próximo lote
- MAN-951–956: propostas anteriores no PR #412, não publicadas; revisão/integração coordenada pendente.
- MAN-957: revisão parcial anterior; pendência de fonte/localizadores.
- MAN-958: correção no PR #413, aguardando CI/preview para HEAD e merge.
- MAN-959: cotejo individual concluído; sem alteração; gabarito D mantido.
- MAN-960 em diante: pendentes. Próximo item: MAN-960.

Nenhum dado de aluno, histórico, estado de atividade, questão em quarentena ou banco separado do Simulado PSCPP foi alterado. Nenhum merge/deploy de produção foi realizado. Arte Naval (saldo anterior de 1.497) não foi recalculada porque a fila anterior ainda não terminou.
