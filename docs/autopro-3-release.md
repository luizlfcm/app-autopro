# Auto Pro 3.0 — staging / contrato de catálogo
Branch de revisão: autopro-3-preview. Não fazer merge nem publicar antes de aprovação do conteúdo e do preview pelo proprietário. Os três arquivos do catálogo automotivo receberam somente metadados de aprovação do conteúdo; nenhuma composição, quantidade, procedimento, categoria, acesso ou restrição foi modificada. Os catálogos complementares e os PDFs estáticos existentes permanecem intocados.

## Registro do aceite — 25/12/2026
- Luiz confirmou o retorno técnico de João Silva: fórmulas automotivas R2 aprovadas sem alterações e sem objeção. Este registro documenta o retorno informado pelo proprietário; não constitui laudo assinado nem comprovação de ensaio individual.
- Escopo: 80 fichas automotivas principais + 7 adicionais. Não abrange o projeto Fábrica da Limpeza nem altera o catálogo complementar de limpeza do Auto Pro.
- A referência comercial aceita passa a ser margem de contribuição de 20% a 25%; 30% e 40% são metas superiores, não bloqueios automáticos. O proprietário informou que, pelo observado, as fichas estão dentro da faixa saudável ou acima dela.
- R26 contém custos parciais e simulações; manter os valores como indicativos, sem garantir margem, preço competitivo ou lucro líquido. Usar rendimento vendável, despesas e cotações reais.
- O marcador review.approval = "content-approved" registra o aceite do conteúdo R2, sem alterar review.status, condições de segurança, densidade pendente, limites de escala ou production.approved. Aprovação do conteúdo não equivale à autorização para escalonamento automático; não liberar lotes ou parâmetros sem metadados completos e aprovados.
- Próxima entrega: sincronizar PDF definitivo e ficha no app; homologar fabricação guiada com unidades, rendimento e escalas documentadas, seguida de revisão visual e autorização final de Luiz.

## Como liberar uma ficha revisada
Após aprovação técnica, atualizar conjuntamente os campos de composição, preparo, diluição, cuidados, erros, descrição e informação comercial da ficha original (preservar id, categoria, acesso). Para habilitar o planejamento e fabricação guiada, incluir o campo production. Exemplo de esquema fictício, não é uma fórmula:
```json
{"approved":true,"revision":"2026-12-r1","base":100,"unit":"L","pilot":5,"allowedVolumes":[5,100],"classification":["economic","beginner"],"commercial":"Custo aproximado e preço de revenda por L, conforme cotações e premissas","ingredients":[{"name":"Insumo líquido de exemplo","qty":10,"unit":"L","kind":"fixed"},{"name":"Insumo sólido de exemplo","qty":500,"unit":"g","kind":"fixed"},{"name":"Ajuste de exemplo","unit":"mL","kind":"adjust"},{"name":"Água","unit":"L","kind":"complete"}],"steps":[{"text":"Passo aprovado, referindo-se às quantidades do lote selecionado."},{"text":"Exemplo de etapa com tempo aprovado.","seconds":120}]}
```
Não usar este exemplo no catálogo real. Somente inserir approved:true após aprovação da ficha e das escalas listadas. O valor base deve constar de allowedVolumes; ajustes e água de fechamento não recebem regra de três. Líquidos L/mL, sólidos kg/g. Não trocar massa por volume sem densidade. Instruções do modo guiado precisam valer para TODAS as escalas permitidas; quando houver procedimento diferente, não liberar o escalonamento até documentar procedimento específico. Sem metadados válidos a ficha permanece apenas de referência; não habilita fabricação guiada nem cálculo proporcional. Os PDFs e o app devem ser gerados a partir do mesmo conteúdo aprovado. Manter anúncio de 80 fórmulas, independentemente dos extras.

## Testes antes de liberar
- Acesso por aluno, prévia, conteúdos opcionais, guia incluso no curso completo, downloads e checkout; não mudar permissões comerciais.
- Busca, filtros, histórico, favoritos, retorno pelo botão do navegador; Android e iPhone.
- Lotes permitidos, medidas, quantidades de ajuste, timer, caderno, custos e lista de compras; testar uma ficha aprovada real.
- Importar/exportar backup local; dados privados por perfil. Não importar permissões de acesso.
- PDF automotivo e complementar atualizados, consistentes e com identidade própria. 
- Teste de instalação e consulta; sem prometer conteúdo offline completo.

## Pendências de infraestrutura
A autenticação legada usa identificação por email sem comprovação de posse e tem atalhos/fallbacks de acesso que devem ser auditados. Não conectar dados privados ao Supabase/Redis até introduzir sessão autenticada com identidade verificada, autorização server-side, regras por usuário, migração e testes. Não cachear API, checkout, PDFs protegidos ou catálogo integral no service worker. A versão atual mantém caderno local e backup exportável. Os geradores externos de rótulo/ficha e precificação não possuem contrato de prefill por URL; integração direta requer mudanças coordenadas nos outros repositórios. O app disponibiliza atalhos e cópia do nome sem alterar esses produtos.

## Publicação
Verificar diff e testes, revisar preview, validar fórmulas e arquivos finais com João, aprovar com Luiz, só então merge e publicação em produção. Sem mudanças no checkout, pagamento, webhook e banco durante esta etapa.
