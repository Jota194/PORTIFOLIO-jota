import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project, index }){
  return (
    <article className="card" style={{animationDelay: `${index * 80}ms`}}>
      <Link to={`/projeto/${project.slug}`} className="card-link">
        <div className="thumb-wrap">
          <img src={project.thumbnail} alt={project.name} loading="lazy" />
        </div>
        <div className="card-body">
          <h3>{project.name}</h3>
          <p className="muted">{project.shortDescription}</p>
          <div className="badges">
            {project.tech.map(t => <span key={t} className="badge">{t}</span>)}
          </div>
        </div>
      </Link>
    </article>
  )
}
