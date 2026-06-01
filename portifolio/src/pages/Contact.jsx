import React, { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', subject:'', message:''})
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function validate(){
    const e = {}
    if(!form.name) e.name = 'Nome é obrigatório'
    if(!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'E-mail inválido'
    if(!form.message) e.message = 'Mensagem é obrigatória'
    return e
  }

  function handleChange(e){
    setForm(prev=>({...prev,[e.target.name]:e.target.value}))
  }

  function handleSubmit(ev){
    ev.preventDefault()
    const v = validate()
    setErrors(v)
    if(Object.keys(v).length===0){
      // no backend: open mailto as fallback
      const body = encodeURIComponent(`Nome: ${form.name}\nE-mail: ${form.email}\n\n${form.message}`)
      window.location.href = `mailto:${'joaopedro.dm.senai@gmail.com'}?subject=${encodeURIComponent(form.subject||'Contato pelo portfólio')}&body=${body}`
      setSent(true)
    }
  }

  return (
    <section className="contact container">
      <h1>Contato</h1>
      {sent ? <p className="muted">Obrigado — sua mensagem será enviada pelo cliente de e‑mail.</p> : (
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <label>Nome<input name="name" value={form.name} onChange={handleChange} /></label>
          {errors.name && <small className="error">{errors.name}</small>}

          <label>E-mail<input name="email" value={form.email} onChange={handleChange} /></label>
          {errors.email && <small className="error">{errors.email}</small>}

          <label>Assunto<input name="subject" value={form.subject} onChange={handleChange} /></label>

          <label>Mensagem<textarea name="message" rows="6" value={form.message} onChange={handleChange}></textarea></label>
          {errors.message && <small className="error">{errors.message}</small>}

          <button type="submit" className="btn">Enviar</button>
        </form>
      )}
      <div style={{marginTop:20}}>
        <p>Ou entre em contato diretamente: <a href="mailto:joaopedro.dm.senai@gmail.com">joaopedro.dm.senai@gmail.com</a></p>
      </div>
    </section>
  )
}
