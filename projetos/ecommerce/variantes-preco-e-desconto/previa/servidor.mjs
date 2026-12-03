import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const arquivos = new Map([
  ['/', ['./index.html', 'text/html']],
  ['/estilos.css', ['./estilos.css', 'text/css']],
  ['/loja.mjs', ['./loja.mjs', 'text/javascript']],
  ['/exemplo/variantes.mjs', ['../exemplo/variantes.mjs', 'text/javascript']],
]);

const servidor = createServer(async (pedido, resposta) => {
  const caminho = pedido.url?.split('?')[0];
  const arquivo = arquivos.get(caminho);
  if (pedido.method !== 'GET' || !arquivo) {
    resposta.writeHead(404).end();
    return;
  }

  try {
    const [origem, tipo] = arquivo;
    const conteudo = await readFile(new URL(origem, import.meta.url));
    resposta.writeHead(200, { 'Content-Type': `${tipo}; charset=utf-8` }).end(conteudo);
  } catch {
    resposta.writeHead(500).end('Não foi possível carregar a prévia.');
  }
});

servidor.listen(8000, '127.0.0.1', () => console.log('Prévia em http://127.0.0.1:8000/'));
