import React from 'react'
import s from './Sections.module.scss'

const plans = [
  {
    tag: 'STARTER',
    title: 'Landing',
    price: 'from $100',
    desc: 'Fast launch and inbound leads',
    features: [
      'Conversion-ready structure',
      'Premium UI (hero + sections)',
      'Responsive + basic SEO',
      'Form + Telegram',
      'Launch + 30 days support',
    ],
    recommended: false,
  },
  {
    tag: 'PRO',
    title: 'Corporate',
    price: 'from $400',
    desc: 'Trust and strong brand presence',
    features: [
      'Design 5-8 blocks / pages',
      'UI/UX + prototype',
      'Responsive + speed',
      'Analytics (GA/Pixel)',
      'Launch + 60 days support',
    ],
    recommended: true,
  },
  {
    tag: 'BUSINESS',
    title: 'E-commerce',
    price: 'from $900',
    desc: 'Catalog, cart, online sales',
    features: [
      'Catalog + product card',
      'Cart + checkout',
      'Payments/integrations (as needed)',
      'Admin/content management',
      'Launch + 90 days support',
    ],
    recommended: false,
  },
]

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path
      d="M13.5 4.5L6 12L2.5 8.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const Sections = () => {
  return (
    <section className={s.pricing}>
      <div className={s.header}>
        <span className={s.eyebrow}>PRICING</span>
        <h2 className={s.title}>Pricing &amp; packages</h2>
        <p className={s.subtitle}>
          Pick a package — we deliver end-to-end. Final quote after a short brief.
        </p>
      </div>

      <div className={s.grid}>
        {plans.map((plan) => (
          <div
            key={plan.title}
            className={`${s.card} ${plan.recommended ? s.cardRecommended : ''}`}
          >
            <div className={s.cardTop}>
              <span className={s.tag}>{plan.tag}</span>
              {plan.recommended ? (
                <span className={s.badge}>RECOMMENDED</span>
              ) : (
                <span className={s.price}>{plan.price}</span>
              )}
            </div>

            <h3 className={s.cardTitle}>{plan.title}</h3>

            {plan.recommended && <span className={s.priceInline}>{plan.price}</span>}

            <p className={s.cardDesc}>{plan.desc}</p>

            <ul className={s.features}>
              {plan.features.map((f) => (
                <li key={f}>
                  <span className={s.checkIcon}>
                    <CheckIcon />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`${s.cta} ${plan.recommended ? s.ctaPrimary : ''}`}
            >
              Get a quote
            </button>
          </div>
        ))}
      </div>

      <p className={s.footnote}>
        *Final price depends on scope and integrations. After the brief we provide an exact quote.
      </p>
    </section>
  )
}

export default Sections
