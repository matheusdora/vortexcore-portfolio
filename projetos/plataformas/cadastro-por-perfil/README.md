# Cadastro por perfil e programa de embaixadores

## 🎯 Problema

Dar entradas distintas a estudantes, médicos e instituições.

## 🛠️ Solução

A página inicial oferece caminhos de cadastro por perfil. Um formulário separado recebe contatos sobre o programa de embaixadores.

## 🛠️ Tecnologias utilizadas

HTML, CSS e JavaScript na página inicial. TypeScript na API da plataforma.

## ✅ Validação

O formulário de contato foi validado em produção.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/cadastro-por-perfil/) e escolha um perfil ou o programa de embaixadores. A tela mostra a rota simulada, sem enviar dados.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cadastro-por-perfil.yml) · [Ver a regra de roteamento](../../../docs/cadastro-por-perfil/rotas.mjs)

## 📚 Evidência reproduzível com dados fictícios

Testa três caminhos de cadastro por perfil e uma rota separada para o programa de embaixadores. Um perfil desconhecido permanece sem destino.

[Ver o exemplo e os testes](exemplo/evidencia.test.mjs).

Na raiz do repositório, execute com Node.js:

```sh
node --test projetos/plataformas/cadastro-por-perfil/exemplo/evidencia.test.mjs
```
