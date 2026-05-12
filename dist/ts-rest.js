import { initContract } from '@ts-rest/core';
import { z } from 'zod';
import { CreateTodoRequestSchema, ErrorSchema, ListTodosQuerySchema, TodoSchema, ToggleAllTodosRequestSchema, UpdateTodoRequestSchema, } from './schema.js';
const c = initContract();
export const todoContract = c.router({
    listTodos: {
        method: 'GET',
        path: '/todos',
        query: ListTodosQuerySchema,
        responses: {
            200: z.array(TodoSchema),
        },
        summary: 'List todos',
    },
    createTodo: {
        method: 'POST',
        path: '/todos',
        body: CreateTodoRequestSchema,
        responses: {
            201: TodoSchema,
        },
        summary: 'Create a todo',
    },
    getTodo: {
        method: 'GET',
        path: '/todos/:id',
        pathParams: z.object({
            id: z.string().uuid(),
        }),
        responses: {
            200: TodoSchema,
            404: ErrorSchema,
        },
        summary: 'Get a todo',
    },
    toggleAllTodos: {
        method: 'PATCH',
        path: '/todos',
        body: ToggleAllTodosRequestSchema,
        responses: {
            200: z.array(TodoSchema),
        },
        summary: 'Mark every todo completed or active',
    },
    clearCompleted: {
        method: 'DELETE',
        path: '/todos/completed',
        responses: {
            204: c.noBody(),
        },
        summary: 'Delete every completed todo',
    },
    updateTodo: {
        method: 'PATCH',
        path: '/todos/:id',
        pathParams: z.object({
            id: z.string().uuid(),
        }),
        body: UpdateTodoRequestSchema,
        responses: {
            200: TodoSchema,
            204: c.noBody(),
            404: ErrorSchema,
        },
        summary: 'Update a todo title or completion state',
    },
    deleteTodo: {
        method: 'DELETE',
        path: '/todos/:id',
        pathParams: z.object({
            id: z.string().uuid(),
        }),
        responses: {
            204: c.noBody(),
            404: ErrorSchema,
        },
        summary: 'Delete a todo',
    },
}, {
    pathPrefix: '/api',
});
