# TodoMVC Contract

Shared contract files for TodoMVC framework implementations.

- `src/index.ts` defines the canonical `ts-rest` HTTP contract and Zod schemas.
- `TODOMVC.md` defines the app behavior expected from each UI implementation.

Apps should treat this branch as the canonical contract and mount it as a
submodule named `contract`.

Todo API clients should send browser-managed auth cookies by using the exported
`todoContractFetchOptions` value, which sets `fetchOptions.credentials` to
`'include'`.

OpenAPI documentation should be generated from the `ts-rest` contract when a
non-TypeScript API description is needed.
