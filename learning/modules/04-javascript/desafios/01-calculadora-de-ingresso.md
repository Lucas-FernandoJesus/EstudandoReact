# Desafio 01 — Calculadora de ingresso de cinema

**Conteúdo:** valores, variáveis, operadores, comparações e `if`/`else` com `&&`, `||` e `!`.
**Tamanho:** pequeno (1 a 2 sessões).
**Pasta do código:** `projetos/04-javascript/01-calculadora-de-ingresso/`
**Situação:** revisão opcional (conteúdo já estudado).

## A história

Um cinema de bairro quer um programa que diga o preço do ingresso de cada cliente. Hoje o caixa calcula de cabeça e erra os descontos.

## Requisitos obrigatórios

1. O ingresso inteiro custa R$ 30.
2. Menores de 12 anos e pessoas com 60 anos ou mais pagam meia.
3. Estudantes pagam meia, mas **só** se tiverem carteirinha.
4. Às quartas-feiras todo mundo paga meia.
5. Descontos não se somam: quem tem direito a meia por mais de um motivo paga meia uma vez.
6. O programa mostra no console uma frase completa, por exemplo: "Cliente de 15 anos, estudante com carteirinha, quinta-feira: R$ 15".
7. Teste pelo menos 6 clientes diferentes, cobrindo todas as regras.

## Regras

- Os dados de cada cliente ficam em variáveis (`idade`, `ehEstudante`, `temCarteirinha`, `diaDaSemana`).
- Use `const` para o que não muda e `let` só quando precisar.

## Desafios extras (opcionais)

- Sessão de 3D custa R$ 10 a mais (o adicional não tem desconto).
- Mostre também quanto o cliente economizou.

## Conceitos que você vai usar

Tipos (`string`, `number`, `boolean`), comparações, `if`/`else if`/`else`, `&&`, `||`, `!`, template strings.

## Como saber que terminou

- [ ] Os 7 requisitos funcionam.
- [ ] Código salvo na pasta do projeto.
- [ ] Você consegue explicar com suas palavras a condição que decide a meia-entrada.
