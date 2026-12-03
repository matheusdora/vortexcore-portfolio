import { readFileSync } from 'node:fs';
import { processarAtendimento } from './processar-atendimento.mjs';

const contatos = JSON.parse(readFileSync(new URL('./contatos.json', import.meta.url), 'utf8'));
const exemplos = [
  { canal: 'site', solicitacao: 'loja', cidade: 'Goiânia', estado: 'GO' },
  { canal: 'whatsapp', solicitacao: 'representante', cidade: 'Anápolis', estado: 'GO' },
  { canal: 'whatsapp', solicitacao: 'loja', cidade: 'Brasília', estado: 'DF' },
  { canal: 'site', solicitacao: 'loja', cidade: '', estado: 'GO' },
];

for (const evento of exemplos) {
  console.log(JSON.stringify(processarAtendimento(evento, contatos), null, 2));
}
