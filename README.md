# Learning React — Study Journal

🇺🇸 [English](#-english) · 🇧🇷 [Português](#-português)

## 🇺🇸 English

My personal learning journal for web development, going from JavaScript fundamentals to React applications and full-stack integration. Each completed step is recorded with the evidence of what I learned.

### Features

- Learning path: HTML/CSS → JavaScript/TypeScript → React/Tailwind → Node.js/APIs → SQL/PostgreSQL → auth, security and tests
- Progress and review queue tracked in JSON files
- Cumulative log of completed steps

### Tech stack

JavaScript · TypeScript · React (in progress)

## 🇧🇷 Português

Repositório pessoal dedicado ao aprendizado progressivo de desenvolvimento web, partindo dos fundamentos de JavaScript até a criação de aplicações com React e a integração full-stack.

> Este projeto está em desenvolvimento e funciona como um diário de aprendizagem. O foco atual e o ponto de retomada são mantidos na fonte operacional de progresso.

### Objetivo

Construir uma base sólida em programação para desenvolver projetos próprios, preparar um portfólio e buscar oportunidades profissionais como desenvolvedor ou freelancer.

A trilha foi organizada para avançar de forma gradual por:

- fundamentos da Web, HTML e CSS;
- JavaScript e TypeScript;
- React e Tailwind CSS;
- Node.js e APIs;
- SQL, PostgreSQL e modelagem de dados;
- autenticação, segurança e testes;
- integração e entrega de aplicações full-stack.

### Progresso atual

O estado operacional não é duplicado neste arquivo para evitar resumos desatualizados. Consulte:

- o [`índice de aprendizagem`](learning/INDEX.md) para navegar pelo projeto;
- o [`progresso atual`](learning/state/progresso.json) para módulo, última sessão e ponto de retomada;
- a [`fila de revisões`](learning/state/revisoes.json) para práticas pendentes.

### Histórico de etapas concluídas

Este histórico é cumulativo. Cada nova etapa ou checkpoint realizado será registrado em uma nova linha ao final da tabela, preservando todos os registros anteriores. “Concluída” significa que a atividade descrita foi finalizada com a evidência indicada; não significa necessariamente domínio consolidado. O nível de domínio e as revisões pendentes permanecem nas fontes canônicas de `learning/state/`.

| Data | Etapa concluída | Evidência |
| --- | --- | --- |
| 2026-07-21 | Arrays: índices, limites, `push()` e `pop()` | Previu corretamente `length`, o último índice, o acesso fora do limite como `undefined` e os efeitos de `push()` e `pop()`; após uma pista, distinguiu consulta de alteração do array. |
| 2026-07-21 | Introdução ao `for...of` | Em uma nova variação, separou autonomamente o array do elemento individual, percorreu os valores e identificou corretamente `Firefox` na segunda repetição. |
| 2026-07-21 | Integração de `for...of` com `if` | Percorreu pontuações, aplicou autonomamente o filtro `>= 60` e previu a saída `72`, seguida de `90`, preservando a ordem do array. |
| 2026-07-21 | Contador com `for...of` e `if` | Inicializou um contador com `let`, incrementou-o somente para idades maiores ou iguais a `18` e previu corretamente o resultado final `3`. |
| 2026-07-21 | Acumulador de soma com `for...of` | Somou cada venda ao acumulador, previu corretamente o total `400` e explicou por que o `console.log` fora do laço exibe somente o resultado final. |
| 2026-07-21 | Média com `for...of`, acumulador e `length` | Após pistas, corrigiu a soma do elemento atual, rastreou o total `180`, usou `length` como divisor, calculou a média `45` e exibiu o resultado. |
| 2026-07-21 | Introdução à criação e ao acesso de objetos | Criou autonomamente um objeto com propriedades `string`, `number` e `boolean`, acessou `paginas` com notação de ponto e explicou a busca pelo nome da propriedade. |
| 2026-07-21 | Alteração de propriedades em objetos com `const` | Alterou autonomamente `conta.ativa` de `true` para `false`, exibiu o novo valor e explicou que a referência ao objeto permaneceu a mesma. |
| 2026-07-21 | Criação e atualização de propriedades | Criou `conta.saldo` com valor `250`, atualizou a mesma propriedade para `300`, exibiu ambos os estados e explicou como o JavaScript distingue criação de atualização. |
| 2026-07-21 | Integração de arrays, objetos e `for...of` | Criou três objetos em um array, percorreu-os autonomamente, exibiu apenas a propriedade `nome` e explicou que a variável do laço recebe cada objeto completo. |
| 2026-07-21 | Objetos com condição em `for...of` | Adicionou a propriedade booleana `disponivel`, filtrou os objetos com `if`, exibiu apenas os nomes disponíveis e previu corretamente `Acao` e `Aventura`. |
| 2026-07-21 | Acumulador filtrado em array de objetos | Percorreu os cursos, somou apenas a duração dos disponíveis, previu corretamente o total `24` e explicou por que o curso indisponível não contribuiu. |
| 2026-07-21 | Função integradora com array de objetos | Criou uma função que recebe cursos, filtra os disponíveis, acumula e retorna `24`; após pistas, distinguiu parâmetro, argumento, retorno e variável receptora. |
| 2026-07-22 | Retomada guiada da função com array de pedidos | Após pistas extensas, corrigiu coleção/item e os acessos às propriedades; rastreou autonomamente as repetições restantes e chegou ao retorno `100`. O fluxo argumento-parâmetro permanece em revisão. |
| 2026-07-24 | Escopo léxico em JavaScript | Após corrigir com pistas `ReferenceError`, `undefined` e as fronteiras de bloco e função, identificou autonomamente nomes visíveis em três escopos aninhados e previu corretamente o sombreamento. |
| 2026-07-24 | Seleção e alteração de elementos no DOM | Após uma introdução guiada, integrou autonomamente `querySelectorAll()`, `for...of` e `textContent` para selecionar e alterar todos os elementos de uma classe. |
| 2026-07-24 | Primeiro evento de clique no DOM | Selecionou os elementos, criou uma função que altera o texto, registrou sua referência com `addEventListener()` e previu o efeito de chamar a função durante o registro. |
| 2026-12-06 | Desafio 04, requisito 1: estrutura do cartão de perfil | Montou o cartão em HTML/CSS com classes para cada campo dinâmico, esvaziou textos, `src`, `href` e a lista, e explicou que o HTML vazio comprova que o JavaScript preenche o cartão. |
| 2026-12-09 | Desafio 04 concluído: cartão de perfil dinâmico | Preencheu textos com `textContent`, foto e link com `src` e `href`, gerou a lista com `for...of` + `createElement` + `appendChild` e mostrou o selo com `classList` + `if`. Trocou os dados do objeto, conferiu o cartão sem mexer no HTML e explicou a diferença entre o elemento selecionado e o texto dentro dele. |
| 2026-12-15 | Desafio 05, requisito 1: formulário e cartão de visita | Montou o formulário com `<label for>` ligado a cada `id` e tipos `tel` e `email`, criou no cartão um elemento para cada campo e fez o nome aparecer no cartão a cada tecla com o evento `input` e `evento.target.value`. |
| 2026-12-15 | Desafio 05, requisitos 2 e 3: cartão ao vivo com texto de exemplo | Fez os quatro campos atualizarem o cartão a cada tecla e voltarem ao texto de exemplo quando vazios, com `if/else` comparando `evento.target.value === ""`; aplicou o padrão sozinho em profissão, telefone e e-mail. |
| 2026-12-15 | Desafio 05, requisito 4: contador de caracteres | O contador do nome mostra `N/30 caracteres` a cada tecla com `length` e `+`, fica vermelho acima de 30 com `classList.add` e volta com `classList.remove`; o elemento é selecionado por um `id` próprio, e a classe fica para o CSS. |

### Metodologia de aprendizagem

O estudo segue uma abordagem prática e orientada por evidências:

1. apresentação de um conceito pequeno e observável;
2. construção de um modelo mental em linguagem simples;
3. demonstração por meio de um exemplo análogo;
4. tentativa prática sem solução pronta;
5. uso de pistas graduais quando necessário;
6. registro das evidências e revisão dos pontos que precisam ser fortalecidos.

O avanço não depende de um prazo fixo. Cada habilidade é revisada até que possa ser aplicada em uma situação nova e explicada com pouca ou nenhuma ajuda.

### Estrutura do repositório

```text
.
├── .agents/
│   └── skills/                 # Metodologia de tutoria
├── learning/
│   ├── INDEX.md                # Mapa de navegação sem duplicar o estado
│   ├── logs/                   # Registros das sessões (modelo em MODELO.md)
│   ├── modules/                # Conteúdos, exercícios e desafios de cada módulo
│   ├── state/                  # Perfil, progresso e revisões pendentes
│   └── roadmap.md              # Sequência planejada de aprendizagem
├── projetos/                   # Meu código dos projetos-desafio
├── .editorconfig               # Regras de codificação e finais de linha
├── AGENTS.md                   # Orientações para tutores de IA
└── README.md
```

### Ritmo de estudo

Sessões curtas, de 20 a 30 minutos, 4 a 5 vezes por semana. Cada conteúdo estudado termina com um **projeto-desafio** que eu desenvolvo sozinho, com enunciado e requisitos, e cada módulo termina com um projeto final. Veja os [desafios do módulo de JavaScript](learning/modules/04-javascript/desafios/README.md).

### Como acompanhar o projeto

Não é necessário instalar dependências neste estágio. Para explorar o conteúdo:

1. comece pelo [`índice de aprendizagem`](learning/INDEX.md);
2. consulte o [`roteiro de aprendizagem`](learning/roadmap.md) para a sequência curricular;
3. veja os conteúdos e exercícios disponíveis em [`learning/modules`](learning/modules);
4. acompanhe a evolução em [`learning/state`](learning/state);
5. leia os registros das sessões em [`learning/logs`](learning/logs).

### Preparar outra máquina

Basta ter o [VS Code](https://code.visualstudio.com/), um navegador e, quando o módulo pedir, o [Node.js](https://nodejs.org/). Não há script de instalação.

Para obter uma cópia local do repositório:

```bash
git clone URL_DO_REPOSITORIO
cd EstudandoReact
```

Substitua `URL_DO_REPOSITORIO` pela URL disponibilizada pelo GitHub após a criação do repositório.

### Status

Em andamento. A estrutura e os conteúdos serão ampliados conforme o avanço na trilha e a criação dos primeiros projetos práticos.

---

**Lucas Fernando de Jesus** · [LinkedIn](https://www.linkedin.com/in/lucas-fernando-jesus) · [GitHub](https://github.com/Lucas-FernandoJesus)
