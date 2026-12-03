const destinos = {
  loja: 'Loja parceira',
  representante: 'Representante',
};

function normalizar(valor) {
  return valor.trim().normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export function direcionar({ solicitacao, cidade, estado }, contatos) {
  const contato = contatos.find((item) =>
    item.tipo === solicitacao &&
    normalizar(item.cidade) === normalizar(cidade) &&
    normalizar(item.estado) === normalizar(estado)
  );

  return contato
    ? { destino: destinos[contato.tipo], nome: contato.nome }
    : { destino: 'SAC', nome: 'Atendimento central' };
}
