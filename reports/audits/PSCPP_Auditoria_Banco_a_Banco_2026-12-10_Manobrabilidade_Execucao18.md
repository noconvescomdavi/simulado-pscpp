# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 18

Data: 10/12/2026

## Reconciliação
Main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; banco canônico `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4089 registros; loader `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`; catálogo `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.

## Progresso e concorrência
O checkpoint da main (lote 138) declara MAN-1036–1048 como próximo bloco. PR #402 aberto contém MAN-1036–1052; PR #406 cobre MAN-1053–1081; PR #420 contém MAN-1036–1045 com redações diferentes e concorre no loader. MAN-1046–1048 não foi repetida. A integração desses PRs permanece pendente.
Issues anteriores #200/#222 já tinham triado MAN-1082–1086 como família de repetição, sem homologação individual nem correção servida.

## Revisão individual
- MAN-1082, gabarito B: Lewis III, Chapter IX §14.2, p.293 impressa/PDF p.302. Texto lido diretamente: estol é descontinuidade na curva sustentação–ângulo de ataque; separação avança na corda, reduz inclinação e, após ângulo crítico, a sustentação diminui. Distinguido de cavitação/ventilação.
- MAN-1083, gabarito C: IMO MSC.137(76), Annex 6 §4.2.2, p.3. Curva para ambos os bordos, 35° ou máximo permissível na velocidade de ensaio, após aproximação estabilizada com taxa de guinada zero.
- MAN-1084, gabarito D: Annex 6 §4.2.3, p.3. Avanço: distância do ponto médio na direção do rumo original até mudança de aproamento de 90°.
- MAN-1085, gabarito E: Annex 6 §4.2.4, p.3. Diâmetro tático: distância do ponto médio até mudança de aproamento de 180°, medida perpendicularmente ao rumo original.
- MAN-1086, gabarito A: Annex 6 §4.2.6, pp.3–4. Sequência 10°/10° com aproximação estabilizada, primeira aplicação e inversão após desvio de 10°.

Enunciados, alternativas e justificativas reconstruídos para eliminar moldura genérica e testar definições/procedimentos específicos. IDs, gabaritos, módulos, taxonomia e estados copiados do canônico. Nenhuma ativação/desativação.

## Duplicidades
Issues anteriores registram clones lexicais para esses IDs. As novas redações separam mecanismo de estol, protocolo de curva, definição de avanço, definição de diâmetro tático e sequência 10°/10°. Não se declara unicidade semântica global do banco; revisão ampliada das famílias segue pendente.

## Implementação
Pack `data/question-restorations/manobrabilidade-fontes-stall-zigzag-1082-1086.json`; loader conecta em `auditedContentEdits.manobrabilidade`. Banco canônico, banco separado do Simulado PSCPP, dados de usuários/Neon, histórico, estados e quarentena não foram alterados.

## Testes e publicação
CI, auditorias, build, runtime, filtros e HTTP smoke pendentes no novo HEAD. Sem merge. Produção permanece READY apenas para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; Preview será acompanhado para o SHA do PR.
PRs #402/#406/#419/#420 e outros concorrentes no loader devem ser reconciliados antes de merge.

## Próximo lote
MAN-1087–1091; continuar somente Manobrabilidade.