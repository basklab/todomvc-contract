const todoSchema = {
    type: 'object',
    required: ['id', 'title', 'completed', 'createdAt', 'updatedAt'],
    properties: {
        id: { type: 'string', format: 'uuid' },
        title: { type: 'string', minLength: 1, maxLength: 180 },
        completed: { type: 'boolean' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
    },
};
const errorSchema = {
    type: 'object',
    required: ['message'],
    properties: {
        message: { type: 'string' },
    },
};
const todoArrayResponse = {
    description: 'Todo list',
    content: {
        'application/json': {
            schema: {
                type: 'array',
                items: { $ref: '#/components/schemas/Todo' },
            },
        },
    },
};
const todoResponse = {
    description: 'Todo',
    content: {
        'application/json': {
            schema: { $ref: '#/components/schemas/Todo' },
        },
    },
};
const noContentResponse = {
    description: 'No content',
};
const notFoundResponse = {
    description: 'Todo not found',
    content: {
        'application/json': {
            schema: { $ref: '#/components/schemas/Error' },
        },
    },
};
const unauthorizedResponse = {
    description: 'Authentication required',
    content: {
        'application/json': {
            schema: { $ref: '#/components/schemas/Error' },
        },
    },
};
const cookieHeaderParameter = {
    name: 'Cookie',
    in: 'header',
    required: false,
    description: 'Browser-managed authentication cookies. Better Auth session cookies include better-auth.session_token or __Secure-better-auth.session_token, depending on the deployment.',
    schema: { type: 'string' },
};
export const todoOpenApiDocument = {
    openapi: '3.0.3',
    info: {
        title: 'TodoMVC API',
        version: '1.0.0',
    },
    paths: {
        '/api/todos': {
            get: {
                operationId: 'listTodos',
                summary: 'List todos',
                parameters: [
                    { $ref: '#/components/parameters/CookieHeader' },
                    {
                        name: 'filter',
                        in: 'query',
                        required: false,
                        schema: {
                            type: 'string',
                            enum: ['all', 'active', 'completed'],
                            default: 'all',
                        },
                    },
                ],
                responses: {
                    '200': todoArrayResponse,
                    '401': unauthorizedResponse,
                },
            },
            post: {
                operationId: 'createTodo',
                summary: 'Create a todo',
                parameters: [{ $ref: '#/components/parameters/CookieHeader' }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/CreateTodoRequest' },
                        },
                    },
                },
                responses: {
                    '201': todoResponse,
                    '401': unauthorizedResponse,
                },
            },
            patch: {
                operationId: 'toggleAllTodos',
                summary: 'Mark every todo completed or active',
                parameters: [{ $ref: '#/components/parameters/CookieHeader' }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ToggleAllTodosRequest' },
                        },
                    },
                },
                responses: {
                    '200': todoArrayResponse,
                    '401': unauthorizedResponse,
                },
            },
        },
        '/api/todos/completed': {
            delete: {
                operationId: 'clearCompleted',
                summary: 'Delete every completed todo',
                parameters: [{ $ref: '#/components/parameters/CookieHeader' }],
                responses: {
                    '204': noContentResponse,
                    '401': unauthorizedResponse,
                },
            },
        },
        '/api/todos/{id}': {
            get: {
                operationId: 'getTodo',
                summary: 'Get a todo',
                parameters: [
                    { $ref: '#/components/parameters/CookieHeader' },
                    { $ref: '#/components/parameters/TodoId' },
                ],
                responses: {
                    '200': todoResponse,
                    '401': unauthorizedResponse,
                    '404': notFoundResponse,
                },
            },
            patch: {
                operationId: 'updateTodo',
                summary: 'Update a todo title or completion state',
                parameters: [
                    { $ref: '#/components/parameters/CookieHeader' },
                    { $ref: '#/components/parameters/TodoId' },
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UpdateTodoRequest' },
                        },
                    },
                },
                responses: {
                    '200': todoResponse,
                    '204': noContentResponse,
                    '401': unauthorizedResponse,
                    '404': notFoundResponse,
                },
            },
            delete: {
                operationId: 'deleteTodo',
                summary: 'Delete a todo',
                parameters: [
                    { $ref: '#/components/parameters/CookieHeader' },
                    { $ref: '#/components/parameters/TodoId' },
                ],
                responses: {
                    '204': noContentResponse,
                    '401': unauthorizedResponse,
                    '404': notFoundResponse,
                },
            },
        },
    },
    components: {
        parameters: {
            CookieHeader: cookieHeaderParameter,
            TodoId: {
                name: 'id',
                in: 'path',
                required: true,
                schema: { type: 'string', format: 'uuid' },
            },
        },
        schemas: {
            Todo: todoSchema,
            CreateTodoRequest: {
                type: 'object',
                required: ['title'],
                properties: {
                    title: { type: 'string', minLength: 1, maxLength: 180 },
                },
            },
            UpdateTodoRequest: {
                type: 'object',
                minProperties: 1,
                properties: {
                    title: { type: 'string', maxLength: 180 },
                    completed: { type: 'boolean' },
                },
            },
            ToggleAllTodosRequest: {
                type: 'object',
                required: ['completed'],
                properties: {
                    completed: { type: 'boolean' },
                },
            },
            Error: errorSchema,
        },
    },
};
