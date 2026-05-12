export {
  CreateTodoRequestSchema,
  ErrorSchema,
  ListTodosQuerySchema,
  RequestCookieHeadersSchema,
  TodoFilterSchema,
  TodoSchema,
  ToggleAllTodosRequestSchema,
  UpdateTodoRequestSchema,
  type CreateTodoRequest,
  type RequestCookieHeaders,
  type Todo,
  type TodoFilter,
  type ToggleAllTodosRequest,
  type UpdateTodoRequest,
} from './schema.js'

export const todoRoutes = {
  listTodos: { method: 'GET', path: '/api/todos' },
  createTodo: { method: 'POST', path: '/api/todos' },
  getTodo: { method: 'GET', path: '/api/todos/:id' },
  toggleAllTodos: { method: 'PATCH', path: '/api/todos' },
  clearCompleted: { method: 'DELETE', path: '/api/todos/completed' },
  updateTodo: { method: 'PATCH', path: '/api/todos/:id' },
  deleteTodo: { method: 'DELETE', path: '/api/todos/:id' },
} as const

export type TodoRouteName = keyof typeof todoRoutes
