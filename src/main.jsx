import Chapter, { ChapterLink } from './components/Chapter'
import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import '@fontsource-variable/manrope/index.css'

import '@fontsource/ibm-plex-mono/latin-400.css'
import './styles/style.css'
import Exploration from './components/Exploration'
import Work from './components/Work'

// A fixed, sparse extension of the particle field behind the text column.
const flecks = Array.from({ length: 460 }, (_, i) => {
  const noise = (k) => Math.abs(Math.sin((i + 1) * k) * 43758.5453) % 1
  const x = 760 * noise(13.1) ** 1.65
  const y = 900 * noise(73.9)
  const quiet = x > 100 && y > 185 && y < 695
  return (
    <circle
      key={i}
      cx={x}
      cy={y}
      r={0.4 + noise(43.1) ** 3 * 1.1}
      opacity={(quiet ? 0.15 : 0.48) * noise(19.3)}
    />
  )
})

function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" fill="none">
      <path d="M86 29 A42 42 0 1 0 86 71" stroke="currentColor" strokeWidth="13" />
      <path d="M30 38 A23 23 0 1 1 30 62" stroke="#58e3a2" strokeWidth="12" />
      <circle cx="50" cy="50" r="7.5" fill="#c9fbe4" />
    </svg>
  )
}
function Arrow({ angle = 0 }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      style={{ transform: 'rotate(' + angle + 'deg)' }}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  )
}
const email = 'lhduc.work2026@gmail.com'
// Drop cv.pdf beside main.jsx to enable the download on the next build.
const cv = import.meta.glob('./cv.pdf', { eager: true, query: '?url', import: 'default' })[
  './cv.pdf'
]

