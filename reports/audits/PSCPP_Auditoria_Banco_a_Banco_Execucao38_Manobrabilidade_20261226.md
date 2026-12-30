# PSCPP_Auditoria_Banco_a_Banco — execução 38
Data: 2026-12-26
Banco em processamento: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação da versão
- main: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json.
- Blob SHA confirmado: 7d91a960b5901e1595e723d0382ddd3693616a62.
- Contagem declarada: 4.089 registros.
- PR #432: OPEN, DRAFT, mergeable; head d6a3c88e75c36e488b4567c39bad04d0db05ef40.
- Serving identificado: lib/question-restorations.js; catálogo data/study/bibliography.js; overrides em data/question-restorations/; teste scripts/test-manobrabilidade-1741-1743.mjs; workflow .github/workflows/manobrabilidade-1741-1743.yml.

## Progresso técnico
- Última questão individual registrada como corrigida: MAN-1771. Gabarito A preservado; override ligado ao serving no PR #432.
- Nenhuma nova correção de questão aplicada nesta execução.
- Próximo ID sequencial observado na main: MAN-1772.
- MAN-1772 lida diretamente da main, mas NÃO homologada. Enunciado tem preâmbulo repetitivo sobre “discussão de segurança antes de uma manobra em baixa velocidade”; alternativas usam construções artificiais; fonte genérica aponta seis seções distintas do PNA Volume II. A cópia primária autorizada com localizador exato não foi localizada na Biblioteca nesta execução. Não alterar o item sem cotejo primário.
- Plano de estudos recuperado na Biblioteca lista PNA Volume II, Chapter VI §10 (Other propulsion devices) como PENDENTE, não como fonte consultada. Não afirmar confirmação da fonte de MAN-1772.
- MAN-1741–1771 permanecem documentadas no histórico do PR #432; não recontadas como novas correções.

## GitHub Actions
- Gate dedicado SHA d6a3c88e75c36e488b4567c39bad04d0db05ef40: run 51942386324, Manobrabilidade MAN-1741–1771, SUCCESS.
- Full Question Bank Audit: run 51942386427, SUCCESS.
- Audit Main Question Banks: run 51942386303, SUCCESS.
- CI: run 51942386309, FAILURE. Job validate; etapa Complete assertion stems and shared component regression falhou. A falha ANV-0006 foi previamente reproduzida na main; esta execução não demonstrou que seja causada pelo PR.
- PSCPP Integral Bank Audit: run 51942386267, FAILURE. Falhas de taxonomia de Arte Naval continuam relatadas; não houve comparação completa suficiente para atribuí-las ou descartá-las como regressão.
- Gate dedicado passou; isso não equivale à aprovação técnica integral de todas as questões.

## Vercel
- Preview SHA d6a3c88e75c36e488b4567c39bad04d0db05ef40: dpl_4HAVwqAnuoN5bH65cog2NwJ7AMwT, READY.
- Production: dpl_D8raSBukkJzgsTe3TZXR3vEHoixc, READY, target production, SHA ed166b3cab90597c527b286c8fe526d873f1260d (main).
- Preview READY não significa publicação. Correções do PR #432 ainda não estão na Production. Não houve merge nem promoção.

## PRs concorrentes
PRs abertos encontrados: #432, #431, #430, #429, #428, #427, #426, #425, #424, #423, #422, #421, #420, #419, #417, #415, #414, #413, #412, #411, #410, #408, #407, #406, #404, #402, #399. Reconciliar por IDs/paths antes de integrar #432; não presumir conflito apenas por estarem abertos.

## Biblioteca e dependências
- Busca na Biblioteca por PSCPP_Auditoria_Banco_a_Banco e execução 37 retornou zero resultados.
- Este checkpoint foi criado para upload; ainda não afirmar que está salvo na Biblioteca até confirmação do upload.
- Banco canônico, dados de aluno, histórico, atividade/quarentena, banco separado do Simulado PSCPP e Neon não foram alterados.

## Próximo lote
Continuar exclusivamente Manobrabilidade:
1. Obter PNA Volume II primário autorizado e cotejar MAN-1772 (seção, página, proposição, gabarito e unicidade).
2. Resolver MAN-1759 com cópia primária autorizada de Larsson & Raven §5.5, Eq. 5.31.
3. Inspecionar visualmente MAN-1744.
4. Analisar sobreposição semântica de MAN-1754.
5. Reconciliar PRs concorrentes e distinguir falhas preexistentes de regressões.
6. Considerar merge somente após revisão dos gates obrigatórios e proteções.

Status: Manobrabilidade ABERTA. Nenhum outro banco iniciado.
