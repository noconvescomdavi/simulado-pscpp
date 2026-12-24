# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 12

Data: 2026-12-08
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação da versão vigente
- Branch main confirmada pela API do GitHub: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob histórico reconfirmado nas auditorias anteriores: `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- PR #410 baseia-se nesse SHA; head `72c7d5d73d9ad5a60f31fccd1b83e03e1144d977`.
- PR #410 aberto e draft. A alteração MAN-1376 está na restauração `data/question-restorations/manobrabilidade-a601-man1376.json` e no loader `lib/question-restorations.js`; não modifica o banco canônico.
- Banco separado do Simulado PSCPP e dados de usuários não foram modificados.

## Progresso técnico e editorial reconciliado
- MAN-1117: correção editorial proposta no PR #408; não publicada.
- MAN-1376: correção de atribuição bibliográfica para IMO A.601(15), Anexo §1.2 e §§3.1–3.3, proposta no PR #410; gabarito A e ID preservados. Ainda exige revisão independente e validação funcional.
- MAN-1374–1383: issue #409, triagem; sem homologação integral.
- MAN-1384–1403: triagens estruturais registradas nas issues #232 e #233.
- MAN-1404–1413: triagem estrutural e fontes pendentes, issue #234.
- MAN-1414–1423: triagem estrutural e ressalvas de fonte, issue #235.
- MAN-1424–1433: triagem estrutural, issue #236.
- MAN-1434–1443: triagem estrutural, issue #237.
- MAN-1444–1453: triagem estrutural; MAN-1450 contém assertiva duplicada, issue #238. Nenhuma homologação bibliográfica integral foi inferida desses registros.
- Próximo lote histórico indicado: MAN-1454–1463; antes de iniciar, verificar issue/PR concorrente e confirmar que não há trabalho posterior já registrado.

## CI e deploy do PR #410
Head: `72c7d5d73d9ad5a60f31fccd1b83e03e1144d977`.
- GitHub Actions `audit`: SUCCESS.
- GitHub Actions `validate`: FAILURE.
- Cloudflare Workers Builds: FAILURE.
- Status agregado GitHub: PENDING, contexto Vercel informa “Vercel is deploying your app” e aponta para https://vercel.com/estibordo/estibordo-pscpp/5PSJMaVyxBM1rTuUMcHAB6GM4Epc.
- Consulta de detalhes/eventos Vercel por esse deployment ID retornou 404; não declarar preview READY nem ERROR.
- Última confirmação de produção registrada na issue #409: READY para main `b3db0c3...`. Não foi possível reconfirmar novo deployment de produção nesta execução.
- Não houve merge nem publicação das alterações dos PRs #408/#410.

## Biblioteca
Listagem de `/PSCPP_Auditoria/Checkpoints` mostrou checkpoints antigos até 2026-11-02, mas nenhum com o prefixo `PSCPP_Auditoria_Banco_a_Banco`. A tentativa de salvar checkpoint novo na Biblioteca em execuções anteriores retornou `library_storage_limit_exceeded`. Este registro fica versionado no GitHub; a cópia na Biblioteca permanece pendente.

## Próximo passo
Permanecer em Manobrabilidade. Verificar o lote MAN-1454–1463 e revisar individualmente com fontes primárias acessíveis; não homologar por triagem. Reconciliar PRs #402, #404, #406, #407, #408 e #410 antes de qualquer integração. Resolver falhas de CI/Workers e confirmar Vercel READY no SHA correto. Só então considerar merge. Não avançar para Navegação em Águas Restritas enquanto Manobrabilidade estiver pendente.
