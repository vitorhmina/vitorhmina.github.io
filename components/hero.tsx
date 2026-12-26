import { ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { intro, links, name, role } from '@/data/site'

// Where each background line meets the bottom, in % of the width
const lines = [34, 48, 60, 70, 78, 84, 88]

export function Hero() {
  return (
    <section className="hero filled">
      <svg
        className="lines"
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {lines.map((x) => (
          <line
            key={x}
            x1={x + 30}
            y1="0"
            x2={x}
            y2="100"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <h1>{name}</h1>
      <div className="lead">
        <p className="role">{role}</p>
        <div>
          <p>{intro}</p>
          <div className="actions">
            <a href="#work" className="button solid">
              View Work <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="button">
              Get in Touch
            </a>
            <div className="social">
              <a
                className="icon"
                aria-label="GitHub"
                href={links.github}
                target="_blank"
                rel="noopener"
              >
                <FaGithub size={20} />
              </a>
              <a
                className="icon"
                aria-label="LinkedIn"
                href={links.linkedin}
                target="_blank"
                rel="noopener"
              >
                <FaLinkedin size={20} />
              </a>
              <a className="icon" aria-label="Email" href={links.email}>
                <HiOutlineMail size={21} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
