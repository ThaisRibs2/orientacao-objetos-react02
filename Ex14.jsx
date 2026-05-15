class Conta {

  constructor(saldo) {

    this.saldo = saldo;
  }

  depositar(valor) {

    this.saldo += valor;
  }

  sacar(valor) {

    if (valor <= this.saldo) {

      this.saldo -= valor;

    } else {

      return "Saldo insuficiente";
    }
  }
}

class ContaPoupanca extends Conta {

  aplicarJuros() {

    this.saldo *= 1.05;
  }
}

function Ex14() {

  const conta = new ContaPoupanca(1000);

  conta.aplicarJuros();

  return (

    <>

      <h1>Exercício 14</h1>

      <p>Saldo: R$ {conta.saldo}</p>

    </>

  );
}

export default Ex14;