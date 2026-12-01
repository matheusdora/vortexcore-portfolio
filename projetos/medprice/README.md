# 🖥️ Medprice — E-commerce Shopify

Evolução da experiência de compra em uma loja Shopify, com foco na seleção de variantes e na exibição do preço em dispositivos móveis.

---

## 🎯 Objetivo

Permitir que o comprador escolha um modelo e um tamanho compatíveis, identifique a disponibilidade e veja o preço da variante selecionada antes de adicionar o item ao carrinho.

---

## 🛠️ Tecnologias

Shopify, Liquid, HTML, CSS e JavaScript. O exemplo de portfólio roda com Node.js e usa o módulo nativo `node:test`.

---

## 🌐 Estrutura do Ambiente

```text
Catálogo Shopify → Página de produto renderizada em Liquid
                         ↓
                  Escolha do modelo
                         ↓
           Tamanhos disponíveis para o modelo
                         ↓
             Variante, estoque e preço exibido
```

A demonstração preserva o tamanho quando ele está em estoque no novo modelo. Se a combinação esgotou, seleciona a primeira opção disponível. Um modelo sem estoque deixa a seleção vazia. Os cálculos usam centavos inteiros e a camada de apresentação formata os valores em reais.

---

## 📁 Estrutura do Projeto

- [Lógica de variantes e preço](../../exemplos/medprice/variantes.mjs)
- [Dados fictícios e testes automatizados](../../exemplos/medprice/variantes.test.mjs)

O exemplo recria a regra em código próprio, com dados fictícios. O material do tema usado como referência registra alterações em variantes dependentes, promoção por variante e preço no mobile.

---

## ✅ Status do Projeto

- [x] Exemplo executável e quatro testes no portfólio.
- [x] Cobertura de seleção válida, tamanho indisponível, modelo esgotado e preço promocional.
- [ ] Adicionar comparação visual em mobile com imagens autorizadas.

Na raiz do repositório, execute:

```sh
node --test exemplos/medprice/variantes.test.mjs
```

---

## 📚 Documentação

Veja o [guia de evidências](../../EVIDENCIAS.md) para uma demonstração e um registro de validação deste case.

---

## 👨‍💻 Autor

Matheus Dora · VortexCore
