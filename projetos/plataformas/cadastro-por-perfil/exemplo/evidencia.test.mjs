import { deepEqual, equal } from 'node:assert/strict';
import { test } from 'node:test';

import { destino } from '../../../../docs/cadastro-por-perfil/rotas.mjs';

test('envia cada perfil ao cadastro correspondente', () => {
  deepEqual(['estudante', 'medico', 'instituicao'].map(destino),
    ['/cadastro/estudante', '/cadastro/medico', '/cadastro/instituicao']);
});
test('separa o contato de embaixadores e rejeita perfis desconhecidos', () => {
  equal(destino('embaixador'), '/contato/embaixadores');
  equal(destino('outro'), null);
});
