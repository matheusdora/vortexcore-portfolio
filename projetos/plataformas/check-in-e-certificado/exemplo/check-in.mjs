function registrar(registros, inscricaoId) {
  const existente = registros.get(inscricaoId);
  if (existente) return existente;

  const registro = { inscricaoId, presente: true, certificadoId: 'CERT-' + inscricaoId };
  registros.set(inscricaoId, registro);
  return registro;
}

export { registrar };
