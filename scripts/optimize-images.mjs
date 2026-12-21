import { readdir, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = path.join(root, 'src', 'database', 'images')
const outputDir = path.join(root, 'public', 'optimized-images')
const manifestPath = path.join(root, 'src', 'database', 'image-manifest.json')
const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp'])

async function findImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await findImages(fullPath))
    else if (imageExtensions.has(path.extname(entry.name).toLowerCase())) files.push(fullPath)
  }

  return files
}

const files = (await findImages(sourceDir)).sort()
const manifest = {}

for (const file of files) {
  const relativePath = path.relative(sourceDir, file).split(path.sep).join('/')
  const outputPath = path.join(outputDir, `${relativePath}.webp`)
  const optimizedPath = `optimized-images/${relativePath}.webp`

  await mkdir(path.dirname(outputPath), { recursive: true })
  await sharp(file)
    .rotate()
    .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(outputPath)

  const entry = { full: optimizedPath }
  if (relativePath.startsWith('page10/')) {
    const thumbnailPath = `optimized-images/${relativePath}.thumb.webp`
    await sharp(file)
      .rotate()
      .resize({ width: 480, height: 480, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 78, effort: 4 })
      .toFile(path.join(outputDir, `${relativePath}.thumb.webp`))
    entry.thumbnail = thumbnailPath
  }

  manifest[`./images/${relativePath}`] = entry
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`Optimized ${files.length} images.`)
