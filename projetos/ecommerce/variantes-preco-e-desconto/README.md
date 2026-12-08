# Variantes, preço e desconto no e-commerce

## 🎯 Problema

Mostrar somente combinações existentes e manter o preço coerente com a escolha do cliente.

## 🛠️ Solução

A página abre sem uma variante pré-selecionada. O seletor esconde combinações inexistentes. A seleção válida atualiza preço e desconto, inclusive na barra fixa do celular.

## 🛠️ Tecnologias utilizadas

Shopify, Liquid, JavaScript, HTML e CSS.

## ✅ Validação

O histórico do tema registra os ajustes. Inclua uma gravação dos cenários para documentar o comportamento observado.

## 🖱️ Demonstração interativa

[**Abrir a demonstração no navegador**](https://matheusdora.github.io/vortexcore-portfolio/variantes-preco-e-desconto/) e escolha um cenário para ver o fluxo e seu resultado com dados fictícios.

[**Ver resultados no GitHub Actions**](https://github.com/matheusdora/vortexcore-portfolio/actions/workflows/testar-cases.yml)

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

## 🧩 Como as tecnologias se conectam

- **Shopify e Liquid.** O [snippet de integração](integracao/variantes-shopify.liquid) percorre `product.variants` e disponibiliza ID, modelo, tamanho, preços e disponibilidade em um atributo HTML. Ele pressupõe Modelo e Tamanho como primeira e segunda opções do produto. A disponibilidade vem de `variant.available`, que respeita a configuração de venda do Shopify.
- **JavaScript.** A [interface](previa/loja.mjs) usa a [regra testada](exemplo/variantes.mjs) para filtrar tamanhos, atualizar preços e controlar a compra simulada.
- **HTML e CSS.** A [página](previa/index.html) estrutura os controles e a área de preço. A [folha de estilos](previa/estilos.css) mantém a barra de compra visível e diferencia opções selecionadas e esgotadas.

A prévia usa o catálogo fictício local. O snippet demonstra a origem dos dados em um tema Shopify e fica disponível para validação em uma loja de teste. [Referência oficial de `variant`](https://shopify.dev/docs/api/liquid/objects/variant)

### Abrir a prévia interativa

Na raiz do repositório, inicie o servidor com Node.js:

```sh
node projetos/ecommerce/variantes-preco-e-desconto/previa/servidor.mjs
```

Abra [a página da demonstração](http://127.0.0.1:8000/). Selecione **Flex → M** e confira **R$ 89,00**, com **R$ 100,00** como preço anterior. Em seguida, selecione **Sport** e confira que o preço anterior desaparece e a compra só fica disponível depois de escolher **G**. Use **Ctrl+C** para parar o servidor.
