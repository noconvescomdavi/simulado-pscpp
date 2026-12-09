# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — 08/12/2026

## Versão e escopo
- Repositório: noconvescomdavi/simulado-pscpp
- Main-base: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json — blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Loader vigente em main: lib/question-restorations.js — blob a337a1ae264aec158c7c7926e7f331070b40e4a4.
- Catálogo: data/study/bibliography.js — blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Branch de auditoria: audit/manobrabilidade-man951-964-20261208
- Commit desta execução: d8235b2cf570e0f7c3aba4628802127cbe07ddbd
- PR: https://github.com/noconvescomdavi/simulado-pscpp/pull/412

## Revisão individual concluída nesta execução
### MAN-953
- Canônico: ID MAN-953; gabarito histórico B; cinco alternativas; tópico Propulsor cicloidal.
- Defeito confirmado: alternativas C e E eram semanticamente duplicadas; questão misturava três tipos de propulsor em um stem genérico e justificava B sem demonstrar as demais alternativas.
- Fonte primária: Lewis (ed.), Principles of Naval Architecture, Volume II, Second Revision (1988), Chapter VI, Section 10.5, Vertical-Axis Propellers, pp. impressas 228–230. Cópia Biblioteca: libfile_016a134222c08191acaaf65643ed7673.
- Cotejo: §10.5 identifica Kirsten-Boeing e Voith-Schneider; descreve adequação do Voith-Schneider a águas congestionadas/restritas com grande capacidade de governo em baixa velocidade; e define os lugares geométricos: rotação maior que translação = epicicloide; velocidades iguais = cicloide normal; rotação menor = cicloide alongada/trocoide.
- Correção na restauração: stem e alternativas A–E reconstruídos; duplicidade removida; alternativa incorreta agora D; gabarito override D; explicação individualizada. ID, módulo, topic_code, topic_id e estado canônico preservados.
- Servida por auditedContentEdits/manobrabilidade-fontes-lote-139.json através do loader; import/mapa de lote 139 já existe na branch. Banco canônico não alterado.
- Static validation no objeto: cinco chaves A–E únicas, resposta D presente, localizador individual presente. Runtime de produção ainda não homologado.

## IDs
- Revisados e corrigidos na branch: MAN-951, MAN-952 (execuções anteriores; manter a homologação condicionada aos checks completos), MAN-953 (fonte e correção descritas acima).
- Pendentes neste lote: MAN-954–MAN-964.
- Pendências separadas ainda abertas: MAN-1628, MAN-1632 e MAN-1633 no PR #411; demais questões dos PRs concorrentes exigem revisão própria.
- Não declarar os três itens anteriores aprovados apenas pela triagem.

## PRs e integração
- PR #412 OPEN/DRAFT; HEAD anterior e113e9b07ea916ceb327e5eba45f7aed6204b9ca, atualizado nesta execução pelo commit d8235b2cf570e0f7c3aba4628802127cbe07ddbd.
- PR #411 OPEN/DRAFT; contém alterações no mesmo loader.
- PR #410 OPEN/DRAFT; também concorre no loader.
- Não houve merge. A concorrência dos loaders deve ser resolvida antes da integração.

## Testes e deploy
- Para HEAD anterior e113e9b: Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE (workflow run 48189290553). Falha deve ser comparada à main para distinguir dívida preexistente.
- Checks do commit d8235b2cf570e0f7c3aba4628802127cbe07ddbd: aguardando nova consulta/execução; não declarar aprovados.
- Preview Vercel do novo SHA: consultar deployments após a atualização; não confundir preview READY com produção.
- Produção anteriormente READY para main b3db0c3; nenhuma correção do PR #412 publicada nesta execução.

## Integridade
- Sem alterações no banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade ou Neon.
- Nenhuma questão em quarentena reativada.

## Próximo lote
Continuar somente Manobrabilidade: revisar MAN-954 individualmente com fonte primária e localizarizador; depois MAN-955–MAN-964. Reconciliar #410/#411/#412, validar carregamento, filtros, catálogo, conteúdo servido, regressões, build e HTTP smoke antes de merge. Não avançar para Navegação em Águas Restritas até conclusão técnica de Manobrabilidade.
