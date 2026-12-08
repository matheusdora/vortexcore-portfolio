# URLs canônicas e links de produto

## 🎯 Problema

Alinhar os caminhos internos à URL canônica do produto e preservar a navegação das categorias.

## 🛠️ Solução

O tema foi ajustado para emitir links coerentes com a canônica e tratar o carrinho preservando a paginação.

## 🛠️ Tecnologias utilizadas

Shopify, Liquid e HTML no tema. Google Search Console para verificar a seleção da URL após novo rastreamento.

## ✅ Validação

O ajuste no tema foi registrado. A URL escolhida pelo Google depende de novo rastreamento e conferência no Search Console.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/urls-canonicas/) e escolha um cenário para ver o fluxo e seu resultado com dados fictícios.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cases.yml)

## 📚 Evidência reproduzível com dados fictícios

Usa caminhos fictícios para mostrar o alinhamento entre o link interno de produto e a URL canônica. A normalização mantém o caminho paginado de uma coleção. O teste verifica a regra de links. A seleção da canônica pelo Google continua sujeita a novo rastreamento e inspeção no Search Console.

[Ver o exemplo e os testes](exemplo/evidencia.test.mjs).

Na raiz do repositório, execute com Node.js:

```sh
node --test projetos/ecommerce/urls-canonicas/exemplo/evidencia.test.mjs
```
