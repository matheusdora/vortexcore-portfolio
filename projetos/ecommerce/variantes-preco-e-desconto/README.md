# Variantes, preço e desconto no e-commerce

## 🎯 Problema

Mostrar somente combinações existentes e manter o preço coerente com a escolha do cliente.

## 🛠️ Solução

A página abre sem uma variante pré-selecionada. O seletor esconde combinações inexistentes. A seleção válida atualiza preço e desconto, inclusive na barra fixa do celular.

## 🛠️ Tecnologias utilizadas

Shopify, Liquid, JavaScript, HTML e CSS.

## ✅ Validação

O histórico do tema registra os ajustes. Inclua uma gravação dos cenários para documentar o comportamento observado.

## 📚 Evidência sugerida

Gravar a página sem seleção, uma combinação indisponível e uma escolha válida com preço e desconto. Usar produtos fictícios.

## 📚 Demonstração com dados fictícios

O exemplo em JavaScript recria a regra de seleção localmente. A busca lista os tamanhos existentes no modelo e sinaliza quais estão esgotados. O preço aparece após uma combinação válida. Se o tamanho anterior não existir no novo modelo, a compra fica indisponível até o cliente escolher uma opção válida.

Na raiz do repositório, com Node.js:

```sh
node projetos/ecommerce/variantes-preco-e-desconto/exemplo/demo.mjs
node --test projetos/ecommerce/variantes-preco-e-desconto/exemplo/variantes.test.mjs
```

[Regra de seleção e catálogo fictício](exemplo/variantes.mjs) · [Testes](exemplo/variantes.test.mjs)

## 📱 Sequência mobile

As telas abaixo são recriações com dados fictícios. Elas ilustram a regra de seleção e preço do exemplo público.

| 1. Ao abrir | 2. Flex com tamanho M | 3. Ao trocar para Sport |
| --- | --- | --- |
| ![Modelo e tamanho sem seleção](evidencias/1-sem-selecao.png) | ![Flex M em estoque, de R$ 100,00 por R$ 89,00](evidencias/2-flex-promocao.png) | ![Sport com a opção G sem seleção e barra pedindo um tamanho](evidencias/3-sport-sem-tamanho.png) |
