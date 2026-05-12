export declare const todoOpenApiDocument: {
    readonly openapi: "3.0.3";
    readonly info: {
        readonly title: "TodoMVC API";
        readonly version: "1.0.0";
    };
    readonly paths: {
        readonly '/api/todos': {
            readonly get: {
                readonly operationId: "listTodos";
                readonly summary: "List todos";
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/CookieHeader";
                }, {
                    readonly name: "filter";
                    readonly in: "query";
                    readonly required: false;
                    readonly schema: {
                        readonly type: "string";
                        readonly enum: readonly ["all", "active", "completed"];
                        readonly default: "all";
                    };
                }];
                readonly responses: {
                    readonly '200': {
                        readonly description: "Todo list";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "array";
                                    readonly items: {
                                        readonly $ref: "#/components/schemas/Todo";
                                    };
                                };
                            };
                        };
                    };
                    readonly '401': {
                        readonly description: "Authentication required";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                };
            };
            readonly post: {
                readonly operationId: "createTodo";
                readonly summary: "Create a todo";
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/CookieHeader";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly $ref: "#/components/schemas/CreateTodoRequest";
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly '201': {
                        readonly description: "Todo";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Todo";
                                };
                            };
                        };
                    };
                    readonly '401': {
                        readonly description: "Authentication required";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                };
            };
            readonly patch: {
                readonly operationId: "toggleAllTodos";
                readonly summary: "Mark every todo completed or active";
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/CookieHeader";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly $ref: "#/components/schemas/ToggleAllTodosRequest";
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly '200': {
                        readonly description: "Todo list";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "array";
                                    readonly items: {
                                        readonly $ref: "#/components/schemas/Todo";
                                    };
                                };
                            };
                        };
                    };
                    readonly '401': {
                        readonly description: "Authentication required";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                };
            };
        };
        readonly '/api/todos/completed': {
            readonly delete: {
                readonly operationId: "clearCompleted";
                readonly summary: "Delete every completed todo";
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/CookieHeader";
                }];
                readonly responses: {
                    readonly '204': {
                        readonly description: "No content";
                    };
                    readonly '401': {
                        readonly description: "Authentication required";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                };
            };
        };
        readonly '/api/todos/{id}': {
            readonly get: {
                readonly operationId: "getTodo";
                readonly summary: "Get a todo";
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/CookieHeader";
                }, {
                    readonly $ref: "#/components/parameters/TodoId";
                }];
                readonly responses: {
                    readonly '200': {
                        readonly description: "Todo";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Todo";
                                };
                            };
                        };
                    };
                    readonly '401': {
                        readonly description: "Authentication required";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                    readonly '404': {
                        readonly description: "Todo not found";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                };
            };
            readonly patch: {
                readonly operationId: "updateTodo";
                readonly summary: "Update a todo title or completion state";
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/CookieHeader";
                }, {
                    readonly $ref: "#/components/parameters/TodoId";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly $ref: "#/components/schemas/UpdateTodoRequest";
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly '200': {
                        readonly description: "Todo";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Todo";
                                };
                            };
                        };
                    };
                    readonly '204': {
                        readonly description: "No content";
                    };
                    readonly '401': {
                        readonly description: "Authentication required";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                    readonly '404': {
                        readonly description: "Todo not found";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                };
            };
            readonly delete: {
                readonly operationId: "deleteTodo";
                readonly summary: "Delete a todo";
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/CookieHeader";
                }, {
                    readonly $ref: "#/components/parameters/TodoId";
                }];
                readonly responses: {
                    readonly '204': {
                        readonly description: "No content";
                    };
                    readonly '401': {
                        readonly description: "Authentication required";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                    readonly '404': {
                        readonly description: "Todo not found";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Error";
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    readonly components: {
        readonly parameters: {
            readonly CookieHeader: {
                readonly name: "Cookie";
                readonly in: "header";
                readonly required: false;
                readonly description: "Browser-managed authentication cookies. Better Auth session cookies include better-auth.session_token or __Secure-better-auth.session_token, depending on the deployment.";
                readonly schema: {
                    readonly type: "string";
                };
            };
            readonly TodoId: {
                readonly name: "id";
                readonly in: "path";
                readonly required: true;
                readonly schema: {
                    readonly type: "string";
                    readonly format: "uuid";
                };
            };
        };
        readonly schemas: {
            readonly Todo: {
                readonly type: "object";
                readonly required: readonly ["id", "title", "completed", "createdAt", "updatedAt"];
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly title: {
                        readonly type: "string";
                        readonly minLength: 1;
                        readonly maxLength: 180;
                    };
                    readonly completed: {
                        readonly type: "boolean";
                    };
                    readonly createdAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly updatedAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                };
            };
            readonly CreateTodoRequest: {
                readonly type: "object";
                readonly required: readonly ["title"];
                readonly properties: {
                    readonly title: {
                        readonly type: "string";
                        readonly minLength: 1;
                        readonly maxLength: 180;
                    };
                };
            };
            readonly UpdateTodoRequest: {
                readonly type: "object";
                readonly minProperties: 1;
                readonly properties: {
                    readonly title: {
                        readonly type: "string";
                        readonly maxLength: 180;
                    };
                    readonly completed: {
                        readonly type: "boolean";
                    };
                };
            };
            readonly ToggleAllTodosRequest: {
                readonly type: "object";
                readonly required: readonly ["completed"];
                readonly properties: {
                    readonly completed: {
                        readonly type: "boolean";
                    };
                };
            };
            readonly Error: {
                readonly type: "object";
                readonly required: readonly ["message"];
                readonly properties: {
                    readonly message: {
                        readonly type: "string";
                    };
                };
            };
        };
    };
};
//# sourceMappingURL=openapi.d.ts.map