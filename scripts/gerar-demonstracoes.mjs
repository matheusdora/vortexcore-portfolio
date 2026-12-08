import { normalizarCaminho } from '../projetos/ecommerce/urls-canonicas/exemplo/url.mjs';
import { calculoInstavel, calculoEstavel } from '../projetos/ecommerce/rolagem-pagina-produto/exemplo/rolagem.mjs';
import { decidirCheckout } from '../projetos/ecommerce/checkout-integrado/exemplo/checkout.mjs';
import { registrar } from '../projetos/plataformas/check-in-e-certificado/exemplo/check-in.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { processarAtendimento } from '../projetos/automacao/atendimento-multicanal/exemplo/processar-atendimento.mjs';
import { encerrarAtendimento, gerarResumo } from '../projetos/automacao/sac-prazos-email/exemplo/resumo.mjs';
import { confirmar } from '../projetos/plataformas/confirmacao-whatsapp/exemplo/confirmacao.ts';
import { consultarEscolha, catalogo } from '../projetos/ecommerce/variantes-preco-e-desconto/exemplo/variantes.mjs';
import { destino } from '../docs/cadastro-por-perfil/rotas.mjs';

const github = 'https://github.com/matheusdora/vortexcore-portfolio';
const json = (file) => JSON.parse(readFileSync(new URL('../projetos/' + file, import.meta.url), 'utf8'));
const contatos = json('automacao/atendimento-multicanal/exemplo/contatos.json');
const atendimentos = json('automacao/sac-prazos-email/exemplo/atendimentos.json');
const agora = '2026-12-03T15:00:00Z';
const evento = json('plataformas/confirmacao-whatsapp/exemplo/evento.json');
const inscricoes = (status) => new Map([[evento.inscricaoId, { id: evento.inscricaoId, status }]]);
const atendimento = (canal, solicitacao, cidade, estado) => processarAtendimento({canal, solicitacao, cidade, estado}, contatos);
const cadastro = (perfil) => ({ destino: destino(perfil), dadosEnviados: false });
const registros = new Map();
const registro = registrar(registros, 'DEMO-001');
let altura = 640;
const cases = [
  ['automacao','atendimento-multicanal','Chatbot no site e no WhatsApp','Escolha o canal e veja como a cidade, o estado e a solicitação definem o encaminhamento.',[
    ['site','Site · buscar loja','Uma pessoa em Goiânia busca uma loja parceira pelo site.', atendimento('site','loja','Goiânia','GO')],
    ['whatsapp','WhatsApp · buscar representante','Uma pessoa em Anápolis pede contato com um representante.', atendimento('whatsapp','representante','Anápolis','GO')],
    ['sac','Sem parceiro · encaminhar ao SAC','Uma busca por loja em Brasília cai no atendimento do SAC.', atendimento('whatsapp','loja','Brasília','DF')]
  ]],
  ['automacao','sac-prazos-email','Prazos do SAC por e-mail','Compare o resumo diário com a atualização após encerrar um atendimento.',[
    ['resumo','Consultar resumo diário','O resumo reúne os registros e destaca o atendimento vencido.', gerarResumo(atendimentos,agora)],
    ['encerrar','Encerrar SAC-001','O status do atendimento muda no resumo recalculado.', gerarResumo(encerrarAtendimento(atendimentos,'SAC-001',agora),agora)]
  ]],
  ['plataformas','confirmacao-whatsapp','Confirmação pelo WhatsApp','Abra o convite, confirme a presença e compare com uma tentativa repetida.',[
    ['convite','Abrir convite','A oficina fictícia aguarda confirmação. Abra a etapa de confirmação no menu abaixo.', {inscricao:evento.inscricaoId,status:'aguardando',acao:'Confirmar participação'}],
    ['confirmar','Confirmar participação','O clique chega como um evento simplificado e atualiza a inscrição.', confirmar(inscricoes('aguardando'),evento)],
    ['repetir','Repetir confirmação','A inscrição já confirmada mantém seu estado.', confirmar(inscricoes('confirmada'),evento)]
  ]],
  ['plataformas','check-in-e-certificado','Do check-in ao certificado','Simule a leitura de uma inscrição e veja como uma segunda leitura reutiliza o registro.',[
    ['leitura','Ler inscrição DEMO-001','A primeira leitura registra a presença e associa um certificado fictício.', registro],
    ['certificado','Consultar certificado','Veja o identificador associado à inscrição. Esta tela simula a emissão.', {certificadoId:registro.certificadoId,status:'emitido na simulação'}],
    ['duplicado','Repetir leitura','O registro existente é devolvido e a quantidade de certificados permanece igual.', {certificadoId:registrar(registros,'DEMO-001').certificadoId,total:registros.size}]
  ]],
  ['plataformas','cadastro-por-perfil','Cadastro por perfil','Escolha um perfil para abrir sua tela de destino. Nenhum dado é enviado.',[
    ['estudante','Cadastro de estudante','Esta tela representa a entrada reservada a estudantes. Um cadastro real poderia pedir instituição e curso.', cadastro('estudante')],
    ['medico','Cadastro de médico','Esta tela representa a entrada reservada a médicos. Um cadastro real poderia pedir especialidade.', cadastro('medico')],
    ['instituicao','Cadastro de instituição','Esta tela representa a entrada reservada a instituições. Um cadastro real poderia pedir o nome da organização.', cadastro('instituicao')],
    ['embaixadores','Programa de embaixadores','O programa tem uma rota separada para contato.', cadastro('embaixador')]
  ]],
  ['ecommerce','variantes-preco-e-desconto','Variantes, preço e desconto','Navegue pelas combinações da loja fictícia e compare a disponibilidade e os preços.',[
    ['flex','Escolher Flex','Veja as opções de tamanho antes de concluir a escolha.', consultarEscolha(catalogo,'Flex')],
    ['flex-m','Escolher Flex M','Uma variante disponível mostra o valor promocional e o preço anterior.', consultarEscolha(catalogo,'Flex','M')],
    ['sport','Trocar para Sport','O tamanho M deixa de ser válido, a compra aguarda uma nova seleção e o desconto anterior desaparece.', consultarEscolha(catalogo,'Sport','M')],
    ['sport-g','Escolher Sport G','A nova combinação mostra seu próprio preço e libera a compra simulada.', consultarEscolha(catalogo,'Sport','G')]
  ]],
  ['ecommerce','checkout-integrado','Checkout integrado','Compare o que acontece ao finalizar a compra antes e depois de o provedor estar disponível.',[
    ['aguardar','Provedor carregando','O único botão de finalização aguarda a integração.', {provedorPronto:false,decisao:decidirCheckout(false)}],
    ['checkout','Provedor pronto','O mesmo botão encaminha ao checkout integrado simulado.', {provedorPronto:true,decisao:decidirCheckout(true)}]
  ]],
  ['ecommerce','rolagem-pagina-produto','Rolagem estável na página de produto','Compare três medições consecutivas com a mesma altura real de conteúdo.',[
    ['antes','Ver cálculo anterior','A altura já ajustada é realimentada. O rodapé fica cada vez mais distante.', {alturaReal:640,espaco:80,medicoes:Array.from({length:3},()=>altura=calculoInstavel(altura))}],
    ['depois','Ver cálculo estável','O cálculo sempre usa o conteúdo real. O rodapé mantém sua posição após novas medições.', {alturaReal:640,espaco:80,medicoes:Array.from({length:3},()=>calculoEstavel(640))}]
  ]],
  ['ecommerce','urls-canonicas','URLs canônicas e links de produto','Compare o link de produto com a navegação paginada de uma coleção.',[
    ['produto','Normalizar link de produto','O link vindo da coleção passa a apontar para o caminho canônico do produto.', {entrada:'/collections/esportes/products/joelheira',saida:normalizarCaminho('/collections/esportes/products/joelheira')}],
    ['colecao','Preservar paginação','O caminho da segunda página da coleção continua disponível.', {entrada:'/collections/esportes?page=2',saida:normalizarCaminho('/collections/esportes?page=2')}]
  ]]
];

