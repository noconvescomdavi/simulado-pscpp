# PSCPP_Auditoria_Banco_a_Banco — execução 40
Data: 2026-12-26
Banco exclusivo: Manobrabilidade
Main: ed166b3cab90597c527b286c8fe526d873f1260d
Banco canônico: data/questions/manobrabilidade.json
Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
Contagem: 4.089
PR: #432 — OPEN/DRAFT; branch audit/manobrabilidade-1741-1743-fontes-20261224

## MAN-1773 — corrigida por override
ID, gabarito C, módulo 2, topic_code 2.17 e capítulo pna-v2::ch6-s4 preservados. O enunciado foi reconstruído para avaliar as duas vias da interação casco-propulsor: esteira do casco alterando o escoamento de entrada/velocidade de avanço relativa; ação do hélice alterando pressão e velocidade na popa e elevando a resistência. Cinco alternativas reconstruídas, C preservado, justificativa explicativa e localizadores pontuais.
Fonte: Lewis (ed.), Principles of Naval Architecture, Volume II, Second Revision (third edition), 1988, Chapter VI §4.1, pp.154–155, e §4.5, pp.161–162. Cópia integral em PDF na Biblioteca: “Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf”. O registro bibliográfico do PSCPP também aponta o Drive ID 12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA.
Evidência textual: §4.1 descreve a esteira, o escoamento perturbado e a velocidade de avanço inferior à velocidade do navio; descreve também a aceleração da água pelo hélice e a redução de pressão na popa. §4.5 desenvolve o aumento de resistência e a dedução de empuxo.
Arquivos: data/question-restorations/manobrabilidade-auditoria-man1773.json; lib/question-restorations.js; scripts/test-manobrabilidade-1741-1743.mjs; .github/workflows/manobrabilidade-1741-1743.yml.
Commits: pack 52ab20c; loader b20121b; teste 4e683bd; workflow 73f138d e ajuste final 5c6d5f4.

## MAN-1772 — procedência da fonte atualizada
A cópia integral de Lewis na Biblioteca foi localizada e as páginas impressas 230–231 foram lidas diretamente. O override existente foi atualizado para registrar a fonte da Biblioteca e remover o endereço de reprodução de terceiro como evidência usada. Enunciado, opções, gabarito B e justificativa não foram alterados. Commit b16bc39.

## Validação e deploy
No SHA 4e683bdf625579e095307846399103b2215af12f, os workflows dedicado, CI, Audit Main, Full Audit e Integral Audit estavam QUEUED. O workflow foi depois alterado para incluir MAN-1773 nos filtros PR e push; aguardar os runs do HEAD final.
Vercel: Preview do SHA 4e683bdf QUEUED; 52ab20c BUILDING; b20121b QUEUED; Preview do checkpoint anterior fa068121 READY. Production READY apenas para main ed166b3. Nenhuma correção desta execução publicada; sem merge ou promoção.
PR #432 permanece draft; mergeable=false na resposta de atualização, requer nova inspeção de conflitos/checks.

## Pendências
MAN-1759: Eq. 5.31 requer confirmação em cópia primária autorizada.
MAN-1744: inspeção visual pendente.
MAN-1754: sobreposição semântica pendente.
MAN-1770: alerta automatizado de duplicidade, não conclusão técnica.
PRs concorrentes e mergeable=false: reconciliar.
Próximo lote: confirmar checks e deployment do HEAD final; depois MAN-1774. Não iniciar NAR nesta execução.

Banco canônico, histórico dos alunos, estados de atividade/quarentena, banco separado do Simulado PSCPP e Neon não foram alterados.


