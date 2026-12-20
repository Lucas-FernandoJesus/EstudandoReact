# Exercício de leitura: a função `pagar`

Feito em 22/07/2026. Bom para revisar antes do [desafio 03](desafios/03-boletim-da-turma.md). Leia o código **sem executar**.

```javascript
const pedidos = [
  { valor: 40, pago: true },
  { valor: 60, pago: true },
  { valor: 25, pago: false },
];

function pagar(lista) {
  let total = 0;

  for (const pedido of lista) {
    if (pedido.pago) {
      total += pedido.valor;
    }
  }

  return total;
}

const valorPago = pagar(pedidos);
console.log(valorPago);
```

1. Na primeira repetição, o que está guardado em `pedido`?
2. Por que o código usa `pedido.pago`, e não `lista.pago`?
3. Que valor a função devolve? Só depois de responder, execute para conferir.
4. Aponte no código: o parâmetro, o argumento, o retorno e a variável que recebe o retorno.
