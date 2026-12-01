# 🖥️ EXMED360 — Mensagens, webhooks e operação na AWS

Case de manutenção de software, gestão de requisitos e melhorias. O recorte técnico é o disparo de mensagens pela API da Meta, com acompanhamento dos retornos por webhook.

---

## 🎯 Objetivo

Distinguir o pedido de envio feito pela aplicação da confirmação assíncrona retornada pela Meta, permitindo acompanhar o processamento da mensagem.

---

## 🛠️ Tecnologias

TypeScript na API, API da Meta, webhooks, HTML/CSS/JavaScript na Learning Page, Docker Compose e AWS EC2.

---

## 🌐 Estrutura do Ambiente

```text
Aplicação → API em TypeScript → API da Meta → Destinatário
                 ↑                    │
                 └──── Webhook ───────┘
```

A aceitação da solicitação de envio e os eventos posteriores do webhook representam etapas distintas. Na frente web, a Learning Page usa HTML, CSS e JavaScript. Na frente operacional, o projeto usa serviços Docker em EC2, com imagens versionadas, publicação por serviço e versionamento para rollback.

---

## 📁 Estrutura do Projeto

| Componente | Responsabilidade |
| --- | --- |
| API em TypeScript | Integrar o envio com a Meta |
| Webhook | Receber os retornos assíncronos |
| Learning Page | Implementar a interface web do recorte apresentado |
| Docker Compose na AWS | Gerenciar builds, versões e atualização dos serviços |

---

## ✅ Status do Projeto

A documentação operacional consultada descreve a publicação separada do serviço web e a verificação da versão após o deploy.

- [ ] Incluir uma evidência que correlacione um pedido de envio a um evento de retorno com identificadores fictícios.
- [ ] Publicar uma imagem autorizada da interface e um registro resumido de validação de deploy.

A demonstração de mensageria pode usar um evento simulado. O cenário deve indicar o que a API aceitou, qual confirmação chegou e onde esse resultado pode ser consultado.

---

## 📚 Documentação

Veja o [guia de evidências](../../EVIDENCIAS.md) para uma demonstração e um registro de validação deste case.

---

## 👨‍💻 Autor

Matheus Dora · VortexCore
