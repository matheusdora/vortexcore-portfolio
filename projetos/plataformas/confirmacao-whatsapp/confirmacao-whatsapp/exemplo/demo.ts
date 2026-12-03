import { readFileSync } from 'node:fs';
import { confirmar, type Evento, type Inscricao } from './confirmacao.ts';

const evento: Evento = JSON.parse(readFileSync(new URL('./evento.json', import.meta.url), 'utf8'));
const inscricao: Inscricao = { id: 'DEMO-001', status: 'aguardando' };
const inscricoes = new Map([[inscricao.id, inscricao]]);

console.log('Antes:', inscricao.status);
console.log('Primeiro evento:', confirmar(inscricoes, evento));
console.log('Evento repetido:', confirmar(inscricoes, evento));
console.log('Depois:', inscricao.status);
