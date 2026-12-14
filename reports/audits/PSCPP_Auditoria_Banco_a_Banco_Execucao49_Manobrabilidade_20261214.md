# PSCPP — Auditoria banco a banco — Execução 49 — Manobrabilidade
Data: 14/12/2026

## Reconciliação da versão
- Repositório: `noconvescomdavi/simulado-pscpp`
- Main/base: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob SHA-1 canônico: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Registros canônicos: 4.089; banco não editado.
- Serving: `lib/question-banks-source.js`
- Restaurações/overrides: `lib/question-restorations.js`
- Catálogo runtime: `data/study/bibliography.js`
- PR: [#422](https://github.com/noconvescomdavi/simulado-pscpp/pull/422)
- Branch: `audit/manobrabilidade-1634-1643`
- HEAD após o lote: `3d615d0f52a1bfeb58e3363c73c8dc193755bbf9`
- PR permanece OPEN, não merged, base `b3db0c3...`.

## Lote individual concluído — MAN-1659 a MAN-1663
Fonte primária consultada na Biblioteca: *Principles of Naval Architecture*, Volume II, Edward V. Lewis (ed.), Second Revision (third edition), first printing November 1988; arquivo `file_00000000ef94820e8f9ae0718efd9071`.

| ID | Gabarito antes/depois | Cotejo e localizador | Resultado |
|---|---|---|---|
| MAN-1659 | D → D | Chapter VI §2.5, pp.135–136 (PDF pp.144–145). A fonte separa dT axial e dQ no plano de rotação; integra T e Q. | Enunciado, alternativas e justificativa reconstruídos; empuxo separado de torque e potência. |
| MAN-1660 | E → E | Chapter VI §2.5, pp.135–136 (PDF pp.144–145). dQ é o momento no plano de rotação e sua integração produz Q. | Enunciado e distratores reconstruídos; torque separado de empuxo, velocidade, passo e potência. |
| MAN-1661 | A → A | Chapter VI §§6.1–6.2, pp.164–165 (PDF pp.173–174); §2.5, p.137, para passo de face. | Definição de passo geométrico como avanço teórico por revolução em meio não deformável; distinguido do avanço real e do escorregamento. |
| MAN-1662 | B → B | Chapter VI §§3.1–3.2, pp.143–145 (PDF pp.152–154). | Razão de avanço J = VA/(nD), com n em revoluções por segundo; distinguida de KT, KQ, P/D e fração de esteira. |
| MAN-1663 | C → C | Chapter VI §7.1, p.173 (PDF p.182); §7.6, pp.178–180 (PDF pp.187–189). | Cavitação vinculada à queda de pressão local até a pressão de vapor, ressalva de núcleos na água do mar e efeitos sobre empuxo, torque, eficiência, erosão, vibração e ruído. |

Todos os cinco IDs, gabaritos, módulo, topic_code, taxonomy, tracking e estados canônicos foram preservados. Nenhum gabarito foi alterado.

### Duplicidade entre consumidores
O relatório de conferência apontava MAN-1659 como espelhada em `pscpp::generated::man::1144` no banco separado Simulado PSCPP, com enunciado/alternativas idênticos e gabarito D. A questão do caderno foi reescrita; o banco separado não foi alterado. Não foi encontrada duplicidade interna entre os cinco registros do caderno.

## Correção do catálogo que serve as questões
O cotejo do corpo do PDF mostrou que alguns intervalos Chapter VI do catálogo não correspondiam aos números impressos efetivos. Foram alinhados:
- §2: 131–142 (antes 140–151);
- §6: 164–171 (antes 173–179);
- §7: 172–182 (antes 180–191).

Os intervalos §3 (143–145), §4 (145–153) e §10 (225–239) já estavam corrigidos na branch. As seções §1, §5, §8 e §9 não foram reavaliadas nesta rodada e não foram alteradas. A correção dos intervalos §2/§6/§7 está refletida em `data/study/bibliography.js`.

## Implementação
- Novo pack: `data/question-restorations/manobrabilidade-audit-lote-171.json`.
- Loader: `lib/question-restorations.js` importa o pack e inclui seus cinco registros em `auditedContentEdits.manobrabilidade`.
- Teste: `scripts/test-manobrabilidade-audit-lote-140.mjs` agora inclui os cinco IDs, exige gabaritos e alternativas preservados, verifica localizadores, correspondência de páginas do catálogo, serving e filtros.
- Commits do lote:
  - `2050b479f0a44ef987011fc458df724ec3124eb2` — pack inicial;
  - `503cf277631bf4ab0f6baa9cc7ea140d6a228346` — loader;
  - `926833d8f17aded07bfc1d5e92ba97c207b1cd15` — catálogo;
  - `bbad4b00d2355bc8da0a87086d984d0ce860ee23` — inclusão MAN-1662;
  - `3d615d0f52a1bfeb58e3363c73c8dc193755bbf9` — teste atualizado.

## Testes, baseline e deploy
No SHA `3d615d0f52a1bfeb58e3363c73c8dc193755bbf9`, os cinco workflows GitHub Actions foram iniciados e estavam `in_progress` no momento do checkpoint:
- PSCPP Integral Bank Audit — run 49247030368
- Full Question Bank Audit — run 49247030298
- Validate PIANC 121 CGE Quarantine — run 49247030435
- CI — run 49247030343
- Audit Main Question Banks — run 49247030426

Nenhum resultado foi presumido. A comparação de baseline do teste dedicado ainda depende do resultado dos workflows. O PR não foi integrado.

Produção permanece no SHA anterior da main `b3db0c3...`; as correções ainda não estão publicadas. Preview do SHA `3d615d0...` deve ser acompanhado até READY.

## Preservações
- Banco canônico não alterado.
- Banco separado do Simulado PSCPP não alterado.
- Histórico/dados de alunos e estados de atividade não alterados.
- Nenhuma questão em quarentena reativada.
- Neon não utilizado.

## Próximo lote
Continuar em Manobrabilidade: MAN-1664, MAN-1665, MAN-1667 e MAN-1668, após recolher os cinco workflows e confirmar o serving/filtros do lote 171. Não iniciar Navegação em Águas Restritas enquanto Manobrabilidade tiver itens pendentes.
