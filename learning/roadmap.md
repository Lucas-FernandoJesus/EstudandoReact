# Meu roadmap: de JavaScript a freelancer full-stack

**Destino:** criar sozinho um sistema completo (tela, servidor e banco de dados), colocar no ar e vender esse serviço como freelancer.

**Você está aqui:** Etapa 1, JavaScript, no [desafio 05](modules/01-javascript/desafios/05-cartao-de-visita-ao-vivo.md).

## O caminho em uma tabela

| Etapa | O que você aprende | O que você constrói | O que já dá para vender |
| --- | --- | --- | --- |
| **1** | JavaScript | Cartão de visita, vitrine, busca de CEP, gerenciador de tarefas | Ainda não: foco em aprender |
| **2** | HTML, CSS, Git e publicação | Site de um negócio real | Landing pages e sites simples |
| **3** | React e Tailwind CSS | Catálogo com carrinho | Sites interativos e catálogos |
| **4** | TypeScript | O catálogo, agora com tipos | O mesmo, com menos erros |
| **5** | Node.js e APIs | API de agendamentos | Formulários e integrações |
| **6** | SQL e PostgreSQL | Banco de dados da agenda | Relatórios e sistemas que guardam dados |
| **7** | Login, segurança e testes | Agenda com contas de usuário | Áreas restritas |
| **8** | Tudo junto, no ar | Sistema completo para um cliente | Sistemas sob medida |
| **9** | Uma especialização | Um produto da área escolhida | Serviços mais específicos |

## Como usar

- **Siga a ordem.** Cada etapa usa o que veio antes.
- **Marque você mesmo** os itens com `[x]` quando conseguir usar aquilo e explicar com suas palavras.
- **Não precisa decorar.** Consultar a documentação faz parte do trabalho.
- **O acompanhamento continua:** explicação curta, sua tentativa e pistas quando travar.
- **Não há prazo fixo.** A etapa termina quando o "Pronto quando" for verdade.

---

## Etapa 1: JavaScript 👈 agora

**Por que vem primeiro:** React, TypeScript e Node.js são JavaScript. Uma base firme aqui facilita todo o resto.

**Aprender**

- [x] Variáveis, tipos, comparações e `if/else`
- [x] Arrays, objetos e `for...of`
- [x] Selecionar e mudar elementos da página (DOM)
- [ ] Eventos: `click`, `input`, `target` e `value`
- [ ] Funções que recebem dados e devolvem resultado (`return`)
- [ ] Arrow functions, `map`, `filter` e `find`
- [ ] Desestruturação, spread e template strings
- [ ] Guardar dados no navegador: JSON e `localStorage`
- [ ] Buscar dados na internet: `fetch`, `async/await` e tratamento de erros
- [ ] Dividir o código em arquivos: `import` e `export`

**Construir, nesta ordem**

- [x] 04: Cartão de perfil
- [ ] 05: Cartão de visita ao vivo
- [ ] 03: Boletim da turma, para firmar funções com `return`
- [ ] 06: Vitrine de produtos
- [ ] 07: Bloco de notas
- [ ] 08: Buscador de CEP
- [ ] 09: Gerenciador de tarefas (projeto final)

Os enunciados estão na [lista de desafios](modules/01-javascript/desafios/README.md). Pelo tamanho deles, faltam de 14 a 23 sessões, cerca de 3 a 6 semanas no ritmo de 4 a 5 sessões por semana.

**Pronto quando:** o gerenciador de tarefas estiver publicado e você souber explicar o caminho de um clique até a mudança na tela.

## Etapa 2: HTML, CSS, Git e publicação

**Por que agora:** você já fez uma landing page. Falta transformar isso em um serviço que dá para cobrar.

**Aprender**

