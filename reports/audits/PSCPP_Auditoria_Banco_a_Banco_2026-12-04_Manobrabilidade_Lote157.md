# PSCPP — Auditoria Manobrabilidade — Lote 157

Data: 04/12/2026  
PR: [#402](https://github.com/noconvescomdavi/simulado-pscpp/pull/402)  
Branch: `audit/manobrabilidade-lote-139-track-reach-20261203`  
Checkpoint: `275603f0bca4aa3bf7b1b13c73287c29cf548b42`

## MAN-1631 — correção individual comprovada

| Campo | Antes | Depois |
|---|---|---|
| ID | MAN-1631 | MAN-1631 (preservado) |
| Enunciado | Moldura genérica sobre “resposta inesperada” e movimento a ré | Pergunta delimitada à autoridade do leme durante backing em navio de um único hélice |
| Alternativas | Afirmavam genericamente alteração do escoamento em casco, propulsor e leme | Cinco opções contrastam sucção/discharge, seguimento a ré, esteira e efeito do leme |
| Gabarito | A | B |
| Justificativa | Invocava MSC.137(76), que não sustenta esse mecanismo | Explica que a sucção a ré é menos concentrada que a descarga, tem pouco efeito direto no leme e que o navio depende de sternway para gerar escoamento eficaz |
| Fonte | IMO MSC.137(76), Annex 6 §§1–6 (inadequada para a afirmação) | R. S. Crenshaw, Jr., *Naval Shiphandling*, Fourth Edition, 1975, Chapter 2, “Backing”, p. impressa 25 / PDF p.36 |
| Taxonomia | `msc137 / msc137::annex6` | `crenshaw-naval-shiphandling / crenshaw-naval-shiphandling::ch2` |

**Evidência primária:** PDF `Naval Shiphandling.pdf`, página PDF 36, texto “Backing”. Crenshaw especifica navio de um hélice; a corrente de sucção é muito menos concentrada que a descarga e pouco afeta o leme; a autoridade do leme depende quase inteiramente da velocidade do navio para ré. A passagem também informa que a esteira de seguimento relevante à marcha avante não está presente nesse caso. Fonte no Drive: [Naval Shiphandling.pdf](https://drive.google.com/file/d/1Zymbk_t99_IUAHNyoNrcCWCkBLwIX8Ok/view).

## MAN-1630 — histórico preservado, sem recontagem

Lote 156: substituiu assertivas que se sobrepunham a MAN-489 por cobrança dos limites de aceitação de turning ability da MSC.137(76), Annex 6 §5.3.1: advance ≤4,5 L e tactical diameter ≤5 L. ID e gabarito E preservados.

## Arquivos e commits

- Restauração MAN-1631: `data/question-restorations/manobrabilidade-fontes-lote-157.json`, commit `9acc715e110ae367ce98fdc40ae5fd9ba77f1ac8`.
- Loader: `lib/question-restorations.js`, commit `8b4240d9b432fe656f4cac0d77682b1888195e9d`.
- Checkpoint cumulativo: `reports/audits/PSCPP_Auditoria_Banco_a_Banco_2026-12-04_Manobrabilidade_Lote157.json`, commit `275603f0bca4aa3bf7b1b13c73287c29cf548b42`.

## Testes e publicação

- Audit Main Question Banks: SUCCESS, run 47299932233.
- Full Question Bank Audit: SUCCESS, run 47299932095.
- CI: run 47299932093, ainda IN_PROGRESS. No último readback, formatação/validação estrutural e matriz PSCPP concluídas; regressão de assertion stems em andamento; sem resultado de runtime/build/HTTP smoke ainda.
- Main baseline observado: run 47036549408 falhou no mesmo job “Complete assertion stems and shared component regression”. Isso demonstra falha no baseline disponível, mas a comparação detalhada do conteúdo do erro ainda precisa ser fechada antes de atribuir causalidade.
- Preview Vercel para SHA do checkpoint: deployment `dpl_6oetF6yzrQXHEagcoX5CnYwS4PTr`, QUEUED.
- Produção: READY em `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; ainda não contém lote 157.

## Pendências

1. Aguardar CI completo e inspecionar falhas, distinguindo regressões de baseline.
2. Aguardar preview READY; validar carregamento, filtros e HTTP smoke.
3. Revisar MAN-1642 individualmente.
4. Não integrar PR #402 enquanto os gates estiverem incompletos.
5. Continuar exclusivamente Manobrabilidade; não iniciar NAR antes de concluir esse banco.

O banco canônico de Manobrabilidade (4.089 registros, blob `7d91a960b5901e1595e723d0382ddd3693616a62`) não foi modificado. Nenhum dado de usuário, histórico, estado de atividade ou banco separado do Simulado PSCPP foi alterado. Nenhuma questão em quarentena foi reativada.
