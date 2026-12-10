# PSCPP_Auditoria_Banco_a_Banco — execução 14
## Manobrabilidade — MAN-1674–MAN-1678

**Data:** 10/12/2026  
**Main:** `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`  
**Banco canônico:** `data/questions/manobrabilidade.json`  
**Blob:** `7d91a960b5901e1595e723d0382ddd3693616a62` — 4.089 registros  
**Loader main:** `lib/question-restorations.js` — `a337a1ae264aec158c7e7926e7f331070b40e4a4`  
**Catálogo main:** `data/study/bibliography.js` — `e5ab2901f77987859aa4148b8b08189a508e7472`

### Continuidade e checkpoint
- O checkpoint cumulativo anterior verificável é a execução 13, registrada na issue #418; o PR #419 mantém a restauração de MAN-1669–1673.
- A busca na Biblioteca por prefixo exato `PSCPP_Auditoria_Banco_a_Banco` não localizou um checkpoint cumulativo desta automação. A gravação anterior na Biblioteca havia sido recusada por `library_storage_limit_exceeded`; não se presume upload.
- PR #419 permanece OPEN/DRAFT, base main. Branch `audit/manobrabilidade-lemes-1669-1673-20261210`.

### Revisão individual
**MAN-1674 — D — PENDENTE, não alterada.** O enunciado trata de leme compensado e requer definição de balance ratio, área do leme à vante da madre / área total. Lewis, Vol. III, Chapter IX §17.1, printed p.365, define expressamente essa razão. Porém o catálogo vigente `pna-v3` não possui entrada `ch9-s17`; a taxonomia atual aponta `pna-v3::ch9-s14`, que não corresponde à seção 17. A questão depende de extensão/correção do catálogo e reconciliação de taxonomy/tracking antes da restauração. O ID, gabarito D e estado canônico foram preservados.

**MAN-1675 — E — corrigida na branch.** Lewis, Chapter IX §14.1, printed pp.292–293 / PDF pp.301–302. A fonte diz que as equações do leme isolado pressupõem ausência de interação; em casos práticos, a interação do campo de pressão do leme com casco/apêndices pode elevar a força Y total do conjunto e deslocar o centro de ação para vante do CP do leme. Enunciado, alternativas e justificativa reconstruídos.

**MAN-1676 — A — corrigida na branch.** Lewis, Chapter IX §14.3, printed pp.295–296 / PDF pp.304–305. O aumento do número de Reynolds eleva o coeficiente máximo de sustentação por retardar o ângulo de estol; a inclinação da curva varia pouco e o coeficiente de arrasto diminui. O item foi deliberadamente diferenciado da família de questões que apenas define estol, após cotejo de MAN-2324, MAN-3350, MAN-1514, MAN-1622 e MAN-3242.

**MAN-1677 — B — corrigida na branch.** IMO MSC.137(76), Annex 6 §4.2.2, PDF p.3. Turning circle manoeuvre: ambos os bordos, 35° ou máximo ângulo permissível na velocidade de teste, após aproximação estável com yaw rate zero. Enunciado e alternativas agora testam o procedimento normativo.

**MAN-1678 — C — corrigida na branch.** IMO MSC.137(76), Annex 6 §4.2.3, PDF p.3. Advance: distância percorrida pelo ponto médio do navio na direção do rumo original, da ordem de leme até mudança de aproamento de 90°. A redação anterior omitia o marco de 90°; foi corrigida.

### Duplicidades candidatas
A comparação lexical do banco completo apontou famílias próximas:
- MAN-1675: MAN-3295, MAN-2215, MAN-1027, MAN-1135, MAN-2755, MAN-1459.
- MAN-1676: MAN-3296, MAN-1136, MAN-2216, MAN-2756, MAN-1244, MAN-1892.
- MAN-1677: MAN-3297, MAN-1137, MAN-2757, MAN-1029, MAN-1461, MAN-2001.
- MAN-1678: MAN-1138, MAN-2218, MAN-2758, MAN-3298, MAN-1462, MAN-1030.
Os registros relacionados não foram modificados. A triagem lexical não prova duplicidade semântica; as famílias ficam explicitamente pendentes de revisão individual e decisão de redundância.

### Implementação
- Pack novo: `data/question-restorations/manobrabilidade-fontes-interacao-giro-1675-1678.json`.
- Loader atualizado para incluir os quatro overrides em `auditedContentEdits.manobrabilidade`.
- Gabaritos E/A/B/C preservados; IDs, módulos, tópicos, taxonomy, tracking, dificuldade e estados foram mantidos pelo merge do loader. Estilo ajustado para Conceitual (1675–1676) e Normativa (1677–1678).
- Nenhum arquivo canônico foi alterado; nenhum registro relacionado/quarentenado foi alterado.

### Validação e gates
- Read-back do pack e loader: confirmado.
- Validação estática: 4 IDs; A–E presentes; cinco textos distintos por item; gabaritos preservados; localizadores presentes.
- CI do PR #419 no HEAD anterior `123d5a38...`: falha no job `validate`, etapa `test:notebook-complete-stems`, assertion Options changed: ANV-0006. A mesma falha e os mesmos hashes foram observados na baseline main run 47036549408; classificada como falha preexistente, não regressão deste lote. Os demais steps posteriores ficaram skipped.
- Workflows de auditoria no HEAD anterior foram SUCCESS; ainda não são resultado do HEAD novo.
- Preview do HEAD anterior `123d5a38...` chegou a READY, mas o status combinado permaneceu Vercel pending; esse deployment não valida o novo HEAD.
- Build completo, runtime, filtros e HTTP smoke ainda não homologados. Nenhum merge.

### Próximo lote
Permanecer em Manobrabilidade. Primeiro resolver a entrada bibliográfica `pna-v3::ch9-s17` para MAN-1674; depois auditar MAN-1679–MAN-1683. Revisar as famílias candidatas dos IDs 1675–1678 sem alterar outros registros automaticamente. Não iniciar Navegação em Águas Restritas.
