function decidirCheckout(provedorPronto) {
  return provedorPronto ? 'abrir_checkout_integrado' : 'aguardar_provedor';
}

export { decidirCheckout };
