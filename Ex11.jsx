class Animal {

  emitirSom() {

    return "Som genérico";
  }
}

class Cachorro extends Animal {

  emitirSom() {

    return "Latido";
  }
}

function Ex11() {

  const dog = new Cachorro();

  return (

    <>

      <h1>Exercício 11</h1>

      <p>{dog.emitirSom()}</p>

    </>

  );
}

export default Ex11;