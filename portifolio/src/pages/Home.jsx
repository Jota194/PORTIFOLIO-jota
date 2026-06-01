import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import profile from '../data/profile.json'
import TechStack from '../components/TechStack'

const container = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }

export default function Home(){
  return (
    <section className="home container">
      <div className="home-left">
        <motion.header initial="hidden" animate="show" variants={container} className="home-hero">
          <motion.h1 variants={item} className="hero-title">{profile.fullName}</motion.h1>
          <motion.p variants={item} className="hero-sub">{profile.specialty}</motion.p>
          <motion.p variants={item} className="hero-obj">{profile.objectives}</motion.p>

          <motion.div variants={item} className="home-ctas">
            <Link to="/projetos" className="btn-ghost">Ver Projetos</Link>
            <Link to="/contato" className="btn-ghost">Contato</Link>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </motion.div>
        </motion.header>

        <motion.section className="bio" initial="hidden" animate="show" variants={container}>
          <motion.h2 variants={item}>Mini Biografia</motion.h2>
          <motion.p variants={item}>{profile.miniBio}</motion.p>
        </motion.section>
      </div>

      <motion.section className="tech" initial="hidden" animate="show" variants={container}>
        <motion.h2 variants={item}>Tech Stack</motion.h2>
        <TechStack data={profile.techStack} />
      </motion.section>
    </section>
  )
}
