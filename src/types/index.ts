// Shapes of the Firestore documents (see the plan's data model).

export type RepoLink = { label: string; url: string }

/** A screenshot: `src` is a path in public/ (e.g. /projects/my-app/cover.webp) or a URL. */
export type ProjectImage = { src: string; alt: string }

export type ProjectStatus = 'finished' | 'in-progress' | 'archived'

export type Project = {
  id: string
  title: string
  slug: string
  summary: string
  description: string
  whatILearned: string[]
  skillIds: string[]
  repoUrls: RepoLink[]
  liveUrl?: string
  /** Screenshots; the first one is the cover. */
  images: ProjectImage[]
  status: ProjectStatus
  featured: boolean
  order: number
  startDate: string
  endDate?: string
  published: boolean
}

export type SkillCategory = 'language' | 'framework' | 'tool' | 'soft'

export type Skill = {
  id: string
  name: string
  category: SkillCategory
  /** Shown in the orbit on the homepage. */
  highlight?: boolean
  iconKey?: string
}

export type Profile = {
  name: string
  title: string
  tagline: string
  bio: string
  location: string
  avatarUrl?: string
  cvPdfUrl?: string
  email: string
  githubUrl: string
  linkedinUrl?: string
  openToWork: boolean
}

export type Experience = {
  id: string
  role: string
  company: string
  startDate: string
  endDate?: string
  description: string
  skillIds: string[]
}

export type Education = {
  id: string
  school: string
  degree: string
  startDate: string
  endDate?: string
}

/** Everything the public pages show, as served by /api/content. */
export type Content = { profile: Profile; skills: Skill[]; projects: Project[] }
