import { equal } from 'node:assert/strict';
import { test } from 'node:test';

function normalizarCaminho(caminho) {
  const url = new URL(caminho, 'https://loja.example');
  const produto = /^\/collections\/[^/]+\/products\/([^/]+)\/?$/.exec(url.pathname);
  return produto ? '/products/' + produto[1] : url.pathname + url.search;
}

test('converte um link de produto da coleção ao caminho canônico', () => {
  equal(normalizarCaminho('/collections/esportes/products/joelheira'), '/products/joelheira');
});
test('mantém o caminho direto do produto e a paginação da coleção', () => {
  equal(normalizarCaminho('/products/joelheira'), '/products/joelheira');
  equal(normalizarCaminho('/collections/esportes?page=2'), '/collections/esportes?page=2');
});
