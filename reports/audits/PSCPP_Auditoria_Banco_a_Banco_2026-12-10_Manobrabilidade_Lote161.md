# PSCPP — Auditoria banco a banco — Manobrabilidade — lote 161

Data: 10/12/2026
Base: main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
Banco canônico: `data/questions/manobrabilidade.json`
Blob canônico: `7d91a960b5901e1595e723d0382ddd3693616a62` — 4.089 registros
PR cumulativo: #402 — branch `audit/manobrabilidade-lote-139-track-reach-20261203`

## Escopo desta execução

Revisão individual e restauração editorial de MAN-1649–MAN-1653. Não foi alterado o banco canônico. Foram preservados IDs, gabaritos originais, módulo, topic_code e estado dos registros.

## Fonte primária consultada

Larsson, Lars; Raven, Hoyte C. *Ship Resistance and Flow* (2010), PDF da Biblioteca, arquivo `LARSSON C. Ship resistance and flow..pdf`, Google Drive ID `13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ`.

As páginas foram lidas em texto e inspecionadas visualmente:
- PDF p.28 / página impressa 11: Chapter 3, §3.2, eqs. (3.11) e (3.13), definições de Reynolds e Froude.
- PDF pp.28–29 / páginas impressas 11–12: §3.3.1, requisitos de similitude.
- PDF p.30 / página impressa 13: Chapter 4, §4.1, eq. (4.1), definição do coeficiente de resistência total, e §4.1.2, decomposição das componentes.
- PDF p.50 / página impressa 31: Chapter 5, §5.5, eqs. (5.31)–(5.32), resistência de formação de ondas e fluxo de energia radiada.
- PDF pp.70–71 / páginas impressas 51–52: Chapter 6, §6.2.1, condição de não deslizamento e camada limite; eq. (6.1), tensão de cisalhamento; §§6.2.2–6.2.3.

## Evidência por ID

| ID | Gabarito preservado | Localizador | Conclusão documental |
|---|---:|---|---|
| MAN-1649 | D | Ch.4 §4.1 eq.(4.1), p.13; §4.1.2 | RT é a resistência total; não é somente uma componente. |
| MAN-1650 | E | Ch.6 §6.2.1 eq.(6.1), pp.51–52; Ch.4 §4.1.2 p.13 | A resistência friccional está ligada ao cisalhamento viscoso na superfície molhada. |
| MAN-1651 | A | Ch.5 §5.5 eqs.(5.31)–(5.32), p.31 | Resistência de ondas relaciona-se à energia radiada; potência = resistência × velocidade. |
| MAN-1652 | B | Ch.3 §3.2 eq.(3.11), p.11 | Rn = UL/ν; parâmetro de similitude viscosa. |
| MAN-1653 | C | Ch.3 §3.2 eq.(3.13), p.11 | Fn = U/√(gL); parâmetro de similitude gravitacional/superfície livre. |

## Implementação

- Novo arquivo: `data/question-restorations/manobrabilidade-fontes-lote-161.json`.
- Loader: `lib/question-restorations.js`, import de `manFontesLote161` e inclusão no mapa `auditedContentEdits.manobrabilidade`.
- O catálogo já contém a obra `larsson-resistance` e capítulos 3–6; nenhum item de catálogo foi alterado.
- A função `applyContentEditorialRestoration` continua sendo a camada de aplicação dos overrides auditados.
- O lote contém cinco alternativas A–E por item e preserva os gabaritos D/E/A/B/C.

## Validação e limitações

Read-back GitHub e parse/validação estrutural devem ser concluídos no SHA atualizado. CI, build, runtime, filtros, seleção real e HTTP smoke ainda não foram executados para este novo HEAD. Nenhuma aprovação técnica global é declarada.

O CI anterior falhava em ANV-0006 também na baseline da main; isso é uma falha preexistente, mas não substitui os novos checks. Não se removeu nem se enfraqueceu gate algum.

## Proteções

Nenhuma alteração no banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade ou questões em quarentena. Sem merge ou publicação de produção nesta execução.

## Próximo lote

Continuar em Manobrabilidade: revisar MAN-1644–MAN-1648, reconciliar os PRs abertos concorrentes (#402, #404, #411, #417 e demais PRs de Manobrabilidade), executar runtime/filtros/HTTP smoke e resolver os gates antes de qualquer integração.
