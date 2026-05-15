class Carro {

  constructor(modelo) {

    this.modelo = modelo;

    this.velocidade = 0;
  }

  acelerar() {

    this.velocidade += 10;
  }
}

class CarroEletrico extends Carro {

  constructor(modelo, bateria) {

    super(modelo);

    this.bateria = bateria;
  }
}

function Ex20() {

  const tesla = new CarroEletrico(
    "Tesla",
    "100%"
  );

  tesla.acelerar();

  return (

    <>

      <h1>Exercício 20</h1>

      <p>Modelo: {tesla.modelo}</p>

      <p>Bateria: {tesla.bateria}</p>

      <p>Velocidade: {tesla.velocidade}</p>

    </>

  );
}

export default Ex20;