class Forma {

  desenhar() {

    return "Desenhando forma";
  }
}

class Circulo extends Forma {

  desenhar() {

    return "Desenhando círculo ◯";
  }
}

class Quadrado extends Forma {

  desenhar() {

    return "Desenhando quadrado ◼";
  }
}

function Ex17() {

  const circulo = new Circulo();

  const quadrado = new Quadrado();

  return (

    <>

      <h1>Exercício 17</h1>

      <p>{circulo.desenhar()}</p>

      <p>{quadrado.desenhar()}</p>

    </>

  );
}

export default Ex17;