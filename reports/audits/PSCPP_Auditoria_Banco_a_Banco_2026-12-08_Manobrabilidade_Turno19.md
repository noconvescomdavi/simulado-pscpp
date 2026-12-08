# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 19

Data: 2026-12-08
Estado: lote individual MAN-952 corrigido na branch; não homologação global do banco.

## Reconciliação
- Main consultada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json
- Blob do banco: 7d91a960b5901e1595e723d0382ddd3693616a62 (4.089 questões; IDs MAN-951–954 recuperados do blob).
- Loader main: lib/question-restorations.js, blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Branch de auditoria: audit/manobrabilidade-man951-964-20261208.
- Arquivo de restauração após correção: data/question-restorations/manobrabilidade-fontes-lote-139.json, blob a508b6b3a18ade80708343a28fb068e5020c5dc5.
- Commit da correção MAN-952: fae1139ffc045b865f68b721135a55a65a1db667.
- Loader da branch já importa manFontesLote139 e inclui seus registros em auditedContentEdits.manobrabilidade; SHA do loader 7059879b745a273dcb5f13be051b7870cb7c3557.

## Revisão individual MAN-952
Fonte primária: Lewis, Edward V. (ed.), Principles of Naval Architecture, Volume II, Second Revision, 1988, Chapter VI — Propulsion, §7.2, páginas impressas 173–175; Figs.33–35 nas páginas impressas 174–175. Arquivo da Biblioteca: Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf (libfile_016a134222c08191acaaf65643ed7673).

Evidência lida: a seção 7.2 descreve cavitação de vórtice na ponta e no cubo; o escoamento em torno da ponta da pá da face de pressão para a de sucção gera um vórtice; a pressão é mínima no núcleo; a cavitação de ponta normalmente começa um pouco atrás da ponta e inicialmente não está aderida; com vórtice mais forte ou menor pressão do líquido, torna-se aderida.

- ID preservado: MAN-952.
- Gabarito original e corrigido: C.
- Enunciado: substituído por quatro proposições completas, diretamente sustentadas pela §7.2.
- Alternativas A–E: mantida a matriz V/F original; correspondência única F–V–F–V = C.
- Justificativa: individualiza cada proposição.
- Fonte: corrigida para edição e localizador precisos.
- Taxonomia, módulo, topic_code, topic_id e proveniência-base preservados; foi acrescentado source_audit.
- A proposição original sobre propulsores supercavitantes foi removida porque a evidência localizada na §7.2 não a fundamenta.

## Estado por ID deste lote
- MAN-951: já corrigida no mesmo arquivo, não recontada.
- MAN-952: corrigida na branch.
- MAN-953: pendente de revisão individual.
- MAN-954: pendente de revisão individual.
- MAN-955–964: pendentes.

## PRs concorrentes
- PR #412 contém a branch de lote 139.
- PR #411 altera também lib/question-restorations.js e bibliography.js.
- PR #410 altera lib/question-restorations.js.
- O loader de #412 foi comparado com main e confirmado com import e registro de lote 139; ainda requer reconciliação dos deltas concorrentes e testes de integração. Nenhum merge nesta execução.

## Testes e deploy
Para o SHA anterior b427258ed3f324b01c36b9f174a59c4ba378bd76:
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- CI: FAILURE (workflow run 48177822278).
- Status Vercel associado ao SHA anterior: pending.
O commit novo fae1139ffc045b865f68b721135a55a65a1db667 ainda precisa de checks próprios e preview. Build/runtime/filtros/smoke não foram validados nesta execução.
Produção continua no SHA main b3db0c3ddda46c7deb87ae239a0ef33f848c8341; MAN-952 não publicada.

## Invariantes
Nenhuma edição no banco canônico; IDs e histórico preservados; nenhum dado de usuário ou Neon alterado; banco separado do Simulado PSCPP intocado; nenhuma questão em quarentena reativada.

## Próximo lote
Permanecer em Manobrabilidade. Próximo: MAN-953, depois MAN-954, cotejando o PNA II e a bibliografia vigente; não avançar para outro banco. Antes de merge, resolver concorrência dos PRs #410/#411/#412 e obter CI, build, runtime, filtros e smoke verdes.