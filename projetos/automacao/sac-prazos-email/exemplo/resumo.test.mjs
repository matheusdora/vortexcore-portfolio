import { deepEqual, equal } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { encerrarAtendimento, gerarResumo } from './resumo.mjs';

const dados = JSON.parse(readFileSync(new URL('./atendimentos.json', import.meta.url), 'utf8'));
const agora = '2026-12-03T15:00:00Z';

test('distingue atraso, no prazo e encerramento', () => {
  deepEqual(gerarResumo(dados, agora).map(({ status }) => status),
    ['Em atraso', 'No prazo', 'Encerrado']);
});

test('mantém o atendimento no prazo no instante do vencimento', () => {
  equal(gerarResumo(dados, dados[0].prazo)[0].status, 'No prazo');
});

test('inclui o link do e-mail apenas quando existe vínculo', () => {
  const resumo = gerarResumo(dados, agora);
  equal(resumo[0].urlEmail, dados[0].urlEmail);
  equal(Object.hasOwn(resumo[1], 'urlEmail'), false);
});

test('encerra apenas o atendimento indicado e preserva a entrada', () => {
  const depois = encerrarAtendimento(dados, 'SAC-001', agora);
  equal(gerarResumo(depois, agora)[0].status, 'Encerrado');
  equal(dados[0].encerradoEm, undefined);
  deepEqual(depois.slice(1), dados.slice(1));
});
