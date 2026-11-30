// Gera versões .webp leves das imagens muito pesadas (originais são mantidas).
import sharp from 'sharp'
import { stat } from 'node:fs/promises'
import path from 'node:path'

const dir = 'public/assets'
const heavy = ['LUXO CHASE.png', 'TUBETES.png', 'KIT LOLLI.png', 'kit.png']

for (const file of heavy) {
  const src = path.join(dir, file)
  const out = path.join(dir, file.replace(/\.png$/i, '.webp'))
  await sharp(src).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out)
  const [a, b] = await Promise.all([stat(src), stat(out)])
  console.log(`${file}: ${(a.size / 1024).toFixed(0)}KB -> ${(b.size / 1024).toFixed(0)}KB`)
}
