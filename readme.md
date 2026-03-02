# To-Do List with Real-Time Updates

A to-do list application with a Node.js/Express backend (MongoDB) and a Vue-based front end. Add, toggle, and delete tasks with real-time updates and toast notifications.

## Tech Stack

- **Backend**: Node.js, Express, MongoDB (Mongoose), Jest + Supertest  
- **Frontend**: Vue 2, Vue CLI 5, Axios, Vue Toastification, Vitest + Vue Test Utils

---

## Backend (server/)

Minimal RESTful API for managing todo items with CRUD endpoints and soft-deletion support.

### Tech stack

- **Runtime**: Node.js  
- **Framework**: Express  
- **Database**: MongoDB (Mongoose ODM)  
- **Testing**: Jest, Supertest  

### Prerequisites

- Node.js 18+
- MongoDB (local or remote)
- Yarn (or npm)

### Setup

```bash
cd server
yarn
```

Create a `.env` (or configure `config/keys.js`) with your Mongo connection string:

```bash
MONGO_URI=mongodb://localhost:27017/todos
```

### Scripts

| Command     | Description                          |
|------------|--------------------------------------|
| `yarn dev` | Start dev server (default: port 5000) |
| `yarn start` | Run in production                   |
| `yarn test` | Run tests                           |

### API overview

Base URL: `/api/todos`

- **GET `/`** — List all active todos (not soft-deleted).
- **POST `/`** — Create a new todo. Body: `{ "content": "string" }`.
- **PUT `/:id`** — Update completion state. Body: `{ "completed": boolean }`.
- **DELETE `/:id`** — Soft delete a todo (`deletedAt` timestamp set).

All responses are JSON with standard HTTP status codes (`200`, `400`, `404`, `500`).

---

## Frontend (client/)

Vue 2 frontend for the todo list app. Add, toggle, and delete items with toast notifications.

### Tech stack

- **Vue 2** · **Vue CLI 5** · **Axios** · **Vue Toastification**
- **Vitest** + **Vue Test Utils** for unit tests

### Prerequisites

- Node.js 18+
- Yarn (or npm)
- Backend API running at `http://localhost:5000` (dev proxy is configured)

### Setup

```bash
cd client
yarn install
```

### Scripts

| Command          | Description                                      |
|------------------|--------------------------------------------------|
| `yarn dev`       | Start dev server (default: http://localhost:8080) |
| `yarn build`     | Production build to `dist/`                      |
| `yarn test`      | Run unit tests                                   |
| `yarn test:watch`| Run tests in watch mode                          |
| `yarn lint`      | Run ESLint                                       |

### Project structure

```
src/
  api/          # API client (todos CRUD)
  components/
    base/       # BaseButton, BaseCheckbox, BaseInput
    todo/       # TodoLayout, TodoList, TodoItem, TodoInput
  pages/        # TodoPage
  App.vue
  main.js
tests/
  unit/         # Component and page specs
```

The app expects the backend REST API at `http://localhost:5000/api/`. In development, the Vue CLI proxy forwards `/api` to `http://localhost:5000/`.

---

## Quick start

1. Start MongoDB and set `MONGO_URI` in `server/.env`.
2. From project root:
   ```bash
   cd server && yarn && yarn dev
   ```
3. In another terminal:
   ```bash
   cd client && yarn && yarn dev
   ```
4. Open http://localhost:8080 in your browser.
