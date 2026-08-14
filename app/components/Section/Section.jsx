import React from 'react'
import s from './Section.module.scss'

const Section = () => {
  return (
    <section className={s.section}>

      <div className={s.container}>
        <p className={s.top}>FEATURES</p>
        <h2>Why ASTRO websites convert</h2>
        <span>Conversion focus, speed, and premium feel — done end-to-end.</span>

        <div className={s.grid}>
          <div className={s.card}>
            <h3>Conversion-ready structure</h3>
            <p>Offer, sections, and CTAs that move users forward.</p>
          </div>

          <div className={s.card}>
            <h3>Premium UI/UX</h3>
            <p>Clean minimalism, typography, and details.</p>
          </div>

          <div className={s.card}>
            <h3>Speed & SEO baseline</h3>
            <p>Fast load and baseline optimization.</p>
          </div>

          <div className={s.card}>
            <h3>Mobile-first responsive</h3>
            <p>Perfect on phones and tablets.</p>
          </div>

          <div className={s.card}>
            <h3>Analytics & events</h3>
            <p>GA/Pixel, goals, and click tracking.</p>
          </div>

          <div className={s.card}>
            <h3>Turnkey + support</h3>
            <p>Launch and 30-day support.</p>
          </div>
        </div>

        <div className={s.process}>
          <p className={s.top}>PROCESS</p>
          <h2>How it works</h2>
          <span>A transparent process — you always know what’s happening.</span>

          <div className={s.grid1}>
            <div className={s.card}>
              <b>01</b>
              <h3>Brief & goals</h3>
              <p>Clarify the task, audience, and success criteria.</p>
            </div>

            <div className={s.card}>
              <b>02</b>
              <h3>Design & structure</h3>
              <p>Prototype + premium UI for your brand.</p>
            </div>

            <div className={s.card}>
              <b>03</b>
              <h3>Build & test</h3>
              <p>Responsive, fast, integrations, QA.</p>
            </div>

            <div className={s.card}>
              <b>04</b>
              <h3>Launch</h3>
              <p>Release, analytics, and support.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Section
