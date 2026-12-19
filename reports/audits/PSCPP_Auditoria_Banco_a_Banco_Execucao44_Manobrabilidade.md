# PSCPP_Auditoria_Banco_a_Banco — execução 44 — Manobrabilidade

Data: 2026-12-11

## Reconciliação de versão

- Repositório: `noconvescomdavi/simulado-pscpp`
- Main/base de PR e produção confirmada: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob SHA-1: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Registros: 4.089
- Serving: `lib/question-banks-source.js`, blob `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`
- Restaurações: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`
- Filtros: `lib/question-filters.js`, blob `33acbc43bb55efea1a43e0257fcac5939dc87615`

A coleta de questões passa pela camada de restauração e pelo catálogo runtime gerado. O banco canônico não foi alterado.

## PRs concorrentes reconciliados

- PR #422: OPEN, branch `audit/manobrabilidade-1634-1643`, head `2e14cff5788b8d4439668b3804cf0d1b730bc7a6`; lotes anteriores até MAN-1658 e checkpoints de revisão MAN-1664–1668. Nenhum código para MAN-1679–1686.
- PR #419: OPEN, branch `audit/manobrabilidade-lemes-1669-1673-20261210`, head `2c8dbdd6e1ad609f09c8b9eb43704384cc0a3d6c`; cobre MAN-1669–1673 e MAN-1675–1678. MAN-1674 pendente por §17.1 não autorizada no inventário vigente.
- PR #404: OPEN, MAN-1646 / IMO A.601(15).
- PRs #411 e #417: OPEN e sobrepostos em MAN-1624–1633; manter a reconciliação de duplicidade de trabalho antes de qualquer integração.

Nenhum PR foi integrado nesta execução.

## Lote revisado individualmente: MAN-1679–1686

### MAN-1679 — gabarito D
Fonte primária: IMO Resolution MSC.137(76), Annex 6 §§4.2.2, 4.2.3, 4.2.5, 4.2.7 e 5.3.
- A: definição de avanço compatível com §4.2.3.
- B: descrição geral de overshoot compatível com §4.2.7, mas pode ser mais precisa.
- C: descrição geral da curva de giro compatível com §4.2.2.
- D: falsa; o zigue-zague alterna o leme após desvios de rumo especificados (§§4.2.5–4.2.6).
- E: compatível com os critérios de giro, zigue-zague e parada em §5.3.
- D é a única incorreta no conjunto atual.
- Defeito editorial: prefixos artificiais e maiúsculas (“No briefing..., Durante...”); distratores são afirmações muito genéricas.
- Comparação semântica: molde lexical quase idêntico ao de MAN-750, mas os subfatos e alternativas diferem. Não classificar como duplicidade semântica confirmada. Há sobreposição temática parcial com MAN-1677/1678 e outras questões de padrões IMO; exige revisão de cobertura antes de homologar.

### MAN-1680 — gabarito E
Fonte: MSC.137(76), Annex 6 §4.2.5–4.2.6; apoio interpretativo MSC/Circ.1053, Chapter 1 §1.3.2.
- A–D contradizem a manobra padronizada.
- E corresponde ao teste de zigue-zague com aplicações alternadas de leme após desvios de rumo definidos.
- E é a resposta única no texto atual.
- Defeito editorial: molde “nota técnica para prova de aceitação” repetido, alternativas artificiais e explicação circular. Necessita reconstrução.

### MAN-1681 — gabarito A
Fonte: MSC.137(76), Annex 6 §4.2.7.
- O primeiro ângulo de overshoot é o desvio adicional de rumo no zigue-zague após o segundo execute.
- A expressa a ideia, mas “após a primeira inversão” deve ser substituído pela terminologia do procedimento (“segundo execute”) para evitar ambiguidade.
- B–E são incompatíveis com a definição; A é a única resposta.
- Defeito editorial: mesmo molde artificial de MAN-1680. Exige reconstrução e revisão de redundância com outros itens sobre zigue-zague.

### MAN-1682 — gabarito B
Fonte atual está mal atribuída: MSC.137(76), Annex 6 §§1–6 não fornece a definição detalhada apresentada.
Fonte primária autorizada correta: Lewis (ed.), *Principles of Naval Architecture*, Second Revision, Volume III, Chapter IX §3.1, páginas impressas 195–196 (PDF da Biblioteca, pp.204–205).
- §3.1 distingue straight-line/dynamic stability, directional stability e positional motion stability.
- Para directional stability, a trajetória final após cessar a perturbação mantém a característica retilínea e a direção da trajetória inicial.
- B é conceitualmente próxima, mas “manter ou recuperar comportamento de rumo sem divergência excessiva” é menos precisa que a definição de Lewis.
- Correção necessária: reconstruir o enunciado/opção B/explicação e corrigir source, chapter, section, taxonomy e tracking para `pna-v3::ch9-s3` (catálogo vigente).

### MAN-1683 — gabarito C
Fonte atual está incompleta/mal atribuída: MSC.137(76) §6.2 menciona testes alternativos, mas não desenvolve o conteúdo específico da curva espiral.
Fonte primária autorizada correta: Lewis, Volume III, Chapter IX §4.3, páginas impressas 201–204 (PDF da Biblioteca, pp.210–213).
- §4.3 descreve o ensaio espiral direto/Dieudonné e os valores estacionários de taxa de guinada em função do ângulo de leme.
- A curva permite avaliar características de estabilidade direcional; C é compatível com a fonte.
- Correção necessária: reescrever o item e atualizar source, chapter, section, taxonomy e tracking para `pna-v3::ch9-s4`. A fonte está autorizada no Anexo 2-B.

### MAN-1684 — gabarito D
Fonte: MSC.137(76), Annex 6 §§4.2.2, 4.2.3, 4.2.5 e 5.3.
- I é falsa: avanço não é diâmetro do hélice; é distância longitudinal até a alteração de rumo de 90° (§4.2.3).
- II é falsa: overshoot é desvio angular no zigue-zague, não medida de calado (§4.2.7).
- III é compatível com a curva de giro (§4.2.2).
- IV é compatível com o zigue-zague (§§4.2.5–4.2.6).
- D é a única combinação correta.
- Candidata a sobreposição parcial com MAN-858 e com MAN-1677/1678/1680/1681. Não homologar sem comparar subfatos e cobertura; não há prova de duplicidade exata.

### MAN-1685 — gabarito E
Fonte atual está mal atribuída: MSC.137(76), Annex 6 §§1–6 não fundamenta a afirmação específica sobre movimento a ré.
Fonte primária autorizada identificada: Lewis, Volume III, Chapter IX §10.1, páginas impressas 251–252 (PDF da Biblioteca, p.260–261).
- §10.1 define backing como acelerar do repouso a uma velocidade/distância a ré e define backing propeller como hélice com pás em ângulo de ataque negativo, produzindo empuxo a ré.
- Também explica a tendência de guinada da popa causada pela rotação de hélice de um ou vários eixos unidirecionais, com sentido dependente da mão da hélice e possibilidade de outros fatores se oporem.
- A alternativa E atual é ampla demais (“altera o escoamento ... podendo reduzir previsibilidade e efetividade de governo”) e não é integralmente demonstrada pelo trecho consultado.
- Correção necessária: reconstruir a alternativa correta para avaliar a definição de backing/backing propeller e o efeito de rotação documentado; source, chapter, section, taxonomy e tracking devem apontar a `pna-v3::ch9-s10`.

### MAN-1686 — gabarito A
Fontes: MSC.137(76), Annex 6 §§5.2–5.3; apoio MSC/Circ.1053, Chapter 2 §2.1.1.1.
- A corresponde à regra de avaliar os critérios nas condições padronizadas da resolução.
- B–E contradizem a exigência de condições/ensaios padronizados; A é a única resposta.
- Defeito editorial: molde repetitivo e distratores artificiais. Reconstruir para testar a distinção entre condições de ensaio (§5.2) e critérios de aceitação (§5.3).

## Bibliografia vigente e autorização

A Bibliografia PSCPP oficial, Anexo 2-B:
- Lewis PNA Volume III, Chapter IX: Sections 1, 3, 4, 5, 6, 10, 12, 13 e 14 autorizadas.
- MSC/Circ.1053: Chapters 1, 2 e 3 autorizados; Appendix 4 não consta da lista autorizada.
- MSC.137(76): Annex 6, Sections 1–6 autorizadas.

Não usar MSC/Circ.1053 Appendix 4 como base homologatória isolada, pois o Anexo 2-B limita a obra aos Chapters 1–3.

Fontes primárias efetivamente consultadas:
- DPC, *Bibliografia Sugerida para o PSCPP*, Anexo 2-B, pp.1–3: https://www.marinha.mil.br/dpc/sites/www.marinha.mil.br.dpc/files/2026-04/BIBLIOGRAFIA%20-%20FINAL.pdf
- IMO Resolution MSC.137(76), Annex 6: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
- Lewis, *Principles of Naval Architecture*, Volume III, Second Revision (PDF da Biblioteca: “Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf”), páginas PDF 204–213 e 260–264, com páginas impressas 195–204 e 251–255.

## Duplicidades e cobertura

Triagem lexical sobre os 4.089 registros:
- MAN-1679 tem molde lexical quase idêntico a MAN-750, mas conteúdos/subfatos distintos; candidato de revisão, não duplicidade confirmada.
- MAN-1684 compartilha subfatos com MAN-858 e com itens próximos de padrões IMO; candidato de sobreposição parcial.
- MAN-1680/1681 pertencem à mesma família temática de zigue-zague/overshoot, mas testam subfatos distintos.
A triagem não substitui comparação semântica individual nem autoriza exclusão/quarentena.

## Resultado e decisões

- IDs revisados individualmente nesta execução: MAN-1679–MAN-1686 (8).
- Gabaritos tecnicamente compatíveis no texto atual: 1679 D, 1680 E, 1681 A, 1682 B (com ressalva de formulação), 1683 C, 1684 D, 1686 A.
- MAN-1685 E: não homologado até reconstrução baseada em Lewis §10.1.
- Correções de código/overrides implementadas nesta execução: 0.
- Gabaritos alterados: 0.
- Questões reativadas: 0.
- Testes runtime/filtros/build executados nesta execução: 0.
- Banco canônico e banco separado do Simulado PSCPP: intactos.
- Dados/histórico de alunos, estados de atividade, Neon e quarentena: não alterados.

Não foi criada restauração sem teste de serving e unicidade. O lote está revisado documentalmente, mas ainda não homologado nem publicado.

## CI, PR e Vercel

No SHA `2e14cff5788b8d4439668b3804cf0d1b730bc7a6`:
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- CI: FAILURE em ANV-0006 (falha baseline já documentada).
- PSCPP Integral Bank Audit: FAILURE no validador de taxonomia Arte Naval (fora do lote de Manobrabilidade).

Vercel:
- Preview READY: `dpl_771DH5AZ5jy1mc4YKCp3JRbammZ1`, SHA `2e14cff...`.
- Production READY: `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`, SHA main `b3db0c3...`.
- Nenhuma correção desta execução publicada em produção.

## Próximo lote

Permanecer em Manobrabilidade:
1. Reconstruir MAN-1682/1683/1685 com as fontes autorizadas PNA III §§3.1, 4.3 e 10.1.
2. Reconstruir MAN-1680/1681 e MAN-1686, mantendo as respostas somente após nova checagem de unicidade.
3. Resolver a cobertura/duplicidade candidata de MAN-1679 e MAN-1684.
4. Implementar pack de restauração com IDs e estados preservados; testar loader, conteúdo servido, filtros, catálogo e duplicidades.
5. Comparar testes com main para separar falhas antigas de regressões.
6. Só integrar após gates aplicáveis e revisão independente; depois acompanhar Production READY no SHA integrado.

Não avançar para Navegação em Águas Restritas antes de concluir Manobrabilidade.
