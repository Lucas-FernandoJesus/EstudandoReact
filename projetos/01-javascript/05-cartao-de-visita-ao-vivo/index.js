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
const telefone = document.querySelector("#telefone");
const profissaoFormulario = document.querySelector("#form-profissao");
const telefoneFormulario = document.querySelector("#form-telefone");
const email = document.querySelector("#email");
const emailFormulario = document.querySelector("#form-email");

function atualizaInformacoes(evento) {
  const mostraInformacoes = "#" + evento.target.name;
  const elementoInformacoes = document.querySelector(mostraInformacoes);
  const contaNome = evento.target.value.length;
  if (evento.target.value === "") {
    elementoInformacoes.textContent = informacoes[evento.target.name];
  } else {
    elementoInformacoes.textContent = evento.target.value;
  }
  if (evento.target.name === "nome") {
    if (contaNome > 30) {
      nomeTotalCaracteres.classList.add("caracteres-vermelho");
    } else {
      nomeTotalCaracteres.classList.remove("caracteres-vermelho");
    }
    nomeTotalCaracteres.textContent = contaNome + "/30 caracteres";
  }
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
}
limpaCartao.addEventListener("click", limpaCartaoInfo);
