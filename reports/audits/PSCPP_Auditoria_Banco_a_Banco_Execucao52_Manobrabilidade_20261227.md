# PSCPP_Auditoria_Banco_a_Banco — execução 52
Data: 2026-12-27
Banco ativo: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação
- Base da PR #432: main SHA `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico `data/questions/manobrabilidade.json`: blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; array `questions` com 4.089 registros (metadado title diz 3.500, divergência editorial a reconciliar).
- PR #432 OPEN, DRAFT, mergeable=true, não merged; 238 commits no snapshot de entrada, 71 arquivos alterados. Head ao iniciar: `cd83416f446c1ab658bda28adfd04a403551a3c2`.
- Branch de trabalho: `audit/manobrabilidade-1741-1743-fontes-20261224`.
- Biblioteca: listada diretamente `/PSCPP_Auditoria/Checkpoints`; os 30 itens mais recentes apresentados eram de 02/11/2026, sem checkpoint com o prefixo solicitado. O checkpoint de execução 51 foi localizado no próprio branch do PR, não na pasta de checkpoints da Biblioteca.

## Fonte primária consultada nesta execução
Lewis, Edward V. (ed.), *Principles of Naval Architecture*, Volume II, Second Revision, 1988. Cópia da Biblioteca: `Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf`.
- PDF página 153 = página impressa 144: desenvolvimento da similitude do propulsor e razão de avanço.
- PDF página 154 = página impressa 145: Fig. 16, §3.2, curvas de empuxo/torque/eficiência em água aberta; início da §4.1 sobre interação casco–hélice.
- PDF página 155 = página impressa 146: §4.2, Eq. (26), definição de fração de esteira de Taylor e determinação da esteira efetiva por identidade de empuxo.
As páginas 153–155 foram lidas em texto e renderizadas para inspeção visual. A Figura 16 foi visualizada.

## Lote individual concluído
### MAN-1014, MAN-1068, MAN-1122 — correção taxonômica
A fonte situa os itens na Chapter VI, Section 3 (§3.1–§3.2), e o catálogo vigente em `data/study/bibliography.js` define `pna-v2::ch6-s3` como Section 3 — Law of Similitude for Propellers. Os três overrides estavam incorretamente ligados a `pna-v2::ch6-s2` (Theory of Propeller Action). Corrigidos taxonomy.chapter_id, tracking.chapter.id/number/title, tracking.section e topic_id para `pna-v2::ch6-s3`. Gabaritos C/B/C preservados.

### MAN-1176 — corrigida individualmente
- Novo enunciado diferencia água aberta (escoamento não perturbado) da instalação atrás do casco (esteira altera o escoamento e VA difere de V).
- Gabarito A.
- Fonte: Chapter VI §4.1, página impressa 145 / PDF 154.
- Taxonomia `pna-v2::ch6-s4`.

### MAN-1230 — corrigida individualmente
- Aplicação numérica da fração de esteira de Taylor: V=10,0 m/s; wT=0,20; VA=8,0 m/s; n=4,0 rev/s; D=2,0 m; J=1,00.
- Gabarito D.
- Fonte: Chapter VI §4.2, página impressa 146 / PDF 155, Eq. (26); definição de J na §3.
- Taxonomia `pna-v2::ch6-s4`.

### MAN-1284 — corrigida individualmente
- Novo enunciado testa a inferência da velocidade efetiva de avanço por identidade de empuxo: comparar desempenho atrás do casco e curvas de água aberta à mesma rotação.
- Gabarito B.
- Fonte: Chapter VI §4.2, página impressa 146 / PDF 155.
- Taxonomia `pna-v2::ch6-s4`.

Todos os seis IDs mantidos. Cinco alternativas A–E distintas por item. Banco canônico, IDs, gabaritos originais, active/status/quarantine e histórico dos alunos não alterados. Overrides são editoriais e preservam o serving existente.

