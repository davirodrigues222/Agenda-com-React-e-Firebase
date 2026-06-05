import { useState, useEffect } from 'react'
import { db } from './firebase'
import { ref, onValue, push, update, remove } from 'firebase/database'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import './App.css'

function App() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const contactsRef = ref(db, 'contatos')
    const unsub = onValue(contactsRef, (snapshot) => {
      const data = snapshot.val()
      if (data) {
        const list = Object.entries(data).map(([id, val]) => ({ id, ...val }))
        setContacts(list)
      } else {
        setContacts([])
      }
      setLoading(false)
    })
    return () => unsub()
  }, [])

  async function handleAddContact(nome, sobrenome, telefone) {
    const existente = contacts.find(
      (c) => c.nome.trim().toLowerCase() === nome.trim().toLowerCase()
    )

    if (existente) {
      const confirmou = window.confirm(
        `Já existe um contato com o nome "${existente.nome} ${existente.sobrenome}". Deseja adicionar o telefone "${telefone}" a esse contato?`
      )
      if (confirmou) {
        const telefones = Array.isArray(existente.telefones)
          ? [...existente.telefones, telefone]
          : [existente.telefone, telefone].filter(Boolean)
        await update(ref(db, `contatos/${existente.id}`), { telefones })
        return
      }
    }

    await push(ref(db, 'contatos'), {
      nome,
      sobrenome,
      telefones: [telefone],
    })
  }

  async function handleDeleteContact(id) {
    if (window.confirm('Deseja excluir este contato?')) {
      await remove(ref(db, `contatos/${id}`))
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Agenda de Contatos</h1>
      </header>
      <main className="app-main">
        <ContactForm onAdd={handleAddContact} />
        {loading ? (
          <p className="loading">Carregando contatos...</p>
        ) : (
          <ContactList contacts={contacts} onDelete={handleDeleteContact} />
        )}
      </main>
    </div>
  )
}

export default App
