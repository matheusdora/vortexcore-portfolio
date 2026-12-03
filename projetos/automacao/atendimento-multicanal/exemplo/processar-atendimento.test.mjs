import { deepEqual, equal, match } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { processarAtendimento } from './processar-atendimento.mjs';

const contatos = JSON.parse(readFileSync(new URL('./contatos.json', import.meta.url), 'utf8'));
const evento = { solicitacao: 'loja', cidade: 'Goiânia', estado: 'go' };

test('retorna o mesmo destino e preserva o canal de origem', () => {
  const site = processarAtendimento({ ...evento, canal: 'site' }, contatos);
  const whatsapp = processarAtendimento({ ...evento, canal: 'whatsapp' }, contatos);
  equal(site.status, 'direcionado');
  equal(site.canal, 'site');
  equal(whatsapp.canal, 'whatsapp');
  deepEqual(site.contato, whatsapp.contato);
  match(whatsapp.mensagem, /Loja Exemplo/);
});

test('solicita os dados de localização se estiverem incompletos', () => {
  const resposta = processarAtendimento({ ...evento, canal: 'site', estado: 'Goiás' }, contatos);
  equal(resposta.status, 'aguardando_dados');
  match(resposta.mensagem, /cidade/);
});

test('pede esclarecimento se a intenção não estiver classificada', () => {
  const resposta = processarAtendimento({ ...evento, canal: 'site', solicitacao: '' }, contatos);
  equal(resposta.status, 'aguardando_dados');
  match(resposta.mensagem, /representante/);
});

test('responde pelo canal de origem quando o destino é o SAC', () => {
  const resposta = processarAtendimento({ ...evento, canal: 'whatsapp', cidade: 'Brasília', estado: 'DF' }, contatos);
  equal(resposta.status, 'direcionado');
  equal(resposta.canal, 'whatsapp');
  equal(resposta.contato.destino, 'SAC');
  match(resposta.mensagem, /SAC/);
});

test('rejeita um canal fora do contrato da demonstração', () => {
  deepEqual(processarAtendimento({ ...evento, canal: 'email' }, contatos),
    { status: 'rejeitado', motivo: 'canal_invalido' });
});
