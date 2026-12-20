const nome = document.querySelector("#nome");
const nomeFormulario = document.querySelector("#form-nome");
const nomeTotalCaracteres = document.querySelector("#nomeTotalCaracteres");
function atualizaNome(evento) {
  const contaNome = evento.target.value.length;
  if (contaNome > 30) {
    nomeTotalCaracteres.classList.add("caracteres-vermelho");
  } else {
    nomeTotalCaracteres.classList.remove("caracteres-vermelho");
  }

  if (evento.target.value === "") {
    nome.textContent = "Seu nome aqui";
  } else {
    nome.textContent = evento.target.value;
  }

  nomeTotalCaracteres.textContent = contaNome + "/30 caracteres";
}
nomeFormulario.addEventListener("input", atualizaNome);

const profissao = document.querySelector("#profissao");
const profissaoFormulario = document.querySelector("#form-profissao");
function atualizaProfissao(evento) {
  if (evento.target.value === "") {
    profissao.textContent = "Sua profissão aqui";
  } else {
    profissao.textContent = evento.target.value;
  }
}
profissaoFormulario.addEventListener("input", atualizaProfissao);

const telefone = document.querySelector("#telefone");
const telefoneFormulario = document.querySelector("#form-telefone");
function atualizaTelefone(evento) {
  if (evento.target.value === "") {
    telefone.textContent = "Seu telefone aqui";
  } else {
    telefone.textContent = evento.target.value;
  }
  const mostraTelefone = "#" + evento.target.name;
  console.log(mostraTelefone);
}
telefoneFormulario.addEventListener("input", atualizaTelefone);

const email = document.querySelector("#email");
const emailFormulario = document.querySelector("#form-email");
function atualizaEmail(evento) {
  if (evento.target.value === "") {
    email.textContent = "Seu e-mail aqui";
  } else {
    email.textContent = evento.target.value;
  }
}
emailFormulario.addEventListener("input", atualizaEmail);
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
