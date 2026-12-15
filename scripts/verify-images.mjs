import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicImages = path.join(root, 'public', 'images')
const data = JSON.parse(await readFile(path.join(root, 'src', 'data', 'products-data.json'), 'utf8'))

const refs = new Set(data.products.map((p) => p.image))
refs.add('/images/hero-height-barrier.jpg')
for (const f of [
  'cat-height-barriers.jpg',
  'cat-combination-barriers.jpg',
  'cat-swing-gates.jpg',
  'cat-removable-bollards.jpg',
  'cat-telescopic-bollards.jpg',
  'cat-armco-barriers.png',
  'cat-impact-protection.jpg',
  'cat-cycle-stands.png',
  'cat-recycled-plastic.png',
  'cat-clearance-bollards.png',
  'cat-accessories.jpg',
  'case-holiday-inn-express.jpg',
  'case-sulzer.jpg',
  'case-dudley-council.jpg',
]) {
  refs.add(`/images/${f}`)
}

let ok = true
for (const ref of [...refs].sort()) {
  if (!ref.startsWith('/images/')) {
    console.error('Bad path:', ref)
    ok = false
    continue
  }
  const file = path.join(publicImages, ref.replace(/^\/images\//, ''))
  try {
    const s = await stat(file)
    if (s.size < 1000) {
      console.error('Too small:', ref, s.size)
      ok = false
    } else {
      console.log('OK', ref, s.size)
    }
  } catch {
    console.error('MISSING', ref)
    ok = false
  }
}
process.exit(ok ? 0 : 1)