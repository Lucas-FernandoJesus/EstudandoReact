# Desafio 03 — Boletim da turma

**Conteúdo:** funções com parâmetros e `return`, arrays, objetos, `for...of`, contadores, acumuladores e escopo.
**Tamanho:** médio (2 a 3 sessões).
**Pasta do código:** `projetos/01-javascript/03-boletim-da-turma/`
**Situação:** próximo, logo depois do desafio 05.

## A história

Uma professora tem as notas da turma numa planilha e quer saber rapidamente quem passou, quem está de recuperação e como a turma foi no geral.

## Requisitos obrigatórios

1. A turma é um array com pelo menos 6 alunos. Cada aluno é um objeto com `nome` e um array `notas` (4 notas de 0 a 10).
2. Calcule a média de cada aluno.
3. Classifique cada aluno: média 7 ou mais é "Aprovado", de 5 até menos de 7 é "Recuperação", abaixo de 5 é "Reprovado".
4. Mostre no console uma linha por aluno: "Ana — média 8.3 — Aprovado".
5. Mostre quantos alunos ficaram em cada situação.
6. Mostre o nome e a média do aluno com a maior média.
7. Mostre a média geral da turma.

## Regras

- O cálculo da média fica numa função que recebe um array de notas e retorna um número.
- A classificação fica numa função que recebe a média e retorna o texto.
- Nenhuma variável de cálculo fica no escopo global: contadores e acumuladores vivem dentro de funções.

## Desafios extras (opcionais)

- Aluno com alguma nota zero vai para recuperação mesmo com média 7.
- Liste os alunos em ordem da maior para a menor média.

## Conceitos que você vai usar

Arrays de objetos, `for...of`, acesso a propriedades, contador, acumulador, `length`, funções com `return`, escopo de função e de bloco.

## Como saber que terminou

- [ ] Os 7 requisitos funcionam.
- [ ] Código salvo na pasta do projeto.
- [ ] Você consegue explicar por que cada contador está declarado onde está.
- [ ] Você consegue apontar, em uma chamada sua, o argumento, o parâmetro e o valor retornado.
