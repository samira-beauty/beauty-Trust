import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'

import { products } from '../data/products.js'
import { categories, subcategories } from '../data/categories.js'
import { store } from '../data/store.js'

import ProductCard from '../components/ProductCard.jsx'
import { normalize, faNum, discountOf } from '../utils/format.js'

const sorters = {
  default: null,
  cheap: (a, b) => a.price - b.price,
  expensive: (a, b) => b.price - a.price,
  discount: (a, b) => discountOf(b) - discountOf(a),
}

export default function Home() {
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('default')

  const q = normalize(params.get('q') ?? '')
  const cat = params.get('cat') ?? ''
  const sub = params.get('sub') ?? ''

  const category = categories.find((c) => c.id === cat)
  const subcategory = subcategories.find((s) => s.id === sub)

  const categorySubcategories = cat
    ? subcategories.filter((s) => s.category === cat)
    : []

  const isFront = !q && !cat && !sub

  // محدود کردن محصولات منتخب به چهار محصول
  const featured = products
    .filter((p) => p.featured)
    .slice(0, 4)

  const featuredIds = new Set(featured.map((p) => p.id))

  // Filtering and sorting
  const list = useMemo(() => {
    const filtered = products.filter((p) => {
      if (cat && p.category !== cat) return false
      if (sub && p.subcategory !== sub) return false

      const productCategory = categories.find(
        (c) => c.id === p.category
      )?.title

      const productSubcategory = subcategories.find(
        (s) => s.id === p.subcategory
      )?.title

      const text = [
        p.name,
        p.brand,
        p.shortDescription,
        p.description,
        productCategory,
        productSubcategory,
      ]
        .filter(Boolean)
        .join(' ')

      return normalize(text).includes(q)
    })

    if (sorters[sort]) {
      filtered.sort(sorters[sort])
    }

    return filtered
  }, [q, cat, sub, sort])

  // Prevent featured products from appearing twice on homepage
  const catalogProducts = isFront
    ? list.filter((p) => !featuredIds.has(p.id))
    : list

  const hasFilters = Boolean(q || cat || sub)

  function updateSubcategory(value) {
    const next = new URLSearchParams(params)

    if (value) {
      next.set('sub', value)
    } else {
      next.delete('sub')
    }

    setParams(next)
  }

  return (
    <main className="home-page" dir="rtl">

      {/* =========================
          Hero Section
      ========================= */}
      {isFront && (
        <>
          <section className="home-hero">
            <div className="container home-hero__inner">

              <div className="home-hero__content">

                <span className="home-hero__eyebrow">
                  <span>✦</span>
                  دنیای زیبایی و مراقبت
                </span>

                <h1>{store.slogan}</h1>

                <p className="home-hero__description">
                  محصولات آرایشی و بهداشتی موردنظرت را
                  پیدا کن، مشخصاتشان را بررسی کن و برای
                  انتخاب بهتر با ما در ارتباط باش.
                </p>

                <div className="home-hero__actions">

                  <a href="#all" className="home-hero__primary">
                    مشاهده محصولات
                    <span>←</span>
                  </a>

                  <a
                    href={`tel:${store.phone}`}
                    className="home-hero__secondary"
                  >
                    <span>☎</span>
                    مشاوره و تماس
                  </a>

                </div>

                <div className="home-hero__highlights">
                  <span>
                    <b>✓</b>
                    معرفی مشخصات محصولات
                  </span>

                  <span>
                    <b>✓</b>
                    جست‌وجوی محصول و برند
                  </span>
                </div>

              </div>


              {/* Decorative Visual */}
              <div
                className="home-hero__visual"
                aria-hidden="true"
              >
                <div className="home-hero__circle home-hero__circle--one" />
                <div className="home-hero__circle home-hero__circle--two" />

                <div className="home-hero__visual-card">
                  <span className="home-hero__visual-star">✦</span>
                  <span className="home-hero__visual-label">
                    BEAUTY
                  </span>
                  <strong>CARE</strong>
                  <span className="home-hero__visual-caption">
                    YOUR BEAUTY JOURNEY
                  </span>
                </div>

                <span className="home-hero__floating home-hero__floating--one">
                  ✧
                </span>

                <span className="home-hero__floating home-hero__floating--two">
                  ✦
                </span>
              </div>

            </div>
          </section>


          {/* =========================
              Categories
          ========================= */}
          <section className="home-categories container">

            <div className="home-section-heading">
              <div>
                <span className="home-section-eyebrow">
                  EXPLORE CATEGORIES
                </span>
                <h2>دسته‌بندی محصولات</h2>
                <p>دسته موردنظرت را انتخاب کن.</p>
              </div>

              <Link to="/" className="home-text-link">
                همه محصولات
                <span>←</span>
              </Link>
            </div>


            <div className="home-category-grid">

              {categories.map((c) => {
                const count = products.filter(
                  (p) => p.category === c.id
                ).length

                return (
                  <Link
                    key={c.id}
                    to={`/?cat=${encodeURIComponent(c.id)}`}
                    className="home-category-card"
                  >

                    <span className="home-category-card__icon">
                      {c.icon}
                    </span>

                    <span className="home-category-card__info">
                      <strong>{c.title}</strong>
                      <small>
                        {faNum(count)} محصول
                      </small>
                    </span>

                    <span className="home-category-card__arrow">
                      ←
                    </span>

                  </Link>
                )
              })}

            </div>

          </section>


          {/* =========================
              Store Benefits
          ========================= */}
          <section className="home-benefits container">

            <div className="home-benefit">
              <span className="home-benefit__icon">⌕</span>
              <div>
                <strong>جست‌وجوی آسان</strong>
                <small>بر اساس نام و برند محصول</small>
              </div>
            </div>

            <div className="home-benefit">
              <span className="home-benefit__icon">✧</span>
              <div>
                <strong>مشخصات محصولات</strong>
                <small>بررسی اطلاعات و ویژگی‌ها</small>
              </div>
            </div>

            <div className="home-benefit">
              <span className="home-benefit__icon">▦</span>
              <div>
                <strong>دسته‌بندی منظم</strong>
                <small>دسترسی سریع به محصولات</small>
              </div>
            </div>

            <div className="home-benefit">
              <span className="home-benefit__icon">♡</span>
              <div>
                <strong>ارتباط مستقیم</strong>
                <small>مشاوره و ثبت درخواست سفارش</small>
              </div>
            </div>

          </section>


          {/* =========================
              Featured Products
          ========================= */}
          {featured.length > 0 && (
            <section className="home-featured container">

              <div className="home-section-heading">

                <div>
                  <span className="home-section-eyebrow">
                    SELECTED FOR YOU
                  </span>

                  <h2>پیشنهاد ویژه</h2>

                  <p>
                    محصولات منتخب فروشگاه را مشاهده کن.
                  </p>
                </div>

                <span className="home-featured__badge">
                  ✦ منتخب فروشگاه
                </span>

              </div>


              <div className="home-product-grid">
                {featured.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

            </section>
          )}

        </>
      )}


      {/* =========================
          Product Catalog
      ========================= */}
      <section
        id="all"
        className="home-catalog container"
      >

        {/* Catalog Heading */}
        <div className="home-catalog__heading">

          <div className="home-section-heading__title">

            <span className="home-section-eyebrow">
              OUR COLLECTION
            </span>

            <h2>
              {category
                ? category.title
                : q
                  ? 'نتایج جست‌وجو'
                  : isFront && featured.length > 0
                    ? 'سایر محصولات'
                    : 'همه محصولات'}

              {subcategory && (
                <small> / {subcategory.title}</small>
              )}
            </h2>

            <p>
              {hasFilters
                ? 'محصولات متناسب با فیلتر انتخابی شما'
                : 'محصولات را بررسی و گزینه موردنظرت را انتخاب کن.'}
            </p>

          </div>

          <span className="home-catalog__count">
            {faNum(catalogProducts.length)} محصول
          </span>

        </div>


        {/* Active Filters */}
        {hasFilters && (
          <div className="home-active-filters">

            <span className="home-active-filters__label">
              فیلترهای فعال:
            </span>

            {category && (
              <span className="home-filter-chip">
                {category.title}
              </span>
            )}

            {subcategory && (
              <span className="home-filter-chip">
                {subcategory.title}
              </span>
            )}

            {q && (
              <span className="home-filter-chip">
                جست‌وجو: {params.get('q')}
              </span>
            )}

            <Link to="/" className="home-clear-filters">
              حذف همه فیلترها
              <span>×</span>
            </Link>

          </div>
        )}


        {/* Toolbar */}
        <div className="home-toolbar">

          {categorySubcategories.length > 0 && (
            <label className="home-select-wrapper">
              <span>زیردسته:</span>

              <select
                value={sub}
                onChange={(e) => updateSubcategory(e.target.value)}
                aria-label="انتخاب زیردسته"
              >
                <option value="">همه زیردسته‌ها</option>

                {categorySubcategories.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}

              </select>
            </label>
          )}


          <label className="home-select-wrapper home-sort">
            <span>مرتب‌سازی:</span>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="مرتب‌سازی محصولات"
            >
              <option value="default">پیش‌فرض</option>
              <option value="cheap">ارزان‌ترین</option>
              <option value="expensive">گران‌ترین</option>
              <option value="discount">بیشترین تخفیف</option>
            </select>
          </label>

        </div>


        {/* Products */}
        {catalogProducts.length > 0 ? (

          <div className="home-product-grid">
            {catalogProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

        ) : (

          <div className="home-empty">

            <div className="home-empty__icon">
              {isFront && featured.length > 0 ? '✦' : '⌕'}
            </div>

            <h3>
              {isFront && featured.length > 0
                ? 'همه محصولات در بخش پیشنهاد ویژه نمایش داده شده‌اند.'
                : 'محصولی پیدا نشد.'}
            </h3>

            <p>
              {isFront && featured.length > 0
                ? 'برای مشاهده محصولات منتخب به بخش بالای صفحه مراجعه کن.'
                : 'عبارت جست‌وجو یا فیلترهای انتخابی را تغییر بده.'}
            </p>

            {hasFilters && (
              <Link to="/" className="home-empty__button">
                مشاهده همه محصولات
              </Link>
            )}

          </div>

        )}

      </section>

    </main>
  )
}
