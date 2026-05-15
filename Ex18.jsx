class Usuario {

  constructor(nome) {

    this.nome = nome;
  }
}

class Professor extends Usuario {

  lancarNota() {

    return "Nota lançada";
  }
}

class Aluno extends Usuario {

  entregarTrabalho() {

    return "Trabalho entregue";
  }
}

function Ex18() {

  const professor = new Professor("Carlos");

  const aluno = new Aluno("Ana");

  return (

    <>

      <h1>Exercício 18</h1>

      <p>{professor.nome}</p>

      <p>{professor.lancarNota()}</p>

      <br />

      <p>{aluno.nome}</p>

      <p>{aluno.entregarTrabalho()}</p>

    </>

  );
}

export default Ex18;