class ItemPedido {

  constructor(quantidade, preco) {

    this.quantidade = quantidade;

    this.preco = preco;
  }

  calcularTotal() {

    return this.quantidade * this.preco;
  }
}

function Ex19() {

  const item = new ItemPedido(
    3,
    50
  );

  return (

    <>

      <h1>Exercício 19</h1>

      <p>Total: R$ {item.calcularTotal()}</p>

    </>

  );
}

export default Ex19;