/**
 * Crawl aremcobarriers.co.uk category/case-study pages and download product images.
 * Run: node scripts/download-aremco-images.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_DIR = path.join(__dirname, '..', 'public', 'images')
const BASE = 'https://www.aremcobarriers.co.uk'

const PAGES = [
  '/',
  '/category/height-barriers',
  '/category/gates',
  '/category/security-traffic-control-bollards-uk',
  '/category/armco-safety-crash-barriers-uk',
  '/category/cycle-bike-parking-stands-uk',
  '/category/custom-impact-protection-barriers',
  '/category/recycled-plastic-security-products-uk',
  '/category/clearance-bollards-uk',
  '/category/traffic-management-site-safety',
  '/case-studies',
]

/** Verified CDN assets (full-size, non-responsive). */
const DIRECT_URLS = {
  'hero-height-barrier.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/6769173c8f6db5321a2d1ba6_yellow%20height%20restriction%20barrier%20in%20situ%20on%20car%20park.jpg',
  'cat-height-barriers.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/6a5772f07f14257364ce37f8_yellow%20height%20restriction%20barrier%20in%20situ%20on%20car%20park_webflow.jpg',
  'cat-combination-barriers.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/6a6734b38655798fcf3ee145_combi%203.jpg',
  'cat-swing-gates.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/69aaf476a822826285b1e973_double%20leaf%20swing%20gate.jpg',
  'cat-removable-bollards.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/6a574d4855ec2bc1b6b245a1_rem-bolls_optimized.jpg',
  'cat-telescopic-bollards.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/67595025b85bc4b0c1606136_prod%20id%209071%20(4).jpg',
  'cat-armco-barriers.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/68ff8517555edf0dede5c0f3_armco.png',
  'cat-impact-protection.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/6a564226acb52c10576420e0_HD_BOLLS3.jpg',
  'cat-cycle-stands.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/68ff86e82476f6a1bf5f6d5a_cycle%20stad.png',
  'cat-recycled-plastic.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/68ff867d9dbcffc87b090731_recycled.png',
  'cat-clearance-bollards.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/6af5be76826ce566c9c4e0f0_clearance%20bollards.png',
  'case-holiday-inn-express.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/68e520b23607a4a9a91ca5a9_aaaaa.jpg',
  'case-sulzer.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/69246ed60e06bb04253d6efc_IMG-20210218-WA0000.jpg',
  'case-dudley-council.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/690335431487cb60146e397b_IMG-20241022-WA0001.jpg',
  'cat-accessories.jpg':
    'https://cdn.prod.website-files.com/5dc3ea6651595ba069a958b4/6a5747c8ea587b459a569c42_pad-post-optimised.jpg',
}

/** Target filename -> heuristic fallback when direct URL fails. */
const NAMED_TARGETS = [
  { file: 'hero-height-barrier.jpg', match: /yellow%20height%20restriction/i },
  { file: 'cat-height-barriers.jpg', match: /height%20restriction/i, page: 'height-barriers' },
  { file: 'cat-combination-barriers.jpg', match: /combi/i },
  { file: 'cat-swing-gates.jpg', match: /swing|gate/i, page: 'gates' },
  { file: 'cat-removable-bollards.jpg', match: /removable|bollard|lift-out/i, page: 'security-traffic-control-bollards-uk' },
  { file: 'cat-telescopic-bollards.jpg', match: /telescopic|retract/i, page: 'security-traffic-control-bollards-uk' },
  { file: 'cat-armco-barriers.jpg', match: /armco|crash|w-beam|wbeam/i, page: 'armco-safety-crash-barriers-uk' },
  { file: 'cat-impact-protection.jpg', match: /impact|hoop|protection/i, page: 'custom-impact-protection-barriers' },
  { file: 'cat-cycle-stands.jpg', match: /cycle|bike|sheffield|parking/i, page: 'cycle-bike-parking-stands-uk' },
  { file: 'cat-recycled-plastic.jpg', match: /recycled|plastic|hdpe/i, page: 'recycled-plastic-security-products-uk' },
  { file: 'cat-clearance-bollards.jpg', match: /clearance/i, page: 'clearance-bollards-uk' },
  { file: 'cat-accessories.jpg', match: /padlock|pad-post/i },
  { file: 'case-holiday-inn-express.jpg', match: /holiday|inn|express|hotel/i, page: 'case-studies' },
  { file: 'case-sulzer.jpg', match: /sulzer|industrial|workshop/i, page: 'case-studies' },
  { file: 'case-dudley-council.jpg', match: /dudley|council/i, page: 'case-studies' },
]

