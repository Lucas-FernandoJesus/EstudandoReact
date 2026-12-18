# Desafio 07 — Bloco de notas que lembra

**Conteúdo:** criar e remover elementos, JSON e `localStorage`.
**Tamanho:** médio (2 a 3 sessões), em duas partes.
**Pasta do código:** `projetos/04-javascript/07-bloco-de-notas/`
**Situação:** conteúdo futuro.

## A história

Você quer um lugar simples para anotar ideias de projetos e frases em inglês que aprendeu na aula. O problema das versões anteriores: ao recarregar a página, tudo sumia.

## Requisitos obrigatórios

### Parte 1: as notas na tela

1. Um campo de texto e um botão "Salvar nota".
2. Cada nota aparece num card com o texto e a data em que foi criada.
3. As notas mais novas aparecem primeiro.
4. Cada card tem um botão "Apagar" que remove só aquela nota.
5. Não é possível salvar uma nota vazia (mostre um aviso).
6. Um contador mostra o total de notas.

### Parte 2: as notas que não somem

7. Ao recarregar a página ou fechar o navegador, as notas continuam lá.

## Regras

- As notas vivem num array de objetos; a tela é sempre desenhada a partir desse array.
- Na parte 2, o array é salvo como JSON.

## Desafios extras (opcionais)

- Campo de busca que filtra as notas enquanto você digita.
- Editar uma nota existente.

## Conceitos que você vai usar

`createElement`, `append`, `remove`, `JSON.stringify`, `JSON.parse`, `localStorage.setItem` e `getItem`, `Date`.

## Como saber que terminou

- [ ] Os 7 requisitos funcionam.
- [ ] Código salvo na pasta do projeto.
- [ ] Você consegue explicar por que o array precisa virar texto antes de ir para o `localStorage`.
