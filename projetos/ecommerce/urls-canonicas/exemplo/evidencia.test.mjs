import { equal } from 'node:assert/strict';
import { test } from 'node:test';

import { normalizarCaminho } from './url.mjs';

test('converte um link de produto da coleção ao caminho canônico', () => {
  equal(normalizarCaminho('/collections/esportes/products/joelheira'), '/products/joelheira');
});
test('mantém o caminho direto do produto e a paginação da coleção', () => {
  equal(normalizarCaminho('/products/joelheira'), '/products/joelheira');
  equal(normalizarCaminho('/collections/esportes?page=2'), '/collections/esportes?page=2');
});
