export interface Project {
  id: number
  title: string
  description: string
  result?: string
  tech: string[]
  category: string
  year: string
  image?: string
  imageAlt?: string
  githubUrl?: string
  liveUrl?: string
}
