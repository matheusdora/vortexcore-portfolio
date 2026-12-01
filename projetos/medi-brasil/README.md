# 🖥️ Medi Brasil — Automação do SAC

Case de automação de atendimento e gerenciamento de clientes por e-mail, WhatsApp e chat no site WordPress.

---

## 🎯 Objetivo

Ajudar a equipe a acompanhar o que demanda ação no SAC e orientar clientes para o canal ou contato adequado conforme a solicitação e a localização.

---

## 🛠️ Tecnologias

Google Apps Script, Outlook, Chatwoot, n8n, WhatsApp e WordPress.

---

## 🌐 Estrutura do Ambiente

```text
E-mail do SAC → Chatwoot → Google Apps Script → Resumo diário no Outlook

WhatsApp / Chat no WordPress → Chatwoot → n8n → Consulta ao cadastro
                                  ↑                    │
                                  └─ Resposta no canal ┘
```

O Chatwoot organiza os atendimentos do SAC pelos estados de acompanhamento. O resumo diário usa essas informações para dar visibilidade a situações como triagem, espera por resposta e atraso. No WhatsApp e no chat, o fluxo coleta solicitação, cidade e estado. Conforme a consulta, pode orientar o cliente a uma loja parceira, representante ou ao SAC.

---

## 📁 Estrutura do Projeto

- **SAC por e-mail** — coleta de estados de atendimento e geração do resumo para a equipe.
- **Chatbot** — entrada pelo WordPress ou WhatsApp, consulta e resposta no canal de origem.
- **Operação** — workspace de atendimento, cadastro de referência e ambiente de automação dedicados à Medi Brasil.

---

## ✅ Status do Projeto

O histórico do projeto registra configuração e testes em ambiente de avaliação. O cenário de portfólio pode demonstrar:

- [ ] Um resumo do SAC com conversas fictícias em diferentes estados.
- [ ] Uma solicitação simulada que retorne uma loja parceira e outra que seja encaminhada ao SAC.

---

## 📚 Documentação

Veja o [guia de evidências](../../EVIDENCIAS.md) para uma demonstração e um registro de validação deste case.

---

## 👨‍💻 Autor

Matheus Dora · VortexCore
