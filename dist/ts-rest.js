import { initContract } from '@ts-rest/core';
import { z } from 'zod';
import { CreateTodoRequestSchema, ErrorSchema, ListTodosQuerySchema, RequestCookieHeadersSchema, TodoSchema, ToggleAllTodosRequestSchema, UpdateTodoRequestSchema, } from './schema.js';
const c = initContract();
export const todoContractFetchOptions = {
    credentials: 'include',
};
export const todoContract = c.router({
    listTodos: {
        method: 'GET',
        path: '/todos',
        headers: RequestCookieHeadersSchema,
        query: ListTodosQuerySchema,
        responses: {
            200: z.array(TodoSchema),
            401: ErrorSchema,
        },
        summary: 'List todos',
    },
    createTodo: {
        method: 'POST',
        path: '/todos',
        headers: RequestCookieHeadersSchema,
        body: CreateTodoRequestSchema,
        responses: {
            201: TodoSchema,
            401: ErrorSchema,
        },
        summary: 'Create a todo',
    },
    getTodo: {
        method: 'GET',
        path: '/todos/:id',
        headers: RequestCookieHeadersSchema,
        pathParams: z.object({
            id: z.string().uuid(),
        }),
        responses: {
            200: TodoSchema,
            401: ErrorSchema,
            404: ErrorSchema,
        },
        summary: 'Get a todo',
    },
    toggleAllTodos: {
        method: 'PATCH',
        path: '/todos',
        headers: RequestCookieHeadersSchema,
        body: ToggleAllTodosRequestSchema,
        responses: {
            200: z.array(TodoSchema),
            401: ErrorSchema,
        },
        summary: 'Mark every todo completed or active',
    },
    clearCompleted: {
        method: 'DELETE',
        path: '/todos/completed',
        headers: RequestCookieHeadersSchema,
        responses: {
            204: c.noBody(),
            401: ErrorSchema,
        },
        summary: 'Delete every completed todo',
    },
    updateTodo: {
        method: 'PATCH',
        path: '/todos/:id',
        headers: RequestCookieHeadersSchema,
        pathParams: z.object({
            id: z.string().uuid(),
        }),
        body: UpdateTodoRequestSchema,
        responses: {
            200: TodoSchema,
            204: c.noBody(),
            401: ErrorSchema,
            404: ErrorSchema,
        },
        summary: 'Update a todo title or completion state',
    },
    deleteTodo: {
        method: 'DELETE',
        path: '/todos/:id',
        headers: RequestCookieHeadersSchema,
        pathParams: z.object({
            id: z.string().uuid(),
        }),
        responses: {
            204: c.noBody(),
            401: ErrorSchema,
            404: ErrorSchema,
        },
        summary: 'Delete a todo',
    },
}, {
    pathPrefix: '/api',
});
