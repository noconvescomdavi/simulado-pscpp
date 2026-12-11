# PSCPP_Auditoria_Banco_a_Banco — execução 32
Data: 2026-12-11
Banco ativo: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação
- main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- banco canônico: data/questions/manobrabilidade.json
- blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- registros: 4.089
- serving: lib/question-banks-source.js
- restaurações: lib/question-restorations.js
- filtros/facetas: lib/question-filters.js; catálogo runtime gerado no build.
- PR #422 inclui lotes 140–143, 19 IDs: MAN-1634–1645, MAN-1647–1648 e MAN-1649–1653. MAN-1646 está no PR #404.

## Cotejo primário novo: Larsson & Raven
Arquivo da Biblioteca: LARSSON C. Ship resistance and flow..pdf (Drive ID declarado no pack: 13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ).
Páginas PDF 27–29: Chapter 3 §§3.1–3.3.2, páginas impressas 10–12.
Páginas PDF 30–33: Chapter 4 §§4.1.1–4.1.2, páginas impressas 13–15.
Trecho adicional indexado da obra: Chapter 6 §6.3.4, página impressa 56; flat-plate friction/extrapolation lines.

### IDs 1649–1653
- MAN-1649: gabarito canônico D, override A. §4.1.1 define o coeficiente de resistência total a partir de RT; §4.1.2 divide resistência viscosa e de ondas. A alternativa A é a única compatível com resistência longitudinal total e parcelas viscosas/de ondas; D descreve força transversal. Mudança D→A agora tem suporte primário direto nas pp.13–15.
- MAN-1650: E. §4.1.2, p.15, afirma que atrito da placa plana é exclusivamente devido às forças tangenciais entre superfície sólida e água; Chapter 6 §6.3.4 trata atrito de placa plana e linhas de extrapolação. A letra E é sustentada. A taxonomia ch6 é coerente com o tópico de resistência viscosa, mas tracking.section deve manter explícita a referência cruzada a §4.1.2 e §6.3.4.
- MAN-1651: A. §4.1.2, p.15, distingue energia removida por ondas quebrando (wave-breaking resistance) e energia radiada pelo sistema de ondas (wave-pattern resistance). A letra A é sustentada.
- MAN-1652: B. §§3.2–3.3.1, pp.10–12, definem Rn=UL/ν e exigem igualdade para efeito correto da viscosidade. A letra B é sustentada.
- MAN-1653: C. §§3.2–3.3.2, pp.10–12, definem Fn=U/√(gL), associam sua igualdade à escala correta de ondas/efeito gravitacional e explicam a escolha prática em ensaios. A letra C é sustentada.

Os localizadores impressos foram cotejados diretamente no PDF. Não foi feita inspeção de figuras/fórmulas rasterizadas; a validação acima usa o texto extraído e equações legíveis no texto. A identificação completa da folha de rosto/copyright da edição deve permanecer registrada como pendência se não for recuperável pelo texto do PDF.

## Correção de metadados do pack
O objeto audit superior dizia answer_keys_preserved=true, embora MAN-1649 tenha mudança deliberada D→A. Corrigido para false e acrescentado answer_key_changes com a alteração documentada. Commit: 45970499bee8b8c3cc20ee89b7316902a6d1544d. Blob atualizado: d53486c0546bc61f1188bfe613e64de85b70d3be.

## Testes no head anterior f9bcccfeff7e4db51f3741c60370fe27fde6dcfe
- Teste dedicado: SUCCESS; 19 questões ativas, IDs/gabaritos/taxonomia, localizadores/filtros servidos e sem duplicidade exata de enunciado.
- Full Question Bank Audit: SUCCESS.
- Audit Main Question Banks: SUCCESS.
- PSCPP Integral Bank Audit: FAILURE em validate:taxonomy:arte-naval. O log mostra expansões AN-C10-... sem question_type/provenance e IDs esperados ANV-1520 em diante; problema fora do diff de Manobrabilidade. Não foi demonstrado baseline integral nesta execução, portanto não o classifico como falha preexistente comprovada.
- CI: FAILURE em Complete assertion stems... por ANV-0006 (hash atual 6851ac... vs esperado 14b37b...). A execução baseline da main em 2026-12-03 falhou no mesmo teste e com os mesmos hashes; baseline comprovada.
- Main protegida; sem merge.

## Vercel
- SHA f9bccc...: Preview anterior, não é o head atual.
- Novo SHA 45970499...: deployment dpl_293jh1dJqHnSqmE1BYYLfhDX95B5, BUILDING.
- Production: READY apenas na main b3db0c3...; nenhuma correção deste PR publicada.

## Estado e invariantes
- Banco canônico não alterado.
- Banco separado do Simulado PSCPP não alterado.
- Nenhum dado de aluno, histórico, estado de atividade, Neon ou quarentena alterado.
- PR #422 OPEN, não merged.
- PRs concorrentes continuam abertos; #404 contém MAN-1646 e #411 sobrepõe parte de MAN-1624–1631 com #417.
- Biblioteca: busca pelo prefixo PSCPP_Auditoria_Banco_a_Banco não retornou checkpoint correspondente. Issue #418 é o checkpoint durável alternativo.

## Próximo lote
Permanecer em Manobrabilidade. Verificar workflows/Preview do SHA 45970499...; corrigir somente regressões demonstradas; revisar MAN-1654 em diante e reconciliar todos os PRs abertos de Manobrabilidade antes de merge. Não iniciar Navegação em Águas Restritas enquanto houver pendências.