const MIN_BYTES = 8_000
const SKIP_URL = /(favicon|logo|icon|sprite|badge|cert|iso|sustain|payment|flag|avatar|1x1|pixel|analytics|facebook|twitter|linkedin|gstatic)/i

function decodeHtmlUrl(raw) {
  return raw
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '')
    .replace(/^["']+|["']+$/g, '')
    .trim()
}

function sanitiseCdnUrl(url) {
  let u = decodeHtmlUrl(url)
  u = u.replace(/-p-\d+\.(jpg|jpeg|png|webp|avif)/i, '.$1')
  return u
}

function extractImageUrls(html, pageUrl) {
  const found = new Set()
  const patterns = [
    /<img[^>]+src=["']([^"']+)["']/gi,
    /<img[^>]+srcset=["']([^"']+)["']/gi,
    /srcset=["']([^"']+)["']/gi,
    /https:\/\/cdn\.prod\.website-files\.com\/[^"'\\s)]+/gi,
    /background-image:\s*url\(["']?([^"')]+)["']?\)/gi,
    /"url":\s*"(https:\/\/[^"]+)"/gi,
  ]
  for (const re of patterns) {
    let m
    const r = new RegExp(re.source, re.flags)
    while ((m = r.exec(html)) !== null) {
      const chunk = m[1] ?? m[0]
      if (chunk.includes('cdn.prod.website-files.com') || chunk.startsWith('http')) {
        if (chunk.startsWith('http')) found.add(decodeHtmlUrl(chunk.split(/\s/)[0]))
      }
      for (const part of chunk.split(',')) {
        const u = part.trim().split(/\s+/)[0]
        if (u && (u.includes('cdn.prod.website-files.com') || u.startsWith('http'))) {
          found.add(decodeHtmlUrl(u))
        }
      }
    }
  }
  const resolved = [...found]
    .map((u) => {
      if (u.startsWith('//')) return `https:${u}`
      if (u.startsWith('/')) return new URL(u, pageUrl).href
      return u
    })
    .map(sanitiseCdnUrl)
    .filter(
      (u) =>
        u.includes('cdn.prod.website-files.com') &&
        !SKIP_URL.test(u) &&
        !/-p-\d+\./i.test(u) &&
        u.length > 80,
    )
  return [...new Set(resolved)]
}

function upgradeUrl(url) {
  try {
    const u = new URL(url)
    if (!u.searchParams.has('w') && /\.(jpg|jpeg|png|webp|gif)$/i.test(u.pathname)) return url
    u.searchParams.delete('w')
    u.searchParams.delete('h')
    return u.toString().split('?')[0]
  } catch {
    return url.split('?')[0]
  }
}

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
  Referer: 'https://www.aremcobarriers.co.uk/',
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { ...FETCH_HEADERS, Accept: 'text/html,application/xhtml+xml' },
    redirect: 'follow',
  })
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`)
  return res.text()
}

async function downloadToFile(url, dest) {
  const res = await fetch(url, {
    headers: FETCH_HEADERS,
    redirect: 'follow',
  })
  if (!res.ok) throw new Error(`download ${url} → ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  validateImageBuffer(buf, dest)
  await writeFile(dest, buf)
  return buf.length
}

