import { z } from 'zod'

export const TodoSchema = z.object({
  id: z.string().uuid(),
  title: z.string().trim().min(1).max(180),
  completed: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export const CreateTodoRequestSchema = z.object({
  title: z.string().trim().min(1).max(180),
})

export const UpdateTodoRequestSchema = z
  .object({
    title: z.string().trim().max(180).optional(),
    completed: z.boolean().optional(),
  })
  .refine((value) => value.title !== undefined || value.completed !== undefined, {
    message: 'Provide at least one field to update.',
  })

export const TodoFilterSchema = z.enum(['all', 'active', 'completed']).default('all')

export const ListTodosQuerySchema = z.object({
  filter: TodoFilterSchema,
})

export const ToggleAllTodosRequestSchema = z.object({
  completed: z.boolean(),
})

export const ErrorSchema = z.object({
  message: z.string(),
})

export const RequestCookieHeadersSchema = z.object({
  cookie: z.string().optional(),
})

export type Todo = z.infer<typeof TodoSchema>
export type CreateTodoRequest = z.infer<typeof CreateTodoRequestSchema>
export type UpdateTodoRequest = z.infer<typeof UpdateTodoRequestSchema>
export type TodoFilter = z.infer<typeof TodoFilterSchema>
export type ToggleAllTodosRequest = z.infer<typeof ToggleAllTodosRequestSchema>
export type RequestCookieHeaders = z.infer<typeof RequestCookieHeadersSchema>
