import React from 'react'
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects.json'

export default function ProjectDetail(){
  const { slug } = useParams()
  const project = projects.find(p => p.slug === slug)
  if(!project) return <div className="container">Projeto não encontrado. <Link to="/">Voltar</Link></div>

  return (
    <section className="project-detail container">
      <h1>{project.name}</h1>
      <img src={project.thumbnail} alt={project.name} className="project-hero" />
      <h2>Descrição</h2>
      <p>{project.longDescription}</p>
      <h3>Objetivo</h3>
      <p>{project.objective}</p>
      <h3>Funcionalidades</h3>
      <ul>
        {project.features.map((f,i) => <li key={i}>{f}</li>)}
      </ul>
      <h3>Desafios</h3>
      <p>{project.challenges}</p>
      <h3>Aprendizados</h3>
      <p>{project.learned}</p>
      <h3>Melhorias Futuras</h3>
      <ul>
        {project.improvements.map((m,i) => <li key={i}>{m}</li>)}
      </ul>
      <div className="project-actions">
        <Link to="/" className="btn btn-ghost">Voltar</Link>
        <a className="btn btn-ghost" href={project.repo} target="_blank" rel="noreferrer">Repositório</a>
      </div>
    </section>
  )
}
