import React from 'react'

export default function TechStack({ data }){
  return (
    <div className="tech-grid">
      {Object.entries(data).map(([category, items]) => (
        <div key={category} className="tech-category">
          <h4>{category}</h4>
          <div className="tech-items">
            {items.map(t => <span key={t} className="tech-pill">{t}</span>)}
          </div>
        </div>
      ))}
    </div>
  )
}
