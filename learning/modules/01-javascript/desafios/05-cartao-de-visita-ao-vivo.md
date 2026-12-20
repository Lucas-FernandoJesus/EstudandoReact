# Desafio 05 — Editor de cartão de visita ao vivo

**Conteúdo:** eventos: `addEventListener`, `click`, `input`, objeto de evento (`type`, `target`, `target.value`).
**Tamanho:** médio (2 a 4 sessões).
**Pasta do código:** `projetos/01-javascript/05-cartao-de-visita-ao-vivo/`
**Situação:** concluído em 20/12/2026.

## A história

Um pequeno comércio quer criar cartões de visita digitais. A pessoa preenche um formulário e vê o cartão mudando enquanto digita, antes de salvar.

## Requisitos obrigatórios

1. A página tem um formulário (nome, profissão, telefone, e-mail) e, ao lado, a pré-visualização do cartão.
2. Enquanto a pessoa digita em qualquer campo, o texto correspondente muda no cartão na hora.
3. Campos vazios mostram um texto de exemplo no cartão (ex.: "Seu nome aqui").
4. O campo de nome mostra um contador "12/30 caracteres". Ao passar de 30, o contador fica vermelho.
5. Três botões de cor mudam a cor de fundo do cartão. O botão escolhido fica destacado.
6. Um botão "Limpar" apaga o formulário e volta o cartão ao texto de exemplo.
7. **Refatoração:** depois que tudo funcionar, troque as funções repetidas dos campos por **uma única função**, registrada em todos eles. Ela descobre qual campo mudou pelo objeto de evento. Ter feito uma função por campo antes não foi erro: melhorar um código que já funciona faz parte do trabalho.

## Regras

- Sem bibliotecas.
- As cores ficam num array ou objeto no JavaScript, não repetidas em vários lugares.

## Desafios extras (opcionais)

- Validar o e-mail (precisa ter "@") e mostrar um aviso abaixo do campo.
- Botão para alternar o cartão entre horizontal e vertical.

## Conceitos que você vai usar

`addEventListener`, eventos `input` e `click`, objeto de evento, `target`, `target.value`, `textContent`, `classList`, `style`, callbacks (referência da função, sem parênteses).

## Como saber que terminou

- [ ] Os 7 requisitos funcionam.
- [ ] A página está estilizada: formulário ao lado do cartão, campos, textos e botões.
- [ ] Código salvo na pasta do projeto.
- [ ] Você consegue explicar o caminho completo: a pessoa digita → o navegador cria o evento → sua função recebe o evento → o cartão muda.

## Depois do desafio: do exercício ao projeto real

Etapas opcionais. O desafio é concluído só com os 7 requisitos e o checklist acima; estas etapas não bloqueiam os próximos desafios. A ideia é transformar o exercício numa ferramenta que um pequeno negócio use de verdade.

### Etapa 2: deixar útil

1. Um botão "Chamar no WhatsApp" abre a conversa com o telefone digitado.
2. Um botão imprime ou salva em PDF só o cartão, sem o formulário.
3. A página funciona bem na tela do celular.

Para pesquisar: `wa.me`, `window.print`, `@media print`, `@media (max-width)`.

### Etapa 3: colocar na mão de alguém

1. O projeto está publicado no GitHub Pages, com um link que abre em qualquer celular.
2. Uma pessoa com negócio próprio criou o cartão dela, e o que ela achou confuso foi anotado.
3. Pelo menos um ponto apontado por ela foi corrigido.

### Post no LinkedIn

O post principal sai depois da etapa 3: o problema, o que foi feito, o que a pessoa comentou e o link para testar. Citar a pessoa ou o negócio só com autorização.
