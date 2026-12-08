# Do convite à vaga confirmada pelo WhatsApp

## 🎯 Problema

Permitir que o participante confirme sua inscrição a partir do convite.

## 🛠️ Solução

O botão de confirmação envia a ação à plataforma e atualiza a inscrição. Se há um documento pendente, a aprovação e a solicitação de comprovante podem aparecer no mesmo aviso.

## 🛠️ Tecnologias utilizadas

TypeScript, WhatsApp Business Platform (API da Meta) e webhooks.

## ✅ Validação

O clique em Confirmar participação e a atualização da inscrição foram validados em produção.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/confirmacao-whatsapp/) e escolha um cenário para ver o fluxo e seu resultado com dados fictícios.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cases.yml)

## 📚 Demonstração com dados fictícios

O exemplo recria a regra de confirmação em TypeScript. O JSON representa um evento simplificado recebido após o clique. A inscrição é armazenada em memória durante a execução. A demonstração roda localmente com Node.js 24 e dispensa credenciais e serviços externos.

Na raiz do repositório:

```sh
node projetos/plataformas/confirmacao-whatsapp/exemplo/demo.ts
node --test projetos/plataformas/confirmacao-whatsapp/exemplo/confirmacao.test.ts
```

A inscrição DEMO-001 começa como `aguardando`, passa a `confirmada` e permanece nesse status se o evento for repetido. Os quatro testes também cobrem inscrição desconhecida e ação diferente.

[Regra de confirmação](exemplo/confirmacao.ts) · [Evento fictício](exemplo/evento.json) · [Testes](exemplo/confirmacao.test.ts)

| Convite com botão | Resposta e confirmação |
| --- | --- |
| ![Convite recriado](evidencias/1-convite.png) | ![Resposta do participante e confirmação automática recriadas](evidencias/2-resposta-confirmacao.png) |

| Fluxo técnico | Inscrição confirmada |
| --- | --- |
| ![Diagrama do fluxo](evidencias/2-fluxo.png) | ![Painel recriado](evidencias/3-resultado.png) |

## 🧪 Testes no GitHub Actions

A primeira execução manual do workflow na branch principal terminou com sucesso. Abra uma execução e selecione o job **testar** para consultar a saída da demonstração e o resultado de cada cenário.

[Ver resultados dos testes no GitHub Actions](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-confirmacao-whatsapp.yml)
