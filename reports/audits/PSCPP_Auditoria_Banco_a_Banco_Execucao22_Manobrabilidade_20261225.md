# PSCPP_Auditoria_Banco_a_Banco — execução 22 — Manobrabilidade — MAN-1762

Data: 2026-12-25

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main: ed166b3cab90597c527b286c8fe526d873f1260d
- Banco canônico data/questions/manobrabilidade.json: blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo data/study/bibliography.js: larsson-resistance e Chapter 3 já cadastrados; sem alteração.
- PR #432, branch audit/manobrabilidade-1741-1743-fontes-20261224; base HEAD 4503dd1748407f5f03c795294eee158c34260a60.

## MAN-1762
Fonte primária: Larsson & Raven, Ship Resistance and Flow (2010), PDF original da Biblioteca, pp.28–29 (impressas 11–12). §3.2 Eq. (3.11): Rn=UL/ν; §3.3.1: igualdade de Reynolds necessária para similaridade viscosa; §3.3.2: Reynolds e Froude não são simultaneamente satisfeitos em modelo menor no mesmo fluido apenas ajustando velocidade.
Defeitos: assertivas I/III duplicadas; II/IV repetem alegação falsa de potência no eixo; localizador amplo Chapters 1–8.
Correção preparada: I e III verdadeiras; II e IV falsas; gabarito B preservado; cinco alternativas distintas. ID preservado.

## Estado da implementação
Override MAN-1762, conexão ao loader, teste individual e workflow foram preparados na branch do PR #432. Testes runtime/build após o commit ainda pendentes. Banco canônico e catálogo não alterados. Nenhum dado de aluno/estado de atividade modificado.

## CI e produção
No HEAD anterior 4503dd17: gate MAN-1741–1761 SUCCESS; Audit Main SUCCESS; Full Audit SUCCESS; CI FAILURE (ANV-0006 preexistente); Integral Bank Audit FAILURE (Arte Naval AN-C10 vs ANV e question_type/provenance ausentes). Preview 4503dd17 READY. Production continua em ed166b3cab90597c527b286c8fe526d873f1260d. Sem merge/publicação.

## Próximo lote
Executar Actions e build do novo HEAD; validar serving e filtros; permanecer em Manobrabilidade. Não iniciar NAR.
