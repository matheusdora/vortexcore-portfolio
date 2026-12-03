export function encerrarAtendimento(atendimentos, id, encerradoEm) {
  return atendimentos.map((atendimento) => {
    if (atendimento.id !== id || atendimento.encerradoEm) return atendimento;
    return { ...atendimento, encerradoEm };
  });
}

// O exemplo recebe timestamps ISO completos em UTC.
export function gerarResumo(atendimentos, referencia) {
  return atendimentos.map(({ id, assunto, prazo, encerradoEm, urlEmail }) => {
    const status = encerradoEm ? 'Encerrado'
      : Date.parse(referencia) > Date.parse(prazo) ? 'Em atraso'
      : 'No prazo';

    return {
      id,
      assunto,
      prazo,
      status,
      ...(urlEmail ? { urlEmail } : {}),
    };
  });
}
