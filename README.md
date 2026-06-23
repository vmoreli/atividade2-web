# 🧪 Poções & Soluções — Loja de Poções

Projeto da **Atividade Prática 2** da disciplina **SCC0219 — Introdução ao Desenvolvimento Web**.

## Pré-requisitos

* Node.js 18 ou superior
* npm

---

## Estrutura do projeto

```text
atividade2-web/
├── backend/
└── frontend-react/
```

---

## Executando o projeto

A aplicação é composta por dois serviços: o back-end (API REST) e o front-end em React.

### 1. Inicie o back-end

```bash
cd backend
npm install
npm start
```

A API será disponibilizada em:

```text
http://localhost:3000
```

Para verificar se está funcionando:

```text
http://localhost:3000/api/pocoes
```

> O banco de dados utiliza SQLite em memória. Ao reiniciar o servidor, os dados retornam ao estado inicial.

### 2. Inicie o front-end

Em outro terminal:

```bash
cd frontend-react
npm install
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:5173
```

---

## API

Base URL:

```text
http://localhost:3000/api/pocoes
```

| Método | Endpoint          |
| ------ | ----------------- |
| GET    | `/api/pocoes`     |
| GET    | `/api/pocoes/:id` |
| POST   | `/api/pocoes`     |
| DELETE | `/api/pocoes/:id` |

### Exemplo de requisição

```bash
curl -X POST http://localhost:3000/api/pocoes \
  -H "Content-Type: application/json" \
  -d '{"nome":"Poção do Sono","descricao":"Dorme na hora.","imagem":"https://placehold.co/400","preco":80}'
```
