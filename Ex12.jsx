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

function Ex12() {

  const gerente = new Gerente(
    "Carlos",
    8000,
    "TI"
  );

  return (

    <>

      <h1>Exercício 12</h1>

      <p>Nome: {gerente.nome}</p>

      <p>Salário: {gerente.salario}</p>

      <p>Departamento: {gerente.departamento}</p>

    </>

  );
}

export default Ex12;