# Desafio 08 — Buscador de CEP

**Conteúdo:** `fetch`, promessas, `async`/`await`, tratamento de erros (`try`/`catch`) e depuração.
**Tamanho:** médio (2 a 4 sessões).
**Pasta do código:** `projetos/04-javascript/08-buscador-de-cep/`
**Situação:** conteúdo futuro.

## A história

Formulários de cadastro ficam muito melhores quando a pessoa digita o CEP e o endereço aparece sozinho. Você vai construir isso usando uma API pública e gratuita, a [ViaCEP](https://viacep.com.br/).

## Requisitos obrigatórios

1. Um formulário de endereço com CEP, rua, número, bairro, cidade e estado.
2. Ao sair do campo de CEP (ou clicar em "Buscar"), o programa consulta a ViaCEP e preenche rua, bairro, cidade e estado.
3. Enquanto a busca acontece, aparece "Buscando..." e o botão fica desativado.
4. CEP com formato inválido (sem 8 dígitos) mostra um aviso **sem** consultar a API.
5. CEP com formato válido que não existe mostra "CEP não encontrado".
6. Sem internet ou com falha na API, aparece uma mensagem amigável, e não um erro no console.
7. O campo de número fica vazio e recebe o foco depois que o endereço é preenchido.

## Regras

- A busca fica numa função `async` que recebe o CEP e retorna os dados (ou lança um erro).
- Use `try`/`catch` para tratar as falhas.

## Desafios extras (opcionais)

- Aceitar o CEP com ou sem hífen e formatar automaticamente enquanto a pessoa digita.
- Guardar os últimos 5 CEPs buscados e mostrá-los como atalhos.

## Conceitos que você vai usar

`fetch`, `await`, `response.json()`, `async function`, `try`/`catch`, `throw`, `disabled`, `focus()`, aba Network do DevTools.

## Como saber que terminou

- [ ] Os 7 requisitos funcionam.
- [ ] Código salvo na pasta do projeto.
- [ ] Você consegue explicar o que o `await` espera e o que acontece se a promessa falhar.
