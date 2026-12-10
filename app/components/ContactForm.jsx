'use client'

export default function ContactForm({ children }) {
  function openEmail(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const body = `${fields.get('message')}\n\n${fields.get('name')}\n${fields.get('email')}`
    const subject = encodeURIComponent(fields.get('project'))
    window.location.href = `mailto:pathik455@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`
  }

  return (
    <form className="contact__form grid" onSubmit={openEmail}>
      {children}
    </form>
  )
}
