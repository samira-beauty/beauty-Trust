import {
  Link,
  useNavigate,
  useSearchParams,
  useLocation
} from 'react-router-dom'

import { store } from '../data/store.js'
import { categories } from '../data/categories.js'

export default function Header() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const onHome = pathname === '/'

  const query = onHome ? params.get('q') ?? '' : ''
  const active = onHome ? params.get('cat') ?? '' : null

  function search(value) {
    const next = new URLSearchParams(onHome ? params : undefined)

    if (value) {
      next.set('q', value)
    } else {
      next.delete('q')
    }

    if (onHome) {
      setParams(next, { replace: true })
    } else {
      const searchString = next.toString()
      navigate(`/${searchString ? `?${searchString}` : ''}`)
    }
  }

  return (
    <header className="site-header" dir="rtl">

      {/* Main Header */}
      <div className="site-header__top">
        <div className="container site-header__top-inner">

          {/* Brand */}
          <Link to="/" className="site-header__brand">

            <span className="site-header__logo-mark">
              BT
            </span>

            <span className="site-header__brand-info">
              <strong>{store.nameFa}</strong>
              <small>{store.nameEn}</small>
            </span>

          </Link>


          {/* Search */}
          <form
            className="site-header__search"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >

            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              type="search"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="نام محصول یا برند موردنظرت را جست‌وجو کن..."
              aria-label="جست‌وجوی محصولات"
            />

            {query && (
              <button
                type="button"
                className="site-header__clear"
                onClick={() => search('')}
                aria-label="پاک کردن جست‌وجو"
              >
                ×
              </button>
            )}

          </form>


          {/* Call Button */}
          <a
            href={`tel:${store.phone}`}
            className="site-header__call"
          >

            <span className="site-header__call-icon">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.76 2.03z" />
              </svg>
            </span>

            <span>
              <strong>تماس با ما</strong>
              <small>مشاوره و راهنمایی</small>
            </span>

          </a>

        </div>
      </div>


      {/* Navigation */}
      <div className="site-header__nav-wrapper">
        <nav
          className="container site-header__nav"
          aria-label="دسته‌بندی محصولات"
        >

          <Link
            to="/"
            className={`site-header__nav-link ${
              active === '' ? 'active' : ''
            }`}
            aria-current={active === '' ? 'page' : undefined}
          >
            <span className="site-header__all-icon">✦</span>
            همه محصولات
          </Link>

          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/?cat=${encodeURIComponent(c.id)}`}
              className={`site-header__nav-link ${
                active === c.id ? 'active' : ''
              }`}
              aria-current={active === c.id ? 'page' : undefined}
            >
              {c.title}
            </Link>
          ))}

        </nav>
      </div>

    </header>
  )
}
