/**
 * Renders public/share.jpg (1200×630) for WhatsApp / OG / Twitter.
 * Usage: node scripts/generate-share.mjs
 */
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const cardHtml = path.join(__dirname, 'og-card.html')
const outJpg = path.join(root, 'public', 'share.jpg')
const tmpPng = path.join(root, 'public', '.share-tmp.png')
const chrome =
  process.env.CHROME_PATH ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

if (!fs.existsSync(chrome)) {
  console.error('Chrome not found at', chrome)
  process.exit(1)
}

const fileUrl = pathToFileURL(cardHtml).href

const shot = spawnSync(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    `--screenshot=${tmpPng}`,
    '--window-size=1200,630',
    '--default-background-color=00000000',
    '--virtual-time-budget=4000',
    fileUrl,
  ],
  { encoding: 'utf8' },
)

if (shot.status !== 0) {
  console.error(shot.stderr || shot.stdout)
  process.exit(shot.status ?? 1)
}

if (!fs.existsSync(tmpPng)) {
  console.error('Screenshot missing:', tmpPng)
  process.exit(1)
}

const sips = spawnSync(
  'sips',
  ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', tmpPng, '--out', outJpg],
  { encoding: 'utf8' },
)
if (sips.status !== 0) {
  console.error(sips.stderr || sips.stdout)
  process.exit(sips.status ?? 1)
}

fs.unlinkSync(tmpPng)
const st = fs.statSync(outJpg)
console.log(`Wrote ${outJpg} (${st.size} bytes)`)
