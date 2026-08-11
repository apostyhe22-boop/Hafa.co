import { useState } from 'react'
import ContactModal from './ContactModal'

function Footer() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <>
      <footer>
        <h2>
          H.A.F.A CO<span>.</span>
        </h2>

        <p>
          Second Hand, First Choice.
        </p>

        <p className="copyright">
          © 2026 H.A.F.A CO All rights reserved.
        </p>

        <button
          type="button"
          className="contact-admin"
          onClick={() => setIsContactOpen(true)}
        >
          Contact Admin 
        </button>
      </footer>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  )
}

export default Footer