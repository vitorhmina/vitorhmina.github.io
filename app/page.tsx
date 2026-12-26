import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { Timeline } from '@/components/timeline'
import education from '@/data/education.json'
import experience from '@/data/experience.json'
import { name } from '@/data/site'

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Projects />
        <section id="experience" className="section timelines">
          <Timeline title="Experience" entries={experience} />
          <Timeline title="Education" entries={education} />
        </section>
        <Contact />
      </main>
      <footer>
        © {new Date().getFullYear()} {name}. All rights reserved.
      </footer>
    </>
  )
}
