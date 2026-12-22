import React from 'react'

export function ChapterLink({ href, navigate, children }) {
  return (
    <a className="out" href={href} onClick={navigate}>
      {children}
      <svg
        viewBox="0 0 68 30"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            opacity={0.24 + i * 0.17}
            strokeDasharray="0.5 2"
            d={`M2 ${20 - i * 3} C20 ${-8 + i * 6} 30 ${36 - i * 6} 44 12 Q56 3 58 16`}
          />
        ))}
        <path d="M58 16v8m-5-5 5 5 5-5" strokeWidth="1.6" />
      </svg>
    </a>
  )
}

// A seed and two open arcs echo the opposing C shapes in the wordmark.
export default function Chapter({ children, angle = 0 }) {
  return (
    <div className="chapter">
      <svg viewBox="0 0 36 32" aria-hidden="true" fill="none">
        <g transform={`rotate(${angle})`} stroke="currentColor" strokeLinecap="round">
          <path d="M29 8C21 -1 4 5 4 17S23 32 31 20" opacity=".62" />
          <path d="M9 13C13 6 28 6 28 15S15 27 10 20" strokeWidth="1.65" />
        </g>
        <circle cx="18" cy="16" r="2.8" fill="currentColor" />
      </svg>
      {children}
    </div>
  )
}
