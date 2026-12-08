const rotas = new Map([
  ['estudante', '/cadastro/estudante'],
  ['medico', '/cadastro/medico'],
  ['instituicao', '/cadastro/instituicao'],
  ['embaixador', '/contato/embaixadores'],
]);
export const destino = (perfil) => rotas.get(perfil) ?? null;
