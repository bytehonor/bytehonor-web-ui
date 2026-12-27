import { readFile, writeFile } from 'node:fs/promises'

// The style import lives in src/index.ts so Vite extracts dist/style.css.
// vue-tsc copies that import into dist/index.d.ts, pointing to a file that
// does not exist in the published package. Remove it from the declaration.
const declarationFile = new URL('../dist/index.d.ts', import.meta.url)
const source = await readFile(declarationFile, 'utf8')
const cleaned = source.replace(/^import ['"]\.\/styles\/index\.css['"];?\r?\n/, '')
if (cleaned !== source) {
  await writeFile(declarationFile, cleaned)
}
