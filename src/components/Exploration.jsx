import Chapter from './Chapter'
import React, { useRef, useState } from 'react'
import { FiArrowUpRight, FiArrowRight, FiSearch, FiX, FiCheck } from 'react-icons/fi'
import { createOrganism } from '../graphics/organism'
import { created, Logo, groups, levels, skills, byName, stories, projects } from '../data/skills'
import '../styles/exploration.css'
import { notes } from '../data/notes'

function Library({ dialog, current, choose }) {
  const [query, search] = useState('')
  const [domain, group] = useState('')
  const [tier, level] = useState('')
  const matches = skills.filter(
    (s) =>
      (!domain || domain === s.domain) &&
      (!tier || tier === s.level) &&
      (s.name + ' ' + s.domain).toLowerCase().includes(query.trim().toLowerCase()),
  )
  function reset() {
    search('')
    group('')
    level('')
  }
  return (
    <dialog
      ref={dialog}
      className="library"
      aria-labelledby="library-title"
      onClose={reset}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div>
        <div className="library-top">
          <div className="label" id="library-title">
            Skill index / {matches.length}
          </div>
          <button onClick={() => dialog.current.close()} aria-label="Close skill index">
            <FiX />
          </button>
        </div>
        <div className="filters">
          <label>
            <FiSearch />
            <input
              type="search"
              value={query}
              placeholder="Find a skill"
              aria-label="Find a skill"
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <select value={domain} aria-label="Domain" onChange={(e) => group(e.target.value)}>
            <option value="">All domains</option>
            {groups.map(([name]) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <select value={tier} aria-label="Experience" onChange={(e) => level(e.target.value)}>
            <option value="">All experience</option>
            {levels.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <div className="results">
          {!matches.length && (
            <button onClick={reset}>
              No matches. Clear filters <FiX />
            </button>
          )}
          {groups.map(([name]) => {
            const items = matches.filter((s) => s.domain === name)
            return items.length ? (
              <div key={name}>
                <h3>{name}</h3>
                <div className="skill-list">
                  {items.map((s) => (
                    <button
                      key={s.name}
                      aria-pressed={current === s.name}
                      onClick={() => {
                        choose(s.name)
                        dialog.current.close()
                      }}
                    >
                      <Logo name={s.name} />
                      <span>
                        {s.name}
                        <small>{s.level}</small>
                      </span>
                      {s.name === current && <FiCheck />}
                    </button>
                  ))}
                </div>
              </div>
            ) : null
          })}
        </div>
      </div>
    </dialog>
  )
}

function Organism({ name, choose }) {
  const root = useRef(null)
  const scene = useRef(null)
  React.useEffect(() => {
    scene.current = createOrganism(root.current, choose)
    return () => scene.current.dispose()
  }, [choose])
  React.useEffect(() => scene.current.select(name), [name])
  return (
    <div ref={root} className="organism" role="group" aria-label="The evolving organism">
      {skills.map((s) => (
        <button
          key={s.name}
          className="cell"
          data-name={s.name}
          aria-label={'Explore ' + s.name}
          aria-pressed={name === s.name}
          onFocus={() => scene.current.focus(s.name)}
          onBlur={() => scene.current.focus(null)}
          onClick={() => choose(s.name)}
        >
          <Logo name={s.name} />
        </button>
      ))}
      <span className="skill-tip" aria-hidden="true" hidden />
    </div>
  )
}
export default function Exploration() {
  const [name, choose] = useState(() => {
    const initial = new URLSearchParams(location.search).get('skill')
    return Object.hasOwn(byName, initial) ? initial : 'Go'
  })
  const item = byName[name]
  const project = projects.find(([, , tech]) => tech.includes(name))
  const dialog = useRef(null)
  return (
    <section id="exploration" aria-label="The Exploration">
      <div className="explore-info">
        <Chapter angle={35}>The Exploration</Chapter>
        <div key={name} className="selection" aria-live="polite">
          <div className="headline">
            <Logo name={name} />
            <h2 className={name.length > 15 ? 'long' : name.length > 8 ? 'medium' : ''}>
              {name}
              <span>.</span>
            </h2>
          </div>
          <div className="meta">
            <b>{item.level}</b>
            <span>{item.domain}</span>
          </div>
          <p>{stories[name] || notes[name]}</p>
          {project && (
            <a
              className="project-link"
              href={'https://github.com/lhducc/' + project[1]}
              target="_blank"
              rel="noopener noreferrer"
            >
              {name === created ? 'View skill on GitHub' : project[0]} <FiArrowUpRight />
            </a>
          )}
          {name === 'Three.js' && (
            <a className="project-link" href="#about">
              See the portrait <FiArrowUpRight />
            </a>
          )}
        </div>
        <button
          className="browse"
          onClick={() => {
            dialog.current.showModal()
            dialog.current.querySelector('.results').scrollTop = 0
          }}
        >
          Browse all {skills.length} skills <FiArrowRight />
        </button>
      </div>
      <Organism name={name} choose={choose} />
      <Library dialog={dialog} current={name} choose={choose} />
    </section>
  )
}
