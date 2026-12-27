# PSCPP_Auditoria_Banco_a_Banco — Execução 63 — Manobrabilidade

Data: 27/12/2026

## Reconciliação da versão publicada
- Repositório: noconvescomdavi/simulado-pscpp; branch padrão: main.
- Main confirmada: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo: data/study/bibliography.js; blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Loader na main: lib/question-restorations.js; blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Serving efetivo: lib/question-banks-source.js; blob 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed.
- PR de trabalho existente: #432, OPEN/DRAFT, branch audit/manobrabilidade-1741-1743-fontes-20261224; base main. A branch tinha 305 commits à frente e zero atrás na reconciliação; não houve merge.

## Progresso comprovado
- MAN-1782: revisão/correção individual anterior; override/teste/gate já existentes na branch.
- MAN-1783: revisão/correção individual anterior; override/teste/gate já existentes na branch.
- MAN-1784: revisão/correção individual anterior; override/teste/gate já existentes na branch.
- Na execução 63, MAN-1785 foi cotejada individualmente com IMO Resolution MSC.137(76), Annex 6, §4.2.2.
- Fonte primária oficial: cópia da resolução hospedada pelo U.S. Coast Guard: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
- O §4.2.2 define a curva de giro para boreste e bombordo, com 35° de leme ou o máximo permissível na velocidade de ensaio, após aproximação estável com taxa de guinada zero. A fonte foi lida diretamente; página impressa 3, PDF 4.
- O catálogo vigente já contém a obra msc137 e a entrada Annex 6; não foi necessária alteração no catálogo.
- Comparação semântica dirigida com MAN-188 (condição inicial) e MAN-189 (ângulo de leme), além de MAN-190, MAN-326, MAN-328 e MAN-443. MAN-1785 foi convertida em questão integrada dos quatro requisitos, preservando a chave E. Busca semântica global de todo o banco não concluída.

## MAN-1785 — implementação
- ID: MAN-1785; gabarito E preservado.
- Banco canônico não alterado.
- Preservados module, topic_code 4.29, topic, difficulty, style, taxonomy, tracking e estados de atividade.
- Novo override: data/question-restorations/manobrabilidade-auditoria-man1785.json.
- Loader atualizado: lib/question-restorations.js registra o override em auditedContentEdits.manobrabilidade.
- Teste dedicado: scripts/test-manobrabilidade-1785.mjs; verifica serving, chave E, cinco alternativas distintas, fonte, taxonomia, tracking, filtros e estados.
- Workflow dedicado: .github/workflows/manobrabilidade-1782.yml ampliado para executar também MAN-1785 e build.
- Commits nesta rodada (código):
  - pack: 25f401f58170c1ff6fa66da7b302cc7fc2f527d4
  - teste: 40d8060c64d497b789e1bbd2fecf00a2072b50f5
  - loader: 2d2789f3295bf653033bdbaee78be3e1265f7115
  - workflow: 81af57020c85a91241eb473a264a4df8186f3f54
- HEAD após os commits desta execução: `7945455ccc81c7e361978ba97aa26b41aaaeb7d2` (commit do checkpoint).

## Testes e regressões
- No SHA anterior 9406596034639fd063df033bff7fabe5eb0665b4, os gates MAN-1782/1783/1784, Audit Main Question Banks e Full Question Bank Audit concluíram SUCCESS.
- No mesmo SHA, CI concluiu FAILURE e PSCPP Integral Bank Audit concluiu FAILURE. Não tratar como aprovados. A comparação de baseline foi concluída para CI: a main SHA ed166b3 também falha em `Complete assertion stems and shared component regression`, com `Options changed: ANV-0006`, hash atual `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f` versus esperado `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`; portanto é falha preexistente, não regressão desta revisão. O PSCPP Integral Bank Audit falhou por taxonomia/expansões de Arte Naval (IDs AN-C10-* vs ANV-* e ausência de question_type/provenance; 3.523 ocorrências adicionais), sem baseline integral equivalente confirmada nesta rodada.
- Para o HEAD `fb4129b1987eb5cd4b4d9573871a51fad756d905`, workflows CI (52189003978), PSCPP Integral Bank Audit (52189003919), Full Question Bank Audit (52189003923), Audit Main Question Banks (52189003944), MAN-1782/1783/1784 (52189003940) e demais gates estavam QUEUED na última consulta. O teste MAN-1785 está incluído no workflow MAN-1782/1783/1784 ampliado; a execução ainda precisa terminar. Não há aprovação técnica por triagem automatizada.

## Vercel
- Production confirmada READY para main SHA ed166b3cab90597c527b286c8fe526d873f1260d; deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc.
- Preview do checkpoint anterior dpl_HrfJdN18XqiBuSVbNQ1cnEtDtWsm READY para SHA 9406596034639fd063df033bff7fabe5eb0665b4. Preview do HEAD `fb4129b`: deployment `dpl_EyVGzew7z8t12SF8R4YKsp68jwhx`, BUILDING na última consulta.
- Nenhuma correção das execuções 60–63 está publicada em Production. O deployment READY de Preview não é publicação em produção.

## Biblioteca
- Busca dirigida pela Biblioteca não encontrou checkpoint com o prefixo exato; busca semântica retornou relatórios e bancos antigos, não um checkpoint cumulativo recente.
- Nova tentativa de upload do checkpoint desta execução retornou `library_storage_limit_exceeded`. A cópia durável está no GitHub; nenhum documento da Biblioteca foi excluído.

## Pendências e próximo lote
1. Confirmar o workflow dedicado MAN-1785 e npm run build no HEAD novo.
2. Comparar falhas CI/ANV-0006 e Integral Audit com a baseline main.
3. Confirmar Preview READY para o SHA final.
4. Continuar Manobrabilidade com MAN-1786, sem saltar MAN-1781 (bloqueada pelo recorte bibliográfico §17.9) e outras dependências documentais.
5. Reconciliar PRs concorrentes antes de merge; não integrar PR #432 enquanto CI/auditoria integral falharem sem classificação e as pendências de fonte permanecerem.
6. Somente depois de gates/proteções e revisão técnica concluídos, integrar à main e confirmar Production READY para o SHA integrado ou descendente comprovado.
7. Não iniciar NAR até concluir e publicar Manobrabilidade.

Nenhum dado de aluno, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado.
