import fs from 'node:fs'
import path from 'node:path'

// Course and paper folders keep their slides, PDFs, notebooks, data and images next to the Markdown pages
// that link them. VitePress only bundles what a page imports, so every other file of those folders is copied
// to the same path in the output, where its old URL keeps working.
export function copyFolderFiles(srcDir: string, outDir: string, folders: string[]): number {
  let copied = 0
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const from = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(from)
        continue
      }
      if (entry.name.endsWith('.md') || entry.name.startsWith('.')) continue
      const to = path.join(outDir, path.relative(srcDir, from))
      if (fs.existsSync(to)) continue
      fs.mkdirSync(path.dirname(to), { recursive: true })
      fs.copyFileSync(from, to)
      copied++
    }
  }
  for (const folder of folders) {
    const dir = path.join(srcDir, folder)
    if (fs.existsSync(dir)) walk(dir)
  }
  return copied
}
