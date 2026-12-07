import { deepEqual, equal } from 'node:assert/strict';
import { test } from 'node:test';

const alturaReal = 640;
const espaco = 80;
const calculoInstavel = (alturaJaAjustada) => alturaJaAjustada + espaco;
const calculoEstavel = (alturaConteudo) => alturaConteudo + espaco;

test('demonstra o crescimento quando a altura ajustada vira a próxima entrada', () => {
  let altura = alturaReal;
  const medicoes = Array.from({ length: 3 }, () => altura = calculoInstavel(altura));
  deepEqual(medicoes, [720, 800, 880]);
});
test('medir o conteúdo real mantém a altura estável entre recalculações', () => {
  const medicoes = Array.from({ length: 3 }, () => calculoEstavel(alturaReal));
  deepEqual(medicoes, [720, 720, 720]);
  equal(calculoEstavel(alturaReal - 20), 700);
});
