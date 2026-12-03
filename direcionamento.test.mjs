import { deepEqual } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { direcionar } from './direcionamento.mjs';

const contatos = JSON.parse(readFileSync(new URL('./contatos.json', import.meta.url), 'utf8'));

test('encontra loja mesmo sem acento e com UF minúscula', () => {
  deepEqual(direcionar({ solicitacao: 'loja', cidade: 'Goiania', estado: 'go' }, contatos),
    { destino: 'Loja parceira', nome: 'Loja Exemplo' });
});

test('encontra representante quando esse é o contato solicitado', () => {
  deepEqual(direcionar({ solicitacao: 'representante', cidade: 'Anápolis', estado: 'GO' }, contatos),
    { destino: 'Representante', nome: 'Representante Exemplo' });
});

test('encaminha ao SAC se não houver destino correspondente na UF', () => {
  deepEqual(direcionar({ solicitacao: 'loja', cidade: 'Goiânia', estado: 'SP' }, contatos),
    { destino: 'SAC', nome: 'Atendimento central' });
});
