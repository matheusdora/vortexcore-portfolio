import { equal } from 'node:assert/strict';
import { test } from 'node:test';

import { decidirCheckout } from './checkout.mjs';

test('escolhe o checkout integrado quando o provedor está pronto', () => {
  equal(decidirCheckout(true), 'abrir_checkout_integrado');
});
test('aguarda quando a integração ainda não está disponível', () => {
  equal(decidirCheckout(false), 'aguardar_provedor');
});
