import { Link } from 'react-router-dom'
import {
  toman,
  faNum,
  discountOf,
  imageUrl
} from '../utils/format.js'

export default function ProductCard({ product }) {
  const off = discountOf(product)
  const soldOut = product.inStock === false

  // Display rating only when real product data exists
  const rating = Number(product.rating)

  const hasRating =
    product.rating !== undefined &&
    product.rating !== null &&
    Number.isFinite(rating) &&
    rating >= 0 &&
    rating <= 5

  const reviewCount = Number(product.reviewCount)

  const hasReviewCount =
    product.reviewCount !== undefined &&
    Number.isFinite(reviewCount) &&
    reviewCount >= 0

  const stars = hasRating ? Math.round(rating) : 0

  return (
    <Link
      to={`/product/${product.id}`}
      className={`product-card${soldOut ? ' is-sold-out' : ''}`}
      aria-label={`مشاهده جزئیات ${product.name}`}
      dir="rtl"
    >

      {/* Product Image */}
      <div className="product-card__image">

        <img
          src={imageUrl(product.images?.[0])}
          alt={product.name}
          loading="lazy"
          decoding="async"
        />

        {/* Badges */}
        {off > 0 && !soldOut && (
          <span className="product-card__discount">
            {faNum(off)}٪ تخفیف
          </span>
        )}

        {soldOut && (
          <span className="product-card__sold-badge">
            ناموجود
          </span>
        )}

      </div>


      {/* Product Information */}
      <div className="product-card__body">

        {/* Brand & Rating */}
        <div className="product-card__meta">

          <span className="product-card__brand">
            {product.brand}
          </span>

          {hasRating && (
            <div
              className="product-card__rating"
              aria-label={`امتیاز ${rating} از ۵`}
            >
              <span className="product-card__stars" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i}>
                    {i < stars ? '★' : '☆'}
                  </span>
                ))}
              </span>

              <span className="product-card__rating-value">
                {faNum(rating.toFixed(1))}
              </span>

              {hasReviewCount && (
                <span className="product-card__review-count">
                  ({faNum(reviewCount)})
                </span>
              )}
            </div>
          )}

        </div>


        {/* Title */}
        <h3 className="product-card__title">
          {product.name}
        </h3>


        {/* Description */}
        {product.shortDescription && (
          <p className="product-card__description">
            {product.shortDescription}
          </p>
        )}


        {/* Price & Action */}
        <div className="product-card__footer">

          <div className="product-card__price">

            {soldOut ? (
              <span className="product-card__unavailable">
                فعلاً موجود نیست
              </span>
            ) : (
              <>
                {off > 0 && product.oldPrice && (
                  <del className="product-card__old-price">
                    {toman(product.oldPrice)}
                  </del>
                )}

                <strong className="product-card__current-price">
                  {toman(product.price)}
                </strong>
              </>
            )}

          </div>

          <span className="product-card__action">
            جزئیات
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </span>

        </div>

      </div>

    </Link>
  )
}
