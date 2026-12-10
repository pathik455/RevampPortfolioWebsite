'use client'

import { useState } from 'react'

export default function ExperienceTabs({ children: [work, education] }) {
  const [selected, setSelected] = useState('work')
  const tabs = [
    { id: 'work', label: 'Work', icon: 'uil-briefcase-alt', content: work },
    { id: 'education', label: 'Education', icon: 'uil-graduation-cap', content: education },
  ]

  return (
    <div className="qualification__container container">
      <div className="qualification__tabs" role="group" aria-label="Experience categories">
        {tabs.map(({ id, label, icon }) => (
          <button
            key={id}
            type="button"
            className={`qualification__button button--flex${selected === id ? ' qualification__active' : ''}`}
            aria-controls={id}
            aria-pressed={selected === id}
            onClick={() => setSelected(id)}
          >
            <i className={`uil ${icon} qualification__icon`} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ id, content }) => (
        <div
          key={id}
          id={id}
          className={`qualification__content${selected === id ? ' qualification__active' : ''}`}
          data-content=""
          hidden={selected !== id}
        >
          {content}
        </div>
      ))}
    </div>
  )
}
