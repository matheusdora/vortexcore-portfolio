const formatarReais = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function selecionarVariante(variantes, modelo, tamanhoDesejado) {
  const disponiveis = variantes.filter(
    (variante) => variante.modelo === modelo && variante.estoque > 0,
  );

  const selecionada =
    disponiveis.find((variante) => variante.tamanho === tamanhoDesejado) ??
    disponiveis[0] ??
    null;

  return {
    tamanhosDisponiveis: [...new Set(disponiveis.map((variante) => variante.tamanho))],
    selecionada,
  };
}

export function apresentarPreco({ precoCentavos, precoAnteriorCentavos }) {
  const emPromocao = precoAnteriorCentavos > precoCentavos;

  return {
    atual: formatarReais.format(precoCentavos / 100),
    anterior: emPromocao ? formatarReais.format(precoAnteriorCentavos / 100) : null,
    descontoPercentual: emPromocao
      ? Math.floor(((precoAnteriorCentavos - precoCentavos) * 100) / precoAnteriorCentavos)
      : 0,
  };
}
