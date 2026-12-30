# PSCPP_Auditoria_Banco_a_Banco — execução 47
Data: 2026-12-26
Banco ativo: Manobrabilidade
Lote individual: MAN-1759
PR: https://github.com/noconvescomdavi/simulado-pscpp/pull/432

## Reconciliação da versão
- Repositório: `noconvescomdavi/simulado-pscpp`, default branch `main`.
- Main SHA: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- A versão da branch auditada deriva da mesma fotografia canônica; não houve alteração no banco canônico.
- PR #432: OPEN, DRAFT, mergeable; head de código antes do lote `b2225bf98bf987f0d3b1bf52d81678cd984742e5`.
- Serving: `lib/question-restorations.js` importa `manobrabilidade-auditoria-man1759.json` e inclui suas questões em `auditedContentEdits.manobrabilidade`; a aplicação editorial ocorre no caminho servido por `lib/question-banks-source.js`.
- Catálogo: `data/study/bibliography.js`, entrada `larsson-resistance`.

## MAN-1759 — revisão técnica individual concluída
- Registro canônico main: enunciado genérico/artificial sobre “segurança antes de manobra em baixa velocidade”; gabarito D; referência apenas “Chapters 1–8”. Não é fonte/localizador suficiente para o conceito cobrado.
- Override existente na branch: mantém ID MAN-1759 e gabarito D; reformula o enunciado para perguntar diretamente o significado de wave-making resistance; cinco alternativas distintas; justificação diferencia resistência viscosa, aerodinâmica, empuxo hidrostático e energia das ondas.
- Fonte primária autorizada: Larsson, Lars; Raven, Hoyte C., *Ship Resistance and Flow* (2010), Chapter 5, §5.5 “Wave Resistance”, página impressa 31, PDF da Biblioteca p.50, Eq. (5.31).
- Arquivo consultado: Biblioteca, `LARSSON C. Ship resistance and flow..pdf`, file id `file_00000000511c820ea31acd96d6b1771c`.
- Leitura direta da página PDF 50: o texto define a força líquida longitudinal resultante da distribuição de pressão sobre o casco como wave-making resistance; especifica a integração da pressão hidrostática e hidrodinâmica sobre a área molhada até a linha d'água ondulada, ponderada pela componente longitudinal da normal à superfície. O texto explica que o trabalho contra essa resistência fornece a energia do sistema de ondas. A energia das ondas é consequência energética, não a definição da força.
- Alternativa D do override é a única compatível: resultante longitudinal das forças de pressão sobre o casco na presença do padrão de ondas. A descreve cisalhamento viscoso; B força aerodinâmica; C empuxo hidrostático independente da superfície livre; E energia potencial sem relação com a pressão sobre o casco.
- Localizador do override: `Chapter 5, §5.5 — Wave Resistance, printed p.31 (Library PDF p.50), Eq. (5.31)`.
- Taxonomia: `larsson-resistance::ch5`; tópico `I-larsson-resistance-ch5-1-3-resistencia-de-ondas`.
- Gabarito D, ID, módulo, topic_code e identidade foram preservados. O registro canônico não foi sobrescrito; a correção é feita por override no serving.

## Teste adicionado nesta execução
- Arquivo: `scripts/test-manobrabilidade-1741-1743.mjs`.
- Blob anterior: `4073c00941856821dfa5a3c1df205da445151ef1`.
- Commit: `d58088bc450b86e11e0dc1c9701319d5b96d5815`.
- Asserções novas: gabarito D; cinco alternativas distintas; capítulo de taxonomia; página impressa 31; PDF p.50; Eq. (5.31); explicação de pressões hidrostática/hidrodinâmica e relação energética com as ondas.
- O teste valida o objeto final em `mergedQuestions`, portanto verifica a questão após o serving editorial, não apenas o JSON isolado.
- O run disparado para o novo SHA ainda precisa concluir; nenhum SUCCESS é presumido nesta execução.

## Situação cumulativa de Manobrabilidade
- MAN-1754: override servido com B homologado contra IMO A.601(15), Annex §§3.1–3.3; registro canônico D preservado.
- MAN-1775: correção de taxonomia no override para capítulo/tópico ch6-s4.
- MAN-1776: override corrigido contra Lewis PNA II, Chapter VI §10.7, p.233; gabarito A.
- MAN-1759: fonte primária agora conferida diretamente na cópia autorizada da Biblioteca; override D homologado para o conteúdo servido nesta execução.
- MAN-1770: comentário da execução 36 registra correção individual contra Lewis PNA II §3, pp.145–146; alerta de duplicidade automática foi resolvido editorialmente por override. A conclusão precisa ser reconciliada com o checkpoint 46, que ainda o listava pendente; o histórico mais recente do PR prevalece quanto à correção, mas o status do alerta automático deve ser documentado como “resolvido por comparação editorial, não por varredura integral”.
- MAN-1744: PR/teste contém asserção de §13.5, mas a execução 46 ainda a listou pendente; requer conciliação documental e evidência visual direta antes de declarar concluída.
- MAN-1754 sobreposição semântica e família de eficiência propulsiva continuam sem saldo completo de revisão individual.
- Outros IDs e hashes permanecem rastreados nos checkpoints anteriores do mesmo PR; não reabertos neste lote.

## Checks, PR e deploy
- HEAD da branch após alteração do teste: `d58088bc450b86e11e0dc1c9701319d5b96d5815`.
- PR #432 permanece OPEN/DRAFT; não convertido para ready, não merged.
- Últimos checks confirmados no HEAD anterior b2225bf: gate Manobrabilidade SUCCESS; Audit Main SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE. Os dois workflows globais com falha não foram demonstrados como regressões de MAN-1759; CI possui baseline ANV-0006; Integral Audit envolve taxonomia Arte Naval.
- Preview Vercel do checkpoint b2225bf: READY para SHA exato (deployment `dpl_DuZjDY4jaEdjLHBKhhBMj3AxxsQS`). Esse READY não abrange o novo SHA d58088b.
- Production: READY apenas para main SHA `ed166b3cab90597c527b286c8fe526d873f1260d`, deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`; nenhuma correção deste PR está publicada.
- Aguardar novo gate e Preview do SHA d58088b antes de considerar este lote validado operacionalmente.
- Sem merge/promoção nesta execução.

## Próximo lote
Permanecer em Manobrabilidade. Próximo: resolver MAN-1744 por inspeção visual da fonte Lewis PNA III §13.5 e conferir as figuras/equações, reconciliando o registro de pendência da execução 46 com a evidência no teste. Depois revisar a sobreposição semântica de MAN-1754 e o saldo da família de eficiência propulsiva; reconciliar todos os PRs concorrentes antes de integrar.

## Proteções
Nenhuma alteração em dados de alunos, histórico, estados active/status/quarantine, banco separado do Simulado PSCPP ou Neon. Não reativar itens em quarentena.
