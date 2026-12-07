import { equal } from 'node:assert/strict';
import { test } from 'node:test';

function decidirCheckout(provedorPronto) {
  return provedorPronto ? 'abrir_checkout_integrado' : 'aguardar_provedor';
}

test('escolhe o checkout integrado quando o provedor está pronto', () => {
  equal(decidirCheckout(true), 'abrir_checkout_integrado');
});
test('aguarda quando a integração ainda não está disponível', () => {
  equal(decidirCheckout(false), 'aguardar_provedor');
});
