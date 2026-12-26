import { Download } from 'lucide-react'
import { HiOutlineMail } from 'react-icons/hi'
import { contact, links } from '@/data/site'

export function Contact() {
  return (
    <section id="contact" className="section contact filled">
      <h2>Let&apos;s Work Together</h2>
      <div>
        <p>{contact}</p>
        <div className="buttons">
          <a className="button solid" href={links.email}>
            <HiOutlineMail size={18} />
            Get in Touch
          </a>
          {/* Grouped so the two CVs stay together when the row wraps */}
          <div className="buttons">
            <a className="button" href={links.cvEnglish} download>
              <Download size={18} />
              CV in English
            </a>
            <a className="button" href={links.cvPortuguese} download>
              <Download size={18} />
              CV in Portuguese
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