- [ ] Como a web funciona: navegador, servidor, domínio e hospedagem
- [ ] HTML com as tags certas, formulários e acessibilidade
- [ ] CSS: espaçamento, Flexbox, Grid e variáveis
- [ ] Responsividade, começando pelo celular
- [ ] Imagens leves, velocidade e o básico para aparecer no Google (SEO)
- [ ] Git: `status`, `add`, `commit`, `push`, branches e como desfazer erros
- [ ] Publicar um site e ligar um domínio

**Construir**

- [ ] Um site de uma página para um negócio real, com botão de WhatsApp
- [ ] Seu portfólio, com os projetos que já estão no ar

**Como freelancer:** aprender a perguntar o que o cliente precisa, escrever uma proposta simples e combinar prazo, preço e número de alterações.

**Pronto quando:** outra pessoa usar um site seu pelo celular sem precisar da sua ajuda.

## Etapa 3: React e Tailwind CSS

**Por que agora:** com JavaScript firme, você aprende só o que é novo no React, e não tudo ao mesmo tempo.

**Aprender**

- [ ] Criar um projeto com Vite e entender as pastas, o `npm` e o `package.json`
- [ ] Componentes, JSX e props
- [ ] Estado com `useState` e atualização sem alterar o original
- [ ] Listas, condições e formulários
- [ ] Compartilhar estado entre componentes
- [ ] Buscar dados e saber quando usar `useEffect`
- [ ] Várias páginas com rotas
- [ ] Criar seus próprios hooks
- [ ] Tailwind: classes, responsividade e componentes visuais

**Construir**

- [ ] O gerenciador de tarefas refeito em React, para comparar com a versão anterior
- [ ] Um catálogo com busca, filtros e carrinho que envia o pedido pelo WhatsApp

**Pronto quando:** você criar uma tela nova do zero, decidindo sozinho quais componentes e estados ela precisa.

## Etapa 4: TypeScript

**Por que depois do React:** você já terá sentido os erros que o TypeScript evita, e ele fará sentido.

**Aprender**

- [ ] Tipos de variáveis, funções e objetos
- [ ] `type`, `interface` e valores que podem faltar
- [ ] Uniões: quando um valor pode ser de mais de um tipo
- [ ] Tipos em props, estado e eventos do React
- [ ] Generics: só o necessário para ler e usar

**Construir**

- [ ] O catálogo convertido para TypeScript, um arquivo por vez

**Pronto quando:** você ler um erro de tipo e souber onde corrigir. Daqui em diante, os projetos novos usam TypeScript.

## Etapa 5: Node.js e APIs

**Por que agora:** é aqui que você deixa de fazer só a tela e começa a fazer o sistema.

**Aprender**

- [ ] O que o Node.js faz e como rodar um servidor
- [ ] HTTP: rotas, métodos, códigos de resposta e JSON
- [ ] Criar uma API com um framework
- [ ] Validar o que chega e responder com erros claros
- [ ] Guardar senhas e chaves fora do código (variáveis de ambiente)
- [ ] Organizar o servidor em partes
- [ ] Integrar com serviços de fora, como envio de e-mail

**Construir**

- [ ] Uma API de agendamentos: criar, listar, alterar e cancelar horários

**Pronto quando:** uma tela em React conversar com a sua própria API e tratar os erros dela.

## Etapa 6: SQL e PostgreSQL

**Sua vantagem:** você já trabalha com lógica SQL. Aqui o foco é desenhar o banco e ligá-lo ao sistema.

**Aprender**

- [ ] Desenhar tabelas, chaves e relacionamentos
- [ ] `SELECT`, `JOIN`, `GROUP BY`, `INSERT`, `UPDATE` e `DELETE`
- [ ] Regras no banco, índices e transações
- [ ] Ligar o Node.js ao PostgreSQL com segurança, evitando SQL injection
- [ ] Mudar o banco sem perder dados (migrations) e fazer backup

**Construir**

- [ ] O banco da agenda: clientes, serviços, horários e um relatório de faturamento

**Pronto quando:** a agenda guardar tudo no banco e continuar correta depois de reiniciar o servidor.

