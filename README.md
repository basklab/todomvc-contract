# TodoMVC Contract

Shared contract files for TodoMVC framework implementations.

- `src/index.ts` defines the canonical `ts-rest` HTTP contract and Zod schemas.
- `TODOMVC.md` defines the app behavior expected from each UI implementation.

Apps should treat this branch as the canonical contract and mount it as a
submodule named `contract`.

OpenAPI documentation should be generated from the `ts-rest` contract when a
non-TypeScript API description is needed.
