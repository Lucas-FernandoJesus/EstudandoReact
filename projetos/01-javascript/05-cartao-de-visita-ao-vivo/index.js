const informacoes = {
  nome: "Seu nome aqui",
  profissao: "Sua profissão aqui",
  telefone: "Seu telefone aqui",
  email: "Seu e-mail aqui",
};
const nome = document.querySelector("#nome");
const nomeFormulario = document.querySelector("#form-nome");
const nomeTotalCaracteres = document.querySelector("#nomeTotalCaracteres");

const profissao = document.querySelector("#profissao");
const profissaoFormulario = document.querySelector("#form-profissao");
const profissaoTotalCaracteres = document.querySelector(
  "#profissaoTotalCaracteres",
);

const telefone = document.querySelector("#telefone");
const telefoneFormulario = document.querySelector("#form-telefone");
const telefoneTotalCaracteres = document.querySelector(
  "#telefoneTotalCaracteres",
);

const email = document.querySelector("#email");
const emailFormulario = document.querySelector("#form-email");
const emailTotalCaracteres = document.querySelector("#emailTotalCaracteres");

function atualizaInformacoes(evento) {
  const mostraInformacoes = "#" + evento.target.name;
  const elementoInformacoes = document.querySelector(mostraInformacoes);
  const encontraInformacoes = document.querySelector(
    "#" + evento.target.name + "TotalCaracteres",
  );

  const contaNome = evento.target.value.length;
  if (evento.target.value === "") {
    elementoInformacoes.textContent = informacoes[evento.target.name];
  } else {
    elementoInformacoes.textContent = evento.target.value;
  }
  if (contaNome > 30) {
    encontraInformacoes.classList.add("caracteres-vermelho");
  } else {
    encontraInformacoes.classList.remove("caracteres-vermelho");
  }
  encontraInformacoes.textContent = contaNome + "/30 caracteres";
}
nomeFormulario.addEventListener("input", atualizaInformacoes);
profissaoFormulario.addEventListener("input", atualizaInformacoes);
telefoneFormulario.addEventListener("input", atualizaInformacoes);
emailFormulario.addEventListener("input", atualizaInformacoes);

const percoreCores = document.querySelectorAll(".botao-cores");
const guardaCor = ["green", "yellow", "red"];
const pintaCartao = document.querySelector(".informacoes");

function identificaPosicao(evento) {
  for (const pintaBorda of percoreCores) {
    pintaBorda.classList.remove("destaque");
  }
  const acessaCor = evento.target.dataset.posicaoCor;
  pintaCartao.style.backgroundColor = guardaCor[acessaCor];
  evento.target.classList.add("destaque");
}
for (const percore of percoreCores) {
  percore.addEventListener("click", identificaPosicao);
}

const limpaCartao = document.querySelector("#limpa-campo");
function limpaCartaoInfo() {
  nomeFormulario.value = "";
  nome.textContent = "Seu nome aqui";
  profissaoFormulario.value = "";
  profissao.textContent = "Sua profissão aqui";
  telefoneFormulario.value = "";
  telefone.textContent = "Seu telefone aqui";
  emailFormulario.value = "";
  email.textContent = "Seu e-mail aqui";

  nomeTotalCaracteres.textContent = "0/30 caracteres";
  nomeTotalCaracteres.classList.remove("caracteres-vermelho");
  profissaoTotalCaracteres.textContent = "0/30 caracteres";
  profissaoTotalCaracteres.classList.remove("caracteres-vermelho");
  telefoneTotalCaracteres.textContent = "0/30 caracteres";
  telefoneTotalCaracteres.classList.remove("caracteres-vermelho");
  emailTotalCaracteres.textContent = "0/30 caracteres";
  emailTotalCaracteres.classList.remove("caracteres-vermelho");
}
limpaCartao.addEventListener("click", limpaCartaoInfo);
