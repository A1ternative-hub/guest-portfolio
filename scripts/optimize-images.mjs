// One-off image pipeline: turns the original PNG/JPEG assets copied from
// github.com/addictedcaf/ColorCC and the profile README into fast WebP files.
// Re-run with: npm run optimize:images
import sharp from 'sharp'
import { readdir, stat, unlink } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve('public/assets')

const jobs = [
  { input: 'colorcc/banner.png', output: 'colorcc/banner.webp', width: 1920, quality: 84 },
  { input: 'colorcc/logo.png', output: 'colorcc/logo.webp', width: 280, quality: 88 },
  { input: 'colorcc/panel.png', output: 'colorcc/panel.webp', width: 738, quality: 86 },
  { input: 'colorcc/player.png', output: 'colorcc/player.webp', width: 738, quality: 86 },
  { input: 'colorcc/editor.png', output: 'colorcc/editor.webp', width: 738, quality: 86 },
  { input: 'profile/guest-avatar.jpeg', output: 'profile/guest-avatar.webp', width: 400, quality: 88 },
  { input: 'profile/colored-modules.jpg', output: 'profile/colored-modules.webp', width: 320, quality: 88 },
]

for (const job of jobs) {
  const input = path.join(root, job.input)
  const output = path.join(root, job.output)
  try {
    await stat(input)
  } catch {
    console.log(`skip (missing source): ${job.input}`)
    continue
  }
  await sharp(input)
    .resize({ width: job.width, withoutEnlargement: true })
    .webp({ quality: job.quality, effort: 6 })
    .toFile(output)
  const [a, b] = await Promise.all([stat(input), stat(output)])
  console.log(`${job.output}: ${Math.round(a.size / 1024)}KB → ${Math.round(b.size / 1024)}KB`)
}

// Social sharing card (1200×675 JPEG)
const banner = path.join(root, 'colorcc/banner.png')
try {
  await stat(banner)
  const og = path.join(root, 'og-image.jpg')
  await sharp(banner).resize(1200, 675, { fit: 'cover' }).jpeg({ quality: 84, mozjpeg: true }).toFile(og)
  console.log(`og-image.jpg: ${Math.round((await stat(og)).size / 1024)}KB`)
} catch {
  console.log('skip og-image (missing banner)')
}
