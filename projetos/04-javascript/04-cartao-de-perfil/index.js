const apresentacao = {
  nome: "Lucas Fernando",
  ocupacao: "Desenvolvedor Front-End Júnior",
  local: "Chapecó - SC",
  competencias: ["Boa Comunicação", "Proatividade", "Pontual", "Comprometido"],
  repositorio: "https://github.com/Lucas-FernandoJesus",
  imagem: "perfil.png",
  disponivel: true,
};

const nome = document.querySelector(".card-titulo");
nome.textContent = apresentacao.nome;
const ocupa = document.querySelector(".card-funcao");
ocupa.textContent = apresentacao.ocupacao;
const local = document.querySelector(".card-local");
local.textContent = apresentacao.local;

const competencia = document.querySelector(".card-lista");

for (const mostraLacoCompetencia of apresentacao.competencias) {
  const mostraCompetencia = document.createElement("li");
  mostraCompetencia.textContent = mostraLacoCompetencia;
  competencia.appendChild(mostraCompetencia);
}

const imagem = document.querySelector(".card-imagem");
imagem.src = apresentacao.imagem;

const repositorio = document.querySelector(".card-github");
repositorio.href = apresentacao.repositorio;

const estaDisponivel = document.querySelector(".card-disponivel");

if (apresentacao.disponivel) {
  estaDisponivel.classList.add("esta-disponivel");
}
