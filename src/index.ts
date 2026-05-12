import { initContract } from '@ts-rest/core'
import { z } from 'zod'

const c = initContract()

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
    title: z.string().trim().min(1).max(180).optional(),
    completed: z.boolean().optional(),
  })
  .refine((value) => value.title !== undefined || value.completed !== undefined, {
    message: 'Provide at least one field to update.',
  })

export const ErrorSchema = z.object({
  message: z.string(),
})

export const todoContract = c.router(
  {
    listTodos: {
      method: 'GET',
      path: '/todos',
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
    updateTodo: {
      method: 'PATCH',
      path: '/todos/:id',
      pathParams: z.object({
        id: z.string().uuid(),
      }),
      body: UpdateTodoRequestSchema,
      responses: {
        200: TodoSchema,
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
    clearCompleted: {
      method: 'DELETE',
      path: '/todos/completed',
      responses: {
        204: c.noBody(),
      },
      summary: 'Delete every completed todo',
    },
  },
  {
    pathPrefix: '/api',
  },
)

export type Todo = z.infer<typeof TodoSchema>
export type CreateTodoRequest = z.infer<typeof CreateTodoRequestSchema>
export type UpdateTodoRequest = z.infer<typeof UpdateTodoRequestSchema>
