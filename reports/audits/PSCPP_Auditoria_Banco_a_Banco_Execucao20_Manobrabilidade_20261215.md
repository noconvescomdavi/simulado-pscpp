# PSCPP_Auditoria_Banco_a_Banco — Execução 20 — Manobrabilidade

Data: 15/12/2026

## Reconciliação

- Main lida novamente: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`.
- Blob SHA canônico: `7d91a960b5901e1595e723d0382ddd3693616a62`.
- Registros canônicos: 4.089.
- Serving: `lib/question-banks-source.js`.
- Restaurações: `lib/question-restorations.js`.
- Catálogo: `data/study/bibliography.js`; a seção 13 de PNA III está cadastrada em páginas impressas 279–290.
- PR #422 OPEN, base main; o head foi estendido nesta execução.
- Banco separado do Simulado PSCPP não foi lido para escrita nem alterado.

## Lote individual concluído — MAN-1689 e MAN-1690

Fonte primária já cotejada individualmente no checkpoint da execução 19: Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision, first printing November 1989. PDF da Biblioteca: `file_00000000cc94820e96e089a66666040b`; cadastro da Biblioteca `libfile_a1e618858e888191ad2c56aa36d4ad01`.

| ID | Referência | Página impressa / PDF | Gabarito antes/depois |
|---|---|---|---|
| MAN-1689 | Chapter IX §13.2 — Shallow-Water Effects | 280–281 / 289–290 | D / D |
| MAN-1690 | Chapter IX §13.5 — Sinkage and Trim | 290 / 299 | E / E |

- MAN-1689: reconstruídos enunciado, alternativas e justificativa para testar efeitos hidrodinâmicos e de manobra da relação profundidade/calado, incluindo forças laterais, momento de guinada e aumento substancial do diâmetro de giro em água rasa.
- MAN-1690: reconstruídos enunciado, alternativas e justificativa. A justificativa agora explicita que squat combina sinkage e trim durante o avanço em profundidade limitada e que o sinal do trim não é invariavelmente positivo.
- IDs, gabaritos, topic_id histórico, topic_code, módulo, dificuldade e estilo preservados.
- chapter_id e tracking.chapter mantidos/alinhados a `pna-v3::ch9-s13`; tracking.section agora individualiza §§13.2 e 13.5.
- Catálogo já continha seção 13 em páginas impressas 279–290; não foi necessário editar a bibliografia.
- A restauração herda estado de atividade/quarentena do registro canônico. Não reativa itens.
- Os enunciados/alternativas removem a moldura artificial repetida “nota técnica para uma prova de aceitação”.
- Não foi declarada aprovação editorial automatizada; o teste verifica invariantes estruturais e serving, não substitui revisão técnica humana.

## Implementação

Novo pack: `data/question-restorations/manobrabilidade-audit-lote-181.json`.

Integração ao loader: `lib/question-restorations.js`, import e mapa `auditedContentEdits.manobrabilidade`.

Teste cumulativo: `scripts/test-manobrabilidade-audit-lote-140.mjs`, com asserts para IDs, chaves, locators, taxonomia, catálogo, filtros, serving, duplicidade exata e preservação do estado.

Workflow: `.github/workflows/manobrabilidade-audit-lote-181.yml`, executa teste cumulativo e `npm run build`.

Commits desta execução:
- Pack: `e7099af1db1a4dca02d6c6db49a109aa3b24520c`.
- Loader: `e3e80a6f04e43df2e9a2d424a84893bc5e53228a`.
- Teste: `2c8efb9fa9f1882440a48736df295efcae12f65a`.
- Workflow: `114f35cc696028ce9ab5f2571991820d6ceb3a9d`.

## Testes e deploy

Ao gravar este checkpoint, os workflows do commit final ainda precisam ser recolhidos; portanto teste do lote 181 e build estão PENDENTES de resultado. Nenhum SUCCESS é declarado nesta etapa.

Produção continua apontando para a main `b3db0c3...`; nenhum merge ou deploy de produção ocorreu. Preview para o novo SHA será verificado pelo próximo acompanhamento. PR #422 permanece aberto; não contornar proteções.

## Pendências

- Aguardar teste dedicado e build do lote 181.
- Aguardar CI global e PSCPP Integral Bank Audit; bloqueios anteriores relacionados a Arte Naval permanecem sem alteração.
- Continuar Manobrabilidade com MAN-1691, MAN-1692, MAN-1693, MAN-1694, MAN-1695 e MAN-1696. MAN-1692 tem alerta prévio de duplicidade e exige comparação semântica antes de qualquer override.
- Só iniciar Navegação em Águas Restritas quando Manobrabilidade estiver concluída.
- Arte Naval permanece reservada para a última etapa; saldo dos 1.497 gabaritos deve ser recalculado na versão então vigente.

## Preservações

Nenhuma alteração ao banco canônico, ao banco separado do Simulado PSCPP, aos dados/históricos dos alunos, aos estados de atividade/quarentena ou ao Neon.


## Addendum final da execução 20

O teste foi refinado antes da coleta dos resultados:
- Corrigida a normalização de whitespace no teste de duplicidade exata para usar regex `/\\s+/g`.
- Registrado `PSCPP-MAN-181` na allowlist de auditorias individuais do teste cumulativo.

Head final da branch: `bfc2a4ad3edb53f4a8a24ae9099dfe61e7b871ab`.

GitHub Actions para esse SHA foram criadas e estavam **QUEUED** na última consulta (15/12/2026): Manobrabilidade Lote 181, lotes 171/172/174/175/176/180, Full Question Bank Audit, Audit Main Question Banks, PIANC Quarantine, CI e PSCPP Integral Bank Audit. Nenhum resultado SUCCESS/FAILURE foi presumido.

Vercel Preview para o SHA exato: deployment `dpl_5rFyPBLXXZucS6SwSQPpyEZRjcAH`, estado **QUEUED**. Produção segue READY para main `b3db0c3...`, não para o SHA de auditoria.

PRs concorrentes ainda OPEN: #404 (MAN-1646), #411 e #417 (MAN-1624–1633), #419 (MAN-1669–1678). Necessária reconciliação de escopo/overlap antes de merge. PR #422 segue OPEN, sem merge.

A consulta de proteção específica da branch main retornou 403 (permissão de integração insuficiente); portanto, não afirmo leitura independente das regras de proteção. Não foi feita tentativa de merge.
