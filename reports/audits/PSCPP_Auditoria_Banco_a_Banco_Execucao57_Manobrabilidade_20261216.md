# PSCPP_Auditoria_Banco_a_Banco — execução 57 — Manobrabilidade
Data: 2026-12-16 (BRT)

## Reconciliação da versão vigente
- Repositório: `noconvescomdavi/simulado-pscpp`
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob SHA-1: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Registros: 4.089
- Branch de auditoria: `audit/manobrabilidade-1634-1643`
- HEAD no fechamento documental: `b69d52fb52a819c6d68f659761a1cf28d76c80ec`
- PR #422: OPEN, mergeable=true, não merged.

## Serving e catálogo efetivamente usados
- `lib/question-banks-source.js` importa o banco canônico e aplica `applyQuestionRestorations("manobrabilidade", manobrabilidade)`.
- `lib/question-restorations.js` importa os packs 181, 182, 183 e 184 e monta o mapa de substituições por ID.
- `collectActiveQuestionBanks()` aplica restauração editorial, normalização, política de qualidade e filtro de questões ativas antes de expor o banco.
- `lib/question-filters.js` constrói facetas a partir das questões servidas.
- `data/study/bibliography.js` contém o catálogo de capítulos/páginas.
- Banco canônico não editado; banco separado do Simulado PSCPP não editado.

## Lote individual concluído em conteúdo — MAN-1693
- Fonte primária lida diretamente: Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision / terceira edição, primeira impressão novembro de 1989.
- Chapter IX, §13.3 — *Effects of Narrow Channels*, páginas impressas 282–283, PDF 291–292.
- O texto da fonte afirma que a restrição adicional de largura, quando somada à água rasa, altera as derivadas hidrodinâmicas ainda mais severamente do que a água rasa com largura irrestrita.
- A mesma seção explica que o navio simétrico, alinhado e centrado em canal simétrico não sofre força lateral nem momento de guinada; fora do eixo, o escoamento assimétrico pode atraí-lo para a margem próxima e produzir momento de guinada.
- MAN-1693: enunciado, alternativas e justificativa reconstruídos para testar especificamente a comparação entre canal estreito e água rasa de largura irrestrita. Gabarito C e ID preservados.
- O registro foi implementado como restauração, não no JSON canônico: `data/question-restorations/manobrabilidade-audit-lote-184.json`.
- O teste dedicado compara `questionQualityState` do original e da restauração e exige que a restauração não altere o estado de atividade/quarentena; também verifica serving, gabarito, taxonomia, localizador e facetas.
- Limite: o texto foi lido; Figuras 105–106 e a convenção gráfica de sinais não foram inspecionadas visualmente. A questão proposta usa somente a afirmação textual comparativa da §13.3.

### Redundância direcionada
A busca direcionada identificou formulações genéricas equivalentes sobre confinamento em MAN-500, MAN-502, MAN-552, MAN-554, MAN-556, MAN-767, MAN-820, MAN-870, MAN-978, MAN-1045, MAN-1099, MAN-1153, MAN-1207 e MAN-1261. A nova proposição foi estreitada para a diferença entre canal de largura restrita e água rasa de largura irrestrita. Esta busca não é certificação de deduplicação semântica exaustiva do banco.

## MAN-1694 — revisão parcial, pendente
- Lewis III, §13.5, página impressa 290 / PDF 299 foi lido.
- A fonte define squat como movimento resultante do afundamento vertical do centro de gravidade e da rotação de trim; registra que o trim pode ser negativo em baixa velocidade em água rasa.
- A fonte também afirma que folga sob a quilha suficiente é requisito crucial e que a Fig. 120 apresenta velocidades limitantes em canais em função do squat.
- Pendente: inspeção visual da Fig. 120 e comparação semântica mais ampla antes de reconstruir MAN-1694. MAN-1690 já trata do sinal do trim; não duplicar esse objetivo.

