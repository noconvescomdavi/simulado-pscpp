# PSCPP_Auditoria_Banco_a_Banco — execução 48
Data: 2026-12-26
Banco ativo: Manobrabilidade
Repo: noconvescomdavi/simulado-pscpp

## Reconciliação
Main confirmada por busca de commits: ed166b3cab90597c527b286c8fe526d873f1260d.
Banco canônico data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
Branch audit/manobrabilidade-1741-1743-fontes-20261224.
HEAD anterior: 0d6be5e9ecee959d189b0ec98a08c1789b956d5d.
Commit desta execução: 3f23f416efe99105e282d59ab18b55ce96dbfa8a.

## Checkpoint anterior / PRs
Busca e listagem da Biblioteca não localizaram arquivo com prefixo PSCPP_Auditoria_Banco_a_Banco; /PSCPP_Auditoria/Checkpoints contém checkpoints antigos de outra série. Issues antigas do GitHub (incluindo #418, execução 27) não substituem checkpoint atual. PR #432 identificado nos logs da Action, branch e merge ref; busca textual atual não retornou metadados completos do PR.

## MAN-1759
Override já existente: data/question-restorations/manobrabilidade-auditoria-man1759.json.
Gabarito servido D. Fonte declarada: Larsson & Raven, Ship Resistance and Flow (2010), Chapter 5, §5.5, p.31 impressa / PDF Biblioteca p.50, Eq. 5.31.
A execução anterior registrou leitura direta do PDF e cotejo com bibliografia DPC. Nesta execução foi relido o JSON do override e teste; a página primária não foi relida.
Catálogo: data/study/bibliography.js, blob e5ab2901f77987859aa4148b8b08189a508e7472; inspeção focal do registro bibliográfico ainda pendente.

## Defeito e correção de teste
Action dedicada do SHA 0d6be5e falhou na linha 216: assert procurava “pressão hidrostática e hidrodinâmica”, mas a explicação real usa “parcelas hidrostática e hidrodinâmica”. Correção exclusiva da asserção em scripts/test-manobrabilidade-1741-1743.mjs; nenhuma alteração em questão, opções, gabarito, justificativa, fonte ou ID.
Commit: 3f23f416efe99105e282d59ab18b55ce96dbfa8a.

## Checks do SHA 0d6be5e
- Manobrabilidade dedicada: FAILURE por asserção literal acima; build skipped.
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- CI: FAILURE em test-notebook-complete-stems.mjs, hash de opções ANV-0006 divergente (6851ac... vs 14b37b...); fora do escopo Manobrabilidade, comparar com main antes de classificar baseline.
- PSCPP Integral Bank Audit: FAILURE, causa ainda não isolada.
Preview Vercel SHA 0d6be5e: READY, dpl_HGHbkSJy4USkJFR4sRs9AJ3x8MqB. READY não equivale a aprovação técnica.
Production: READY somente para main ed166b3..., dpl_D8raSBukkJzgsTe3TZXR3vEHoixc; sem correções da branch.
Novo SHA 3f23f416 requer Actions e Preview novos.

## Estado cumulativo
MAN-1754: override B cotejado com IMO A.601(15) §§3.1–3.3.
MAN-1775: taxonomia alinhada ao capítulo.
MAN-1776: override cotejado com Lewis II §10.7, p.233.
MAN-1759: override D com Larsson §5.5/Eq.5.31; nesta execução, correção de teste apenas.
MAN-1744: inspeção visual pendente.
MAN-1770: possível duplicidade ainda requer cotejo individual.
Família de eficiência propulsiva e PRs concorrentes pendentes; saldo integral não recalculado.

## Próximo lote
1. Confirmar Actions/Preview do SHA 3f23f416.
2. Inspecionar MAN-1744 visualmente.
3. Revisar MAN-1770 e PRs concorrentes.
4. Conferir entrada larsson-resistance no catálogo.
5. Manter Manobrabilidade como único banco ativo.

Nenhum merge, alteração na main, Neon, dados de usuários, histórico, atividade, quarentena ou banco separado do Simulado PSCPP. Não há homologação integral do banco.
