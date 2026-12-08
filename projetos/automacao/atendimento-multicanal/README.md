# Chatbot e automação de atendimento no site e no WhatsApp

## 🎯 Problema

Direcionar o cliente ao contato adequado com o contexto da solicitação.

## 🛠️ Solução

No site e no WhatsApp, o chatbot coleta a solicitação, a cidade e o estado. O fluxo consulta uma base de contatos e direciona o cliente para uma loja parceira, um representante ou o SAC, conforme o pedido e a localização.

## 🛠️ Tecnologias utilizadas

Chatwoot, n8n (JavaScript para validação do webhook e montagem das respostas), WordPress e WhatsApp.

## ✅ Validação

Testes funcionais validaram a coleta de informações e o direcionamento no site e no WhatsApp.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/atendimento-multicanal/) e escolha um cenário para ver o fluxo e seu resultado com dados fictícios.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cases.yml)

## 📚 Demonstração com dados fictícios

As imagens recriam a conversa no WhatsApp. A mesma regra de encaminhamento é apresentada para os dois canais. O exemplo em JavaScript roda localmente com Node.js e usa apenas uma base fictícia, sem conectar a serviços externos.

Na raiz do repositório:

```sh
node projetos/automacao/atendimento-multicanal/exemplo/demo.mjs
node --test projetos/automacao/atendimento-multicanal/exemplo/direcionamento.test.mjs projetos/automacao/atendimento-multicanal/exemplo/processar-atendimento.test.mjs
```

[Regra de direcionamento](exemplo/direcionamento.mjs) · [Base de exemplo](exemplo/contatos.json) · [Testes](exemplo/direcionamento.test.mjs)

| 1. Coleta da solicitação e da localização | 2. Direcionamento para uma loja parceira |
| --- | --- |
| ![Chatbot coleta a solicitação, a cidade e o estado](evidencias/1-coleta.png) | ![Chatbot sugere uma loja parceira fictícia](evidencias/2-direcionamento.png) |

## 🔎 Evidências de código

O exemplo recebe um evento fictício já normalizado, com o canal de origem, a solicitação classificada, a cidade e a UF. Esse contrato é próprio da demonstração. No projeto, o n8n usa JavaScript em etapas como validação do webhook e montagem da resposta. Aqui, a validação cobre os campos usados pela regra de atendimento. A execução é local e gera a resposta no terminal.

| Etapa | O que observar |
| --- | --- |
| Entrada e coleta | O código identifica o canal e solicita os dados que faltam antes de consultar os contatos. |
| Consulta e decisão | A busca compara tipo de solicitação, cidade e UF. A comparação tolera diferenças de acentos e maiúsculas. Se a busca não encontra um contato, a resposta oferece o SAC. |
| Montagem da resposta | O retorno inclui status e canal de origem. Quando há um destino, inclui o contato e o texto preparado para a próxima etapa da integração. |

Veja o [processamento de ponta a ponta](exemplo/processar-atendimento.mjs), os [testes do fluxo](exemplo/processar-atendimento.test.mjs) e os [testes da regra de direcionamento](exemplo/direcionamento.test.mjs).
