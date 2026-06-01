import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Contact from './pages/Contact'

export default function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <nav className="container nav">
          <Link to="/" className="brand">João Pedro</Link>
          <div className="nav-links">
            <Link to="/projetos">Projetos</Link>
            <Link to="/contato">Contato</Link>
          </div>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projects />} />
          <Route path="/projeto/:slug" element={<ProjectDetail />} />
          <Route path="/contato" element={<Contact />} />
        </Routes>
      </main>
    </div>
  )
}
