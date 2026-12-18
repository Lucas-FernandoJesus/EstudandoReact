# Desafio 09 — Projeto final do módulo: gerenciador de tarefas

**Conteúdo:** tudo o que foi estudado no módulo, mais módulos JavaScript (`import`/`export`).
**Tamanho:** grande (5 a 8 sessões).
**Pasta do código:** `projetos/04-javascript/09-gerenciador-de-tarefas/`
**Situação:** fecha o módulo de JavaScript. Depois, ele será refeito em React na etapa 3 do [roadmap](../../../roadmap.md).

## A história

Você vai construir o seu próprio organizador de estudos: as tarefas de JavaScript, de inglês e da vida. É o projeto que mostra a um recrutador que você sabe JavaScript de verdade, sem framework.

## Requisitos obrigatórios

1. Adicionar uma tarefa com título e uma categoria (por exemplo: Programação, Inglês, Pessoal).
2. Marcar e desmarcar uma tarefa como concluída; concluídas ficam visualmente diferentes.
3. Apagar uma tarefa.
4. Editar o título de uma tarefa.
5. Filtros: Todas, Pendentes e Concluídas, e um filtro por categoria.
6. Um resumo no topo: total, pendentes e porcentagem concluída.
7. As tarefas continuam lá depois de recarregar a página.
8. Uma frase motivacional no topo, buscada de uma API pública ao abrir a página, com mensagem alternativa se a API falhar.
9. Layout responsivo, que funciona bem no celular.

## Regras

- As tarefas vivem num array de objetos; a tela é sempre desenhada a partir dele.
- O código fica dividido em pelo menos 3 arquivos com `import`/`export` (por exemplo: dados e armazenamento, desenho da tela, eventos).
- Sem bibliotecas nem frameworks.

## Antes de começar

Haverá uma aula curta sobre `import`/`export`. Arquivos divididos assim não funcionam abrindo o HTML com dois cliques: a página precisa de um servidor local, que vamos preparar juntos nessa aula.

## Desafios extras (opcionais)

- Data de entrega, com destaque para tarefas atrasadas.
- Arrastar para reordenar.
- Modo escuro, lembrado entre visitas.

## Conceitos que você vai usar

Todo o módulo: funções, arrays de objetos, laços, DOM, eventos, `localStorage`, JSON, `fetch`, `async`/`await`, `try`/`catch`, `import`/`export`.

## Como saber que terminou

- [ ] Os 9 requisitos funcionam.
- [ ] Código salvo na pasta do projeto, publicado no GitHub Pages e com um README próprio explicando o projeto.
- [ ] Você consegue explicar, com suas palavras, o caminho de um clique até a mudança na tela e até o `localStorage`.
