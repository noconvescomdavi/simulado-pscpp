# PSCPP_Auditoria_Banco_a_Banco — execução 58 — Manobrabilidade
Data: 2026-12-27

## Reconciliação da versão
- Repositório: noconvescomdavi/simulado-pscpp
- Main SHA: ed166b3cab90597c527b286c8fe526d873f1260d
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros: 4.089
- Catálogo: data/study/bibliography.js
- Serving: lib/question-restorations.js -> auditedContentEdits.manobrabilidade -> applyContentEditorialRestoration
- PR ativo para MAN-1667: #433, branch audit/manobrabilidade-man1664-cpp-20261227
- PR #432 continua aberto e contém os lotes MAN-1741–1780; não foi alterado nesta execução.

## MAN-1667 — revisão e correção
Fonte primária consultada diretamente na Biblioteca:
Lewis, Edward V. (ed.), Principles of Naval Architecture, Volume II, Second Revision, 1988, PDF original “Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf”.

Evidência:
- Chapter VI, §1.4 Propulsive Efficiency: página impressa 130 / PDF 139. Define a eficiência propulsiva como o coeficiente quase-propulsivo multiplicado pela eficiência de transmissão do eixo.
- Chapter VI, §4.7 Propulsive Efficiency: página impressa 153 / PDF 162. Expande o coeficiente quase-propulsivo como eficiência do casco × eficiência rotativa relativa × eficiência do propulsor em água aberta.
- Transições de seções confirmadas no sumário e no texto do PDF: Section 1 começa p.126 (PDF 136); Section 2 começa p.131 (PDF 140); Section 3 começa p.143 (PDF 152); Section 4 começa p.145 (PDF 154); Section 5 inicia p.153 (PDF 162).

Defeito comprovado:
- O pack anterior citava §1.4 como p.139/PDF 148; o localizador estava deslocado. Corrigido para p.130/PDF 139.
- O catálogo PNA II deslocava os intervalos das Sections 1–4, com sobreposição incorreta: 136–139, 140–151, 152–154, 154–162.
- O teste dedicado validava a faixa errada de Section 1.

Correção implementada no PR #433:
- MAN-1667 mantém ID e gabarito B; o override reconstrói o enunciado para distinguir eficiência propulsiva, coeficiente quase-propulsivo e eficiência em água aberta.
- Alternativa B: produto do coeficiente quase-propulsivo pela eficiência de transmissão do eixo.
- Justificativa explica a razão PE/PD e a decomposição do coeficiente quase-propulsivo em eficiência do casco, eficiência rotativa relativa e eficiência do propulsor em água aberta.
- Localizador corrigido: §1.4, p.130/PDF 139; conferência cruzada §4.7, p.153/PDF 162.
- Catálogo corrigido: Section 1 pp.126–130; Section 2 pp.131–142; Section 3 pp.143–144; Section 4 pp.145–153.
- Teste dedicado atualizado para verificar os dois localizadores, as quatro faixas de catálogo, serving, gabarito, cinco alternativas, taxonomia, filtros por obra/seção/consulta e preservação de active/status, module, topic_code, tags, taxonomy e validation; tracking.chapter/topic/module permanecem, e MAN-1664 recebe apenas refinamento de tracking.section para §10.6.

## Commits da execução
- Pack MAN-1667 + localizador: ba098b3f95a32a68bfaa111a8ddcf6fb5abc8dc4
- Catálogo PNA II: cf3e2df5034a2eeafc6fe9c7b3c4db11c4455a9b
- Teste de faixas/localizadores: 5d0590314b9a8eb6b00a4d38e99a84659ae5fa12
- Correção final das asserções de fonte e catálogo: bf5eae4864600441714c242b46cca8c13b978022
- Teste de filtros por obra, seção e consulta: 661148fd9f55fcf9a9a8c38e7cd870994262c8c7
- Teste de preservação de module, topic_code, tags, taxonomy e validation: 8fde07fd8e0ade54790bfb4b906e52310bc96193
- Ajuste do teste para permitir o refinamento documentado de tracking.section em MAN-1664: d00ccbcb71093a020b9953e94cdfc6cdf6fb1051
- Correção do regex §10.6 no teste: 1f2ad2cef4864936b05dafd7aa0854605656b075
- HEAD de código para validação final: 1f2ad2cef4864936b05dafd7aa0854605656b075

## Testes e publicação
- O gate dedicado MAN-1664 do HEAD 1f2ad2c terminou SUCCESS: npm ci, teste (incluindo filtros por obra/seção/consulta e invariantes) e npm run build passaram. O teste intermediário 8fde07f falhou por igualdade literal excessiva de tracking.section em MAN-1664; a asserção foi corrigida para aceitar o refinamento válido para §10.6, e o novo run passou. Audit Main e Full Bank Audit do HEAD anterior foram SUCCESS.
- Preview do commit c4d844a5 (descendente do código 1f2ad2c, sem mudanças de código após o gate) chegou a READY: deployment dpl_2m9GFnAbhJEt57NfwGF5ccG356ed. O checkpoint final afda573bfcee299fca8b05c29688ab36248995a4 tem deployment próprio ainda BUILDING: dpl_8wihiqDXFBh2yUiEiJ2macQ6coST. Production permanece READY somente para main ed166b3.
- Production READY somente para main ed166b3cab90597c527b286c8fe526d873f1260d; as correções não estão publicadas.
- PR #433 permanece OPEN/DRAFT; sem merge. A consulta ao endpoint de proteção de main retornou 403 Resource not accessible by integration; não contornei nem tentei forçar merge.
- PR #432, #434 e #435 permanecem abertos; não foram integrados.
- CI do HEAD bf5eae4 falhou na etapa Complete assertion stems and shared component regression com os mesmos hashes actual/expected do CI da main ed166b3; comparação direta dos logs confirmou falha idêntica, portanto baseline, não regressão. PSCPP Integral Bank Audit falhou por expansão de Arte Naval AN-C10 com IDs esperados ANV-1539–ANV-1569 e campos question_type/provenance ausentes; é falha fora do banco Manobrabilidade. O novo gate dedicado ainda precisa ser acompanhado.

## Biblioteca
- Busca pelo prefixo PSCPP_Auditoria_Banco_a_Banco não encontrou checkpoint recente.
- Pasta /PSCPP_Auditoria/Checkpoints contém apenas checkpoints antigos de 2026-11-02, sem arquivos com o prefixo solicitado.
- Este checkpoint deve ser carregado na Biblioteca; falhas anteriores reportaram library_storage_limit_exceeded. Nenhum arquivo existente foi apagado.

## Próximo lote
Permanecer em Manobrabilidade. Acompanhar os checks do PR #433 no HEAD final, comparar falhas com baseline main e corrigir apenas regressões desta branch. Não avançar para Navegação em Águas Restritas antes de concluir e publicar Manobrabilidade. Reconciliar MAN-1664 e MAN-1667 já incluídas no PR #433 com os demais PRs de Manobrabilidade antes de qualquer merge.

Nenhum dado de aluno, histórico, estado active/status/quarantine, banco separado do Simulado PSCPP ou Neon foi alterado. Nenhuma questão em quarentena foi reativada.
