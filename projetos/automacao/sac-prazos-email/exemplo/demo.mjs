import { readFileSync } from 'node:fs';
import { encerrarAtendimento, gerarResumo } from './resumo.mjs';

const dados = JSON.parse(readFileSync(new URL('./atendimentos.json', import.meta.url), 'utf8'));
const agora = '2026-12-03T15:00:00Z';

console.log('Resumo diário do SAC');
console.table(gerarResumo(dados, agora));
console.log('Após o encerramento simulado no e-mail');
console.table(gerarResumo(encerrarAtendimento(dados, 'SAC-001', agora), agora));
