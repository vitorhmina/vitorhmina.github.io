'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { links, name, sections } from '@/data/site'

export function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header>
      <a href="#top" className="name">
        {name}
      </a>
      <nav aria-label="Sections">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            {s.label}
          </a>
        ))}
      </nav>
      <div className="tools">
        {/* CSS picks the icon, so it's right before the theme is known here */}
        <button
          className="icon"
          aria-label="Toggle theme"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          <Sun size={19} className="sun" />
          <Moon size={19} className="moon" />
        </button>
        <a className="cv" href={links.cvEnglish} download>
          <Download size={17} />
          CV
        </a>
        <button
          className="icon menu-button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="menu" aria-label="Menu">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setMenuOpen(false)}>
              {s.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
