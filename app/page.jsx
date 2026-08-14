import React from 'react'
import s from './styles/Home.module.scss'

const Home = () => {
  return (
    <>
    <br /><br /><br /><br /> <br />
    <header  className={s.header}>
      <div className={s.texts}>
        <img src="https://astro-agency-two.vercel.app/img/logo-white.svg" alt="" />
        <h3>More leads and sales: <br />
launch from 7 days with ROI analytics.</h3>
<div className={s.btn}>
  <button>Get a quote</button>
  <button>View work</button>
</div>
<div className={s.text}>
  <h6>Reply within 30 minutes • no spam • free brief</h6>
  <p>Trusted by product teams and growth-led brands</p>
</div>
      </div>
    </header>
    </>
  )
}

export default Home
