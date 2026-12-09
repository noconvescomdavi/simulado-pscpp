# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 19

Data: 2026-12-09

## Reconciliação da versão vigente

- Repositório: `noconvescomdavi/simulado-pscpp`
- `main`: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob canônico: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Registros: 4.089
- Loader: `lib/question-restorations.js`
- Blob do loader na main: `a337a1ae264aec158c7e7926e7f331070b40e4a4`
- Último lote auditado importado na main: `manobrabilidade-fontes-lote-138.json`
- Catálogo: `data/study/bibliography.js`; IDs relevantes `msc137`, `msc1053`, `pna-v3`, `crenshaw-naval-shiphandling`.

O loader da main contém a camada `auditedContentEdits` somente até o lote 138. Não existe importação do lote 139 na main. O novo lote foi criado em branch separada e será servido apenas após integração.

Checkpoint cumulativo anterior: issue [#416 — MAN-1394–1403](https://github.com/noconvescomdavi/simulado-pscpp/issues/416). A Biblioteca `/PSCPP_Auditoria/Checkpoints` foi listada; não foi encontrado arquivo com prefixo `PSCPP_Auditoria_Banco_a_Banco`. O item mais recente nessa pasta era `PSCPP_CHECKPOINT_REGEX_20261102T0951Z.json`, anterior aos checkpoints recentes do GitHub.

## Revisão individual MAN-1624–1633

| ID | Gabarito preservado | Resultado | Evidência / decisão |
|---|---:|---|---|
| MAN-1624 | D | Corrigida | MSC.137(76), Annex 6, §4.2.3. Advance = distância do ponto médio na direção do rumo original até 90°. |
| MAN-1625 | E | Corrigida | MSC.137(76), Annex 6, §4.2.4. Tactical diameter = distância transversal do ponto médio até 180°. |
| MAN-1626 | A | Corrigida | MSC.137(76), Annex 6, §§4.2.5–4.2.6 e 4.2.9. Definição e procedimentos do zig-zag. |
| MAN-1627 | B | Corrigida | MSC.137(76), Annex 6, §4.2.7. Primeiro overshoot após o segundo execute; segundo overshoot após o terceiro (§4.2.8). |
| MAN-1628 | C | Corrigida | Fonte atribuída incorretamente à MSC.137. Alterada para MSC/Circ.1053, Annex, §1.2.3.1, p.5; estabilidade dinâmica inerente após pequena perturbação. |
| MAN-1629 | D | Corrigida | Fonte atribuída incorretamente à MSC.137. Alterada para MSC/Circ.1053, Appendix 4, §§1.2 e 2.1.1–2.1.5, pp.29–30; espiral direta e relação taxa de guinada/ângulo de leme. |
| MAN-1630 | E | Corrigida | MSC.137(76), Annex 6, §§4.2.2–4.2.8. Quatro proposições reescritas para corresponder às definições e procedimentos da norma. |
| MAN-1631 | A | Pendente | A atribuição à MSC.137 não sustenta a afirmação sobre governo em marcha a ré. Naval Shiphandling, p.90, contém trecho pertinente, mas a correspondência exata do capítulo com o catálogo Crenshaw (que atualmente mapeia apenas Chapter 2) não foi confirmada. Não foi alterada. |
| MAN-1632 | B | Corrigida | MSC.137(76), Annex 6, §§5.2–5.3. Condições-padrão e critérios de desempenho. |
| MAN-1633 | C | Corrigida com ressalva | Lewis, PNA III, Chapter IX, §12.2. Texto sustenta forças e momentos do vento. Paginação conflitante: extração mostra cabeçalho impresso p.269, enquanto sumário e catálogo registram p.277. Seção verificada; página não homologada. |

### Fontes primárias consultadas

- [IMO Resolution MSC.137(76), Annex 6 — PDF oficial USCG](https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf)
- MSC/Circ.1053, `MSC.1-Circ.1053.pdf`, Biblioteca: Annex §1.2.3.1, p.5; Appendix 4 §§1.2 e 2.1.1–2.1.5, pp.29–30.
- Lewis, *Principles of Naval Architecture*, Volume III, Second Revision, PDF da Biblioteca: Chapter IX §12.2. O conteúdo foi lido; a divergência de paginação acima permanece aberta.
- *Naval Shiphandling.pdf*, Biblioteca: “Steering while moving astern”, p.90, consultado apenas para registrar a dependência de MAN-1631.

## Correção implementada na branch

- Branch: `audit/manobrabilidade-man1624-1633-20261209`
- Novo arquivo: `data/question-restorations/manobrabilidade-fontes-lote-139.json`
- Loader alterado: `lib/question-restorations.js`
- O lote 139 foi adicionado a `auditedContentEdits`, sem alterar o banco canônico.
- IDs e gabaritos foram preservados.
- MAN-1631 não foi incluída no override.
- Taxonomia bibliográfica de MAN-1628 e MAN-1629 foi ajustada para `msc1053::ch1` e `msc1053::app4`.
- Nenhum campo de atividade, usuário ou histórico foi alterado.

## Validação disponível nesta execução

- JSON do lote 139 parseado com sucesso.
- 9 registros no lote; MAN-1631 explicitamente pendente.
- 5 alternativas por questão e textos de alternativas únicos: confirmado.
- Gabaritos preservados: confirmado.
- IDs selecionados: 10; nenhum ID duplicado no lote.
- Comparação de enunciados normalizados no banco canônico: nenhuma duplicidade exata entre as nove questões corrigidas.
- Testes de aplicação, carregamento runtime, filtros, build e regressões: aguardando GitHub Actions do PR.
- Nenhum teste automatizado foi tratado como homologação técnica.

## PR, produção e próximo lote

- PR: [#417](https://github.com/noconvescomdavi/simulado-pscpp/pull/417), aberto em DRAFT, branch `audit/manobrabilidade-man1624-1633-20261209`, base `main` SHA `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Commit de checkpoint no momento da abertura: `3be49c2d815196c15631ff485d422b49b07cde02` (a atualização deste relatório gera novo SHA de head).
- GitHub Actions: a consulta de workflows por SHA/evento `pull_request` não retornou runs neste instante; checks não podem ser considerados aprovados.
- Vercel Preview: deployment `dpl_DLmfTM8irhtpTnmoQ4tdgcoXKp6T`, estado `QUEUED`, SHA `3be49c2d815196c15631ff485d422b49b07cde02`; `checksConclusion` retornado como `failed`, sem eventos de build disponíveis.
- Produção: deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX` está `READY` para o SHA da `main` `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`. A correção do PR não está em produção.
- Merge permanece bloqueado até checks, build/preview, carregamento e filtros serem verificados.
- Produção Vercel: permanece no SHA da main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; não houve deploy de produção da correção.
- Próximo lote: MAN-1634–1643, somente após reconciliar eventuais checkpoints/PRs existentes e resolver MAN-1631 em revisão separada ou manter a dependência explícita.

## Invariantes

Banco canônico preservado; IDs e gabaritos preservados; nenhum dado de usuário, histórico, estado de atividade ou banco separado do Simulado PSCPP alterado; nenhuma questão em quarentena reativada; nenhum acesso de escrita ao Neon.
