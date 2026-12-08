# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 35

- Data: 2026-12-08
- Main conferida: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Loader da branch #408: `lib/question-restorations.js`, blob `7059879b745a273dcb5f13be051b7870cb7c3557`; inclui lote 139.
- Restauração MAN-1117: `data/question-restorations/manobrabilidade-fontes-lote-139.json`, blob `5710ab6619b9a794c88ed045a30a479b66bb1af2`.

## Correção já implementada (não recontar)
MAN-1117 foi reconstruída no turno 34 após cotejo visual de Larsson & Raven (2010), §8.2.1, pp. impressas 99–100/PDF 119–120, e §8.4.2, pp. impressas 105–106/PDF 125–126. ID preservado; gabarito B→E após remover duplicidade e deixar uma única incorreta. PR #408 draft.

## Revisão individual deste turno: MAN-1114–1116 e MAN-1118–1123
A leitura do banco canônico vigente confirmou que os nove itens contêm o molde artificial “na avaliação de desempenho após alteração da velocidade”, sem pertinência semântica para os tópicos. As alternativas usam fórmula genérica e as explicações são padronizadas. As fontes estão indicadas apenas por capítulos amplos ou recortes Lewis sem localizador individual. Não há base para homologação técnica.

- MAN-1114: similitude; gabarito D. Fonte candidata Larsson & Raven §3.3.2, p. impressa 12 (evidência histórica de checkpoint de 29/10); reconstrução e inspeção visual ainda pendentes.
- MAN-1115: separação; gabarito E. Cap. 6, localizador individual ausente.
- MAN-1116: camada limite; gabarito A. Cap. 6; definição geral plausível, mas molde e explicação impedem aprovação.
- MAN-1118: ensaio de resistência; gabarito C. Cap. 8, localizador individual ausente.
- MAN-1119: empuxo; gabarito D. Lewis II, Chapter VI, referência ampla §§1,2,4,6,7,10.
- MAN-1120: torque; gabarito E. Mesmo localizador amplo.
- MAN-1121: passo geométrico; gabarito A. Taxonomia aponta Lewis II, Chapter VI §6; página/figura pendente.
- MAN-1122: razão de avanço; gabarito B. Referência ampla sem seção/página específica.
- MAN-1123: cavitação; gabarito C. Taxonomia aponta Lewis II, Chapter VI §7; página/figura pendente.

Nenhuma correção adicional foi aplicada neste turno. Os defeitos de forma e rastreabilidade estão comprovados, mas a reconstrução exige cotejo primário completo dos distratores. Não inventar páginas nem aprovar por plausibilidade.

## Testes e entrega
- SHA `9e94d823e3dcb6ceb934646ae33bc628a4385406`: Audit Main Question Banks SUCCESS (48021142363); Full Question Bank Audit SUCCESS (48021142295); CI FAILURE (48021142457).
- Falha exata: `test:notebook-complete-stems`, `AssertionError: Options changed: ANV-0006`; hash atual `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f`, esperado `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`. É fora de Manobrabilidade; execução push da main `b3db0c3` também registra CI FAILURE. Build e etapas posteriores foram pulados.
- Preview Vercel do SHA `9e94d823e3dcb6ceb934646ae33bc628a4385406` READY: `dpl_2X8T616iVAbtAApprpd1fjL5DYiQ`, https://estibordo-pscpp-n1utzke6c-estibordo.vercel.app.
- Após o commit do checkpoint turno 35 `5ea86a7c64513edd9fce97511b2f98b498af72e4`, novo preview `dpl_DYtXfXeWDmcMU7ZME5XWJsQ8DaNd` está BUILDING; SHA correto confirmado nos metadados Vercel. Preview não é produção.
- Produção permanece na main `b3db0c3`; MAN-1117 não está publicada.
- PRs #402, #406, #407 e #408 continuam abertos; #408 draft e mergeable. Sem merge enquanto CI/base e dependências do loader não forem reconciliadas.

## Biblioteca
A listagem de `/PSCPP_Auditoria/Checkpoints` e busca pelo prefixo não localizaram checkpoint com o nome solicitado. Cópia na Biblioteca permanece pendente; histórico anterior reporta `library_storage_limit_exceeded`.

## Próximo lote
Continuar Manobrabilidade: corrigir MAN-1114 com Larsson §3.3.2 após inspeção visual; depois MAN-1115/1116 no cap. 6; MAN-1118 no cap. 8; completar Lewis II, Chapter VI para MAN-1119–1123. Não iniciar Navegação em Águas Restritas até concluir Manobrabilidade. Preservar banco canônico, banco separado do Simulado PSCPP, dados/histórico/estados de alunos e quarentena.
