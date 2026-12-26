'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import projectsData from '@/data/projects.json'
import type { Project } from '@/types/project'

const projects: Project[] = projectsData
const categories = ['All', ...new Set(projects.map((p) => p.category))]
const perPage = 6

export function Projects() {
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(1)

  const matching = projects.filter(
    (p) => category === 'All' || p.category === category
  )
  const pageCount = Math.ceil(matching.length / perPage)
  const shown = matching.slice((page - 1) * perPage, page * perPage)

  const goTo = (n: number) => {
    setPage(n)
    document.getElementById('work')?.scrollIntoView()
  }

  return (
    <section id="work" className="section">
      <div className="work-head">
        <h2>Selected Work</h2>
        <div className="choices" role="group" aria-label="Project category">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={c === category}
              onClick={() => {
                setCategory(c)
                setPage(1)
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="cards">
        {shown.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>

      {pageCount > 1 && (
        <nav className="choices pages" aria-label="Project pages">
          <button
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => goTo(page - 1)}
          >
            <ArrowLeft size={18} />
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              aria-label={`Page ${n}`}
              aria-pressed={n === page}
              onClick={() => goTo(n)}
            >
              {n}
            </button>
          ))}
          <button
            aria-label="Next page"
            disabled={page === pageCount}
            onClick={() => goTo(page + 1)}
          >
            <ArrowRight size={18} />
          </button>
        </nav>
      )}
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <div className="card-head">
        <h3>{project.title}</h3>
        <span>
          {project.category}, {project.year}
        </span>
      </div>
      <p>{project.description}</p>
      <ul className="tags">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="buttons">
        {project.githubUrl && (
          <a
            className="button"
            href={project.githubUrl}
            aria-label={`Code of ${project.title}`}
            target="_blank"
            rel="noopener"
          >
            <FaGithub size={18} />
            Code
          </a>
        )}
        {project.liveUrl && (
          <a
            className="button"
            href={project.liveUrl}
            target="_blank"
            rel="noopener"
          >
            <ExternalLink size={18} />
            {project.liveLabel ?? 'Live'}
          </a>
        )}
      </div>
    </article>
  )
}
