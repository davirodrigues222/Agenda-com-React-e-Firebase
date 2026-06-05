function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) {
    return <p className="empty-list">Nenhum contato cadastrado ainda.</p>
  }

  const sorted = [...contacts].sort((a, b) => a.nome.localeCompare(b.nome))

  return (
    <div className="contact-list">
      <h2>Contatos ({contacts.length})</h2>
      {sorted.map((contact) => {
        const telefones = Array.isArray(contact.telefones)
          ? contact.telefones
          : [contact.telefone].filter(Boolean)

        return (
          <div key={contact.id} className="contact-card">
            <div className="contact-info">
              <span className="contact-name">
                {contact.nome} {contact.sobrenome}
              </span>
              <div className="contact-phones">
                {telefones.map((tel, i) => (
                  <span key={i} className="contact-phone">
                    {tel}
                  </span>
                ))}
              </div>
            </div>
            <button
              className="btn-delete"
              onClick={() => onDelete(contact.id)}
              title="Excluir contato"
            >
              &times;
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default ContactList
