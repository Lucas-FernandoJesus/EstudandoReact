# Desafio 06 — Vitrine de produtos

**Conteúdo:** arrow functions, `map`, `filter`, `find`, template strings, desestruturação e spread.
**Tamanho:** médio (2 a 3 sessões).
**Pasta do código:** `projetos/01-javascript/06-vitrine-de-produtos/`
**Situação:** conteúdo futuro.

## A história

Uma loja de bairro vende pelo WhatsApp e manda foto por foto para cada cliente. A dona quer uma página em que a pessoa encontre os produtos sozinha.

## Requisitos obrigatórios

1. A página mostra pelo menos 8 produtos, cada um com nome, categoria, preço e um aviso de disponível ou esgotado.
2. Os preços aparecem em reais, por exemplo "R$ 49,90".
3. Botões de categoria mostram só os produtos daquela categoria, e "Todos" mostra a lista completa.
4. Um campo de busca filtra pelo nome enquanto a pessoa digita, sem diferenciar maiúsculas de minúsculas.
5. Busca e categoria funcionam juntas.
6. Um texto mostra quantos produtos estão na tela. Sem resultado, aparece "Nenhum produto encontrado".
7. Ao clicar em um produto, um destaque no topo mostra os dados dele.
8. Um botão "Simular 10% de desconto" mostra os preços novos, e outro volta aos preços originais.

## Regras

- Os produtos ficam em um array de objetos.
- O array original nunca é alterado, nem com o desconto.
- Cada função de busca ou cálculo recebe os dados e **retorna** o resultado.
- Sem bibliotecas.

## Desafios extras (opcionais)

- Ordenar por menor ou maior preço.
- Um botão que abre o WhatsApp com o nome do produto já escrito.

## Conceitos que você vai usar

Arrow functions, `map`, `filter`, `find`, template strings, desestruturação, spread, `toLowerCase`, `includes`, eventos e DOM.

## Como saber que terminou

- [ ] Os 8 requisitos funcionam.
- [ ] Código salvo na pasta do projeto.
- [ ] Você consegue explicar a diferença entre `map`, `filter` e `find` usando a sua vitrine.
