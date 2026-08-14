import React from 'react'
import s from './Nav.module.scss'
import Link from 'next/link'

const Nav = () => {
  return (
    <>
    <nav className={s.nav}>
      <div className={s.wrap}>
        <div className={s.logo}>
          <img src="https://astro-agency-two.vercel.app/img/logo-white.svg" alt="" />
        </div>
        <div className={s.links}>
          <Link href={'/'}>Services</Link>
          <Link href={'/'}>Work</Link>
          <Link href={'/'}>Process</Link>
          <Link href={'/'}>Pricing</Link>
          <Link href={'/'}>FAQ</Link>
          <Link href={'/'}>Contact</Link>
        </div>
        <div className={s.btns}>
          <button>EN</button>
          <button>Get a quote</button>
        </div>
      </div>
    </nav>
    </>
  )
}

export default Nav
