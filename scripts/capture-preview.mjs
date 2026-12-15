import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.preview')
await mkdir(outDir, { recursive: true })

const base = 'http://127.0.0.1:5173'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
await page.goto(base, { waitUntil: 'networkidle' })

await page.screenshot({ path: path.join(outDir, '01-hero.png') })
await page.evaluate(() => window.scrollTo(0, 900))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(outDir, '02-product-highlights.png') })
await page.locator('#case-studies').scrollIntoViewIfNeeded()
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(outDir, '03-case-studies.png') })

await page.getByRole('button', { name: /Browse Full Product Range/i }).first().click()
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(outDir, '04-products-catalogue.png') })

await browser.close()
console.log('Saved previews to', outDir)