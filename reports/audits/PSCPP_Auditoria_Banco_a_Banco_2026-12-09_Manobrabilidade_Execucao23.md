# PSCPP — Manobrabilidade — execução 23 — MAN-1634

## Reconciliação
- Main: `eb51b7fca01f3bb35f6f1cbb6717aee935c028e4` é head do PR #402; a main publicada permanece `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico da main: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Loader da branch #402 antes da alteração: `8280a4b734147272b20789fc0cae73310a037225`.
- Catálogo: `data/study/bibliography.js`, entrada `pna-v3::ch9-s12`; não foi necessária alteração do catálogo.

## Revisão individual
MAN-1634 tinha o mesmo núcleo genérico sobre corrente que MAN-1040, além do preâmbulo artificial. A página 281 do PDF da Biblioteca (página impressa 272), §12.3, foi lida diretamente. Após as equações (114)–(115), Lewis identifica Uc como velocidade de corrente/deriva e a direção da corrente como recíproca ao set, ambas referidas a eixos fixos à Terra. A fonte também diferencia corrente modesta e quase uniforme em mar aberto de correntes não uniformes em águas restritas.

## Correção implementada em branch
- Novo objetivo: convenção de definição do vetor de corrente (Uc, direção recíproca ao set, referencial terrestre), distinto da consequência operacional já testada em MAN-1040.
- Cinco alternativas reconstruídas; D permanece o gabarito.
- ID, módulo, topic_code, tópico e estado de atividade permanecem herdados do registro canônico; banco canônico não foi alterado.
- Fonte: Lewis, PNA III, Chapter IX §12.3, p.272 impressa / PDF p.281.
- Comparação temática explícita com MAN-1040, MAN-339, MAN-391, MAN-444, MAN-445, MAN-497, MAN-551, MAN-604, MAN-710, MAN-763 e MAN-815. Não é declaração de deduplicação semântica exaustiva de todo o banco.

## Arquivos
- `data/question-restorations/manobrabilidade-fontes-lote-160.json`
- `lib/question-restorations.js` — import e inclusão em `auditedContentEdits.manobrabilidade`.

## Gates herdados do PR #402 antes deste commit
- Audit Main Question Banks: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- validate: FAILURE.
- Workers Builds: FAILURE.
- Preview Vercel do head anterior `eb51b7fca01f3bb35f6f1cbb6717aee935c028e4`: READY, deployment `dpl_FQG3KEhGN1VooN2bjnZM2SgVCnte`.
- Produção: READY apenas para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.

Este novo commit ainda precisa de CI, runtime, filtros e HTTP smoke. Não fazer merge enquanto gates falharem ou validações funcionais estiverem pendentes.

## Integridade
Nenhum dado de usuário, histórico, estado de atividade, banco separado do Simulado PSCPP ou questão em quarentena foi alterado. O banco canônico não foi alterado.