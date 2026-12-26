import { Reveal } from '@/components/reveal'
import { about, technologies } from '@/data/site'

export function About() {
  return (
    <section id="about" className="section about">
      <h2>About</h2>
      <Reveal className="text">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>
      <ul className="technologies">
        {technologies.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  )
}
