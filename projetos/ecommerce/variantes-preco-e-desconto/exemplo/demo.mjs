import { catalogo, consultarEscolha } from './variantes.mjs';

console.log('Abertura:', consultarEscolha(catalogo));
console.log('Flex selecionado:', consultarEscolha(catalogo, 'Flex'));
console.log('Flex M em promoção:', consultarEscolha(catalogo, 'Flex', 'M'));
console.log('Troca para Sport com tamanho anterior:', consultarEscolha(catalogo, 'Sport', 'M'));
console.log('Sport G sem promoção:', consultarEscolha(catalogo, 'Sport', 'G'));
