import { readFileSync } from 'node:fs';
import { direcionar } from './direcionamento.mjs';

const contatos = JSON.parse(readFileSync(new URL('./contatos.json', import.meta.url), 'utf8'));
const pedido = { solicitacao: 'loja', cidade: 'Goiânia', estado: 'GO' };
console.log(direcionar(pedido, contatos));