function validateImageBuffer(buf, label) {
  if (buf.length < MIN_BYTES) throw new Error(`${label}: too small (${buf.length} bytes)`)
  const start = buf.subarray(0, 12).toString('ascii')
  if (start.includes('<!DOCTYPE') || start.includes('<html')) {
    throw new Error(`${label}: HTML not image`)
  }
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8
  const isPng = buf[0] === 0x89 && buf[1] === 0x50
  const isWebp = buf.subarray(8, 12).toString() === 'WEBP'
  const isGif = buf.subarray(0, 3).toString() === 'GIF'
  const isAvif = buf.subarray(4, 8).toString() === 'ftyp' || buf.subarray(8, 12).toString() === 'avif'
  if (!isJpeg && !isPng && !isWebp && !isGif && !isAvif) {
    throw new Error(`${label}: unrecognized image magic`)
  }
}

function extFromUrl(url) {
  const p = url.split('?')[0].toLowerCase()
  if (p.endsWith('.png')) return '.png'
  if (p.endsWith('.webp')) return '.webp'
  if (p.endsWith('.gif')) return '.gif'
  return '.jpg'
}

function scoreCandidate(url, target, pageKey) {
  const hay = decodeURIComponent(url).toLowerCase()
  let score = 0
  if (target.match.test(hay)) score += 40
  if (target.prefer?.test(hay)) score += 30
  if (target.page && pageKey.includes(target.page)) score += 50
  if (hay.includes('chatgpt') && target.file.startsWith('hero')) score += 20
  score += Math.min(20, Math.floor(url.length / 50))
  return score
}

async function pickBest(urlPool, target, pageImages) {
  const pool = target.page ? pageImages[target.page] ?? urlPool : urlPool
  let best = null
  let bestScore = 0
  for (const url of pool) {
    const s = scoreCandidate(url, target, target.page ?? '')
    if (s > bestScore) {
      bestScore = s
      best = url
    }
  }
  if (!best && urlPool.length) best = urlPool[0]
  return best
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })

  const allUrls = new Set()
  const pageImages = {}

  for (const route of PAGES) {
    const pageUrl = route === '/' ? BASE : `${BASE}${route}`
    const key = route.replace(/^\/category\//, '').replace(/^\//, '') || 'home'
    console.log(`Crawling ${pageUrl}`)
    let html
    try {
      html = await fetchText(pageUrl)
    } catch (err) {
      console.warn(`  skip: ${err.message}`)
      continue
    }
    const urls = extractImageUrls(html, pageUrl).map(upgradeUrl)
    pageImages[key] = urls
    urls.forEach((u) => allUrls.add(u))
    console.log(`  → ${urls.length} image URLs`)
  }

  const urlPool = [...allUrls]
  const manifest = { downloaded: [], skipped: [] }

  for (const target of NAMED_TARGETS) {
    const destBase = path.join(OUT_DIR, target.file.replace(/\.(jpg|png|webp)$/, ''))
    let chosen = DIRECT_URLS[target.file] ?? null
    if (!chosen) chosen = await pickBest(urlPool, target, pageImages)
    if (!chosen) {
      manifest.skipped.push({ file: target.file, reason: 'no candidate' })
      continue
    }
    const ext = extFromUrl(chosen)
    const dest = destBase.replace(/\.(jpg|png|webp)$/, '') + ext
    const finalName = path.basename(dest)
    try {
      const bytes = await downloadToFile(chosen, dest)
      console.log(`✓ ${finalName} (${bytes} bytes) ← ${chosen.slice(0, 80)}…`)
      manifest.downloaded.push({ file: finalName, url: chosen, bytes })
    } catch (err) {
      console.warn(`✗ ${target.file}: ${err.message}`)
      manifest.skipped.push({ file: target.file, reason: err.message, url: chosen })
    }
  }

  // Extra: save raw URL list for manual mapping
  await writeFile(
    path.join(OUT_DIR, '_crawl-urls.json'),
    JSON.stringify({ pages: pageImages, all: urlPool }, null, 2),
  )
  await writeFile(path.join(OUT_DIR, '_download-manifest.json'), JSON.stringify(manifest, null, 2))
  console.log(`Done. ${manifest.downloaded.length} files in ${OUT_DIR}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})