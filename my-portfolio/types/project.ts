export interface Project {
  id: number
  title: string
  description: string
  result?: string
  tech: string[]
  category: string
  year: string
  githubUrl?: string
  liveUrl?: string
}
