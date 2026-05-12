export { CreateTodoRequestSchema, ErrorSchema, ListTodosQuerySchema, RequestCookieHeadersSchema, TodoFilterSchema, TodoSchema, ToggleAllTodosRequestSchema, UpdateTodoRequestSchema, type CreateTodoRequest, type RequestCookieHeaders, type Todo, type TodoFilter, type ToggleAllTodosRequest, type UpdateTodoRequest, } from './schema.js';
export declare const todoRoutes: {
    readonly listTodos: {
        readonly method: "GET";
        readonly path: "/api/todos";
    };
    readonly createTodo: {
        readonly method: "POST";
        readonly path: "/api/todos";
    };
    readonly getTodo: {
        readonly method: "GET";
        readonly path: "/api/todos/:id";
    };
    readonly toggleAllTodos: {
        readonly method: "PATCH";
        readonly path: "/api/todos";
    };
    readonly clearCompleted: {
        readonly method: "DELETE";
        readonly path: "/api/todos/completed";
    };
    readonly updateTodo: {
        readonly method: "PATCH";
        readonly path: "/api/todos/:id";
    };
    readonly deleteTodo: {
        readonly method: "DELETE";
        readonly path: "/api/todos/:id";
    };
};
export type TodoRouteName = keyof typeof todoRoutes;
//# sourceMappingURL=hono.d.ts.map