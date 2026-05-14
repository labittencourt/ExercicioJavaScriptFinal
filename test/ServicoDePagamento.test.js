const assert = require('assert');
const ServicoDePagamento = require('../src/ServicoDePagamento');

describe('ServicoDePagamento', () => {
  it('pagamento com valor 100.01 > 100 retorna categoria "cara"', () => {
    const servico = new ServicoDePagamento();
    const pagamento = servico.pagar('123456789', 'Banco XYZ', 100.01);
    assert.deepStrictEqual(pagamento, {
      codigoBarras: '123456789',
      empresa: 'Banco XYZ',
      valor: 100.01,
      categoria: 'cara'
    });
  });

  it('pagamento com valor 99.99 <= 100 retorna categoria "padrão"', () => {
    const servico = new ServicoDePagamento();
    const pagamento = servico.pagar('987654321', 'Banco ABC', 99.99);
    assert.deepStrictEqual(pagamento, {
      codigoBarras: '987654321',
      empresa: 'Banco ABC',
      valor: 99.99,
      categoria: 'padrão'
    });
  });

  it('consultarUltimoPagamento() retorna o último pagamento', () => {
    const servico = new ServicoDePagamento();
    servico.pagar('111', 'Emp1', 100.01);
    const ultimo = servico.consultarUltimoPagamento();
    assert.deepStrictEqual(ultimo, {
      codigoBarras: '111',
      empresa: 'Emp1',
      valor: 100.01,
      categoria: 'cara'
    });
  });

  it('lista vazia retorna null', () => {
    const servico = new ServicoDePagamento();
    const ultimo = servico.consultarUltimoPagamento();
    assert.strictEqual(ultimo, null);
  });

  it('múltiplos pagamentos retorna só o último', () => {
    const servico = new ServicoDePagamento();
    servico.pagar('aaa', 'EmpA', 50);
    servico.pagar('bbb', 'EmpB', 90);
    servico.pagar('ccc', 'EmpC', 150);
    const ultimo = servico.consultarUltimoPagamento();
    assert.deepStrictEqual(ultimo, {
      codigoBarras: 'ccc',
      empresa: 'EmpC',
      valor: 150,
      categoria: 'cara'
    });
  });
});