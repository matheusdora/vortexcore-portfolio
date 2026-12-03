import { deepEqual, equal } from 'node:assert/strict';
import { test } from 'node:test';
import { catalogo, consultarEscolha } from './variantes.mjs';

test('abre sem variante selecionada', () => {
  deepEqual(consultarEscolha(catalogo), {
    tamanhos: [], preco: null, precoAnterior: null, podeComprar: false,
  });
});

test('lista apenas tamanhos do modelo e sinaliza tamanho esgotado', () => {
  const estado = consultarEscolha(catalogo, 'Flex');
  deepEqual(estado.tamanhos, [{ tamanho: 'M', emEstoque: true }, { tamanho: 'G', emEstoque: false }]);
  equal(estado.podeComprar, false);
});

test('exibe preço promocional e anterior da variante selecionada', () => {
  const estado = consultarEscolha(catalogo, 'Flex', 'M');
  equal(estado.preco.replace(/\s/g, ' '), 'R$ 89,00');
  equal(estado.precoAnterior.replace(/\s/g, ' '), 'R$ 100,00');
  equal(estado.podeComprar, true);
});

test('trocar de modelo invalida um tamanho que não existe nele', () => {
  const estado = consultarEscolha(catalogo, 'Sport', 'M');
  equal(estado.preco, null);
  equal(estado.podeComprar, false);
  deepEqual(estado.tamanhos, [{ tamanho: 'G', emEstoque: true }]);
});

test('uma variante sem promoção não carrega o preço anterior', () => {
  equal(consultarEscolha(catalogo, 'Sport', 'G').precoAnterior, null);
});

test('esgotamento bloqueia a compra', () => {
  equal(consultarEscolha(catalogo, 'Flex', 'G').podeComprar, false);
});