## Etapa 7: login, segurança e testes

**Por que é obrigatória:** um cliente vai confiar a você os dados de outras pessoas.

**Aprender**

- [ ] Cadastro, login, sessão e recuperação de senha
- [ ] Permissões: quem pode ver e mudar o quê
- [ ] Falhas comuns e como se proteger
- [ ] LGPD: o básico sobre dados pessoais
- [ ] Testes das partes que não podem quebrar

**Construir**

- [ ] A agenda com contas de dono e de cliente, cada um vendo só o que pode

**Pronto quando:** você tentar acessar os dados de outra conta e o sistema impedir.

## Etapa 8: o sistema completo

**Aprender**

- [ ] Publicar a tela, a API e o banco
- [ ] Testes e publicação automáticos a cada `push`
- [ ] Acompanhar erros depois que o sistema está no ar
- [ ] Receber pagamentos, incluindo Pix, por um serviço de pagamento
- [ ] Documentar e entregar um projeto

**Construir**

- [ ] Um sistema completo para um negócio real, do primeiro contato à entrega

**Como freelancer:** contrato, entrada e parcelas, manutenção mensal e suporte.

**Pronto quando:** uma pessoa usar o sistema no dia a dia do negócio dela.

## Etapa 9: especialização

Escolha **uma**, só depois da etapa 8, olhando para o que você gostou e para o que os clientes pediram.

| Caminho | O que é | Combina com você se |
| --- | --- | --- |
| **Sites e sistemas com Next.js** | React com servidor, bom para Google e velocidade | Quiser atender pequenos negócios |
| **Dados e automação** | Relatórios, painéis e tarefas automáticas | Quiser aproveitar sua experiência com SQL |
| **Integrações com IA** | Assistentes e automações dentro de sistemas | Gostar de juntar serviços diferentes |
| **Aplicativos com React Native** | Apps de celular usando o que você sabe de React | Os clientes pedirem aplicativos |

**Minha sugestão hoje:** Next.js, por ser o passo mais curto depois do React, com dados e automação como diferencial, por causa do seu SQL. Reavaliamos quando você chegar lá.

---

## O que deixar para depois

Para não se perder, ignore por enquanto: Angular, Vue, Docker, Kubernetes, microsserviços, GraphQL e várias linguagens ao mesmo tempo. Nada disso é necessário para o seu primeiro cliente.

## Onde consultar

| Assunto | Fonte |
| --- | --- |
| HTML, CSS e JavaScript | [MDN em português](https://developer.mozilla.org/pt-BR/docs/Learn_web_development) |
| Git | [Livro Pro Git em português](https://git-scm.com/book/pt-br/v2) |
| React | [react.dev](https://react.dev/learn) |
| Tailwind CSS | [tailwindcss.com](https://tailwindcss.com/docs) |
| TypeScript | [typescriptlang.org](https://www.typescriptlang.org/docs/) |
| Node.js | [nodejs.org](https://nodejs.org/learn) |
| PostgreSQL | [postgresql.org](https://www.postgresql.org/docs/current/tutorial.html) |
| Next.js | [nextjs.org/learn](https://nextjs.org/learn) |

## Etapas e pastas

As pastas em `learning/modules/` seguem a ordem de estudo. Uma etapa pode ter mais de uma pasta.

| Etapa | Pastas |
| --- | --- |
| 1 | `01-javascript` |
| 2 | `02-fundamentos-web`, `03-html`, `04-css`, `05-git-praticas` |
| 3 | `06-react`, `07-tailwind` |
| 4 | `08-typescript` |
| 5 | `09-node-apis` |
| 6 | `10-dados-bancos` |
| 7 | `11-seguranca-qualidade` |
| 8 | `12-fullstack-entrega` |
| 9 | `13-especializacao` |

Só `00-ambientacao` e `01-javascript` existem hoje. As outras são criadas quando a etapa começar.
