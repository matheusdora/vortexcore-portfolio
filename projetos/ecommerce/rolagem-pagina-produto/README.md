# Rolagem estável na página de produto

## 🎯 Problema

Restabelecer o fim da página e o acesso ao rodapé.

## 🛠️ Solução

O cálculo de altura passou a medir o conteúdo real da coluna, removendo a realimentação em que o espaço adicionado alimentava a próxima medição.

## 🛠️ Tecnologias utilizadas

Shopify, Liquid, JavaScript e CSS na página de produto.

## ✅ Validação

O histórico do tema registra a correção. O resultado pode ser demonstrado com uma gravação comparativa.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/rolagem-pagina-produto/) e escolha um cenário para ver o fluxo e seu resultado com dados fictícios.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cases.yml)

## 📚 Evidência reproduzível com dados fictícios

Compara duas medições simuladas. O cálculo anterior do exemplo soma espaço a uma altura que já incluía o ajuste. A versão estável mede sempre o conteúdo original e aplica o espaço uma vez. O teste verifica a altura calculada. A rolagem e o acesso ao rodapé em um navegador dependem da validação visual no tema.

[Ver o exemplo e os testes](exemplo/evidencia.test.mjs).

Na raiz do repositório, execute com Node.js:

```sh
node --test projetos/ecommerce/rolagem-pagina-produto/exemplo/evidencia.test.mjs
```
