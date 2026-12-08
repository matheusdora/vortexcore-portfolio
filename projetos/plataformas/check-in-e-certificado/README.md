# Do check-in ao certificado

## 🎯 Problema

Registrar presença e emitir certificados com menos trabalho manual.

## 🛠️ Solução

O check-in registra a presença e aciona a emissão automática do certificado. O fluxo previne o processamento duplicado.

## 🛠️ Tecnologias utilizadas

TypeScript na API da plataforma. O fluxo integra o registro de presença à emissão automática do certificado.

## ✅ Validação

A prevenção de duplicidade foi validada com dados simulados. A emissão e a entrega do aviso em uma experiência real seguem pendentes de confirmação.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/check-in-e-certificado/) e escolha um cenário para ver o fluxo e seu resultado com dados fictícios.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cases.yml)

## 📚 Evidência reproduzível com dados fictícios

Simula duas leituras da mesma inscrição fictícia. A primeira registra a presença e cria um identificador de certificado. A segunda devolve o registro existente. O exemplo usa memória local e simula a emissão, sem gerar um PDF ou enviar avisos.

[Ver o exemplo e os testes](exemplo/evidencia.test.mjs).

Na raiz do repositório, execute com Node.js:

```sh
node --test projetos/plataformas/check-in-e-certificado/exemplo/evidencia.test.mjs
```
