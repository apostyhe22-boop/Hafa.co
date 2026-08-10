function ContactModal({ isOpen, onClose }) {
  return (
    <div
      className={`contact-modal${isOpen ? ' active' : ''}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="contact-box">
        <button className="contact-close" type="button" onClick={onClose}>
          ×
        </button>

        <p className="contact-label">GET IN TOUCH</p>
        <h2>Contact<br />Admin</h2>
        <p className="contact-text">
          Punya pertanyaan atau ingin membeli item?
          Hubungi admin H.A.F.A. CO melalui platform pilihanmu.
        </p>

        <div className="contact-options">
          <a href="https://www.instagram.com/hafa.thriftt?igsh=d3l5eTRxYjh2ODFq" className="contact-option">
            <span>Instagram</span>
            <span>↗</span>
          </a>
          <a href="https://wa.me/6281220024457" className="contact-option">
            <span>WhatsApp</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default ContactModal
