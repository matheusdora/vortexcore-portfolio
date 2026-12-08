# Encaminhamento ao checkout integrado

## 🎯 Problema

Evitar botões duplicados e investigar o encaminhamento inesperado ao checkout da plataforma.

## 🛠️ Solução

O ajuste no tema remove o controle duplicado e revisa o encaminhamento quando a integração de checkout não carrega.

## 🛠️ Tecnologias utilizadas

Shopify e Yampi no fluxo de checkout. Liquid e JavaScript no tema.

## ✅ Validação

O ajuste foi feito no tema. A recorrência da falha intermitente depende de validação na loja publicada.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/checkout-integrado/) e escolha um cenário para ver o fluxo e seu resultado com dados fictícios.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cases.yml)

## 📚 Evidência reproduzível com dados fictícios

Modela uma regra de referência para o botão de finalização. Quando o provedor está indisponível, a simulação indica que o redirecionamento deve aguardar. Os testes exercitam a decisão local. A inicialização do provedor, a quantidade de botões na página e o destino final exigem validação no tema publicado.

[Ver o exemplo e os testes](exemplo/evidencia.test.mjs).

Na raiz do repositório, execute com Node.js:

```sh
node --test projetos/ecommerce/checkout-integrado/exemplo/evidencia.test.mjs
```
