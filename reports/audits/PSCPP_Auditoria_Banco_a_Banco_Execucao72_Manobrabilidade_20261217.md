# PSCPP_Auditoria_Banco_a_Banco — Execução 72 — Manobrabilidade
Data: 17/12/2026

## Reconciliação
- Repositório: `noconvescomdavi/simulado-pscpp`
- Main/base observada: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob SHA-1 vigente: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Inventário: 4.089 registros (metadado validation.total)
- PR: #422, branch `audit/manobrabilidade-1634-1643`, aberto, sem merge.
- HEAD desta execução: `f0c02d7815b8b6ed60dd4f1a4435385318c8ff5d`.

## Lote técnico — MAN-3900
- Fonte primária: IMO Resolution A.601(15), adotada em 19/11/1987, Annex §§1.2, 2.3, 3.2 e 3.3.
- I verdadeira: Annex 1.2 lista pilot card, wheelhouse poster e manoeuvring booklet.
- II verdadeira: Annex 3.2 exige wheelhouse poster permanentemente exposto no wheelhouse e com dados gerais/características de manobra.
- III falsa: Annex 3.3 afirma que algumas informações do booklet devem ser obtidas de trials.
- IV falsa: Annex 2.3 exige alteração das informações após modificação/conversão que possa alterar características de manobra ou dimensões extremas.
- Gabarito A coerente e único entre as combinações existentes.
- Defeito editorial confirmado: justificativa anterior genérica. Correção proposta na restauração: explicação por assertiva com referência aos dispositivos acima.
- A qualidade do registro bruto retorna `active:false`, motivo `stem-quotes-source-answer`; o objeto após `restoreCompleteNotebookStem` retorna `active:true`. Contudo, o pipeline reexecuta `applyContentEditorialRestoration` no final e preserva o estado canônico de qualidade. O runtime, portanto, não entrega MAN-3900. Por instrução de não reativar questões em quarentena por padrão, o item permanece excluído; teste atualizado para exigir essa preservação e conferir a justificativa restaurada sem publicar/reativar a questão.

## Alterações na branch
1. `data/question-restorations/notebook-complete-stems.json`: adicionada explicação tecnicamente fundamentada para MAN-3900.
2. `lib/notebook-stem-restorations.js`: explicação restaurada passa a ser aplicada independentemente da existência de `edit.options`.
3. `scripts/test-notebook-complete-stems.mjs`: teste específico confirma a quarentena canônica de MAN-3900 e verifica gabarito/justificativa restaurados, sem exigir presença no runtime.

Commits sequenciais: `76ffb41323648b5083e74787c43297c11d10d196`, `c47f96fc4ab5730d0318031fb9ce3f1a53d391cf`, `4395399e669d69e1ddb2058ca67c062ca7d43f20`, `f0c02d7815b8b6ed60dd4f1a4435385318c8ff5d`.

## CI e regressões
- No SHA `d003a5c`, CI falhou em `test:notebook-complete-stems`: `MAN-3900` estava ausente do runtime; effective raw quality `active:true`, raw quality `active:false` (`stem-quotes-source-answer`). O teste não refletia a última reaplicação de conteúdo que preserva a quarentena canônica.
- `Audit Main Question Banks`: SUCCESS.
- `Full Question Bank Audit`: SUCCESS.
- Lotes Manobrabilidade 171, 172, 174–176, 180–184: SUCCESS.
- `PSCPP Integral Bank Audit`: FAILURE no gate de taxonomia de Arte Naval, com expansões `AN-C10-*` sem `question_type`/`provenance` e IDs esperados ANV-1532+; não pertence ao banco desta rodada.
- Novo SHA `f0c02d7`: ainda sem workflow run retornado na consulta.

## Vercel
- Preview do SHA `d003a5c`: READY (`dpl_65J5GFEy75pShXitapyV3tufHbJH`).
- Preview do SHA `f0c02d7`: QUEUED na última consulta (`dpl_5ytvBVF5qqSZx1bmbmDnrU4FEY3c`).
- Produção continua na main anterior; nenhuma alteração deste PR publicada em produção.

## IDs e saldo
- Revisão individual cotejada nesta execução: MAN-3900.
- Correção técnica/editorial de gabarito: nenhuma; chave A mantida.
- Justificativa restaurada no pacote de restauração, mas item permanece em quarentena no serving.
- IDs MAN-B003-13, MAN-B004-13 e MAN-B006-13 continuam com validação dinâmica/serving pendente conforme checkpoints anteriores; não foram reabertos nesta execução.
- Total de IDs tecnicamente homologados integralmente nesta execução: 0.

## Próximo lote
Permanecer em Manobrabilidade. Aguardar CI do SHA `f0c02d7`; verificar a asserção específica de MAN-3900 e a cadeia de filtros; avançar em revisão individual com fonte primária e registrar hashes por item. Não reativar MAN-3900 sem revisão/aprovação explícita. Não avançar para Navegação em Águas Restritas antes de concluir Manobrabilidade.
