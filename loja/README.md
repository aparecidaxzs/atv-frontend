# Loja de Produtos

Projeto acadêmico de uma loja virtual simples, desenvolvido com Angular no front-end e Node.js/Express no back-end.

## Funcionalidades
- Listagem dos produtos cadastrados na API.
- Exibição de imagem, nome, marca, preço e quantidade em estoque.
- Página de detalhes de cada produto.
- Navegação entre a listagem e os detalhes usando Angular Router.
- Consumo da API usando HttpClient.

## Tecnologias
- Angular 19
- TypeScript
- Node.js
- Express
- CORS

## Requisitos
- Node.js 20.11 ou superior
- npm

## Como executar

### 1. Back-end

Abra um terminal na pasta `backend` e execute:

```bash
npm install
npm start
```

A API ficará disponível em `http://localhost:3000`.

Rotas:
- `GET http://localhost:3000/`
- `GET http://localhost:3000/produtos`
- `GET http://localhost:3000/produtos/1`

### 2. Front-end

Abra outro terminal na pasta `frontend` e execute:

```bash
npm install
npm start
```

A aplicação ficará disponível em `http://localhost:4200`.

**Importante:** mantenha o back-end e o front-end executando ao mesmo tempo.

## Estrutura

```text
loja-completa/
├── backend/
│   ├── package.json
│   └── loja.js
├── frontend/
│   ├── angular.json
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.html
│       ├── main.ts
│       ├── styles.css
│       └── app/
│           ├── app.component.ts
│           ├── app.component.html
│           ├── app.config.ts
│           ├── app.routes.ts
│           ├── models/
│           ├── services/
│           └── components/
│               ├── lista-produtos/
│               └── detalhe-produto/
└── README.md
```

## Publicação no GitHub

1. Crie um repositório no GitHub.
2. Extraia esta pasta no computador.
3. Abra a pasta `loja-completa` no VS Code.
4. Abra o terminal nessa pasta e execute:

```bash
git init
git add .
git commit -m "Projeto loja de produtos"
git branch -M main
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```

Substitua `URL_DO_SEU_REPOSITORIO` pelo endereço do repositório criado no GitHub.

Não envie as pastas `node_modules`; elas são recriadas com `npm install`.
