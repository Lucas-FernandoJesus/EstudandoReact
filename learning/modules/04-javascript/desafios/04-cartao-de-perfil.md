# Desafio 04 — Cartão de perfil dinâmico

**Conteúdo:** DOM: selecionar elementos (`querySelector`, `querySelectorAll`) e alterar texto, atributos e classes.
**Tamanho:** pequeno (1 a 2 sessões).
**Pasta do código:** `projetos/04-javascript/04-cartao-de-perfil/`
**Situação:** recomendado para a retomada. Você já estudou o conteúdo e o HTML/CSS é o seu ponto forte, então é uma vitória rápida.

## A história

Você quer um cartão de perfil para o seu portfólio, mas não quer editar o HTML toda vez que mudar algo. Os dados ficam num objeto JavaScript e a página se monta a partir dele.

## Requisitos obrigatórios

1. Monte em HTML e CSS um cartão com: foto, nome, cargo, cidade, uma lista de habilidades e um link para o GitHub. No HTML, os textos ficam **vazios**.
2. No JavaScript, um objeto `perfil` guarda nome, cargo, cidade, URL da foto, URL do GitHub e um array de habilidades.
3. O JavaScript preenche nome, cargo e cidade no cartão.
4. A foto e o link usam os endereços do objeto.
5. Cada habilidade do array aparece como um item da lista.
6. Se o perfil tiver a propriedade `disponivel: true`, o cartão ganha uma classe CSS que mostra um selo "Disponível para projetos". Com `false`, o selo não aparece.
7. Troque os dados do objeto (por exemplo, de um amigo) e confira que o cartão muda sem mexer no HTML.

## Regras

- Nada de texto do perfil escrito direto no HTML.
- Sem bibliotecas.

## Desafios extras (opcionais)

- Cada habilidade com um nível de 1 a 5, mostrado em estrelas.
- Um array com três perfis gerando três cartões.

## Conceitos que você vai usar

`querySelector`, `querySelectorAll`, `textContent`, atributos (`src`, `href`), `classList`, `for...of`, criar elementos para a lista.

## Como saber que terminou

- [ ] Os 7 requisitos funcionam.
- [ ] Código salvo na pasta do projeto.
- [ ] Você consegue explicar a diferença entre o elemento selecionado e o texto dentro dele.
