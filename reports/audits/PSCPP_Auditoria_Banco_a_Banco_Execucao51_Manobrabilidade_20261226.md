# PSCPP_Auditoria_Banco_a_Banco — execução 51
Data: 2026-12-26
Banco ativo: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação
- Main/base PR #432: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 questões.
- PR #432: OPEN/DRAFT; base SHA acima; HEAD ao fim da implementação de conteúdo/testes/workflow: `f04dd421715215192f1d03f9f7cfca2497d700ce`.
- Biblioteca: busca dirigida por `PSCPP_Auditoria_Banco_a_Banco` não encontrou checkpoint anterior; listagem de `/PSCPP_Auditoria/Checkpoints` não encontrou nomes com esse prefixo. Checkpoints anteriores de execução 17–50 estão versionados em `reports/audits/` no PR/GitHub.
- Main e banco canônico foram lidos diretamente; o JSON raiz contém `questions` (4.089 registros).
- Serving: `lib/question-restorations.js`; catálogo: `data/study/bibliography.js`; pack editorial existente para MAN-1770 em `data/question-restorations/manobrabilidade-auditoria-man1770.json`. O novo pack está conectado ao mapa `auditedContentEdits.manobrabilidade`; o banco canônico não foi alterado.

## Lote individual concluído — MAN-1014, MAN-1068, MAN-1122
Fonte primária consultada na Biblioteca: Lewis, E. V. (ed.), *Principles of Naval Architecture*, Volume II, Second Revision, 1988, Chapter VI, §3.1–§3.2, impressas pp.144–145, PDF da Biblioteca pp.153–154.
- PDF consultado: `Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf`.
- Página PDF 153 (impressa 144): definições dos coeficientes de propulsor e introdução ao parâmetro J.
- Página PDF 154 (impressa 145): definição explícita `J = VA/(nD)), Figura 16 com curvas típicas de empuxo, torque e eficiência em água aberta, texto §3.2. A figura identifica máximo de eficiência próximo de J≈0,85 para o propulsor particular representado; não é valor universal.
- A seção §4.1 no mesmo PDF distingue a velocidade do navio V da velocidade de avanço VA atrás do casco, por causa da esteira.

### MAN-1014
- Canônico: stem genérico “qual alternativa expressa a relação física pertinente?”, com cenário de prova de mar, e cinco distratores genéricos. Gabarito D.
- Defeito confirmado: template editorial artificial repetido e teste sem discriminação entre velocidade do navio, velocidade sobre o fundo e velocidade de avanço do propulsor.
- Override: pergunta conceitual para identificar VA como velocidade de escoamento incidente relativa à água; gabarito C. Alternativas distinguem velocidade sobre o fundo, velocidade periférica, V e velocidade induzida a jusante.
- Evidência: Lewis Vol. II, Ch.VI §3 e §4.1, pp.144–145; PDF pp.153–154.
- Unicidade: C é a única que identifica VA conforme a definição; as demais representam grandezas diferentes.

### MAN-1068
- Canônico: mesmo template genérico, cenário de planejamento de manobra portuária; gabarito C.
- Defeito confirmado: repetição de template e distratores não discriminantes.
- Override: aplicação numérica VA=7,2 m/s, n=4,0 rev/s, D=1,5 m; J=7,2/(4×1,5)=1,20; gabarito B.
- Evidência: definição J=VA/(nD), Lewis Vol. II, Ch.VI §3, p.145/PDF p.154.
- Unicidade: B é a única substituição correta; demais alternativas omitem ou invertem fatores.

### MAN-1122
- Canônico: mesmo template genérico, cenário de avaliação após alteração de velocidade; gabarito B.
- Defeito confirmado: repetição de template e ausência de interpretação da curva fonte.
- Override: leitura da Figura 16; máximo de eficiência em J aproximadamente 0,85 para o propulsor específico ilustrado; gabarito C.
- Evidência: Lewis Vol. II, Ch.VI §3.2, p.145/PDF p.154.
- Unicidade: C preserva a ressalva da fonte; demais alternativas generalizam indevidamente, confundem empuxo nulo, rotação ou eficiência atrás do casco.

## Implementação
- Novo pack: `data/question-restorations/manobrabilidade-auditoria-razao-avanco-1014-1068-1122.json`.
- Loader: `lib/question-restorations.js` importa o pack e o inclui no mapa de correções editoriais.
- Teste: `scripts/test-manobrabilidade-1741-1743.mjs` valida os três IDs, gabaritos, cinco alternativas distintas, localizador, taxonomia, filtros por obra/capítulo/termo e diferenciação dos enunciados.
- Workflow: `.github/workflows/manobrabilidade-1741-1743.yml` inclui o pack nos filtros de pull_request e push.
- Commits desta rodada: pack `a927562335b458a7ddb04be282c6f44bb46f0d62`; loader `b1dd145724f7b709609ded70673e84a8322b3c1f`; teste final `eaad9bb2e44bc94f6ce4423b8f3e34d7f24248ab`; workflow `f04dd421715215192f1d03f9f7cfca2497d700ce`.
- Nenhum gabarito, ID, histórico, estado active/status/validation/quarantine, registro de aluno, Neon ou banco separado do Simulado PSCPP foi alterado.

## Testes, PR e deploy
- Teste automatizado atualizado, ainda aguardando execução no HEAD final na última consulta.
- PR #432 permanece OPEN/DRAFT; 237 commits, 70 arquivos; sem review formal submetida e sem threads inline.
- Não foi feito merge; PR Draft, gates do HEAD final ainda não confirmados.
- GitHub Actions para SHA final ainda não retornou run na consulta pull_request; consultar push/novo workflow run.
- Vercel Preview para SHA final `f04dd421715215192f1d03f9f7cfca2497d700ce`: QUEUED, deployment `dpl_6k4R8EsMdrPLgNP7A1TmuBYR17i4`.
- Production READY somente para SHA main `ed166b3cab90597c527b286c8fe526d873f1260d`; as correções desta rodada não estão publicadas.

## Saldo da família Razão de avanço
- A execução 50 identificou 49 registros no tópico, 47 com template genérico e 46 IDs restantes após considerar MAN-1770 como já corrigida.
- Nesta execução foram corrigidos individualmente MAN-1014, MAN-1068 e MAN-1122.
- Saldo provisório: 43 IDs genéricos restantes, sujeito a reconciliação por hash e overrides na próxima rodada; não declarar a família concluída.
- Próximo lote: MAN-1176, MAN-1230, MAN-1284. Não avançar para NAR antes de concluir Manobrabilidade.

## Limitações explícitas
- Nenhuma cópia nova da fonte foi materializada; consulta feita diretamente no PDF já existente na Biblioteca e inspeção das páginas 153–154.
- Não houve integração à main nem publicação em Production.
- Upload de checkpoint na Biblioteca deve ser tentado; o diretório consultado não contém checkpoints com o prefixo solicitado.
