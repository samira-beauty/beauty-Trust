# Beauty Trust | بیوتی تراست

سایت معرفی محصولات آرایشی و بهداشتی (React + Vite) برای GitHub Pages.

## اجرا روی کامپیوتر
ابتدا [Node.js](https://nodejs.org) (نسخهٔ LTS) را نصب کنید، سپس در پوشهٔ پروژه:

    npm install
    npm run dev

## اولین کار: اطلاعات تماس
فایل `src/data/store.js` را باز کنید و شماره، آیدی تلگرام و اینستاگرام خودتان را بنویسید.

## افزودن محصول
۱. عکس‌ها را در `public/images/products/` بگذارید. بهتر است مربعی، حدود 800×800 و کمتر از 200KB باشند.
نام فایل انگلیسی و بدون فاصله باشد، مثل `serum-c-1.jpg`.

۲. در `src/data/products.js` این بلوک را **قبل از `]` آخر** اضافه کنید:

```js
  {
    id: 'vitamin-c-serum',          // انگلیسی، یکتا، بدون فاصله
    name: 'سرم ویتامین C',
    brand: 'Lumina',
    category: 'skin',               // یکی از id های categories.js
    price: 450000,                  // تومان، بدون ویرگول
    oldPrice: 520000,               // اختیاری؛ برای نمایش تخفیف
    images: ['serum-c-1.jpg', 'serum-c-2.jpg'], // اولی عکس کارت است
    shortDescription: 'روشن‌کنندهٔ پوست',
    description: 'توضیح کامل محصول…',
    features: ['ویژگی اول', 'ویژگی دوم'],
    usage: 'شب‌ها چند قطره روی پوست بزنید.',
    volume: '۳۰ میلی‌لیتر',
    featured: false,                // true = نمایش در «پیشنهاد ویژه» (۴ مورد اول)
    inStock: true,                  // false = ناموجود
  },
```

۳. بررسی کنید: `npm run build` (اشتباه‌ها را با پیام فارسی نشان می‌دهد).

۴. منتشر کنید:

    git add .
    git commit -m "add new product"
    git push

برای حذف محصول، بلوک آن را پاک کنید. برای دستهٔ جدید، یک خط به `src/data/categories.js` اضافه کنید.

## انتشار در GitHub Pages (فقط بار اول)
۱. در github.com حساب بسازید و یک مخزن **Public** جدید و خالی (بدون README) مثلاً با نام `beauty-trust` بسازید.

۲. در مخزن: **Settings → Pages → Build and deployment → Source** را روی **GitHub Actions** بگذارید.

۳. [Git](https://git-scm.com) را نصب کنید و در پوشهٔ پروژه اجرا کنید (USERNAME را عوض کنید):

    git init
    git add .
    git commit -m "first version"
    git branch -M main
    git remote add origin https://github.com/USERNAME/beauty-trust.git
    git push -u origin main

۴. در تب **Actions** صبر کنید تا تیک سبز شود. آدرس سایت:
`https://USERNAME.github.io/beauty-trust/`

از این به بعد هر `git push` سایت را خودکار به‌روز می‌کند.

## نکته‌ها
- محصولات و تصاویر فعلی **نمونه** هستند؛ قبل از انتشار واقعی آن‌ها را عوض کنید.
- پوشه‌های `.github` و `.gitignore` مخفی‌اند؛ حتماً همراه پروژه آپلود شوند. آپلود دستی از سایت GitHub معمولاً آن‌ها را جا می‌اندازد، پس از دستورهای بالا استفاده کنید.
