# Chatbot e automação de atendimento no site e no WhatsApp

## 🎯 Problema

Direcionar o cliente ao contato adequado com o contexto da solicitação.

## 🛠️ Solução

No site e no WhatsApp, o chatbot coleta a solicitação, a cidade e o estado. O fluxo consulta uma base de contatos e direciona o cliente para uma loja parceira, um representante ou o SAC, conforme o pedido e a localização.

## 🛠️ Tecnologias utilizadas

Chatwoot, n8n, WordPress e WhatsApp.

## ✅ Validação

Testes funcionais validaram a coleta de informações e o direcionamento no site e no WhatsApp.

## 📚 Demonstração com dados fictícios

As imagens recriam a conversa no WhatsApp. A mesma regra de encaminhamento é apresentada para os dois canais. O exemplo em JavaScript roda localmente com Node.js e usa apenas uma base fictícia, sem conectar a serviços externos.

Na raiz do repositório:

```sh
node projetos/automacao/atendimento-multicanal/exemplo/demo.mjs
node --test projetos/automacao/atendimento-multicanal/exemplo/direcionamento.test.mjs
```

[Regra de direcionamento](exemplo/direcionamento.mjs) · [Base de exemplo](exemplo/contatos.json) · [Testes](exemplo/direcionamento.test.mjs)

| 1. Coleta da solicitação e da localização | 2. Direcionamento para uma loja parceira |
| --- | --- |
| ![Chatbot coleta a solicitação, a cidade e o estado](evidencias/1-coleta.png) | ![Chatbot sugere uma loja parceira fictícia](evidencias/2-direcionamento.png) |
