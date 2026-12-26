import { Reveal } from '@/components/reveal'
import type { Entry } from '@/types/entry'

export function Timeline({
  title,
  entries,
}: {
  title: string
  entries: Entry[]
}) {
  return (
    <div>
      <h2>{title}</h2>
      {entries.map((e) => (
        <Reveal className="entry" key={e.title + e.place}>
          <span>{e.dates}</span>
          <h3>{e.title}</h3>
          <span>
            {e.place}, {e.location}
          </span>
          {e.description && <p>{e.description}</p>}
        </Reveal>
      ))}
    </div>
  )
}
