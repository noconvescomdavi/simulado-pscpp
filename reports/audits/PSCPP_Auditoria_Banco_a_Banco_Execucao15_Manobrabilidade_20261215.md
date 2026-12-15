# PSCPP_Auditoria_Banco_a_Banco — execução 15 — Manobrabilidade

Data: 15/12/2026
Repositório: noconvescomdavi/simulado-pscpp
Main consultada: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
PR ativo: #422, `audit/manobrabilidade-1634-1643`
HEAD confirmado: `1dde1b22d54215ab5b90643329b318addc9c78ed`

## Reconciliação
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js`.
- Restaurações/overrides: `lib/question-restorations.js`.
- Filtros: `lib/question-filters.js`.
- Catálogo: `data/study/bibliography.js`.
- PR #422 segue OPEN, `merged=false`, `mergeable=true`.
- PRs concorrentes de Manobrabilidade continuam abertos (#399, #402, #404, #406–#415, #417, #419–#421); exigem reconciliação por ID antes de merge.

## Lote individual: MAN-1667 e MAN-1668

Fonte primária: Lewis, Edward V., *Principles of Naval Architecture*, Volume II, Second Revision, 1988, PDF de 341 páginas, Biblioteca; Drive ID `12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA`.

### MAN-1667 — Eficiência propulsiva — NÃO CORRIGIDA / DEPENDÊNCIA DE CATÁLOGO
- Canônico: gabarito B; capítulo/taxonomia `pna-v2::ch6-s1`; tópico Eficiência propulsiva.
- Defeito editorial confirmado: enunciado artificial de “nota técnica para prova de aceitação”; as cinco opções repetem a mesma cauda verbal e não testam definição nem decomposição física.
- Evidência: Chapter VI §1.4, página impressa 130 / PDF p.139, define eficiência propulsiva global como coeficiente quase-propulsivo multiplicado pela eficiência de transmissão do eixo. Chapter VI §4.7, página impressa 153 / PDF p.162, decompõe o coeficiente quase-propulsivo em eficiência do casco × eficiência rotativa relativa × eficiência do propulsor em água livre.
- Inconsistência catalográfica: `pna-v2::ch6-s1` em `bibliography.js` declara `pageStart:136,pageEnd:139`, mas §1.4 aparece na página impressa 130. §4.7 fica em `pna-v2::ch6-s4` (faixa 145–153), mas o `topic_id` canônico deriva de `ch6-s1`. Não foi alterado capítulo/tópico nem criado override até resolver a divergência entre catálogo e fonte. Gabarito B é genericamente compatível, não suficiente para homologar item preciso.
- Decisão: dependência explícita de reconciliação bibliográfica/catalográfica; sem alteração de gabarito ou identidade.

### MAN-1668 — Propulsores contra-rotativos — COTEJO CONCEITUAL CONCLUÍDO; CORREÇÃO NÃO APLICADA
- Canônico: gabarito C; taxonomia `pna-v2::ch6-s10`.
- Fonte: Chapter VI §10.7, páginas impressas 231–233 / PDF pp.240–242. Define eixos coaxiais de rotação contrária; o propulsor a ré recupera energia rotacional da esteira do propulsor a vante; seu diâmetro deve ser menor para acompanhar a contração da coluna; idealmente não resta rotação significativa atrás do segundo. A comparação experimental registra recuperação da maior parte da energia rotacional e ganho de eficiência, contrapostos a peso/complexidade.
- Catálogo: `pna-v2::ch6-s10` cobre páginas impressas 225–239; §10.7 está dentro do intervalo.
- Gabarito C sustentado. A, B, D e E são incompatíveis com a definição e comparação com tandem. Stem artificial e distratores genéricos exigem reconstrução para discriminar tandem de contra-rotativos sem sugerir recuperação integral ou eficiência garantida.
- Decisão: não alterar até criar e executar teste dedicado de restauração/serving/filtros e comparação semântica. Correção proposta preservará C, ID, taxonomia histórica, módulo, `topic_code` e estado de atividade/quarentena.

## Testes e produção
Para HEAD `1dde1b22d54215ab5b90643329b318addc9c78ed`:
- SUCCESS: lotes 171, 172, 174, 175 e 176; Full Question Bank Audit; Audit Main Question Banks; PIANC quarantine.
- FAILURE: CI, etapa `Complete assertion stems and shared component regression` (run 49592724663).
- FAILURE: PSCPP Integral Bank Audit, etapa `Taxonomy validation` (run 49592724589). A auditoria integral e o teste runtime dos lotes de Manobrabilidade passaram antes da falha taxonômica.
- Vercel Preview READY para SHA exato `1dde1b22d54215ab5b90643329b318addc9c78ed`, deployment `dpl_AhatXSiuAixZfHrRWhwGk5vuqxpF`.
- Produção READY somente para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`, deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`; nenhuma correção deste PR publicada.

## Resultado
- MAN-1667: fonte cotejada; não homologada por incompatibilidade de paginação do catálogo, sem correção.
- MAN-1668: fonte e gabarito C confirmados; correção editorial/teste pendentes.
- Nenhum arquivo de código/banco alterado, nenhum commit funcional, merge ou deploy de produção.
- Banco canônico, banco separado do Simulado PSCPP, dados/histórico, estados de atividade/quarentena e Neon preservados.

## Próximo lote
1. Resolver a paginação/escopo de `pna-v2::ch6-s1` no catálogo antes de corrigir MAN-1667.
2. Reconstruir MAN-1668 em override com gabarito C e §10.7 pp.231–233; adicionar teste cumulativo de serving, filtro, unicidade e preservação de estado.
3. Recolher detalhes de CI e taxonomia integral; comparar com baseline main sem tocar em Arte Naval.
4. Reconciliar PRs concorrentes e revisar pendências de Manobrabilidade antes de iniciar NAR.
