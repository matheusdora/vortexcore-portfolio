import { deepEqual, equal } from 'node:assert/strict';
import { test } from 'node:test';
import { confirmar, type Inscricao } from './confirmacao.ts';

const evento = { inscricaoId: 'DEMO-001', acao: 'confirmar_participacao' };

function preparar() {
  const inscricao: Inscricao = { id: 'DEMO-001', status: 'aguardando' };
  return new Map([[inscricao.id, inscricao]]);
}

test('confirma a inscrição existente', () => {
  const inscricoes = preparar();
  equal(confirmar(inscricoes, evento), 'confirmada');
  equal(inscricoes.get('DEMO-001')?.status, 'confirmada');
});

test('mantém a inscrição confirmada ao receber o mesmo evento', () => {
  const inscricoes = preparar();
  confirmar(inscricoes, evento);
  equal(confirmar(inscricoes, evento), 'ja_confirmada');
  equal(inscricoes.get('DEMO-001')?.status, 'confirmada');
});

test('ignora inscrição desconhecida', () => {
  const inscricoes = preparar();
  equal(confirmar(inscricoes, { ...evento, inscricaoId: 'DEMO-999' }), 'inscricao_desconhecida');
  deepEqual(inscricoes, preparar());
});

test('ignora outro tipo de ação', () => {
  const inscricoes = preparar();
  equal(confirmar(inscricoes, { ...evento, acao: 'pedir_ajuda' }), 'acao_ignorada');
  deepEqual(inscricoes, preparar());
});
