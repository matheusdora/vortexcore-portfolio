import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { apresentarPreco, selecionarVariante } from './variantes.mjs';

const variantes = [
  { modelo: 'Flex', tamanho: 'P', estoque: 0, precoCentavos: 8000 },
  { modelo: 'Flex', tamanho: 'M', estoque: 2, precoCentavos: 8900, precoAnteriorCentavos: 10000 },
  { modelo: 'Flex', tamanho: 'G', estoque: 1, precoCentavos: 10000 },
  { modelo: 'Sport', tamanho: 'G', estoque: 0, precoCentavos: 12000 },
];

test('preserva o tamanho escolhido quando há estoque', () => {
  assert.equal(selecionarVariante(variantes, 'Flex', 'G').selecionada.tamanho, 'G');
});

test('troca um tamanho indisponível pela primeira opção em estoque', () => {
  assert.deepEqual(selecionarVariante(variantes, 'Flex', 'P'), {
    tamanhosDisponiveis: ['M', 'G'],
    selecionada: variantes[1],
  });
});

test('representa modelo sem estoque sem selecionar uma variante', () => {
  assert.deepEqual(selecionarVariante(variantes, 'Sport', 'G'), {
    tamanhosDisponiveis: [],
    selecionada: null,
  });
});

test('usa o preço e desconto da variante selecionada', () => {
  const { selecionada } = selecionarVariante(variantes, 'Flex', 'M');
  const preco = apresentarPreco(selecionada);
  assert.equal(preco.atual.replace(/\s/g, ' '), 'R$ 89,00');
  assert.equal(preco.anterior.replace(/\s/g, ' '), 'R$ 100,00');
  assert.equal(preco.descontoPercentual, 11);
  assert.equal(apresentarPreco(variantes[2]).anterior, null);
});
