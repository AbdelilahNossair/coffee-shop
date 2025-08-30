import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const logoUrl = new URL('../../../assets/images/logo.png', import.meta.url).href

export default function Header() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)
  const lastY = useRef(0)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    document.body.classList.toggle('nav-active', open)
    return () => document.body.classList.remove('nav-active')
  }, [open])

  useEffect(() => {
    const onScroll = () => {
      const header = headerRef.current
      if (!header) return
      if (window.scrollY >= 50) {
        header.classList.add('active')
        if (window.scrollY > lastY.current) header.classList.add('hide')
        else header.classList.remove('hide')
      } else {
        header.classList.remove('active')
        header.classList.remove('hide')
      }
      lastY.current = window.scrollY
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header${open ? ' nav-active' : ''}`} data-header ref={headerRef}>
      <div className="container">
        <Link to="/" className="logo"><img src={logoUrl} width="300" height="150" alt="Dar Yemma - Home" /></Link>

        <nav className={`navbar${open ? ' active' : ''}`} data-navbar>
          <button className="close-btn" aria-label="close menu" onClick={() => setOpen(false)}>
            <ion-icon name="close-outline" aria-hidden="true"></ion-icon>
          </button>

          <Link to="/" className="logo"><img src={logoUrl} width="160" height="50" alt="Dar Yemma - Home" /></Link>

          <ul className="navbar-list">
            <li className="navbar-item">
              <NavLink to="/" className={({isActive})=>`navbar-link hover-underline${isActive ? ' active' : ''}`}><div className="separator"></div><span className="span">Home</span></NavLink>
            </li>
            <li className="navbar-item">
              <NavLink to="/menu" className={({isActive})=>`navbar-link hover-underline${isActive ? ' active' : ''}`}><div className="separator"></div><span className="span">Menus</span></NavLink>
            </li>
            <li className="navbar-item">
              <NavLink to="/about" className={({isActive})=>`navbar-link hover-underline${isActive ? ' active' : ''}`}><div className="separator"></div><span className="span">About Us</span></NavLink>
            </li>
            <li className="navbar-item">
              <NavLink to="/chefs" className={({isActive})=>`navbar-link hover-underline${isActive ? ' active' : ''}`}><div className="separator"></div><span className="span">Our Chefs</span></NavLink>
            </li>
            <li className="navbar-item">
              <NavLink to="/contact" className={({isActive})=>`navbar-link hover-underline${isActive ? ' active' : ''}`}><div className="separator"></div><span className="span">Contact</span></NavLink>
            </li>
          </ul>

          <div className="text-center">
            <p className="headline-1 navbar-title">Visit Us</p>
            <address className="body-4">Restaurant St, Delicious City, <br /> London 9578, UK</address>
            <p className="body-4 navbar-text">Open: 9.30 am - 2.30pm</p>
            <a href="mailto:booking@Dar Yemma.com" className="body-4 sidebar-link">booking@Dar Yemma.com</a>
            <div className="separator"></div>
            <p className="contact-label">Booking Request</p>
            <a href="tel:+88123123456" className="body-1 contact-number hover-underline">+212 524-291300</a>
          </div>
        </nav>

        <Link to="/contact" className="btn btn-secondary">
          <span className="text text-1">Find A Table</span>
          <span className="text text-2" aria-hidden="true">Find A Table</span>
        </Link>

        <button className="nav-open-btn" aria-label="open menu" onClick={() => setOpen(true)}>
          <span className="line line-1"></span>
          <span className="line line-2"></span>
          <span className="line line-3"></span>
        </button>

        <div className={`overlay${open ? ' active' : ''}`} onClick={() => setOpen(false)}></div>
      </div>
    </header>
  )
}