function Contact({ navigate }) {
  const [notice, setNotice] = useState('')
  const address = useRef(null)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setNotice('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(address.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setNotice('Email selected — copy manually')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setNotice(''), 2400)
  }
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="contact-copy">
        <Chapter angle={-12}>The Next</Chapter>
        <h2 id="contact-heading">
          Let’s talk<span>.</span>
        </h2>
        <p>What are you curious about? I’d love to hear what you’re building.</p>
        <div className="email-row">
          <a ref={address} href={'mailto:' + email}>
            {email}
          </a>
          <button
            type="button"
            aria-label="Copy email address"
            title="Copy email address"
            onClick={copyEmail}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              {notice === 'Email copied' ? (
                <path d="M4 12l5 5L20 6" />
              ) : (
                <>
                  <rect x="8" y="8" width="13" height="13" rx="2" />
                  <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
                </>
              )}
            </svg>
          </button>
          <small role="status">{notice}</small>
        </div>
        <div className="profiles">
          <a href="https://github.com/lhducc" target="_blank" rel="noopener noreferrer">
            <FaGithub aria-hidden="true" />
            GitHub <Arrow angle={-45} />
          </a>
          <a
            href="https://www.linkedin.com/in/lehongduc0401/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin aria-hidden="true" />
            LinkedIn <Arrow angle={-45} />
          </a>
          {cv && (
            <a href={cv} download="Le-Hong-Duc-CV.pdf">
              Download CV <Arrow angle={90} />
            </a>
          )}
        </div>
      </div>
      <footer>
        <span>© {new Date().getFullYear()} Le Hong Duc</span>
        <a href="#home" onClick={navigate}>
          Back to top <Arrow angle={-90} />
        </a>
      </footer>
    </section>
  )
}
function scrollToChapter(event) {
  if (
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return
  const hash = event.currentTarget.hash
  const target = document.getElementById(hash.slice(1))
  if (!target) return
  event.preventDefault()
  const from = window.scrollY
  const distance = target.getBoundingClientRect().top
  const screens = Math.abs(distance) / innerHeight
  // Keep nearby transitions readable without adding time for every chapter crossed.
  const duration = Math.min(2050, 900 + screens * 610, 2200 * Math.sqrt(screens))
  const start = performance.now()
  const controller = new AbortController()
  const stop = () => controller.abort()
  for (const type of [
    'wheel',
    'touchstart',
    'pointerdown',
    'keydown',
    'popstate',
    'orientationchange',
  ]) {
    window.addEventListener(type, stop, { signal: controller.signal, passive: true })
  }
  function move(now) {
    if (controller.signal.aborted) return
    const t = duration ? Math.min(1, Math.max(0, now - start) / duration) : 1
    const eased = t * t * (3 - 2 * t)
    window.scrollTo({ top: from + distance * eased, behavior: 'instant' })
    if (t < 1) return requestAnimationFrame(move)
    stop()
    if (location.hash !== hash) history.pushState(null, '', hash)
  }
  requestAnimationFrame(move)
}

function App() {
  const canvas = useRef(null)
  const [current, select] = useState(0)
  const [menu, open] = useState(false)
  function navigate(event) {
    open(false)
    scrollToChapter(event)
  }
  const scene = useRef()
  const [opening, setOpening] = useState(
    () =>
      !location.hash && !window.scrollY && !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const update = () => {
      const items = [...document.querySelectorAll('main > section')]
      select(
        Math.max(
          0,
          items.findLastIndex((el) => el.getBoundingClientRect().top <= innerHeight * 0.5),
        ),
      )
    }
    if (location.hash && !window.scrollY) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
    update()
    window.addEventListener('scroll', update)
    let active = true
    const font = document.fonts.load('800 64px "Manrope Variable"', 'lhdu').catch(() => {})
    Promise.all([import('./graphics/silk.js'), font])
      .then(([{ createSilk }]) => {
        if (active)
          scene.current = createSilk(
            canvas.current,
            matchMedia('(prefers-reduced-motion: reduce)').matches,
          )
      })
      .catch(() => {
        canvas.current?.classList.add('fallback')
        setOpening(false)
      })
    return () => {
      active = false
      scene.current?.dispose()
      window.removeEventListener('scroll', update)
    }
  }, [])
  useEffect(() => {
    if (!opening) return
    const finish = () => setOpening(false)
    const events = ['scroll', 'pointerdown', 'keydown']
    events.forEach((event) => window.addEventListener(event, finish))
    const timer = setTimeout(finish, 4500)
    return () => {
      clearTimeout(timer)
      events.forEach((event) => window.removeEventListener(event, finish))
    }
  }, [opening])
  return (
    <div
      className={opening ? 'opening' : ''}
      onKeyDown={(e) => {
        if (e.key === 'Escape') open(false)
      }}
    >
      <div className="stage" aria-hidden="true" data-chapter={current > 0}>
        <div className="ambient">
          <svg viewBox="0 0 780 900" preserveAspectRatio="none" fill="currentColor">
            {flecks}
          </svg>
        </div>
        <canvas ref={canvas} />
        <canvas className="logo-body" />
        {opening && <span className="opening-name">lhdu</span>}
      </div>
      <header>
        <a className="logo" href="#home" aria-label="lhducc home" onClick={navigate}>
          lhdu
          <Mark />
        </a>
        <nav className={menu ? 'open' : ''}>
          {['About', 'Exploration', 'Work', 'Contact'].map((s, i) => (
            <a
              key={s}
              href={'#' + s.toLowerCase()}
              aria-current={current === i + 1 ? 'location' : undefined}
              onClick={navigate}
            >
              {s}
            </a>
          ))}
        </nav>
        <span className="status">
          <i />
          Available for opportunities
        </span>
        <button className="menu" aria-expanded={menu} onClick={() => open(!menu)}>
          {menu ? 'Close' : 'Menu'}
        </button>
      </header>
      <main>
        <section id="home">
          <div className="intro">
            <div className="statement">
              <div className="label">Curious by nature. Engineer by choice.</div>
              <h1>
                Exploring the unknown.
                <br />
                <span>Building what's next.</span>
              </h1>
            </div>
            <div className="actions">
              <a className="primary" href="#work" onClick={navigate}>
                Explore my work <Arrow angle={-45} />
              </a>
              <a href="#about" onClick={navigate}>
                About me <Arrow angle={90} />
              </a>
            </div>
          </div>
        </section>
        <section id="about">
          <div className="bio">
            <Chapter angle={-24}>The Origin</Chapter>
            <h2>
              Le Hong Duc<span>.</span>
            </h2>
            <p>
              What if a wave could turn into a face? That question led to the portrait you see here.
            </p>
            <p>
              I bring the same curiosity to backend systems. I like tracing a request from the first
              click to the data that comes back.
            </p>
            <div className="education">
              <div>Education</div>
              <strong>FPT University</strong>
              <span>Software Engineering</span>
            </div>
            <ChapterLink href="#exploration" navigate={navigate}>
              See what I’m made of
            </ChapterLink>
          </div>
        </section>
        <Exploration />
        <Work navigate={navigate} />
        <Contact navigate={navigate} />
      </main>
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App />)
