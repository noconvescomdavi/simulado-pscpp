# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 13

Data: 2026-12-08

## Reconciliação da versão

- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob canônico: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Total: 4.089 questões.
- Loader: `lib/question-restorations.js`, blob main `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Banco separado do Simulado PSCPP: fora do escopo e preservado.

## Lote individual MAN-1624–1633

| ID | Gabarito | Resultado desta execução |
|---|---:|---|
| MAN-1624 | D | Definição confirmada na MSC.137(76), Anexo 6 §4.2.3; localizador específico corrigido. |
| MAN-1625 | E | Definição confirmada na MSC.137(76), Anexo 6 §4.2.4; localizador específico corrigido. |
| MAN-1626 | A | Definição confirmada na MSC.137(76), Anexo 6 §4.2.5; localizador específico corrigido. |
| MAN-1627 | B | Primeiro sobressinal confirmado na MSC.137(76), Anexo 6 §4.2.7; localizador específico corrigido. |
| MAN-1628 | C | Definição de estabilidade direcional não é suficientemente sustentada pela MSC.137(76); fonte Lewis Volume III localizada, mas há divergência entre paginação do PDF Second Revision (pp.195–196) e catálogo pna-v3 (pp.204–207). Pendente de reconciliação de edição. |
| MAN-1629 | D | Curva espiral confirmada em IMO MSC/Circ.1053, Anexo Appendix 4 §§1.2 e 2.1.1–2.1.5, pp. impressas 29–30 (PDF 31–32); fonte e taxonomia corrigidas para msc1053::app4. |
| MAN-1630 | E | Definições cotejadas com MSC.137(76), §§4.2.2–4.2.7; enunciado e explicação tornados específicos, incluindo segundo execute para primeiro overshoot. |
| MAN-1631 | A | A afirmação original era ampla e tinha fonte inadequada. Reescrita para a definição exata de backing em Lewis Volume III, Chapter IX §10.1, p.260; alternativas reconstruídas, chave A preservada. |
| MAN-1632 | B | Não alterada; depende de revisão de contexto de critérios e condições de ensaio. |
| MAN-1633 | C | Fonte Lewis Volume III §12.2 localizada; porém catálogo registra pna-v3::ch9-s12 pp.277–287, enquanto o PDF Second Revision consultado mostra a seção de vento nas pp.269–271. Correção bloqueada até reconciliar edição/paginação. |

### Fontes primárias consultadas

- IMO Resolution MSC.137(76), adotada em 04/12/2002, Anexo 6 §§4.2.2–4.2.7: https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.137%2876%29.pdf
- IMO MSC/Circ.1053, 16/12/2002, Anexo Appendix 4 §§1.2 e 2.1.1–2.1.5; cópia identificada na Biblioteca como `MSC.1-Circ.1053.pdf`.
- Lewis, Principles of Naval Architecture, Volume III, Second Revision (1988), Chapter IX §10.1, p.260; cópia PDF localizada na Biblioteca.
- Lewis, Volume III, §3.1 e §12.2 consultados apenas para investigar as divergências de edição/paginação de MAN-1628 e MAN-1633; não publicados como correção.

## Implementação

- Novo arquivo: `data/question-restorations/manobrabilidade-audit-lote-197.json`
- Loader alterado: `lib/question-restorations.js`
- IDs corrigidos/reescritos: MAN-1624, MAN-1625, MAN-1626, MAN-1627, MAN-1629, MAN-1630 e MAN-1631.
- IDs MAN-1628 e MAN-1633 permanecem pendentes.
- Gabaritos preservados nos sete registros alterados.
- Banco canônico não modificado; IDs, histórico e estados de atividade preservados; nenhuma questão em quarentena reativada.

## Validação, PR e deploy

- Branch: `audit/manobrabilidade-man1624-1633-locators-20261208`
- CI, build, carregamento, filtros e comparação de regressões: pendentes de execução pelo PR.
- Nenhum merge realizado.
- Produção segue no SHA da main acima até que um merge seguro e deployment READY sejam comprovados.
- Preview do turno 12 (SHA 1c1c512f707d64f052a1809500d73e5118cda08b) está READY, mas não contém este lote 197.

## Próximo lote

Continuar Manobrabilidade. Resolver MAN-1628 e MAN-1633 com edição bibliográfica reconciliada; concluir cotejo de MAN-1632 e comparar sobreposição/duplicidade. Depois reconciliar PR #410 com este PR, rodar os gates completos e só então considerar integração. Não avançar para Navegação em Águas Restritas enquanto Manobrabilidade permanecer pendente.
