# JavaScript: material de consulta

Use esta página para lembrar como algo funciona. Todos os exemplos acontecem no mesmo prédio.

## Eventos: o prédio e o porteiro

| No prédio | No JavaScript |
| --- | --- |
| Alguém aperta a campainha | A ação da pessoa (`click`, `input`) |
| O porteiro | O navegador, que percebe a ação e cria o evento |
| O papel com as anotações | O objeto de evento, recebido pelo parâmetro da função |
| O tipo de chamada anotado no papel | `evento.type` |
| A campainha que foi apertada | `evento.target` (o elemento em que a ação aconteceu) |
| O morador chamado para atender | A função registrada |

```javascript
const campainha = document.querySelector("#campainha");

function atender(papel) {
  console.log(papel.type); // "click"
  console.log(papel.target); // a campainha apertada
}

campainha.addEventListener("click", atender);
```

### Dois momentos

1. **Quando a página carrega, uma vez:** as seleções e o `addEventListener`. É a hora de combinar com o porteiro quem deve ser chamado.
2. **A cada ação:** somente o que está dentro da função.

### Elemento e valor

- `papel.target` é o **elemento** em que a ação aconteceu.
- `papel.target.value` é o **texto** digitado, quando esse elemento é um campo.
- O elemento que você muda pode ser **outro**. A campainha é apertada no portão, mas a luz que acende fica na portaria.

```javascript
const luz = document.querySelector("#luz-da-portaria");

function avisarPortaria() {
  luz.textContent = "Tem alguém no portão";
}
```

## Funções que devolvem um resultado

A função recebe dados, faz uma conta e devolve o resultado com `return`.

```javascript
function calcularTaxa(quantidadeDePessoas, valorPorPessoa) {
  return quantidadeDePessoas * valorPorPessoa;
}

const taxaDoApartamento = calcularTaxa(3, 50);
console.log(taxaDoApartamento); // 150
```

| Nome | Neste exemplo | O que é |
| --- | --- | --- |
| Parâmetro | `quantidadeDePessoas`, `valorPorPessoa` | O nome que espera o valor, na criação da função |
| Argumento | `3`, `50` | O valor entregue, na hora da chamada |
| Retorno | `150` | O que a função devolve |
| Quem recebe | `taxaDoApartamento` | A variável que guarda o retorno |

`return` **entrega** o valor para o código. `console.log` só **mostra** na tela.

## Listas: coleção e item

```javascript
for (const apartamento of predio) {
  console.log(apartamento.numero);
}
```

`predio` é a lista inteira. `apartamento` é um item por vez, e é nele que se consulta uma propriedade.

## Mudar a página

| Quero | Uso | Exemplo no prédio |
| --- | --- | --- |
| Achar um elemento | `querySelector` | `document.querySelector("#portao")` |
| Achar vários | `querySelectorAll` | `document.querySelectorAll(".janela")` |
| Criar um elemento novo | `createElement` | `document.createElement("li")` |
| Colocar um dentro do outro | `appendChild` | `mural.appendChild(recado)` |
| Trocar o texto | `textContent` | `placa.textContent = "Portaria"` |
| Pôr ou tirar uma classe | `classList` | `janela.classList.add("acesa")` |
| Mudar um estilo | `style` | `porta.style.backgroundColor = "blue"` |
| Ler uma informação guardada no HTML | `dataset` | `data-numero-andar` vira `dataset.numeroAndar` |

**Detalhes que costumam enganar**

- Em `querySelector`, `#` busca por `id` e `.` busca por classe. Em `classList`, o nome vai **sem** ponto.
- `textContent` e `style` recebem valor com `=`. `classList.add` é uma ação e usa parênteses.
- No JavaScript, estilos com hífen viram `camelCase`: `background-color` é `backgroundColor`.

## O que ainda vem

Arrow functions, `map`, `filter`, JSON, `localStorage`, `fetch` e módulos entram nesta página quando forem estudados.
