import { useState } from 'react'

function ContactForm({ onAdd }) {
  const [nome, setNome] = useState('')
  const [sobrenome, setSobrenome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!nome.trim() || !sobrenome.trim() || !telefone.trim()) {
      setErro('Preencha todos os campos.')
      return
    }
    setErro('')
    onAdd(nome.trim(), sobrenome.trim(), telefone.trim())
    setNome('')
    setSobrenome('')
    setTelefone('')
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>Novo Contato</h2>
      {erro && <p className="form-erro">{erro}</p>}
      <div className="form-row">
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="text"
          placeholder="Sobrenome"
          value={sobrenome}
          onChange={(e) => setSobrenome(e.target.value)}
        />
        <input
          type="tel"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />
      </div>
      <button type="submit">Adicionar Contato</button>
    </form>
  )
}

export default ContactForm
