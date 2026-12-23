// قبل از بیلد، اشتباه‌های رایج در فهرست محصولات را پیدا می‌کند
import { existsSync } from 'node:fs'
import { products } from '../src/data/products.js'
import { categories } from '../src/data/categories.js'

const errors = []
const ids = new Set()
for (const p of products) {
  const label = p.id || p.name || '(بدون نام)'
  if (!/^[a-z0-9-]+$/.test(p.id ?? '')) errors.push(`${label}: id باید فقط حروف کوچک انگلیسی، عدد و خط تیره باشد`)
  if (ids.has(p.id)) errors.push(`${label}: id تکراری است`)
  ids.add(p.id)
  if (!p.name) errors.push(`${label}: name ندارد`)
  if (typeof p.price !== 'number') errors.push(`${label}: price باید عدد بدون ویرگول و گیومه باشد`)
  if (!categories.some((c) => c.id === p.category)) errors.push(`${label}: دستهٔ «${p.category}» در categories.js نیست`)
  for (const img of p.images ?? []) {
    if (!img.startsWith('http') && !existsSync(`public/images/products/${img}`))
      errors.push(`${label}: عکس «${img}» در public/images/products پیدا نشد (بزرگی و کوچکی حروف مهم است)`)
  }
}
if (errors.length) {
  console.error('خطا در محصولات:\n- ' + errors.join('\n- '))
  process.exit(1)
}
console.log(`${products.length} محصول بررسی شد.`)
