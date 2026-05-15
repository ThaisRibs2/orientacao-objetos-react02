class Veiculo {

  mover() {

    return "Veículo em movimento";
  }
}

class Aviao extends Veiculo {

  mover() {

    return "Avião voando";
  }
}

class Carro extends Veiculo {

  mover() {

    return "Carro andando";
  }
}

function Ex15() {

  const aviao = new Aviao();

  const carro = new Carro();

  return (

    <>

      <h1>Exercício 15</h1>

      <p>{aviao.mover()}</p>

      <p>{carro.mover()}</p>

    </>

  );
}

export default Ex15;