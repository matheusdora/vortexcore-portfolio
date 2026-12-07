import { deepEqual, equal } from 'node:assert/strict';
import { test } from 'node:test';

const rotas = new Map([
  ['estudante', '/cadastro/estudante'],
  ['medico', '/cadastro/medico'],
  ['instituicao', '/cadastro/instituicao'],
  ['embaixador', '/contato/embaixadores'],
]);
const destino = (perfil) => rotas.get(perfil) ?? null;

test('envia cada perfil ao cadastro correspondente', () => {
  deepEqual(['estudante', 'medico', 'instituicao'].map(destino),
    ['/cadastro/estudante', '/cadastro/medico', '/cadastro/instituicao']);
});
test('separa o contato de embaixadores e rejeita perfis desconhecidos', () => {
  equal(destino('embaixador'), '/contato/embaixadores');
  equal(destino('outro'), null);
});
