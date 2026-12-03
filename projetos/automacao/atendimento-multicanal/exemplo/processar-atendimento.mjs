import { direcionar } from './direcionamento.mjs';

const canais = new Set(['site', 'whatsapp']);
const solicitacoes = new Set(['loja', 'representante', 'sac']);

function limpar(valor) {
  return typeof valor === 'string' ? valor.trim() : '';
}

// Contrato fictício para o evento já normalizado pela integração.
export function processarAtendimento(evento, contatos) {
  const canal = evento?.canal;
  if (!canais.has(canal)) return { status: 'rejeitado', motivo: 'canal_invalido' };

  const solicitacao = limpar(evento.solicitacao).toLowerCase();
  const cidade = limpar(evento.cidade);
  const estado = limpar(evento.estado).toUpperCase();

  if (!solicitacoes.has(solicitacao)) {
    return { status: 'aguardando_dados', canal, mensagem: 'Você procura uma loja parceira, um representante ou o SAC?' };
  }

  if (!cidade || !/^[A-Z]{2}$/.test(estado)) {
    return { status: 'aguardando_dados', canal, mensagem: 'Qual é a sua cidade e a sigla do estado?' };
  }

  const contato = direcionar({ solicitacao, cidade, estado }, contatos);
  const mensagem = contato.destino === 'SAC'
    ? 'O SAC pode ajudar com a sua solicitação.'
    : `Encontrei este contato para ${cidade}, ${estado}: ${contato.nome} (${contato.destino}).`;

  return { status: 'direcionado', canal, contato, mensagem };
}
