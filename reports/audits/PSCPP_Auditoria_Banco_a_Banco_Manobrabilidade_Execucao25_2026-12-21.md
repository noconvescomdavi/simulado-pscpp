# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Execução 25
Data: 2026-12-21

## Estado
Em auditoria. MAN-1683 revisada individualmente e correção implementada no PR #419. Sem merge e sem publicação em produção.

## Main e bancos
Repositório: noconvescomdavi/simulado-pscpp.
Main baseline: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
Banco canônico data/questions/manobrabilidade.json: blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 questões.
Loader main: a337a1ae264aec158c7e7926e7f331070b40e4a4.
Source registry: 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed.
Bibliografia: e5ab2901f77987859aa4148b8b08189a508e7472.
Banco separado do Simulado PSCPP não alterado.

## Checkpoint anterior
Busca exata na Biblioteca pelo prefixo PSCPP_Auditoria_Banco_a_Banco não encontrou checkpoint anterior. A listagem de /PSCPP_Auditoria/Checkpoints não mostrou arquivos com esse prefixo. O artefato Exec24 estava anexado à conversa, mas não foi confundido com arquivo da Biblioteca.

## PRs concorrentes
- #419 OPEN, DRAFT, mergeable; branch audit/manobrabilidade-lemes-1669-1673-20261210.
- #427 OPEN, não draft; HEAD 5da2b275a1f8da54260cba557f4bcca536de1138; altera o mesmo loader.
- #422 OPEN, não merged; contém lotes antigos e possui bloqueios de CI/Integral Audit registrados no corpo.
Não realizar merge até resolver conflito de loader e aprovar os gates.

## Revisão individual MAN-1683
Banco canônico: ID MAN-1683, gabarito C.
Defeito: enunciado repetitivo, justificativa genérica e fonte errada/genérica (MSC.137(76), Annex 6 §§1–6).
Fonte primária: IMO MSC/Circ.1053, adotada em 16/12/2002; cópia documental com letterhead IMO hospedada pela Traficom:
https://www.traficom.fi/files/media/regulation/22701-MSC_1-Circ_1053_-_tulkinta_ship_manoeuvrability.pdf
Localizador: Annex, Appendix 4 §§1.2 e 2.1.1–2.1.4; página impressa 29 do apêndice / PDF p.31. §2.1.1 define ensaio direto como sequência ordenada de provas de giro para obter relação taxa de guinada em regime permanente versus ângulo do leme; §§2.1.2–2.1.4 tratam de instabilidade dinâmica e medições estabilizadas.

Correção no PR #419:
- Pack data/question-restorations/manobrabilidade-msc1053-1683.json, blob 85f98a90f6d2316e13e5b29fd9d411db031e0018.
- Teste scripts/test-manobrabilidade-man1683.mjs, blob 4f1f8ffb4d13c6c080253a4d00d8f0588cc6c685.
- Loader lib/question-restorations.js, blob 1caa0003729bc2f4850e1ad0026f9735cea546b6; import e serving map confirmados.
- package.json blob afa4114cb8db33c14e23ed5e494ad926760d1e58; teste incluído em validate.
- Commit mais recente no momento da leitura: 5218dc049e7dfa1a90f72fea9bdd7174cdb3824d.
- Enunciado e opções reescritos; gabarito C e ID preservados; source/taxonomy corrigidos para msc1053 / msc1053::app4; topic I-msc1053-app4-2-1-spiral-direto.
- Read-back dos quatro arquivos confirmou o conteúdo e o serving.
- Teste novo ainda não executado/aprovado nesta execução.

## Workflows e Vercel
Para SHA anterior a84b57b3610b080856f735a6738f138355caa308:
- Audit Main Question Banks SUCCESS (run 50803462151).
- Full Question Bank Audit SUCCESS (run 50803462183).
- CI FAILURE (run 50803462120), em test:notebook-complete-stems, ANV-0006: atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f, esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454. Fora do diff de Manobrabilidade; baseline histórica aponta falha equivalente, mas esta execução não refez o teste baseline.
- PSCPP Integral Bank Audit FAILURE (run 50803462157); causa ainda não extraída do log.
Para novo SHA 5218dc049e7dfa1a90f72fea9bdd7174cdb3824d, nenhum workflow run retornado ainda para eventos pull_request/push; status combinado contém Vercel pending.
Deployment Vercel dpl_AfgvJVEksSkAiDYZ6sHdtddBrQ6o, SHA 5218dc049e7dfa1a90f72fea9bdd7174cdb3824d: QUEUED, preview, não produção.
Deployment anterior dpl_4pnoZ2xfXerFHsV2qYHv3aS9bPfz estava READY apenas como preview para SHA a84b57b...
Produção não foi confirmada para os SHAs de correção. Sem merge.

## Próximo lote
Continuar exclusivamente Manobrabilidade: MAN-1685 (movimento a ré) com fonte primária específica; conferir MAN-3915 e revisão individual MAN-1675–1678. Aguardar workflows e deployment do SHA atual; resolver conflito de loader #419/#427 sem sobrescrever alterações. Não iniciar Navegação em Águas Restritas até concluir Manobrabilidade.

## Preservações
Sem alteração de banco canônico, banco separado, dados/histórico de aluno, estado de atividade, quarentena ou Neon.
