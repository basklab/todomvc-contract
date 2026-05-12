import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { todoOpenApiDocument } from '../dist/openapi.js'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const outputPath = resolve(root, 'dist/openapi.json')

await mkdir(dirname(outputPath), { recursive: true })
await writeFile(outputPath, `${JSON.stringify(todoOpenApiDocument, null, 2)}\n`)
