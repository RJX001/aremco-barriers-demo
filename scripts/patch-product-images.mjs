import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const dataPath = path.join(root, 'src', 'data', 'products-data.json')

const CATEGORY_IMAGES = {
  'height-barriers': '/images/cat-height-barriers.jpg',
  'combination-barriers': '/images/cat-combination-barriers.jpg',
  'swing-gates': '/images/cat-swing-gates.jpg',
  'removable-bollards': '/images/cat-removable-bollards.jpg',
  'telescopic-fixed-bollards': '/images/cat-telescopic-bollards.jpg',
  'armco-crash-barriers': '/images/cat-armco-barriers.png',
  'impact-protection': '/images/cat-impact-protection.jpg',
  'cycle-stands': '/images/cat-cycle-stands.png',
  'recycled-plastic': '/images/cat-recycled-plastic.png',
  'accessories-clearance': '/images/cat-accessories.jpg',
}

const SKU_IMAGES = {
  'ARM-CL-EX': '/images/cat-clearance-bollards.png',
}

const data = JSON.parse(await readFile(dataPath, 'utf8'))
for (const product of data.products) {
  product.image = SKU_IMAGES[product.sku] ?? CATEGORY_IMAGES[product.category]
}
await writeFile(dataPath, `${JSON.stringify(data, null, 2)}\n`)
console.log(`Patched ${data.products.length} products with image paths.`)