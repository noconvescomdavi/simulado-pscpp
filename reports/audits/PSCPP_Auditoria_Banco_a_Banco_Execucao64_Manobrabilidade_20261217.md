# PSCPP_Auditoria_Banco_a_Banco — execução 64 — Manobrabilidade
Data: 17/12/2026

## Reconciliação
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Serving: `lib/question-banks-source.js`; restaurações: `lib/question-restorations.js`; filtros: `lib/question-filters.js`; extensões de caderno incluem `data/question-extensions/pscpp-caderno-bloco-003.json`.
- PR #422 aberto, branch `audit/manobrabilidade-1634-1643`; base main; 350 commits à frente, 0 atrás no SHA `9d0f89a9ab7c5e6769d03cf991604e3dcabd80db`.
- Nenhuma alteração ao banco canônico, banco separado do Simulado PSCPP, histórico de alunos ou estados de atividade.

## Revisão e diagnóstico deste ciclo
### MAN-1691
O pack individual 185 permanece no branch, com ID e gabarito A, taxonomia e localizador Lewis PNA III, Chapter IX §13.3, páginas impressas 282–283 / PDF 291–292. O cotejo primário é herdado do checkpoint anterior; não foi refeito nesta rodada. Não declarar nova homologação.

### Correções comprovadas em testes
1. No teste cumulativo do lote 184, a assertion esperava a expressão plural `controles manuais ou automáticos`, enquanto o texto aprovado no pack contém `controle manual ou automático`. Ajustada a regex para a formulação efetiva, sem mudar conteúdo ou estado.
2. No teste do lote 140, um ramo condicional esperava indevidamente proveniência `PSCPP-MAN-185` para os registros MAN-1689/1690, embora ambos pertençam ao lote 181. Corrigida a assertion para esperar `PSCPP-MAN-181`. MAN-1691 permanece coberta pela ficha individual 185 em sua validação própria.

Commits:
- `a50c10169a1e28168ac128cf6b81fc3910dfd773` — assertion textual MAN-1691.
- `9d0f89a9ab7c5e6769d03cf991604e3dcabd80db` — proveniência dos registros MAN-1689/1690.

## Falhas ainda abertas
- CI anterior: `MAN-B003-13` não chega ao runtime (assertion recebeu `undefined`). A questão está em `pscpp-caderno-bloco-003.json`, com formato fill e restauração de enunciado em `notebook-complete-stems.json`. A etapa de exclusão não foi isolada e a fonte primária Bertram não foi recuperada nesta rodada. Não reativar nem alterar a questão para contornar o teste.
- A execução mais recente do lote 184 (SHA anterior `4eabd455...`) falhou porque o teste exigia plural, não por defeito técnico confirmado na questão.
- Integral Audit falhou porque o teste do lote 140 esperava proveniência 185 para MAN-1689/1690; o runtime retornou 181, compatível com o lote correto. A correção está commitada, mas sem nova execução.
- Outros lotes 171, 172, 174–176, 180–182 têm falhas históricas ainda não individualizadas nesta rodada.

## Testes e deploy
- Para o novo SHA `9d0f89a...`, ainda não há workflow run retornado para evento push.
- Status combinado do GitHub: Vercel `pending`, Preview: https://vercel.com/estibordo/estibordo-pscpp/2GB43CmtcmWq1GcAzdwd5r2E6y6N
- Produção: última main conhecida `b3db0c3...`; nenhuma correção do PR publicada.
- Sem merge.

## Biblioteca
Busca pelo prefixo exato `PSCPP_Auditoria_Banco_a_Banco` na Biblioteca retornou zero resultados. Registra-se este relatório no repositório/PR como checkpoint alternativo; não afirmar que foi salvo na Biblioteca.

## Próximo lote
1. Aguardar workflows e Preview para SHA atual; conferir CI, lote 184 e Integral Audit.
2. Investigar cadeia de MAN-B003-13 sem alterar atividade/quarentena; recuperar Bertram e cotejar definição de effective wake.
3. Corrigir somente falhas adicionais comprovadas e continuar revisão individual de Manobrabilidade.
4. Reconciliar PRs concorrentes #404, #411, #417, #419, #420 e #421 antes de merge.
5. Não iniciar Navegação em Águas Restritas enquanto Manobrabilidade tiver pendências.
