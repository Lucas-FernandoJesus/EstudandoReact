const turma = [
  { nome: "Fabricio", notas: [5, 8, 9, 2] },
  { nome: "Lucas", notas: [8, 7, 6, 5] },
  { nome: "Roberto", notas: [5, 7, 6, 8] },
  { nome: "Rodrigo", notas: [4, 7, 8, 4] },
  { nome: "Paulo", notas: [10, 7, 8, 4] },
  { nome: "Andre", notas: [9, 7, 8, 5] },
];

console.log(turma[2].nome);
console.log(turma[2].notas[1]);

function media() {
  if (notas >= 7) {
    console.log("Aprovado");
  } else {
    console.log("Reprovado");
  }
}
