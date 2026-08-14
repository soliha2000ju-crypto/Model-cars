'use client'
import React, { useState } from 'react'
import s from './Contact.module.scss'

const Contact = () => {
  const [form, setForm] = useState({ name: '', contact: '', projectType: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(form)
  }

  return (
    <section className={s.contact}>
      <div className={s.wrapper}>
        <div className={s.left}>
          <h2 className={s.title}>Ready for a website that brings leads?</h2>
          <p className={s.subtitle}>
            Leave your details – we&apos;ll clarify the scope and send a quote + plan.
          </p>

          <form className={s.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              className={s.input}
            />

            <input
              type="text"
              name="contact"
              placeholder="Telegram / Email"
              value={form.contact}
              onChange={handleChange}
              className={s.input}
            />

            <div className={s.selectWrap}>
              <select
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
                className={s.select}
              >
                <option value="" disabled>
                  Choose project type
                </option>
                <option value="landing">Landing</option>
                <option value="corporate">Corporate</option>
                <option value="ecommerce">E-commerce</option>
              </select>
              <svg
                className={s.selectIcon}
                width="14"
                height="8"
                viewBox="0 0 14 8"
                fill="none"
              >
                <path
                  d="M1 1L7 7L13 1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <button type="submit" className={s.cta}>
              Get a quote
            </button>
          </form>

          <p className={s.footnote}>Fast reply. No spam. Telegram/Email welcome.</p>
        </div>

        <div className={s.right}>
          <div className={s.ring} />
        </div>
      </div>
    </section>
  )
}

export default Contact