## Estado dos outros IDs
- MAN-1689/1690: pack 181; fora do lote novo.
- MAN-1691/1692: pack 182; restaurações presentes. A preservação da quarentena/estado de qualidade continua condicionada aos testes de runtime; não foi forçada ativação.
- MAN-1695/1696: pendentes; dependem de cotejo individual com IMO MSC.1/Circ.1228.
- MAN-1664/1665: ainda pendentes no relatório da execução 56; manter na fila de Manobrabilidade e rastrear os oito IDs das famílias CPP/interação casco-propulsor no serving real.

## Arquivos e hashes da execução 57
- Pack 184 blob: `09ffde7e6e788ae00e58d5b0019119d743d95516`
- Teste 184 blob: `ddf3fbfaf95c7fe1dff4cf6d78d65e4f1e36512f`
- Workflow 184 blob: `1e4e8a78b9b0d179437cc9c35331f4c10a6c64c3`
- Loader `lib/question-restorations.js` blob após alteração: `7e7d8bb0d4894d5e4795924dd0f883e784c38920`

Commits:
- Pack: `29889fbd0daa2dc1f5f2f75f049b79f6e1dc70e4`
- Loader: `42c0e7f01fba8c4c82f2c24491ca6f9e1ecb0f1f`
- Teste: `e299b560b51b79af7d8fe44f1b6c459b2522fe84`
- Workflow e HEAD: `b69d52fb52a819c6d68f659761a1cf28d76c80ec`

## Testes, PRs e deploy
- Workflow específico `Manobrabilidade Audit Lote 184`, run 1 / ID `49933633805`: IN_PROGRESS no último polling; ainda sem conclusão.
- CI run 3396 e PSCPP Integral Bank Audit run 1358: IN_PROGRESS no último polling.
- Lotes 171, 172, 174, 175, 176, 180, 181, 182, 183 e auditorias gerais: em fila/em execução no último polling; não declarar aprovação.
- PR #422: OPEN, mergeable=true, não merged.
- PRs de auditoria concorrentes continuam abertos: #404, #411, #417, #419, #420, #421, entre outros. Há sobreposição de `lib/question-restorations.js` com #404, #411, #417, #419 e #421; #411 também altera `data/study/bibliography.js`. Exige reconciliação antes de qualquer merge.
- Preview: Vercel ainda não mostrou deployment para o HEAD `b69d52f` no último polling. Deployments anteriores da branch: `dpl_2xRCvjgic6EpMEg6iSCdg9mVvvbZ` BUILDING para pack commit `29889f`; `dpl_5uAfKcyzRYno2WfrL4EJenSACK3h` QUEUED para loader commit `42c0e7f`; `dpl_88ABcHXzgD4hqyfJJPQZi9bp9vbm` QUEUED para teste commit `e299b56`.
- Produção: READY para main SHA `b3db0c3ddda46c7deb87ae239a0ef33f848c8341` (deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`). Nenhuma alteração deste PR publicada.
- Sem merge: checks ainda em execução, gates globais não aprovados e PRs concorrentes com sobreposição de loader.

## Biblioteca
Busca Library pelo prefixo `PSCPP_Auditoria_Banco_a_Banco` não encontrou checkpoint correspondente nesta execução. Os checkpoints recentes permanecem no GitHub Issue #418/PR #422; isso não equivale a salvar na Biblioteca. Tentativa de upload à Biblioteca realizada e recusada por library_storage_limit_exceeded; nenhum arquivo anterior foi removido.

## Preservações
- Nenhuma alteração no banco canônico ou banco separado do Simulado PSCPP.
- Nenhum dado de usuário, histórico de resposta, estado de atividade ou quarentena foi alterado manualmente.
- A restauração MAN-1693 não força `active:true`; o teste dedicado exige equivalência do estado de qualidade entre original e restauração.
- Neon não utilizado.

## Próximo lote
1. Recolher o resultado do workflow 184 e corrigir qualquer falha antes de homologar MAN-1693.
2. Confirmar Preview Vercel para o SHA atual ou descendente comprovado.
3. Retomar MAN-1664/MAN-1665 e rastrear cada um dos oito IDs nas restaurações e no payload final servido.
4. Prosseguir MAN-1694 somente após inspeção visual da Fig. 120; manter MAN-1695/1696 pendentes até cotejo com a fonte oficial IMO.
5. Reconciliar PRs concorrentes antes de merge; não iniciar Navegação em Águas Restritas.
