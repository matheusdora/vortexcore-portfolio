# 📚 Evidências para o portfólio

Use uma pasta `evidencias/` em cada projeto. Registre o cenário, como reproduzir, o resultado esperado e o resultado observado. Identifique material simulado como simulação e resultados do projeto como resultados observados. Use imagens autorizadas e exemplos com dados fictícios.

## Medprice — Modelo, tamanho e preço

1. Execute `node --test exemplos/medprice/variantes.test.mjs` na raiz. Registre o comando e o resumo dos testes.
2. Grave em modo mobile a troca de um modelo com o tamanho disponível para outro que esgotou. Depois, selecione uma variante em promoção e mostre a atualização do preço.
3. Salve a gravação e a descrição do comportamento em `projetos/medprice/evidencias/`. Use um tema de demonstração ou uma captura autorizada.

[Exemplo em JavaScript](exemplos/medprice/variantes.mjs) · [Testes com dados fictícios](exemplos/medprice/variantes.test.mjs)

## EXMED360 — Aceite do envio e confirmação via webhook

1. Monte um cenário com um pedido de envio, um aceite da API e um evento posterior de entrega. Use o mesmo identificador fictício no aceite e no evento.
2. Exporte os três registros como JSON ou capture a linha do tempo de uma demonstração. Marque o material como simulação.
3. Se houver material autorizado da AWS, acrescente uma nota curta de deploy com versão, serviço atualizado, checagem e procedimento de reversão.

Exemplo de registros normalizados para o portfólio, com campos simplificados:

```json
[
  {"etapa": "pedido", "referencia": "demo-001"},
  {"etapa": "aceite", "referencia": "demo-001", "mensagemId": "msg-demo-001", "status": "accepted"},
  {"etapa": "webhook", "mensagemId": "msg-demo-001", "status": "delivered"}
]
```

## Medi Brasil — Resumo diário e encaminhamento do SAC

1. Crie conversas fictícias em triagem, aguardando resposta e em atraso.
2. Gere um resumo de teste. Salve uma captura do corpo do e-mail com uma legenda que explicite a simulação.
3. Grave duas conversas de teste do chatbot: uma em que o cadastro oferece um encaminhamento e outra que segue para o SAC.

Exemplo de transformação em JavaScript compatível com Google Apps Script:

```js
function formatarResumoDiario(conversas) {
  const estados = ['triagem', 'aguardando resposta', 'em atraso'];
  return estados.map((estado) => {
    const total = conversas.filter((conversa) => conversa.estado === estado).length;
    return estado + ': ' + total;
  }).join('\n');
}

const conversasDemo = [
  { id: 'SAC-001', estado: 'triagem' },
  { id: 'SAC-002', estado: 'aguardando resposta' },
  { id: 'SAC-003', estado: 'em atraso' },
];
```

## Laboratório Windows Server — Evidência separada no repositório existente

Atualize o README do laboratório e registre os resultados em `docs/`. Comece por DNS e grupos já configurados. Conforme executar o cronograma, acrescente evidências de GPO aplicada, acesso ao compartilhamento com dois perfis fictícios e fluxos permitidos e bloqueados pelo firewall. Para cada teste, registre data, cenário, esperado e observado. Use o status **pendente** até executar o teste.
