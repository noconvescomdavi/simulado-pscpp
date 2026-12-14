# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Lote 173

Data: 14/12/2026
Base: main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
Banco canônico: `data/questions/manobrabilidade.json`
Blob SHA-1: `7d91a960b5901e1595e723d0382ddd3693616a62` — 4.089 registros.
Serving: `lib/question-banks-source.js`; restaurações: `lib/question-restorations.js`; filtros: `lib/question-filters.js`; catálogo runtime gerado no build a partir de `data/study/bibliography.js`.

## Fonte primária consultada
Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision, 1989; PDF da Biblioteca `file_00000000cc94820e96e089a66666040b`, Library ID `libfile_a1e618858e888191ad2c56aa36d4ad01`.
- PDF p.300 / página impressa 291: Chapter IX §14.1, geometria de superfícies de controle, vão, corda, área de perfil, circulação e força.
- PDF p.301 / página impressa 292: Fig. 122, decomposição da força resultante, componente transversal e equações (121a–c) para força/momento do leme.
- PDF p.302 / página impressa 293: continuação dos coeficientes e §14.2; definição de estol na curva sustentação × ângulo de ataque e progressão da separação.
- PDF pp.307–308 / páginas impressas 298–299: §14.4, efeito da razão de aspecto finita; escoamento transversal na raiz/ponta aumenta quando o vão diminui e reduz sustentação para o mesmo ângulo de ataque.

## Revisão e correções individuais

| ID | Gabarito | Defeito do registro canônico | Correção implementada no pack 173 | Fonte/localizador |
|---|---:|---|---|---|
| MAN-1669 | D | Enunciado artificial repetitivo; opções caricaturais; explicação genérica; fonte apontava muitas seções sem localizar a física da força de controle. | Pergunta direta sobre mecanismo de força no leme; alternativas A–E distinguem hidrostática, força longitudinal, condição de hélice, circulação/pressão e atrito isolado. Justificativa explica cada distrator. | PNA III §14.1, pp. impressas 291–292 / PDF pp.300–301. |
| MAN-1670 | E | Confusão potencial entre momento de guinada do navio e torque na madre; fonte ampla; distratores sem plausibilidade. | Enunciado define origem de referência; alternativa E explicita componente transversal × braço longitudinal até o centro de pressão; justificativa distingue torque da madre e momento de guinada. | PNA III §14.1, eqs. (121a–c), pp.292–293 / PDF pp.301–302. |
| MAN-1671 | A | A opção correta era vaga; distrator atribuía a definição de razão de aspecto à profundidade da água; explicação não tratava do escoamento transversal. | Enunciado e alternativa A explicitam efeito de aspecto finito: crossflow na raiz/ponta cresce com menor razão de aspecto e reduz sustentação a igual ângulo de ataque. Distratores e justificativa reconstruídos. | PNA III §§14.1 e 14.4, pp.291 e 298–299 / PDF pp.300 e 307–308. |
| MAN-1672 | B | “Ângulo de leme” podia ser confundido com ângulo de ataque efetivo; enunciado repetitivo e justificativa genérica. | Enunciado delimita ângulo de ataque efetivo; opção B descreve progressão da separação, redução da inclinação da curva e estol; justificativa ressalta que deflexão geométrica não é sinônimo de ângulo de ataque. | PNA III §14.2, p.293 / PDF p.302. |

## Preservações
- IDs e gabaritos D/E/A/B preservados.
- `topic_id`, `tracking.topic.id`, módulo, `topic_code`, dificuldade, estilo e estado de atividade/quarentena preservados.
- `chapter_id` permanece `pna-v3::ch9-s14`; `source.locator` e `tracking.section` usam o mesmo localizador específico.
- Banco canônico não editado; patch somente por override/restoration.
- Banco separado do Simulado PSCPP, histórico/dados dos alunos e Neon não alterados.

## Implementação
- `data/question-restorations/manobrabilidade-audit-lote-173.json`
- `lib/question-restorations.js`: pack 173 adicionado após o pack 172.
- `scripts/test-manobrabilidade-audit-lote-140.mjs`: inclui IDs, páginas, chave, taxonomia, filtros, unicidade de alternativas, serving e preservação de atividade.
- `.github/workflows/manobrabilidade-audit-lote-173.yml`: teste cumulativo e build.

## Estado
Correção proposta em PR #422, branch `audit/manobrabilidade-1634-1643`. Não há aprovação técnica integral até que Actions, Preview e comparação com a main terminem. Não fazer merge enquanto os gates globais permanecerem falhos.
