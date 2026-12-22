import Chapter, { ChapterLink } from './Chapter'
import React, { useEffect, useRef, useState } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { FiArrowUpRight, FiX, FiPlay, FiMaximize2, FiEye } from 'react-icons/fi'
import { Logo } from '../data/skills'
import mmf from '../assets/mental-model-first.png'
import '../styles/work.css'

const projects = [
  {
    name: 'Cognia',
    logo: '/projects/cognia.svg',
    media: '/projects/cognia.jpg',
    caption: 'Four reasoning modules and practice tests',
    role: 'Developer',
    kind: 'Personal project',
    stack: ['JavaScript', 'Cloudflare Pages'],
    url: 'https://cognia-bgz.pages.dev/',
    repo: 'cognia',
    description:
      'Cognia helps job seekers prepare for cognitive ability tests used in hiring. Practice with 1,690 questions in English, review the reasoning in Vietnamese, then try a timed mock test.',
  },
  {
    name: 'MiMi',
    logo: '/projects/mimi-pwa.png',
    media: '/projects/mimi.webm',
    caption: 'Ordering a drink by voice',
    role: 'Team Lead',
    kind: 'MoMo Tech Contest',
    stack: ['React', 'FastAPI', 'Python', 'WebSocket'],
    repo: 'mimi-ai',
    offline: true,
    description:
      'I led the team that built MiMi, a voice assistant that lets people order drinks and book movie tickets just by asking.',
  },
  {
    name: 'EduPath',
    logo: '/projects/favicon.svg',
    media: '/projects/edupath.jpg',
    caption: 'EduPath AI school sign-in',
    role: 'Full-stack developer',
    kind: 'Freelance',
    stack: ['React', 'TypeScript', 'Vite'],
    url: 'https://edupath-ai.id.vn/',
    repo: 'edu-path-ai',
    description:
      'I built EduPath to give students AI support as they study. Teachers can manage classes, automate assessments and track each student’s progress in one place.',
  },
  {
    name: 'Mental Model First',
    logo: mmf,
    media: '/projects/fraction-division.gif',
    caption: 'How many times does one fraction fit into another?',
    role: 'Creator',
    kind: 'Open-source agent skill',
    stack: ['Python', 'GitHub Actions'],
    repo: 'mental-model-first',
    description:
      'An open-source skill I wrote for AI agents. It turns complex ideas into familiar examples and interactive visuals you can experiment with.',
  },
]
const roles = [
  ['Freelance', 'Software Developer', 'Mar 2026', 'Present'],
  ['iztalk', 'Software Engineer Intern', 'Dec 2025', 'Feb 2026'],
  ['THD Cybersecurity', 'Backend Developer Intern', 'Sep 2025', 'Dec 2025'],
]

export default function Work({ navigate }) {
  const [active, setActive] = useState(0)
  const [preview, setPreview] = useState(false)
  const trigger = useRef(null)
  const art = useRef(null)
  const { name, url, repo, description, offline, logo, media, caption, role, kind, stack } =
    projects[active]
  function select(index) {
    setPreview(false)
    setActive(index)
  }
  function close() {
    setPreview(false)
    trigger.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!preview) return
    const escape = (e) => {
      if (e.key === 'Escape') close()
    }
    let seen = false
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) seen = true
      else if (seen) setPreview(false)
    })
    observer.observe(art.current)
    window.addEventListener('keydown', escape)
    return () => {
      observer.disconnect()
      window.removeEventListener('keydown', escape)
    }
  }, [preview])
  return (
    <section id="work" aria-labelledby="work-title" data-project={active} data-preview={preview}>
      <div className="work-history">
        <Chapter angle={-68}>The Work</Chapter>
        <h2 id="work-title">
          Experience<span>.</span>
        </h2>
        <div className="career-art" aria-hidden="true" />
        <ol>
          {roles.map(([company, title, start, end]) => (
            <li key={company}>
              <small>
                {start} – {end}
              </small>
              <h3>{company}</h3>
              <span>{title}</span>
            </li>
          ))}
        </ol>
        <ChapterLink href="#projects" navigate={navigate}>
          See what I’ve built
        </ChapterLink>
      </div>
      <div id="projects" className="work-showcase" role="group" aria-label="Selected projects">
        <Chapter angle={12}>Selected projects</Chapter>
        <div className="project-art" ref={art} id="project-preview">
          {preview && (
            <figure className="project-media">
              <figcaption>
                <span>{caption}</span>
                <a
                  href={offline ? 'https://youtu.be/jTVZb4RAEPg' : media}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={offline ? 'Full demo on YouTube' : 'Open full size'}
                >
                  {offline ? (
                    <>
                      YouTube <FiArrowUpRight />
                    </>
                  ) : (
                    <FiMaximize2 />
                  )}
                </a>
                <button onClick={close} aria-label="Close preview">
                  <FiX />
                </button>
              </figcaption>
              {offline ? (
                <video src={media} controls playsInline muted autoPlay aria-label={caption} />
              ) : (
                <img src={media} alt={caption} />
              )}
            </figure>
          )}
        </div>
        <div className="project-details" key={name} aria-live="polite">
          <div className="project-name">
            <img src={logo} alt="" />
            <h2 className={active === 3 ? 'long' : ''}>
              {name}
              <span>.</span>
            </h2>
          </div>
          <div className="project-meta">
            {role} · {kind} · 2026
          </div>
          <p>{description}</p>
          <div className="built-with">
            {stack.map((tech) => (
              <span key={tech} title={tech} role="img" aria-label={tech}>
                <Logo name={tech} />
              </span>
            ))}
          </div>
          <div className="project-actions">
            <button
              ref={trigger}
              aria-expanded={preview}
              aria-controls="project-preview"
              onClick={() => {
                if (preview) return close()
                setPreview(true)
                const rect = art.current.getBoundingClientRect()
                if (rect.top < 60 || rect.bottom > innerHeight)
                  art.current.closest('#projects').scrollIntoView({ block: 'start' })
              }}
            >
              {preview ? (
                <>
                  <FiX /> Close
                </>
              ) : offline ? (
                <>
                  <FiPlay /> Watch demo
                </>
              ) : (
                <>
                  <FiEye /> Preview
                </>
              )}
            </button>
            {url && (
              <a className="visit-site" href={url} target="_blank" rel="noopener noreferrer">
                Visit site <FiArrowUpRight />
              </a>
            )}
            {repo && (
              <a
                href={'https://github.com/lhducc/' + repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub /> GitHub
              </a>
            )}
          </div>
        </div>
        <div className="project-index">
          {projects.map((p, i) => (
            <button key={p.name} aria-pressed={active === i} onClick={() => select(i)}>
              <img alt="" src={p.logo} />
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
