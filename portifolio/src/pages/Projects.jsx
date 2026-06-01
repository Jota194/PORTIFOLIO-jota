import React from 'react'
import projects from '../data/projects.json'
import ProjectCard from '../components/ProjectCard'

export default function Projects(){
  return (
    <section className="projects-page container">
      <h1>Projetos</h1>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
