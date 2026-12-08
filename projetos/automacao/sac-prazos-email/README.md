# Acompanhamento de prazos do SAC por e-mail

## 🎯 Problema

Dar à equipe do SAC visibilidade sobre o status e o prazo dos atendimentos recebidos por e-mail.

## 🛠️ Solução

Um resumo diário no Outlook reúne o status e o prazo dos atendimentos do SAC e destaca os casos em atraso. Quando há um vínculo com a mensagem original, a equipe pode abri-la pelo assunto.

## 🛠️ Tecnologias utilizadas

JavaScript (Google Apps Script), Chatwoot e Microsoft Outlook.

## ✅ Validação

O teste funcional validou a atualização do status no resumo após o encerramento de um atendimento pelo Outlook.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/sac-prazos-email/) e escolha um cenário para ver o fluxo e seu resultado com dados fictícios.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cases.yml)

## 📚 Demonstração com dados fictícios

A demonstração em JavaScript recria a regra do resumo. Ela compara os prazos com um horário de referência em UTC, classifica os atendimentos e só inclui o link do e-mail quando há vínculo. Em seguida, simula o encerramento de um atendimento e recalcula o resumo. A execução usa arquivos locais e não envia e-mails nem acessa o Outlook.

| Atendimento | Antes | Após encerrar SAC-001 |
| --- | --- | --- |
| SAC-001 | Em atraso | Encerrado |
| SAC-002 | No prazo | No prazo |
| SAC-003 | Encerrado | Encerrado |

Na raiz do repositório, com Node.js:

```sh
node projetos/automacao/sac-prazos-email/exemplo/demo.mjs
node --test projetos/automacao/sac-prazos-email/exemplo/resumo.test.mjs
```

[Regra do resumo](exemplo/resumo.mjs) · [Dados de exemplo](exemplo/atendimentos.json) · [Testes](exemplo/resumo.test.mjs)

| 1. Identificar o atraso | 2. Abrir o e-mail pelo assunto | 3. Conferir o resumo atualizado |
| --- | --- | --- |
| ![SAC-001 em atraso no resumo](evidencias/1-resumo-diario.png) | ![Acesso ilustrativo ao e-mail original quando há vínculo](evidencias/2-email-original.png) | ![SAC-001 encerrado no resumo atualizado](evidencias/3-resumo-atualizado.png) |
