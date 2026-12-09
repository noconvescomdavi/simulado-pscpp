# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 15

Data: 2026-12-09
Banco em execução: Manobrabilidade. Não iniciar Navegação em Águas Restritas até concluir a fila deste banco.

## Reconciliação
- main/produção READY: b3db0c3ddda46c7deb87ae239a0ef33f848c8341 (Vercel deployment dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX).
- Banco canônico data/questions/manobrabilidade.json: blob 7d91a960b5901e1595e723d0382ddd3693616a62, 4.089 registros, 14.941.572 bytes.
- Loader lib/question-restorations.js: blob a337a1ae264aec158c7e7926e7f331070b40e4a4; importa manobrabilidade-fontes-lote-132.json e o mapa auditedContentEdits.
- Restauração data/question-restorations/manobrabilidade-fontes-lote-132.json: blob 4d60ba4247099e58e6b76c8b3069e145d078d2bc.
- Catálogo data/study/bibliography.js: blob e5ab2901f77987859aa4148b8b08189a508e7472.
- PR #413 aberto e draft; descrição cobre MAN-958. PR #412 aberto e draft; descrição cobre MAN-951–956. PRs precisam ser reconciliados antes de qualquer merge, inclusive conflitos de loader.

## Revisão individual desta execução: MAN-960
A restauração lote-132 contém MAN-960. O registro apresenta quatro assertivas e gabarito A (I e II verdadeiras).
- I: verdadeira. Lewis, PNA Vol. III, §14.2 define stall pela descontinuidade abrupta da curva sustentação × ângulo de ataque; a sustentação cai após o ângulo crítico.
- II: verdadeira. Lewis, PNA Vol. III, §14.1, p. impressa 292, explica que em casos práticos ocorre interação significativa casco-leme, elevando a força Y total e deslocando o centro de ação.
- III: falsa. Momento hidrodinâmico/torque é força multiplicada por braço/distância; não é medido em nós. §14.1, p. impressa 292, define o torque hidrodinâmico na madre como produto da força normal pela distância entre centro de pressão e eixo da madre.
- IV: falsa. §14.2, p. impressa 293, mostra curvas de força normal para leme tanto em corrente livre quanto no jato do propulsor, ambas atravessando o ponto de estol. O jato não impede estol.
- Correspondência única: A (I e II). Gabarito mantido.
- Fonte primária: Lewis, Edward V. (ed.), Principles of Naval Architecture, Second Revision, Volume III, arquivo PDF da Biblioteca “Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf”, PDF pp. 301–302 (páginas impressas 292–293). O PDF mostra copyright 1989 e primeira impressão em novembro de 1989; a edição deve ser descrita com a nomenclatura do próprio front matter, não inferida do nome do arquivo.
- Taxonomia declarada: pna-v3::ch9-s14; topic_id I-pna-v3-ch9-s14-3-24-angulo-de-leme. A pertinência do tópico “Ângulo de leme” para as quatro assertivas (estol, interação, unidade de momento e efeito do jato) merece revisão taxonômica; não alterada nesta execução.
- Não foram modificados enunciado, alternativas, resposta, justificativa ou estado. A revisão é tecnicamente fundamentada nas páginas primárias indicadas, mas a validação da versão servida em runtime/filtros ainda não foi executada.

## Evidências e testes
- Files Library source ref: turn21file0, páginas 301–303 lidas em texto.
- Páginas 301–302: força no leme, centro de pressão, interação casco-leme, torque na madre; definição de estol e curvas de leme em corrente livre e no jato do propulsor.
- CI/preview: não foi obtido nesta execução um resultado novo do SHA atual do PR #413; não declarar aprovado.
- Produção Vercel: READY no SHA main acima. Isso não publica MAN-958 nem qualquer correção dos PRs ainda abertos.
- Neon: não consultado; nenhuma necessidade de leitura de dados de usuário.
- Nenhuma escrita no banco canônico, histórico, dados de alunos, estados de atividade ou quarentena.

## IDs/estado acumulado
- MAN-958: correção proposta em PR #413, não integrada à main.
- MAN-959: revisão anterior declarada concluída; gabarito D mantido.
- MAN-960: revisão individual concluída nesta execução; gabarito A mantido; revisão taxonômica pendente.
- MAN-957: ainda consta como pendente de homologação nos checkpoints anteriores.
- MAN-951–956: PR #412 aberto/draft, não integrado.
- MAN-961 em diante: pendentes; continuar na sequência, sem saltar itens pendentes.
- Nenhum ID foi corrigido nesta execução.

## Próximo lote
1. Resolver a pendência taxonômica de MAN-960 e testar a versão servida, comparando loader/restauração.
2. Revisar MAN-961 individualmente com fonte primária.
3. Continuar Manobrabilidade até fechar o banco e seus overrides/catalogação.
4. Só então avançar para Navegação em Águas Restritas.
5. Arte Naval fica por último; recalcular o saldo de gabaritos na versão vigente.

## PR/deploy
- PR #413: OPEN/DRAFT; correção MAN-958 não publicada.
- PR #412: OPEN/DRAFT; lote MAN-951–956 não publicado.
- Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Vercel Production: READY para esse SHA; deployment dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX.
