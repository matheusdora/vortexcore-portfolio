export const catalogo = [
  { modelo: 'Flex', tamanho: 'M', preco: 8900, precoAnterior: 10000, estoque: 2 },
  { modelo: 'Flex', tamanho: 'G', preco: 10500, estoque: 0 },
  { modelo: 'Sport', tamanho: 'G', preco: 12900, estoque: 1 },
];

const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function consultarEscolha(variantes, modelo, tamanho) {
  const opcoes = variantes.filter((variante) => variante.modelo === modelo);
  const selecionada = tamanho ? opcoes.find((variante) => variante.tamanho === tamanho) : undefined;

  return {
    tamanhos: opcoes.map(({ tamanho, estoque }) => ({ tamanho, emEstoque: estoque > 0 })),
    preco: selecionada ? reais.format(selecionada.preco / 100) : null,
    precoAnterior: selecionada?.precoAnterior > selecionada?.preco
      ? reais.format(selecionada.precoAnterior / 100)
      : null,
    podeComprar: (selecionada?.estoque ?? 0) > 0,
  };
}
