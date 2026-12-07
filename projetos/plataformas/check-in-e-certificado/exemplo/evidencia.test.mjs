import { deepEqual, equal } from 'node:assert/strict';
import { test } from 'node:test';

function registrar(registros, inscricaoId) {
  const existente = registros.get(inscricaoId);
  if (existente) return existente;

  const registro = { inscricaoId, presente: true, certificadoId: 'CERT-' + inscricaoId };
  registros.set(inscricaoId, registro);
  return registro;
}

test('registra presença e associa um certificado simulado', () => {
  const registros = new Map();
  deepEqual(registrar(registros, 'DEMO-001'), {
    inscricaoId: 'DEMO-001', presente: true, certificadoId: 'CERT-DEMO-001',
  });
  equal(registros.size, 1);
});
test('uma segunda leitura reutiliza o registro da primeira', () => {
  const registros = new Map();
  const primeiro = registrar(registros, 'DEMO-001');
  equal(registrar(registros, 'DEMO-001'), primeiro);
  equal(registros.size, 1);
});
