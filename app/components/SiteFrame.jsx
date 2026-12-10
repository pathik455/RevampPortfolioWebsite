'use client'

import { useEffect, useRef, useState } from 'react'

const sections = [
  ['home', 'Home', 'uil-home'],
  ['about', 'About', 'uil-user-square'],
  ['experience', 'Experience', 'uil-briefcase-alt'],
  ['skills', 'Skills', 'uil-file-alt'],
  ['portfolio', 'Portfolio', 'uil-scenery'],
  ['contact', 'Contact', 'uil-message'],
]

export default function SiteFrame({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(true)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const header = useRef(null)
  const navigation = useRef(null)
  const toggle = useRef(null)
  const previousLink = useRef(null)

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('selected-theme')
      setDark(savedTheme !== 'light')
      document.body.classList.toggle('dark-theme', savedTheme !== 'light')
    } catch {
      // The default theme still works if browser storage is unavailable.
    }
  }, [])

  function changeTheme() {
    const nextDark = !dark
    setDark(nextDark)
    document.body.classList.toggle('dark-theme', nextDark)
    try {
      localStorage.setItem('selected-theme', nextDark ? 'dark' : 'light')
    } catch {
      // Keep the current theme when it cannot be saved.
    }
  }

  useEffect(() => {
    function updateScroll() {
      const scrollTop = window.scrollY
      let current = sections[0][0]

      for (const [id] of sections) {
        if (document.getElementById(id).getBoundingClientRect().top <= 110) current = id
      }
      if (scrollTop > 0 && window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 1) {
        current = sections.at(-1)[0]
      }

      setActive(current)
      setScrolled(scrollTop >= 80)
      setShowBackToTop(scrollTop > 560)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)

    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  useEffect(() => {
    const list = navigation.current
    const link = list.querySelector('.active-link')

    function positionCapsule() {
      const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = link
      const previous = previousLink.current

      if (previous && previous !== link) {
        list.dataset.horizontal = left >= previous.offsetLeft ? 'right' : 'left'
        list.dataset.vertical = top >= previous.offsetTop ? 'down' : 'up'
      }
      previousLink.current = link
      list.style.setProperty('--pill-left', `${left}px`)
      list.style.setProperty('--pill-right', `${list.clientWidth - left - width}px`)
      list.style.setProperty('--pill-top', `${top}px`)
      list.style.setProperty('--pill-bottom', `${list.clientHeight - top - height}px`)
      list.dataset.positioned = ''
    }

    positionCapsule()
    const observer = new ResizeObserver(positionCapsule)
    observer.observe(list)
    observer.observe(link)
    return () => observer.disconnect()
  }, [active])

  useEffect(() => {
    if (!menuOpen) return

    function dismissOutside(event) {
      if (!header.current.contains(event.target)) setMenuOpen(false)
    }

    function dismissWithEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggle.current.focus()
      }
    }

    document.addEventListener('click', dismissOutside)
    document.addEventListener('keydown', dismissWithEscape)

    return () => {
      document.removeEventListener('click', dismissOutside)
      document.removeEventListener('keydown', dismissWithEscape)
    }
  }, [menuOpen])

  return (
    <>
      <header ref={header} className={`header${scrolled ? ' scroll-header' : ''}`} id="header">
        <nav className="nav container">
          <a href="#" className="nav__logo" onClick={() => setMenuOpen(false)}>Pathik Shah</a>

          <div className={`nav__menu${menuOpen ? ' show-menu' : ''}`} id="nav-menu">
            <ul className="nav__list grid" ref={navigation}>
              {sections.map(([id, label, icon]) => (
                <li className="nav__item" key={id}>
                  <a
                    href={`#${id}`}
                    className={`nav__link${id === active ? ' active-link' : ''}`}
                    aria-current={id === active ? 'location' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className={`uil ${icon} nav__icon`} aria-hidden="true" /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="nav__btns">
            <button
              type="button"
              className={`uil ${dark ? 'uil-sun' : 'uil-moon'} change-theme`}
              id="theme-button"
              aria-label={dark ? 'Use light theme' : 'Use dark theme'}
              onClick={changeTheme}
            />
            <button
              ref={toggle}
              type="button"
              className="nav__toggle"
              id="nav-toggle"
              aria-controls="nav-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Collapse navigation' : 'Expand navigation'}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path className="expand-icon" d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />
                <path className="collapse-icon" d="M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5" />
              </svg>
            </button>
          </div>
        </nav>
      </header>
      {children}
      <a href="#" className={`scrollup${showBackToTop ? ' show-scroll' : ''}`} id="scroll-up" aria-label="Back to top" tabIndex={showBackToTop ? undefined : -1}>
        <i className="uil uil-arrow-circle-up scrollup__icon" aria-hidden="true" />
      </a>
    </>
  )
}
