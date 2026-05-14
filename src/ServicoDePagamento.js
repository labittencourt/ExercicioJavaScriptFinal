class ServicoDePagamento {
  constructor() {
    this.pagamentos = [];
  }

  pagar(codigoBarras, empresa, valor) {
    const categoria = valor > 100 ? 'cara' : 'padrão';
    const pagamento = { codigoBarras, empresa, valor, categoria };
    this.pagamentos.push(pagamento);
    return pagamento;
  }

  consultarUltimoPagamento() {
    return this.pagamentos[this.pagamentos.length - 1] || null;
  }
}

module.exports = ServicoDePagamento