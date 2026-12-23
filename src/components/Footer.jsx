import { store } from '../data/store.js'
import ContactButtons from './ContactButtons.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer" dir="rtl">
      <div className="container">

        <div className="site-footer__main">

          {/* Brand Section */}
          <section className="site-footer__brand">
            <span className="site-footer__eyebrow">
              زیبایی و مراقبت، با انتخاب آگاهانه
            </span>

            <h2 className="site-footer__title">
              {store.nameFa}
            </h2>

            <p className="site-footer__slogan">
              {store.slogan}
            </p>

            <p className="site-footer__description">
              ارائه‌دهنده محصولات آرایشی و بهداشتی اصل
              با تضمین کیفیت و قیمت مناسب.
              همراه شما برای انتخابی بهتر در مسیر زیبایی و مراقبت.
            </p>

            <div className="site-footer__features">
              <span>
                <span className="feature-icon">✦</span>
                محصولات آرایشی و بهداشتی
              </span>

              <span>
                <span className="feature-icon">✦</span>
                مشاوره پیش از خرید
              </span>
            </div>
          </section>


          {/* Contact Section */}
          <section className="site-footer__contact">

            <div className="site-footer__contact-header">
              <span className="site-footer__eyebrow">
                ارتباط مستقیم
              </span>

              <h3>در ارتباط باشیم</h3>

              <p>
                برای دریافت مشاوره یا اطلاع از محصولات،
                از راه‌های ارتباطی زیر با ما در تماس باشید.
              </p>
            </div>

            <ContactButtons />

          </section>

        </div>


        {/* Footer Bottom */}
        <div className="site-footer__bottom">

          <p>
            © {year} {store.nameFa}.
            تمامی حقوق محفوظ است.
          </p>

          <nav
            className="site-footer__legal"
            aria-label="لینک‌های حقوقی"
          >
            <a href="/privacy">
              حریم خصوصی
            </a>

            <span className="legal-divider">/</span>

            <a href="/terms">
              قوانین و مقررات
            </a>
          </nav>

        </div>

      </div>
    </footer>
  )
}
