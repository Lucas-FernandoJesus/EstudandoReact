# Módulo 04 — JavaScript

## Objetivo atual

Usar eventos do DOM com segurança: entender o objeto de evento (`type`, `target`, `target.value`) e aplicá-lo no [desafio 05 — editor de cartão de visita ao vivo](desafios/05-cartao-de-visita-ao-vivo.md).

## Pré-requisitos observados

- criar e percorrer arrays com `for...of`;
- acessar propriedades de objetos;
- criar uma função com parâmetros e `return`;
- selecionar e alterar elementos da página.

## Modelo mental: o prédio e o porteiro

| No prédio | No JavaScript |
| --- | --- |
| Alguém toca a campainha | A ação da pessoa (`click`, `input`) |
| O porteiro | O navegador, que percebe a ação e cria o evento |
| O papel com as anotações | O objeto de evento, recebido pelo parâmetro da função |
| O tipo de toque anotado no papel | `evento.type` |
| O apartamento que tocou | `evento.target` (o elemento) |
| O morador chamado para atender | A função registrada |

```javascript
const campainha = document.querySelector("#campainha");

function atender(papel) {
  console.log(papel.type);
  console.log(papel.target);
}

campainha.addEventListener("click", atender);
```

### Dois momentos

1. **Quando a página carrega, uma vez:** as seleções e o `addEventListener`. É a hora de combinar com o porteiro quem deve ser chamado.
2. **A cada ação:** somente o que está dentro da função.

Sem o primeiro momento, o segundo nunca acontece: se ninguém combinou nada com o porteiro, a campainha toca e ninguém atende. Por isso o registro fica fora da função que ele registra.

### Elemento e valor

`papel.target` é o elemento: nele se muda texto, classe ou estilo. Já `papel.target.value` é só o texto digitado em um campo.

## Revisão: coleção e item no `for...of`

A coleção é o conjunto inteiro; a variável declarada no `for...of` representa um item por repetição.

```javascript
for (const apartamento of predio) {
  console.log(apartamento.numero);
}
```

`predio` continua sendo todos os apartamentos. `apartamento` é o objeto atual, e é nele que se consulta uma propriedade. Para praticar, veja os [exercícios](exercicios.md).

## Critério de avanço

O conteúdo de eventos estará firme quando o estudante conseguir, sem pista decisiva:

1. dizer quem cria o evento e o que o parâmetro recebe;
2. distinguir `type`, `target` e `target.value`;
3. separar o que roda no carregamento do que roda a cada ação;
4. concluir o desafio 05 e explicar o caminho completo.

O estado e o agendamento das revisões ficam em `learning/state/`.
