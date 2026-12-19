# PSCPP_Auditoria_Banco_a_Banco — execução 41
## Banco: Manobrabilidade
Data: 11/12/2026

### Reconciliação
- Main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json.
- Blob SHA-1: 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- PR #422; branch audit/manobrabilidade-1634-1643; head consultado 20b263a0b337c8a26e63587d97256804c796e416.
- Compare: 40 commits à frente, zero atrás. A execução de CI usa merge sintético 43109a3f20f52f22babc585ad0c1161cb0d092d6 (20b263a integrado temporariamente à main para validação), não é merge definitivo.
- Serving em main: lib/question-banks-source.js; lib/question-restorations.js; filtros em lib/question-filters.js. O catálogo de taxonomia não está em data/taxonomy/manobrabilidade.json (404); localizar por busca no repositório antes de editar.

### Resultado de runtime
Workflow PSCPP Integral Bank Audit, run 48775586321:
- Aprendizagem, validação estrutural, auditoria semântica, auditoria integral e complete source-layer quality gate: SUCCESS.
- Teste runtime/filtros MAN-1634–1645, MAN-1647–1648 e MAN-1649–1658: SUCCESS; 24 questões ativas, IDs/gabaritos/taxonomia preservados, localizadores/filtros servidos e sem duplicidade exata de enunciado.
- Job termina FAILURE em validate:taxonomy:arte-naval, antes do build. Relacionado às expansões AN-C10, IDs esperados ANV-1520 em diante. Não é falha de Manobrabilidade e não foi corrigido aqui.
Workflow CI, run 48775586291:
- Falha no step “Complete assertion stems and shared component regression”, especificamente ANV-0006: hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f; esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454.
- Validação estrutural de todos os 14.538 registros: SUCCESS; aprendizado: SUCCESS. O gate falha antes de build e E2E.

### Itens individuais
MAN-1659 D, MAN-1660 E, MAN-1661 A, MAN-1662 B e MAN-1663 C foram objeto de cotejo documental anterior com Lewis, Principles of Naval Architecture, Second Revision, Vol. II (1988). Conceitos principais compatíveis; permanecem pendentes revisão completa da redação/alternativas, unicidade, localizadores e taxonomia. Não foram alterados nesta execução. MAN-1662 tem dependência de reconciliação com bibliografia/catalogação da Section 3. Não declarar aprovação técnica individual.

MAN-1654 teve correção de enunciado e alternativa no lote 144 e runtime foi aprovado no teste de 24 itens referido acima. Nenhum dado de aluno foi alterado; nenhuma questão em quarentena foi reativada por esta execução.

### Vercel
- Preview dpl_9LMEc2qp53Xg369f5ME8PRrwzuzy: READY, SHA 20b263a0b337c8a26e63587d97256804c796e416, branch audit/manobrabilidade-1634-1643.
- Produção mais recente consultada: dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX, READY, target production, SHA main b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Portanto o PR não está publicado em produção.

### Biblioteca e persistência
Busca Library por prefixo PSCPP_Auditoria_Banco_a_Banco não encontrou checkpoint com esse título exato. Foram encontrados relatórios/blocos antigos de Manobrabilidade, mas não substituem o checkpoint desta fila. Esta execução fica registrada no repositório; não se afirma upload na Biblioteca.

### Próximo lote
1. Continuar apenas Manobrabilidade.
2. Localizar o catálogo/taxonomia real com busca de conteúdo do repositório e validar Section IDs contra bibliografia vigente.
3. Concluir revisão integral MAN-1659–1663, reconstruir texto/alternativas/justificativas e criar override versionado somente com evidência suficiente.
4. Testar runtime, filtros, facetas e IDs preservados.
5. Reexecutar workflows; separar falhas globais AN-C10 e ANV-0006 das regressões do banco.
6. Integrar PR #422 somente quando as proteções permitirem; confirmar novo deployment production READY para o SHA integrado.
7. Não iniciar Navegação em Águas Restritas enquanto Manobrabilidade estiver pendente.
