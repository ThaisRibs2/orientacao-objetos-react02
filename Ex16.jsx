class Conta {

  constructor(saldo) {

    this.saldo = saldo;
  }

  sacar(valor) {

    if (valor <= this.saldo) {

      this.saldo -= valor;

      return "Saque realizado";

    } else {

      return "Saldo insuficiente";
    }
  }
}

function Ex16() {

  const conta = new Conta(500);

  const resultado = conta.sacar(700);

  return (

    <>

      <h1>Exercício 16</h1>

      <p>{resultado}</p>

      <p>Saldo: {conta.saldo}</p>

    </>

  );
}

export default Ex16;