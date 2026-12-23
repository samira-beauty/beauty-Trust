// برای دستهٔ جدید فقط یک خط اضافه کنید (id باید انگلیسی و یکتا باشد)
export const categories = [
  { id: 'skin', title: 'مراقبت پوست', icon: '🧴' },
  { id: 'makeup', title: 'آرایشی', icon: '💄' },
  { id: 'hair', title: 'مراقبت مو', icon: '💇' },
  { id: 'body', title: 'بهداشت بدن', icon: '🛁' },
  { id: 'perfume', title: 'عطر و اسپری', icon: '🌸' },
]

// زیردسته‌ها (subcategories) - برای هر دسته اصلی می‌توانید زیردسته اضافه کنید
export const subcategories = [
  { id: 'specialty-cream', category: 'skin', title: 'کرم تخصصی' },
  { id: 'specialty-shampoo', category: 'hair', title: 'شامپو سر تخصصی' },
  { id: 'eyebrow', category: 'makeup', title: 'ابرو' },
  { id: 'mascara', category: 'makeup', title: 'ریمل' },
  { id: 'concealer', category: 'makeup', title: 'کانسیلر' },
  { id: 'eyeliner', category: 'makeup', title: 'خط چشم' },
  { id: 'liquid-lipstick', category: 'makeup', title: 'رژ لب مایع' },
  { id: 'bb-cream', category: 'makeup', title: 'BB کرم' },
  { id: 'cc-cream', category: 'makeup', title: 'CC کرم' },
  { id: 'dd-cream', category: 'makeup', title: 'DD کرم' },
]
