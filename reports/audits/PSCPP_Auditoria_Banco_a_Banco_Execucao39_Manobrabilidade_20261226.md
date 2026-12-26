# PSCPP_Auditoria_Banco_a_Banco — execução 39
Data: 2026-12-26
Banco: Manobrabilidade

## Reconciliação
- Main consultada: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`.
- Blob SHA: `7d91a960b5901e1595e723d0382ddd3693616a62`.
- PR #432, branch `audit/manobrabilidade-1741-1743-fontes-20261224`, OPEN/DRAFT, mergeable, não merged.
- HEAD desta execução: `5d26a7c72886a5eb3b5e22721b78f9b42e766f66`.
- Serving: `lib/question-restorations.js`, `lib/question-banks-source.js`; filtros em `lib/question-filters.js`; catálogo em `data/study/bibliography.js`.

## MAN-1772 — revisão individual e correção
- Canônico: MAN-1772, gabarito B, módulo 2, topic_code 2.16, Propulsor de passo controlável.
- Defeitos: preâmbulo artificial repetido sobre segurança antes de manobra; alternativas contaminadas pelo mesmo texto; fonte genérica apontando seis seções sem localizador individual.
- Fonte primária: Lewis (ed.), *Principles of Naval Architecture*, Volume II: Resistance, Propulsion and Vibration, SNAME, Second Revision/third edition, primeira impressão novembro de 1988. Chapter VI §10.6 “Controllable-Pitch Propellers”, páginas impressas 230–231. A fonte descreve pás montadas separadamente no cubo e mecanismo interno que permite mudar e inverter o passo enquanto o propulsor gira; a inversão do passo produz empuxo a ré sem inverter o sentido do motor.
- Exemplar digital do texto primário consultado em host terceiro: https://www.academia.edu/40316946/Principles_of_Naval_Architecture_Second_Revision_Volume_II_Resistance_Propulsion_and_Vibration_EV_Lewis_1988 (linhas extraídas 858–867). O conteúdo é da obra primária, mas não foi localizada nesta execução uma cópia autorizada no Drive/Biblioteca; manter essa limitação de procedência do arquivo explícita.
- MAN-112 já testa a definição geral de CPP; MAN-1772 diferencia o mecanismo de reversão de passo durante rotação, evitando repetição literal/semântica.
- Correção: enunciado direto; cinco alternativas distintas; B preservado; justificativa explica reversão do empuxo pelo passo, não pela rotação do eixo. ID, módulo, topic_code, taxonomia e histórico preservados.
- Override: `data/question-restorations/manobrabilidade-auditoria-man1772.json`.
- Loader: import e inclusão em `auditedContentEdits.manobrabilidade`.
- Teste: MAN-1772 adicionada ao pack, expected e allPackQuestions; asserções de gabarito, cinco alternativas únicas, localizador, taxonomia e distinção de MAN-112.

## Catálogo
- `data/study/bibliography.js` registrava `pna-v2::ch6-s10` em pp.234–248.
- Sumário da edição de 1988 situa Section 10 na p.225 e Section 11 na p.240; §10.6 está nas pp.230–231.
- Intervalo corrigido para pp.225–239; MAN-1772 usa o localizador específico §10.6, pp.230–231.

## Commits
- `771f1bdba81d4e39f8a24ca1150eb48660615e46` — override.
- `d85123a9e0dd62b0e32597bbee11ad854aaab8f0` — loader.
- `9f23354725a86be162c3cd9ce9c04817ff69362d` — teste.
- `17a9a935c3c88e52ff1bbf735fdfaecbe556319d` — workflow PR/push.
- `5d26a7c72886a5eb3b5e22721b78f9b42e766f66` — catálogo.

## Testes e deploy
- Cinco workflows no SHA `5d26a7c72886a5eb3b5e22721b78f9b42e766f66`: CI, PSCPP Integral Bank Audit, Audit Main Question Banks, Manobrabilidade MAN-1741–1772 e Full Question Bank Audit. Todos estavam IN_PROGRESS na consulta; nenhum resultado final declarado.
- Preview Vercel para o SHA foi consultado; status final a confirmar.
- Production não foi demonstrada no SHA atual nem em descendente que contenha MAN-1772. Sem merge/promoção.
- PR #432 continua OPEN/DRAFT; main continua `ed166b3...`.

## Pendências e próximo lote
- Correção nova nesta execução: MAN-1772 (1 ID). MAN-1741–1771 permanecem nos checkpoints anteriores, sem recontagem.
- Pendentes: MAN-1759 confirmação em cópia autorizada; inspeção visual MAN-1744; sobreposição semântica MAN-1754; reconciliação de PRs concorrentes; baseline das falhas globais CI/Integral Audit.
- Próximo lote: MAN-1773 após conclusão dos gates e conferência do Preview. Não iniciar NAR antes de concluir e publicar Manobrabilidade.
- Nenhum dado de aluno, histórico, atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado.
