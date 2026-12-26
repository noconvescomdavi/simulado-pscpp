# PSCPP — Auditoria banco a banco | Execução 30

**Banco ativo:** Manobrabilidade  
**Questão revisada nesta execução:** MAN-1765  
**Data:** 26/12/2026  
**Estado:** correção implementada em PR; testes e Preview em andamento; sem merge ou publicação em produção.

## 1. Reconciliação da versão vigente

- Repositório: `noconvescomdavi/simulado-pscpp`.
- `main`: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`.
- Blob canônico: `7d91a960b5901e1595e723d0382ddd3693616a62` (4.089 registros).
- Catálogo: `data/study/bibliography.js`.
- Loader/serving: `lib/question-restorations.js` e `lib/question-banks-source.js`.
- PR de trabalho: #432, branch `audit/manobrabilidade-1741-1743-fontes-20261224`.
- HEAD de código desta execução: `9e321d5013044d1a555ce876bce6dd76705fd90a`.
- Comparação com main: 136 commits à frente, 0 atrás; `mergeable=true`; PR OPEN/DRAFT.

A fotografia de entrada do PR #432 e os checkpoints recentes foram reconciliados com os arquivos atuais. O banco canônico e os dados do aluno não foram alterados.

## 2. MAN-1765 — cotejo individual

### Defeito no registro canônico

O enunciado era um molde operacional genérico (“discussão de segurança antes de uma manobra em baixa velocidade”), a frase interrogativa não se completava naturalmente, as cinco alternativas repetiam a mesma moldura verbal e a referência limitava-se a “Chapters 1–8”. O gabarito E apontava uma descrição ampla da não uniformidade do escoamento, não o detalhe específico da medição que a seção primária documenta.

### Fonte primária efetivamente consultada

Larsson, Lars; Raven, Hoyte C. *Ship Resistance and Flow* (2010), Chapter 8, §8.4.2 — “Wake Field/Flow Field Measurement”, página impressa 105, página 125 do PDF de 243 páginas.

Arquivo da Biblioteca: `LARSSON C. Ship resistance and flow..pdf`.  
[Google Drive — Ship Resistance and Flow](https://drive.google.com/file/d/13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ/view).

A seção define o campo de esteira nominal como o campo de velocidades na posição do propulsor medido para um modelo sem propulsor, distinguindo-o do campo com o propulsor em operação. Descreve uma régua de tubos de Pitot girada em torno do centro do eixo e posicionada em vários ângulos e raios para varrer o plano do propulsor. Especifica que são medidas as componentes axial, radial e tangencial.

### Correção implementada

- Enunciado substituído por pergunta direta sobre as componentes medidas no plano do propulsor.
- Cinco alternativas reconstruídas como conjuntos distintos de componentes/quantidades.
- Gabarito alterado de **E para B**; B é a única alternativa que contém simultaneamente axial, radial e tangencial.
- Justificativa reescrita com a configuração do ensaio e as três componentes explicitadas.
- Fonte atualizada para Chapter 8, §8.4.2, p.105 impressa / PDF p.125.
- Taxonomia de capítulo refinada para `larsson-resistance::ch8-s8-4-2`; `topic_code` 1.9, tópico, ID, módulo e identidade do aluno preservados.

### Duplicidade e cobertura

Comparação individual com MAN-097, MAN-080 e MAN-3817. MAN-097 testa a definição geral de esteira nominal; MAN-3817 inclui essa definição em sequência de assertivas. MAN-1765 foi redirecionada para um objetivo distinto: as três componentes medidas no ensaio convencional do campo de esteira nominal.

A busca no banco canônico identificou **47 registros** com o mesmo molde genérico “o tópico Esteira nominal precisa ser interpretado corretamente”, incluindo MAN-1765. Essa família repetitiva permanece como pendência de revisão em lote; a alteração de MAN-1765 não resolve os outros 46 registros.

## 3. Arquivos e commits no PR #432

| Arquivo | Alteração | Commit |
|---|---|---|
| `data/question-restorations/manobrabilidade-auditoria-man1765.json` | Novo override individual | `5ae025bdd4c0ffc8d1b77553a1e28f709aeae68a` |
| `lib/question-restorations.js` | Conexão do override a `auditedContentEdits.manobrabilidade` | `6220459fd7f7e29d0c2dd690a3828d8e08bf1f22` |
| `data/study/bibliography.js` | Cadastro de §8.4.2, página 105 | `37beb93dc545664024b4b71ef9cb59685522f690` |
| `scripts/test-manobrabilidade-1741-1743.mjs` | Asserções para gabarito, fonte, taxonomia, cinco alternativas e não duplicidade com MAN-097/MAN-3817 | `c2aac5a332de3b030cc68b8456f344424e4d58de` |
| `.github/workflows/manobrabilidade-1741-1743.yml` | Filtros PR/push incluem MAN-1765; nome do gate atualizado | `9e321d5013044d1a555ce876bce6dd76705fd90a` |

O pack usa override editorial; não altera o JSON canônico, `active`, `status`, histórico, respostas, tentativas ou outros dados de usuário.

## 4. Testes e gates

- Primeiro resultado do gate dedicado: FAILURE nos runs `51898163343` e `51898164838`. A causa foi no harness de teste: MAN-1765 foi adicionada às asserções, mas ficou ausente dos vetores `expected` e `allPackQuestions`, fazendo `mergedQuestions.find()` retornar `undefined`. Não foi uma falha da lógica de serving nem da questão.
- Correção do harness implementada no commit `13a6266c6f4001c98210ae941a576cb0df820363`: MAN-1765 agora consta no vetor esperado e na lista cumulativa de packs. Nova execução automática ainda precisa concluir.
- Vercel Preview do código MAN-1765: deployment `dpl_EK4cUZFAxwKGYPoRVrhsqsw7Pcg7`, SHA `13a6266`, estado `QUEUED`; checkpoint SHA `a7b867c` disparou `dpl_AJfeXc6vQenYcWWu9vitC7tb85Q3`, também `QUEUED`.
- CI, Audit Main, Full Audit e Integral Audit foram iniciados no HEAD do checkpoint; Audit Main e Full Audit já passaram, CI e Integral ainda estavam em andamento nessa fotografia. No HEAD anterior `08a8313`, CI falhou em ANV-0006 e Integral Bank Audit falhou em taxonomia de Arte Naval. Essas falhas são baseline anterior e precisam ser reconsultadas no novo SHA antes de qualquer integração.
- No HEAD do checkpoint `a7b867c`, os workflows globais estavam em andamento: CI run `51898338711`, Audit Main `51898338766`, Full Audit `51898338881` e Integral Bank Audit `51898338833`. No HEAD anterior `08a8313`, Audit Main e Full Audit passaram; CI falhou em ANV-0006 e Integral Bank Audit falhou em taxonomia de Arte Naval. As falhas anteriores são baseline conhecida, mas os resultados do novo HEAD ainda precisam ser aguardados antes de qualquer integração.

## 5. Produção

Último deployment Production READY consultado: `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`, SHA `ed166b3cab90597c527b286c8fe526d873f1260d`, domínio https://estibordo-pscpp.vercel.app.

Não houve merge do PR #432 nem promoção do Preview. A produção ainda não contém MAN-1765 corrigida.

## 6. Checkpoint e próximo lote

- PR: https://github.com/noconvescomdavi/simulado-pscpp/pull/432.
- Relatório desta execução: `reports/audits/PSCPP_Auditoria_Banco_a_Banco_Execucao30_Manobrabilidade_20261226.md`.
- Próximo lote: retomar o resultado do run `51898163343` e do deployment `dpl_ApxYHTvjauvm5ysAa5rn98C9d4kM`; depois continuar a revisão individual no mesmo banco, identificando IDs ainda não revisados e priorizando a família de 47 stems genéricos repetidos.
- Não iniciar Navegação em Águas Restritas antes de concluir e publicar Manobrabilidade.
- A fila posterior permanece: Navegação em Águas Restritas; Legislação e Regulamentação; Meteorologia e Oceanografia; Comunicações; Conhecimentos Gerais; por último, revisão residual de Arte Naval e recálculo do saldo vigente.

**Resultado desta execução:** MAN-1765 corrigida por override e conectada ao serving; cotejo primário concluído; teste e Preview pendentes; nenhuma integração à main ou publicação em produção.


### Armazenamento do checkpoint

O relatório desta execução foi versionado no GitHub. O upload na Biblioteca foi tentado e recusado com `library_storage_limit_exceeded`; nenhum arquivo anterior foi removido. A Biblioteca continua sem checkpoint com o prefixo solicitado.