## Arquivos e commits
- Pack: `data/question-restorations/manobrabilidade-auditoria-razao-avanco-1014-1068-1122.json`, ampliado de 3 para 6 itens; blob antes da escrita `befc90e238a51b4ac5a544e35ef20b7654184c17`; commit `94ad5a923419b69c4639eefb870aa376c3007464`.
- Loader `lib/question-restorations.js`: já importava o pack e o incluía em `auditedContentEdits.manobrabilidade`; nenhuma alteração necessária. Blob da branch antes do lote `422a569c0a71441c58d37117a2656e107b1c5ed8`.
- Teste `scripts/test-manobrabilidade-1741-1743.mjs`: ampliado para seis itens, gabaritos, unicidade, cinco alternativas, taxonomia por seção, filtros e preservação de active/status; commit `5b1184d3f03d4f85a449c4cb667604c60a5ce617`.
- Catálogo main `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`; confirma ch6-s3 (pp.152–154 no índice do catálogo) e ch6-s4 (pp.154–162). Não foi alterado.

## Validação e publicação
- No SHA de entrada `cd83416f446c1ab658bda28adfd04a403551a3c2`: gate dedicado MAN-1741–1776 SUCCESS; Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE. As duas falhas globais ainda precisam de baseline/triagem, conforme pendências do PR.
- O novo teste do lote 52 ainda não foi executado no HEAD atualizado nesta gravação.
- Vercel: Preview do SHA `cd83416f446c1ab658bda28adfd04a403551a3c2` READY (deployment `dpl_2eKz5QRaqbnjLEAWCEUjyYsK7GCg`); é Preview, não Production.
- Production não foi comprovada para o SHA do PR; PR #432 segue OPEN/DRAFT e não merged. Main/Production permanecem no SHA base `ed166b3...` no último dado confirmado.
- Não houve merge, promoção ou escrita no Neon.

## Pendências e próximo lote
1. Executar e inspecionar o gate dedicado, CI, auditorias globais e Preview para o novo HEAD após os commits 94ad5a9 e 5b1184d.
2. Reconciliar divergência de metadado do banco: título “3500 Questões” vs 4.089 registros e validation.total=4.089.
3. Prosseguir pela família Razão de avanço; os três IDs 1176/1230/1284 foram revistos neste lote. Recontar os registros genéricos diretamente na versão atual, sem reutilizar estimativa anterior de 43/46.
4. Resolver pendências individuais remanescentes do PR #432 (MAN-1744, MAN-1754, MAN-1759, MAN-1770 e família de eficiência), conciliar PRs concorrentes e somente então integrar.
5. Não iniciar Navegação em Águas Restritas antes de Manobrabilidade estar concluída e publicada.

Banco separado do Simulado PSCPP, Neon, dados de usuários, histórico e estados de atividade/quarentena permanecem intocados.


## Reconciliação final desta execução — 2026-12-27
- Recontagem direta do banco main (blob 7d91a960...): 48 registros com tópico/código da família Razão de avanço; 47 ainda têm enunciado no template genérico na versão canônica. O override editorial deste PR já cobre seis IDs (MAN-1014, 1068, 1122, 1176, 1230, 1284) e MAN-1770 já possui override individual anterior. Saldo atual estimado de templates genéricos ainda não substituídos no serving: 41 (47 − 6); confirmar serving efetivo nos testes finais. IDs da família: MAN-1014, 1068, 1122, 1176, 1230, 1284, 1338, 1392, 1446, 1500, 1554, 1608, 1662, 1716, 1770, 1824, 1878, 1932, 1986, 2040, 2094, 2148, 2202, 2256, 2310, 2364, 2418, 2472, 2526, 2580, 2634, 2688, 2742, 2796, 2850, 2904, 2958, 3012, 3066, 3120, 3174, 3228, 3282, 3336, 3390, 3444, 3498, 3888.
- PR #432 HEAD confirmado: a244d28073fde95bcb9f5bcceb705aa4b491b90b; 241 commits, 72 arquivos; OPEN/DRAFT, mergeable=true, não merged.
- Actions para o HEAD a244d28: Manobrabilidade MAN-1741–1776 IN_PROGRESS; CI IN_PROGRESS; PSCPP Integral Bank Audit IN_PROGRESS; Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS. Não há resultado final dos checks em andamento.
- Vercel Preview para SHA a244d28: QUEUED, deployment dpl_Ly9d9BMud1r6wRqUnQ1oFkPoaZFz. Production: READY apenas para main SHA ed166b3cab90597c527b286c8fe526d873f1260d; nenhuma correção do PR #432 publicada.
- Upload do checkpoint à Biblioteca falhou com library_storage_limit_exceeded; não foram apagados arquivos. Cópia durável neste branch/GitHub.
