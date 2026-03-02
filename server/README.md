# Todo List API (Backend)

Minimal RESTful API for managing todo items, built with Node.js, Express, and MongoDB (via Mongoose). It powers a todo client by exposing CRUD endpoints and soft-deletion support.

## Tech stack

- **Runtime**: Node.js
- **Framework**: Express
- **Database**: MongoDB (Mongoose ODM)
- **Testing**: Jest, Supertest

## Getting started

Install dependencies:

```bash
yarn
```

Create a `.env` (or configure `config/keys.js`) with your Mongo connection string, e.g.:

```bash
MONGO_URI=mongodb://localhost:27017/todos
```

### Run in development

```bash
yarn dev
```

Server defaults to port `5000`. Update `PORT` in your environment to override.

### Run in production

```bash
yarn start
```

### Run tests

```bash
yarn test
```

## API overview

Base URL: `/api/todos`

- **GET `/`**: List all active todos (not soft-deleted).
- **POST `/`**: Create a new todo. Body: `{ "content": "string" }`.
- **PUT `/:id`**: Update completion state. Body: `{ "completed": boolean }`.
- **DELETE `/:id`**: Soft delete a todo (`deletedAt` timestamp set).

All responses are JSON and use standard HTTP status codes (`200`, `400`, `404`, `500`).