const escape = (value) => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url,label) => '<a class="botao" href="' + escape(url) + '">' + escape(label) + '</a>';
const item = (url,label) => '<li>' + link(url,label) + '</li>';
const list = (items) => '<ul class="opcoes">' + items.join('') + '</ul>';
const output = (path,html) => writeFileSync(new URL('../docs/' + path,import.meta.url),html.replaceAll('\r\n','\n'));
function pagina(title, intro, content, stylesheet, home) {
  return '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + escape(title) + ' · VortexCore</title><link rel="stylesheet" href="' + stylesheet + '"></head><body><header><a href="' + home + '">VortexCore · Demonstrações</a></header><main><p class="rotulo">Simulação com dados fictícios</p><h1>' + escape(title) + '</h1><p>' + escape(intro) + '</p>' + content + '</main></body></html>\n';
}
for (const [categoria, slug, titulo, intro, etapas] of cases) {
  mkdirSync(new URL('../docs/' + slug + '/',import.meta.url),{recursive:true});
  const menu = (atual) => list(etapas.filter(([id])=>id!==atual).map(([id,name])=>item(id+'.html',name)));
  const previa = slug === 'variantes-preco-e-desconto' ? '<p><a href="loja.html">Abrir a loja interativa</a></p>' : '';
  const readme = '<p><a href="' + github + '/tree/main/projetos/' + categoria + '/' + slug + '">Ver case e evidências no GitHub</a></p>';
  output(slug+'/index.html',pagina(titulo,intro,'<h2>Escolha um cenário</h2>'+menu()+previa+readme,'../demos.css','../'));
  for (const [id,name,descricao,resultado] of etapas) {
    const detalhes = '<section><h2>Resultado simulado</h2><pre>' + escape(JSON.stringify(resultado,null,2)) + '</pre></section>';
    output(slug+'/'+id+'.html',pagina(name,descricao,detalhes+'<nav aria-label="Cenários"><h2>Explore o fluxo</h2>'+menu(id)+'<p><a href="./">Voltar ao início deste case</a></p></nav>'+readme,'../demos.css','../'));
  }
}
output('index.html',pagina('Demonstrações da VortexCore','Explore os fluxos dos cases diretamente no navegador.',list(cases.map(([,slug,titulo])=>item(slug+'/',titulo))),'demos.css','./'));

const lerLoja = (arquivo) => readFileSync(new URL('../projetos/ecommerce/variantes-preco-e-desconto/' + arquivo, import.meta.url), 'utf8');
const loja = 'variantes-preco-e-desconto/';
output(loja+'loja.html', lerLoja('previa/index.html').replace('../README.md','./'));
output(loja+'estilos.css', lerLoja('previa/estilos.css'));
output(loja+'loja.mjs', lerLoja('previa/loja.mjs').replace('../exemplo/variantes.mjs','./variantes.mjs'));
output(loja+'variantes.mjs', lerLoja('exemplo/variantes.mjs'));
