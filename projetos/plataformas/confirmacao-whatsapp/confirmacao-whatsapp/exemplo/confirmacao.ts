export type Inscricao = { id: string; status: 'aguardando' | 'confirmada' };
export type Evento = { inscricaoId: string; acao: string };

export function confirmar(inscricoes: Map<string, Inscricao>, evento: Evento) {
  if (evento.acao !== 'confirmar_participacao') return 'acao_ignorada';

  const inscricao = inscricoes.get(evento.inscricaoId);
  if (!inscricao) return 'inscricao_desconhecida';
  if (inscricao.status === 'confirmada') return 'ja_confirmada';

  inscricao.status = 'confirmada';
  return 'confirmada';
}
