# Todo List Client

Vue 2 frontend for a todo list app with real-time updates. Add, toggle, and delete items with toast notifications.

## Tech Stack

- **Vue 2** · **Vue CLI 5** · **Axios** · **Vue Toastification**
- **Vitest** + **Vue Test Utils** for unit tests

## Prerequisites

- Node.js 18+
- Yarn (or npm)
- Backend API running at `http://localhost:5000` (dev proxy is configured)

## Setup

```bash
yarn
```

## Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Start dev server (default: http://localhost:8080) |
| `yarn build` | Production build to `dist/` |
| `yarn test` | Run unit tests |
| `yarn test:watch` | Run tests in watch mode |
| `yarn lint` | Run ESLint |

## Project Structure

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

## Backend

The app expects a REST API at `http://localhost:5000/api/` with endpoints:

- `GET /todos` — list todos
- `POST /todos` — create todo (`{ content, completed }`)
- `PUT /todos/:id` — update todo (`{ completed }`)
- `DELETE /todos/:id` — delete todo

In development, the Vue CLI proxy forwards `/api` to `http://localhost:5000/`.
