# Book Manager

Aplicação FullStack para gerenciamento de livros desenvolvida como desafio técnico utilizando Fastify, Next.js e TypeScript.

---

## Tecnologias Utilizadas

### Backend

* Fastify
* TypeScript
* Zod
* UUID

### Frontend

* Next.js
* TypeScript
* Tailwind CSS
* Shadcn UI
* Lucide React
* Sonner

---

## Funcionalidades

* Cadastro de livros
* Listagem de livros
* Filtro de livros por título
* Remoção de livros
* Interface responsiva
* Feedback visual com toasts

---

## Estrutura do Projeto

```bash
book-manager/
│
├── backend/
│   └── API REST com Fastify
│
└── frontend/
    └── Interface em Next.js
```

---

## Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

---

## Backend

### Acesse a pasta

```bash
cd backend
```

### Instale as dependências

```bash
npm install
```

### Execute o servidor

```bash
npm run dev
```

A API ficará disponível em:

```bash
http://localhost:3333
```

---

## Frontend

### Acesse a pasta

```bash
cd frontend
```

### Instale as dependências

```bash
npm install
```

### Execute a aplicação

```bash
npm run dev
```

A aplicação ficará disponível em:

```bash
http://localhost:3000
```

---

## Endpoints da API

### POST /books

Cria um novo livro.

### Request Body

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "publishedYear": 2008
}
```

---

### GET /books

Retorna todos os livros cadastrados.

### Filtro opcional

```bash
GET /books?title=clean
```

---

### DELETE /books/:id

Remove um livro pelo ID.

---

## Decisões Técnicas

* O projeto foi dividido em frontend e backend independentes para melhor organização e escalabilidade.
* Os dados são armazenados em memória, conforme o escopo do desafio.
* O filtro por título foi implementado utilizando query params na rota GET /books.
* Foi utilizada validação com Zod no backend para garantir integridade dos dados recebidos.
* O frontend foi desenvolvido com foco em responsividade, experiência do usuário e organização visual.

---