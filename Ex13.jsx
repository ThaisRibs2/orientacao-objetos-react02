class Funcionario {

  constructor(nome, salario) {

    this.nome = nome;
    this.salario = salario;
  }
}

class Gerente extends Funcionario {

  constructor(nome, salario, departamento) {

    super(nome, salario);

    this.departamento = departamento;
  }
}

function Ex13() {

  const gerente = new Gerente(
    "Ana",
    10000,
    "Financeiro"
  );

  return (

    <>

      <h1>Exercício 13</h1>

      <p>{gerente.nome}</p>

      <p>{gerente.salario}</p>

      <p>{gerente.departamento}</p>

    </>

  );
}

export default Ex13;