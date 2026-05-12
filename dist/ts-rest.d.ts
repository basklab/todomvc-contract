import { z } from 'zod';
export declare const todoContractFetchOptions: {
    readonly credentials: "include";
};
export declare const todoContract: {
    listTodos: {
        query: z.ZodObject<{
            filter: z.ZodDefault<z.ZodEnum<{
                completed: "completed";
                all: "all";
                active: "active";
            }>>;
        }, z.core.$strip>;
        summary: "List todos";
        method: "GET";
        path: "/api/todos";
        headers: z.ZodObject<{
            cookie: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        responses: {
            200: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                completed: z.ZodBoolean;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
            }, z.core.$strip>>;
            401: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
        };
    };
    createTodo: {
        summary: "Create a todo";
        method: "POST";
        body: z.ZodObject<{
            title: z.ZodString;
        }, z.core.$strip>;
        path: "/api/todos";
        headers: z.ZodObject<{
            cookie: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        responses: {
            201: z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                completed: z.ZodBoolean;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
            }, z.core.$strip>;
            401: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
        };
    };
    getTodo: {
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        summary: "Get a todo";
        method: "GET";
        path: "/api/todos/:id";
        headers: z.ZodObject<{
            cookie: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        responses: {
            200: z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                completed: z.ZodBoolean;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
            }, z.core.$strip>;
            401: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
            404: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
        };
    };
    toggleAllTodos: {
        summary: "Mark every todo completed or active";
        method: "PATCH";
        body: z.ZodObject<{
            completed: z.ZodBoolean;
        }, z.core.$strip>;
        path: "/api/todos";
        headers: z.ZodObject<{
            cookie: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        responses: {
            200: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                completed: z.ZodBoolean;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
            }, z.core.$strip>>;
            401: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
        };
    };
    clearCompleted: {
        summary: "Delete every completed todo";
        method: "DELETE";
        path: "/api/todos/completed";
        headers: z.ZodObject<{
            cookie: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        responses: {
            204: typeof import("@ts-rest/core").ContractNoBody;
            401: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
        };
    };
    updateTodo: {
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        summary: "Update a todo title or completion state";
        method: "PATCH";
        body: z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            completed: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>;
        path: "/api/todos/:id";
        headers: z.ZodObject<{
            cookie: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        responses: {
            200: z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                completed: z.ZodBoolean;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
            }, z.core.$strip>;
            204: typeof import("@ts-rest/core").ContractNoBody;
            401: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
            404: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
        };
    };
    deleteTodo: {
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        summary: "Delete a todo";
        method: "DELETE";
        path: "/api/todos/:id";
        headers: z.ZodObject<{
            cookie: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        responses: {
            204: typeof import("@ts-rest/core").ContractNoBody;
            401: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
            404: z.ZodObject<{
                message: z.ZodString;
            }, z.core.$strip>;
        };
    };
};
//# sourceMappingURL=ts-rest.d.ts.map