## Addendum de validação — execução 40
- O primeiro gate dedicado (run 51962456817) falhou no harness porque MAN-1773 foi importada e testada individualmente, mas não entrou no vetor `expected` nem no agregado `allPackQuestions`. O log localiza a asserção em “MAN-1773 deve ser servido pelo override editorial”; não foi falha do conteúdo técnico nem do loader em runtime.
- Corrigido o harness no commit `dfe19663842a00b0beb7a9b75cd4b8184dca4134`: MAN-1773 adicionada à matriz esperada (C, pna-v2, ch6-s4) e ao agregado de packs. Novo gate deve confirmar serving, filtros e build; não marcar aprovado antes do resultado.
- Os workflows Full Question Bank Audit e Audit Main Question Banks passaram no SHA anterior; CI e PSCPP Integral Bank Audit estavam em andamento na última consulta.
- Preview Vercel para checkpoint SHA `cf437fb7dcfd7cf4ad3976e13e5b5a3a0e64c3c6` estava BUILDING; Production continuava READY somente para main `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Upload do checkpoint na Biblioteca foi tentado e recusado com `library_storage_limit_exceeded`; o arquivo está preservado no GitHub e no arquivo local.
- O PR #432 voltou a reportar mergeable=true, mas mergeable_state=unstable e draft=true. Não houve merge.

## Resultado confirmado após correção do harness
- Run dedicado PR `51962579829`: `npm ci` SUCCESS; teste Node de serving/filtros SUCCESS; `npm run build` IN PROGRESS na última consulta.
- A falha do run anterior `51962456817` foi do harness: MAN-1773 não estava na matriz `expected` nem em `allPackQuestions`. O harness foi corrigido no commit `dfe19663842a00b0beb7a9b75cd4b8184dca4134`; o teste passou no novo run.
- Full Question Bank Audit e Audit Main Question Banks haviam passado no SHA anterior. CI e PSCPP Integral Bank Audit ainda sem conclusão para o HEAD final na última consulta.
- Vercel Preview do checkpoint SHA `ece4bbba56433915528236201428fa31459be22f`: QUEUED. Preview do código `cf437fb` também não foi confirmado READY no último refresh. Production READY apenas para main SHA `ed166b3cab90597c527b286c8fe526d873f1260d`; sem publicação das correções.
- Biblioteca: upload falhou com `library_storage_limit_exceeded`; checkpoint preservado neste arquivo versionado e na cópia local.

## Estado final consultado nesta execução (2026-12-26)
- Run dedicado PR `51962579829`: `npm ci` SUCCESS; teste Node de serving/filtros SUCCESS; `npm run build` IN PROGRESS.
- `Audit Main Question Banks` run `51962579874`: SUCCESS.
- `Full Question Bank Audit` run `51962579988`: SUCCESS.
- `PSCPP Integral Bank Audit` run `51962579849`: FAILURE no job `Taxonomy validation`. Os logs do job retornaram BlobNotFound ao tentar recuperar o texto; não atribuir a falha a Manobrabilidade nem afirmar baseline equivalente nesta execução.
- CI run `51962579861`: IN PROGRESS.
- Vercel Preview do SHA `cf437fb7dcfd7cf4ad3976e13e5b5a3a0e64c3c6`: READY (`dpl_7YNLFNSEsZvAejuTyjuBXikVvxVC`). Preview do checkpoint SHA `ece4bbba56433915528236201428fa31459be22f`: QUEUED (`dpl_HQUCJNHsFpamt5qgg4c54kRkDyTT`). Production READY apenas para main `ed166b3cab90597c527b286c8fe526d873f1260d` (`dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`).
- PR #432 OPEN/DRAFT, mergeable=true, mergeable_state=unstable; sem merge.
- Upload da Biblioteca recusado por `library_storage_limit_exceeded`.

## Encerramento técnico desta rodada — resultados finais dos gates
- Gate dedicado MAN-1741–1773, run `51962579829`: SUCCESS. `npm ci`, teste Node de serving/filtros e `npm run build` passaram no commit `dfe19663842a00b0beb7a9b75cd4b8184dca4134`. A correção do harness foi confirmada.
- CI run `51962579861`: FAILURE em `Complete assertion stems and shared component regression`, precisamente `Options changed: ANV-0006`, hash atual `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f` vs esperado `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`. Baseline main run `51626842121` foi consultado diretamente e reproduz exatamente o mesmo ID e os mesmos dois hashes. Portanto, esta falha é preexistente, não regressão introduzida pelo lote MAN-1773.
- Audit Main Question Banks run `51962579874`: SUCCESS. Full Question Bank Audit run `51962579988`: SUCCESS.
- PSCPP Integral Bank Audit run `51962579849`: FAILURE em `Taxonomy validation`; demais etapas até `Question structure tests` SUCCESS. O log do job não ficou disponível (BlobNotFound); não atribuir a falha a Manobrabilidade nem alegar comparação de baseline para essa etapa.
- PR #432 continua OPEN/DRAFT, mergeable=true, mergeable_state=unstable; sem merge.
- Vercel: Preview `cf437fb` READY; Preview para SHA `ece4bb` estava BUILDING; checkpoint HEAD posterior `b0ffeb` estava QUEUED. Production READY apenas para main SHA `ed166b3`; nenhuma correção deste PR foi publicada.
- Biblioteca recusou o upload do checkpoint com `library_storage_limit_exceeded`; cópia durável está neste caminho do GitHub e no arquivo local.
