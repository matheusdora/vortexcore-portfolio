function normalizarCaminho(caminho) {
  const url = new URL(caminho, 'https://loja.example');
  const produto = /^\/collections\/[^/]+\/products\/([^/]+)\/?$/.exec(url.pathname);
  return produto ? '/products/' + produto[1] : url.pathname + url.search;
}

export { normalizarCaminho };
