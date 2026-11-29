# Hollow-Knight

## Quiz e dashboard

As perguntas e o gabarito ficam na lista `perguntas` em `public/js/quiz.js`, como no exemplo de quiz do Web Data Viz. A própria página verifica cada resposta. O login fornece o ID utilizado pelo quiz e pela dashboard. Ao responder às 20 questões, o botão **Finalizar quiz** salva a tentativa e as respostas em uma transação e só então abre a dashboard. Se o salvamento falhar, o botão pode ser acionado novamente.

Para editar uma questão, altere seus dados na lista do quiz. Mantenha os IDs de 1 a 20 em ordem e cinco questões de cada dificuldade. Ao finalizar, o banco recebe uma cópia das perguntas respondidas junto das respostas, preservando as informações de tentativas anteriores mesmo que a lista seja editada depois. Não é necessário cadastrar as perguntas no MySQL antes de jogar.

O fluxo segue o padrão do Web Data Viz: o JavaScript da página faz uma requisição para uma rota, que chama um controller; o controller valida os dados e chama um model, responsável pelas consultas ao banco. As respostas são tratadas com `.then()` e os erros com `.catch()`. Na finalização, a transação mantém as respostas e a pontuação juntas: se uma gravação falhar, as alterações dessa operação são desfeitas.

A dashboard fica em `public/dashboard/dashboard.html`. O seletor e o histórico mostram as tentativas concluídas correspondentes ao ID guardado no navegador. Os indicadores usam as respostas da tentativa selecionada; empates são identificados e categorias sem questões não entram na comparação. Os gráficos usam Chart.js, instalado com as dependências do projeto e servido localmente pela aplicação.

### Configuração

1. Configure a conexão MySQL no `.env.dev`, como no restante do projeto, e execute `npm install`.
2. Para um banco novo, execute `src/database/script-tabelas.sql`. Se o banco já existir, mantenha os dados e verifique se as tabelas `usuario`, `perguntas`, `tentativas` e `respostas_usuario` estão disponíveis. Não execute o script de criação inteiro novamente em um banco existente.
3. Inicie com `npm start` e acesse o endereço indicado no terminal.

Após o login, o navegador guarda o ID e o nome do usuário no `localStorage`. O quiz mantém as respostas durante a tentativa, e os resultados concluídos permanecem no MySQL. Como o ID, as perguntas e o gabarito ficam no navegador e podem ser alterados, essa identificação não protege os dados de outras contas e a pontuação não é protegida contra alterações.

### Arquivos principais

- `app.js`, `src/routes/usuarios.js` e `src/controllers/usuarioController.js`: inicialização do servidor e login. As rotas do quiz e da dashboard recebem na URL o ID armazenado no navegador.
- `src/database/config.js` e `src/models/usuarioModel.js`: conexão para transações e consultas parametrizadas.
- `src/routes/quiz.js` e `src/routes/dashboard.js`: rotas do quiz e da dashboard.
- `src/controllers/tentativaController.js` e `src/models/tentativaModel.js`: verificação das tentativas, gravação transacional e consultas por usuário.
- `public/dashboard/dashboard.html` e `public/styles/dashboard.css`: estrutura, JavaScript e estilos da dashboard.
- `public/quiz.html`, `public/js/quiz.js` e `public/styles/estilo.css`: perguntas mockadas, correção no navegador, apresentação e envio das respostas.
- `public/index.html`, `public/login.html` e `public/cadastro.html`: link da dashboard na navegação; `public/js/sessao.js` controla o carregamento no login e cadastro.
- `src/database/script-tabelas.sql`: criação das tabelas para bancos novos; não é necessária alteração de colunas no banco existente.
