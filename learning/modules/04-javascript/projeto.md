# Projeto do módulo 04 — Lista de tarefas

Um projeto pequeno para ver o JavaScript funcionando na tela. Cada etapa cabe em uma ou duas sessões curtas e usa algo que você acabou de aprender. Ao final, você tem um projeto de verdade para mostrar no portfólio, e ele será refeito em React no módulo 07.

O código é seu: o tutor explica e dá pistas, mas não escreve a solução. Crie os arquivos em `projetos/lista-de-tarefas/` (`index.html`, `style.css`, `script.js`).

## Etapas

Marque com `[x]` quando concluir.

- [ ] **1. A página.** HTML e CSS com um campo de texto, um botão "Adicionar" e uma lista vazia. Você já sabe fazer isso, então é uma vitória rápida.
- [ ] **2. Ouvir o que é digitado.** Ao digitar no campo, mostrar o texto num parágrafo abaixo. Conceitos: evento de input, `evento.target`, `target.value`, `textContent`.
- [ ] **3. Adicionar tarefa.** Ao clicar no botão, criar um item novo na lista com o texto digitado e limpar o campo. Conceitos: evento de clique, criar elementos na página.
- [ ] **4. Concluir tarefa.** Clicar numa tarefa marca ou desmarca como concluída (por exemplo, riscando o texto). Conceitos: `target` em vários elementos, classes CSS pelo JavaScript.
- [ ] **5. Tarefas como dados.** Guardar as tarefas num array de objetos (`{ texto, concluida }`) e desenhar a lista a partir dele com `for...of`. Conceitos que você já domina: arrays de objetos e laços.
- [ ] **6. Contador.** Mostrar "N tarefas pendentes". Conceitos que você já domina: contador e condição.
- [ ] **7. Não perder ao recarregar.** Salvar e carregar as tarefas no navegador. Conceitos: `localStorage` e JSON.

## Critério de conclusão

O projeto está pronto quando as 7 etapas funcionam e você consegue explicar, com suas palavras, o caminho de um clique até a mudança na tela.
