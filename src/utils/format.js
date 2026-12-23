export const toman = (n) => `${n.toLocaleString('fa-IR')} تومان`
export const faNum = (n) => n.toLocaleString('fa-IR')
export const discountOf = (p) =>
  p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0

// یکسان‌سازی متن فارسی برای جست‌وجو (ی/ک عربی، نیم‌فاصله، ارقام)
export const normalize = (s = '') =>
  s.toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[آأإ]/g, 'ا')
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[\u200c\s]+/g, '')

export const imageUrl = (file) =>
  !file ? './images/no-image.svg'
    : file.startsWith('http') ? file
    : `./images/products/${file}`
