export { CreateTodoRequestSchema, ErrorSchema, ListTodosQuerySchema, TodoFilterSchema, TodoSchema, ToggleAllTodosRequestSchema, UpdateTodoRequestSchema, } from './schema.js';
export const todoRoutes = {
    listTodos: { method: 'GET', path: '/api/todos' },
    createTodo: { method: 'POST', path: '/api/todos' },
    toggleAllTodos: { method: 'PATCH', path: '/api/todos' },
    clearCompleted: { method: 'DELETE', path: '/api/todos/completed' },
    updateTodo: { method: 'PATCH', path: '/api/todos/:id' },
    deleteTodo: { method: 'DELETE', path: '/api/todos/:id' },
};
