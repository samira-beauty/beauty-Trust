import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

import { products } from '../data/products.js'
import { categories, subcategories } from '../data/categories.js'
import { store } from '../data/store.js'

import ContactButtons from '../components/ContactButtons.jsx'
import ProductCard from '../components/ProductCard.jsx'

import {
  toman,
  faNum,
  discountOf,
  imageUrl
} from '../utils/format.js'

export default function ProductPage() {
  const { id } = useParams()

  // Route params are strings; product IDs may be numbers.
  const product = products.find(
    (p) => String(p.id) === String(id)
  )

  const [index, setIndex] = useState(0)

  const soldOut = product?.inStock === false

  const images = product?.images?.filter(Boolean) ?? []
  const activeImage = images[index] ?? images[0]

  const category = categories.find(
    (c) => c.id === product?.category
  )

  const subcategory = subcategories.find(
    (s) => s.id === product?.subcategory
  )

  const off = product ? discountOf(product) : 0

  // Update browser tab title
  useEffect(() => {
    setIndex(0)

    document.title = product
      ? `${product.name} | ${store.nameFa}`
      : store.nameFa

    return () => {
      document.title = `${store.nameEn} | ${store.nameFa}`
    }
  }, [product])


  // Related products: prioritize same subcategory,
  // then fill remaining slots from the same category.
  let related = []

  if (product) {
    if (product.subcategory) {
      related = products.filter(
        (p) =>
          String(p.id) !== String(product.id) &&
          p.subcategory === product.subcategory
      )
    }

    if (related.length < 4) {
      const additional = products.filter(
        (p) =>
          String(p.id) !== String(product.id) &&
          p.category === product.category &&
          !related.some((r) => String(r.id) === String(p.id))
      )

      related = [...related, ...additional]
    }
  }

  related = related.slice(0, 4)


  // Product not found
  if (!product) {
    return (
      <main className="product-page container" dir="rtl">

        <div className="product-page__not-found">

          <div className="product-page__not-found-icon">
            !
          </div>

          <h1>محصول موردنظر پیدا نشد</h1>

          <p>
            ممکن است این محصول حذف شده باشد یا آدرس آن تغییر کرده باشد.
          </p>

          <Link
            to="/"
            className="product-page__back-button"
          >
            بازگشت به فروشگاه
            <span>←</span>
          </Link>

        </div>

      </main>
    )
  }


  return (
    <main className="product-page container" dir="rtl">

      {/* =================================
          Breadcrumb
      ================================= */}
      <nav
        className="product-page__breadcrumb"
        aria-label="مسیر صفحه"
      >

        <Link to="/">
          خانه
        </Link>

        <span className="breadcrumb-separator">/</span>

        {category && (
          <>
            <Link to={`/?cat=${encodeURIComponent(product.category)}`}>
              {category.title}
            </Link>

            <span className="breadcrumb-separator">/</span>
          </>
        )}

        {subcategory && (
          <>
            <span>{subcategory.title}</span>
            <span className="breadcrumb-separator">/</span>
          </>
        )}

        <span className="breadcrumb-current">
          {product.name}
        </span>

      </nav>


      {/* =================================
          Product Overview
      ================================= */}
      <article className="product-page__overview">


        {/* Product Gallery */}
        <section
          className="product-page__gallery"
          aria-label="تصاویر محصول"
        >

          <div className="product-page__image-stage">

            {activeImage ? (
              <img
                className="product-page__main-image"
                src={imageUrl(activeImage)}
                alt={product.name}
                fetchPriority="high"
              />
            ) : (
              <div className="product-page__image-placeholder">
                <span>✧</span>
                <p>تصویری برای این محصول ثبت نشده است.</p>
              </div>
            )}


            {/* Image Badges */}
            {off > 0 && !soldOut && (
              <span className="product-page__discount">
                {faNum(off)}٪ تخفیف
              </span>
            )}

            <span
              className={`product-page__image-status ${
                soldOut ? 'is-out' : 'is-available'
              }`}
            >
              <span className="status-dot" />
              {soldOut ? 'ناموجود' : 'موجود'}
            </span>

          </div>


          {/* Thumbnails */}
          {images.length > 1 && (
            <div
              className="product-page__thumbnails"
              aria-label="انتخاب تصویر محصول"
            >

              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  className={`product-page__thumbnail ${
                    i === index ? 'active' : ''
                  }`}
                  onClick={() => setIndex(i)}
                  aria-label={`نمایش تصویر ${faNum(i + 1)}`}
                  aria-pressed={i === index}
                >

                  <img
                    src={imageUrl(img)}
                    alt=""
                    loading="lazy"
                  />

                </button>
              ))}

            </div>
          )}

        </section>


        {/* Product Information */}
        <section className="product-page__info">

          {/* Brand */}
          <div className="product-page__brand-row">

            <span className="product-page__brand">
              {product.brand}
            </span>

            {category && (
              <Link
                to={`/?cat=${encodeURIComponent(product.category)}`}
                className="product-page__category-chip"
              >
                {category.title}
              </Link>
            )}

          </div>


          {/* Title */}
          <h1 className="product-page__title">
            {product.name}
          </h1>


          {/* Short Description */}
          {product.shortDescription && (
            <p className="product-page__lead">
              {product.shortDescription}
            </p>
          )}


          {/* Product Quick Information */}
          <div className="product-page__quick-info">

            {subcategory && (
              <div>
                <span>دسته‌بندی</span>
                <strong>{subcategory.title}</strong>
              </div>
            )}

            {product.volume && (
              <div>
                <span>حجم / وزن</span>
                <strong>{product.volume}</strong>
              </div>
            )}

            {product.brand && (
              <div>
                <span>برند</span>
                <strong>{product.brand}</strong>
              </div>
            )}

          </div>


          {/* Purchase Panel */}
          <div className="product-page__purchase">

            {/* Price */}
            {!soldOut && (
              <div className="product-page__price-area">

                <span className="product-page__price-label">
                  قیمت محصول
                </span>

                <div className="product-page__price-row">

                  <strong className="product-page__current-price">
                    {toman(product.price)}
                  </strong>

                  {off > 0 && product.oldPrice && (
                    <span className="product-page__old-price">
                      {toman(product.oldPrice)}
                    </span>
                  )}

                </div>

                {off > 0 && (
                  <span className="product-page__saving">
                    شما با خرید این محصول {faNum(off)}٪ تخفیف می‌گیرید.
                  </span>
                )}

              </div>
            )}


            {/* Stock */}
            <div
              className={`product-page__stock ${
                soldOut ? 'is-out' : 'is-available'
              }`}
            >

              <span className="status-dot" />

              <span>
                {soldOut
                  ? 'این محصول در حال حاضر موجود نیست.'
                  : 'این محصول در فروشگاه موجود است.'}
              </span>

            </div>


            {/* Contact */}
            <div className="product-page__contact">

              <div className="product-page__contact-heading">

                <h2>
                  {soldOut
                    ? 'استعلام موجودی محصول'
                    : 'ثبت سفارش و دریافت مشاوره'}
                </h2>

                <p>
                  {soldOut
                    ? 'برای اطلاع از زمان موجود شدن محصول با ما در ارتباط باشید.'
                    : 'برای سفارش یا دریافت اطلاعات بیشتر یکی از راه‌های زیر را انتخاب کنید.'}
                </p>

              </div>

              <ContactButtons product={product} />

            </div>

          </div>

        </section>

      </article>


      {/* =================================
          Product Details
      ================================= */}
      <section
        className="product-page__details"
        aria-labelledby="product-details-title"
      >

        <div className="product-page__section-heading">

          <div>
            <span className="product-page__section-eyebrow">
              PRODUCT INFORMATION
            </span>

            <h2 id="product-details-title">
              درباره این محصول
            </h2>
          </div>

        </div>


        <div className="product-page__details-content">

          {/* Description */}
          {(product.description || product.shortDescription) && (
            <div className="product-page__description-card">

              <div className="product-page__detail-icon">
                ✧
              </div>

              <h3>توضیحات محصول</h3>

              <p>
                {product.description || product.shortDescription}
              </p>

            </div>
          )}


          {/* Features */}
          {product.features?.length > 0 && (
            <div className="product-page__features-card">

              <div className="product-page__detail-icon">
                ✓
              </div>

              <h3>ویژگی‌های محصول</h3>

              <ul className="product-page__features-list">

                {product.features.map((feature, i) => (
                  <li key={`${feature}-${i}`}>
                    <span>✓</span>
                    {feature}
                  </li>
                ))}

              </ul>

            </div>
          )}


          {/* Usage */}
          {product.usage && (
            <div className="product-page__extra-card">

              <div className="product-page__detail-icon">
                ◷
              </div>

              <div>
                <h3>روش مصرف</h3>
                <p>{product.usage}</p>
              </div>

            </div>
          )}


          {/* Volume */}
          {product.volume && (
            <div className="product-page__extra-card">

              <div className="product-page__detail-icon">
                ◈
              </div>

              <div>
                <h3>حجم / وزن</h3>
                <p>{product.volume}</p>
              </div>

            </div>
          )}

        </div>

      </section>


      {/* =================================
          Related Products
      ================================= */}
      {related.length > 0 && (
        <section className="product-page__related">

          <div className="product-page__section-heading">

            <div>
              <span className="product-page__section-eyebrow">
                YOU MAY ALSO LIKE
              </span>

              <h2>محصولات مشابه</h2>

              <p>
                محصولات دیگری که ممکن است برایت جالب باشند.
              </p>
            </div>

            <Link
              to={`/?cat=${encodeURIComponent(product.category)}`}
              className="product-page__view-all"
            >
              مشاهده همه
              <span>←</span>
            </Link>

          </div>


          <div className="product-page__related-grid">

            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
              />
            ))}

          </div>

        </section>
      )}

    </main>
  )
}
