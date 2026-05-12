import { z } from 'zod';
export declare const TodoSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    completed: z.ZodBoolean;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strip>;
export declare const CreateTodoRequestSchema: z.ZodObject<{
    title: z.ZodString;
}, z.core.$strip>;
export declare const UpdateTodoRequestSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    completed: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const TodoFilterSchema: z.ZodDefault<z.ZodEnum<{
    completed: "completed";
    all: "all";
    active: "active";
}>>;
export declare const ListTodosQuerySchema: z.ZodObject<{
    filter: z.ZodDefault<z.ZodEnum<{
        completed: "completed";
        all: "all";
        active: "active";
    }>>;
}, z.core.$strip>;
export declare const ToggleAllTodosRequestSchema: z.ZodObject<{
    completed: z.ZodBoolean;
}, z.core.$strip>;
export declare const ErrorSchema: z.ZodObject<{
    message: z.ZodString;
}, z.core.$strip>;
export declare const RequestCookieHeadersSchema: z.ZodObject<{
    cookie: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type Todo = z.infer<typeof TodoSchema>;
export type CreateTodoRequest = z.infer<typeof CreateTodoRequestSchema>;
export type UpdateTodoRequest = z.infer<typeof UpdateTodoRequestSchema>;
export type TodoFilter = z.infer<typeof TodoFilterSchema>;
export type ToggleAllTodosRequest = z.infer<typeof ToggleAllTodosRequestSchema>;
export type RequestCookieHeaders = z.infer<typeof RequestCookieHeadersSchema>;
//# sourceMappingURL=schema.d.ts.map