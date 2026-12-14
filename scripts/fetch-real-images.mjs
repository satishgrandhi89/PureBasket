// Downloads a real photograph for each of the 36 products from Pexels (free to use, see pexels.com/license).
// Run:  npm run fetch-images -- YOUR_PEXELS_API_KEY
// Get a free key (1 minute): https://www.pexels.com/api/  -> "Get Started" -> copy the key.
// Photos are saved as src/assets/images/products/<name>.jpg. The website automatically
// prefers the .jpg and falls back to the drawn .svg for any product that has no photo.
import { mkdir, writeFile, access } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const key = process.argv.slice(2).find((a) => !a.startsWith('--')) || process.env.PEXELS_API_KEY
const force = process.argv.includes('--force')
if (!key) {
  console.error('Please give your Pexels API key:\n  npm run fetch-images -- YOUR_PEXELS_API_KEY\nGet a free key at https://www.pexels.com/api/')
  process.exit(1)
}

// file name (imageKey) -> search words. Change a search here if a photo does not match, then run with --force.
const SEARCH = {
  milk: 'glass bottle of milk',
  eggs: 'eggs in carton',
  butter: 'block of butter',
  cheese: 'block of cheese',
  paneer: 'paneer cubes indian cottage cheese',
  curd: 'curd yogurt bowl',
  rice: 'basmati rice grains',
  'wheat-flour': 'wheat flour',
  'toor-dal': 'toor dal pigeon peas lentils',
  'moong-dal': 'moong dal green gram',
  chickpeas: 'chickpeas',
  oats: 'rolled oats',
  chips: 'potato chips snack',
  biscuits: 'biscuits cookies plate',
  popcorn: 'popcorn',
  chocolates: 'chocolate bar',
  namkeen: 'indian namkeen snack mix',
  cookies: 'chocolate chip cookies',
  tea: 'tea leaves cup of tea',
  coffee: 'coffee beans',
  'fruit-juice': 'glass of orange juice',
  'soft-drinks': 'cola soft drink glass',
  'coconut-water': 'coconut water',
  'mineral-water': 'bottle of mineral water',
  'sunflower-oil': 'sunflower oil bottle',
  turmeric: 'turmeric powder',
  'chilli-powder': 'red chilli powder',
  cumin: 'cumin seeds',
  salt: 'salt crystals bowl',
  'garam-masala': 'garam masala spices',
  detergent: 'laundry detergent',
  'dishwash-liquid': 'dishwashing liquid bottle',
  'floor-cleaner': 'floor cleaning mop bucket',
  'tissue-paper': 'tissue paper roll',
  soap: 'soap bar',
  'garbage-bags': 'garbage bags trash bags',
}

const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(here, '..', 'src', 'assets', 'images', 'products')
await mkdir(outDir, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const exists = (f) => access(f).then(() => true, () => false)

const credits = []
const missing = []
for (const [name, query] of Object.entries(SEARCH)) {
  const file = path.join(outDir, `${name}.jpg`)
  if (!force && (await exists(file))) { console.log(`skip   ${name} (already downloaded)`); continue }
  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1&orientation=square`
    const res = await fetch(url, { headers: { Authorization: key } })
    if (res.status === 401) throw new Error('Your API key was rejected. Check that you copied it correctly.')
    if (!res.ok) throw new Error(`search failed (${res.status})`)
    const data = await res.json()
    const photo = data.photos && data.photos[0]
    if (!photo) { missing.push(name); console.log(`none   ${name}`); continue }
    const img = await fetch(photo.src.medium) // about 350 px wide, light and fast
    if (!img.ok) throw new Error(`download failed (${img.status})`)
    await writeFile(file, Buffer.from(await img.arrayBuffer()))
    credits.push(`- ${name}: photo by ${photo.photographer} on Pexels - ${photo.url}`)
    console.log(`saved  ${name}  <- ${photo.photographer}`)
  } catch (err) {
    if (/API key/.test(err.message)) { console.error(err.message); process.exit(1) }
    missing.push(name)
    console.log(`error  ${name}: ${err.message}`)
  }
  await sleep(300) // be polite to the Pexels servers
}

if (credits.length) {
  await writeFile(path.join(outDir, 'PHOTO-CREDITS.md'), `# Photo credits\n\nPhotos from Pexels (https://www.pexels.com), used under the Pexels license.\n\n${credits.join('\n')}\n`, { flag: 'a' })
}
console.log(`\nDone. ${credits.length} photos saved, ${missing.length} missing.`)
if (missing.length) console.log('Missing (the drawn image is used instead):', missing.join(', '))
console.log('Restart "npm run dev" if it is running, then refresh the page.')
