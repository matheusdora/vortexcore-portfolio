import { catalogo, consultarEscolha } from '../exemplo/variantes.mjs';

const modelos = document.querySelector('#modelos');
const tamanhos = document.querySelector('#tamanhos');
const preco = document.querySelector('#preco-atual');
const anterior = document.querySelector('#preco-anterior');
const comprar = document.querySelector('#comprar');
const retorno = document.querySelector('#retorno');
let modelo;
let tamanho;

function criarOpcao(texto, selecionada) {
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.textContent = texto;
  botao.setAttribute('aria-pressed', String(selecionada));
  return botao;
}

function mostrarValor(elemento, valor) {
  elemento.hidden = valor === null;
  elemento.textContent = valor ?? '';
}

function atualizarCompra() {
  const estado = consultarEscolha(catalogo, modelo, tamanho);
  mostrarValor(preco, estado.preco);
  mostrarValor(anterior, estado.precoAnterior);
  comprar.disabled = !estado.podeComprar;
  comprar.textContent = estado.podeComprar ? 'Simular compra'
    : modelo ? 'Selecione um tamanho' : 'Selecione as opções';
  retorno.textContent = '';
}

function mostrarTamanhos() {
  tamanhos.replaceChildren();
  if (!modelo) {
    tamanhos.textContent = 'Escolha um modelo.';
    return;
  }

  for (const opcao of consultarEscolha(catalogo, modelo).tamanhos) {
    const botao = criarOpcao(opcao.emEstoque ? opcao.tamanho : `${opcao.tamanho} · Esgotado`, false);
    botao.disabled = !opcao.emEstoque;
    botao.addEventListener('click', () => {
      tamanho = opcao.tamanho;
      for (const item of tamanhos.children) item.setAttribute('aria-pressed', String(item === botao));
      atualizarCompra();
    });
    tamanhos.append(botao);
  }
}

for (const nome of new Set(catalogo.map((variante) => variante.modelo))) {
  const botao = criarOpcao(nome, false);
  botao.addEventListener('click', () => {
    if (modelo === nome) return;
    modelo = nome;
    tamanho = undefined;
    for (const item of modelos.children) item.setAttribute('aria-pressed', String(item === botao));
    mostrarTamanhos();
    atualizarCompra();
  });
  modelos.append(botao);
}

comprar.addEventListener('click', () => {
  retorno.textContent = `Compra simulada: ${modelo}, tamanho ${tamanho}.`;
});

mostrarTamanhos();
atualizarCompra();
