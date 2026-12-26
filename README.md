# Encurtador de URL

Uma API RESTful para um serviço de encurtador de URL. A API é responsável por criar, armazenar e editar URLs encurtadas.

## Tecnologias Utilizadas

- **Linguagem**: JavaScript (ES6)
- **Runtime**: Node.js
- **Framework**: Express 5
- **Banco de dados**: PostgreSQL
- **ORM**: Prisma 7 (`@prisma/adapter-pg`)
- **Validação**: express-validator
- **Autenticação**: jsonwebtoken

## Estrutura do Projeto

```text
url_shortener_api/

│
├── src/
│   ├── controllers/
│   |    ├── authController.js
|   |    └── shortenController.js
|   ├── generated/
|   ├── lib/
│   |    └── prisma.js
│   ├── middlewares/
│   |    ├── errorHandler.js
│   |    ├── testValidation.js
│   |    ├── urlValidator.js
│   |    ├── userValidator.js
│   |    └── validateToken.js
|   ├── prisma/
|   |    ├── migrations/
│   |    └── schema.prisma
│   ├── routes/
|   |    ├── authRouter.js
│   |    └── shortenRouter.js
│   ├── tests/
|   |    ├── helpers/
|   |    |    ├── createTestUser.js
│   |    |    └── getAuthtoken.js
|   |    ├── authRouter.test.js
│   |    └── shortenRouter.test.js
│   ├── utils/
│   |    └── CustomError.js
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── prisma7.config.js
└── README.md
```

## Pré-requisitos
- Node.js(v18+)
- PostgreSQL

## Instalação

1. Instale as dependências:

    ```bash
    npm install
    ```

2. Crie um arquivo .env na raiz do projeto (veja [Variáveis de Ambiente](#variaveis-de-ambiente))

3. Execute as migrações do prisma:

    ```bash
    npx prisma migrate dev
    npx prisma generate
    ```

4. Inicie o Servidor:

    ```bash
    npm run dev
    ```

## Variáveis de Ambiente

| Variável              | Descrição                         | Exemplo                                                       |
| --------------------- | --------------------------------- | --------------------------------------------------------------|
| `NODE_ENV`            | Define o ambiente de execução     | `development` ou `test`                                       |
| `PORT`                | Porta de escuta do servidor       | `3000` (padrão)                                               |
| `DATABASE_URL`        | Conexão com PostgreSQL            | `postgresql://usuario:senha@localhost:5432/nomedobanco`       |
| `TEST_DATABASE_URL`   | Conexão com PostgreSQL para testes| `postgresql://usuario:senha@localhost:5432/test_nomedobanco`  |
| `ACCESS_TOKEN_SECRET` | Chave de criptografia             | `f008fc4df0ec141985a7c352f9ce1ddab105f35d58eea058ed7b86f5bf3289ac3a8638e3c0ad8ba4c2c4ffbe8c1e002689fd0e6e523b1367e194cc7d88930267` |

## Rotas da API

| Método | Endpoint                    | Descição                                     |
| ------ | --------------------------- | -------------------------------------------- |
| POST   | `/auth/signup`              | Cadastro de usuário                          |
| POST   | `/auth/login`               | Acesso à conta                               |
| POST   | `/shorten`                  | Cria nova URL encurtada                      |
| GET    | `/shorten/:shortCode`       | Acessa URL encurtada                         |
| PUT    | `/shorten/:shortCode`       | Atualiza endereço original da URL            |
| DELETE | `/shorten/:shortCode`       | Deleta URL encurtada                         |
| GET    | `/shorten/:shortCode/stats` | Acessa status (quantidade de acessos) da URL |