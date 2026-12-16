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
  /** Dutch texts for /nl; anything left out falls back to English. */
  nl?: ProjectTranslation
}

/** The Dutch version of a project's texts. Every field is optional. */
export type ProjectTranslation = {
  title?: string
  summary?: string
  description?: string
  whatILearned?: string[]
  /** Alt text per screenshot, in the same order as `images`. */
  imageAlts?: string[]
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
  /** One line on the kind of role you want; shown on the Contact page and in the contact block. */
  lookingFor?: string
  /** Dutch texts for /nl; anything left out falls back to English. */
  nl?: ProfileTranslation
}

/** The Dutch version of the profile's texts. Every field is optional. */
export type ProfileTranslation = Partial<
  Pick<Profile, 'title' | 'tagline' | 'bio' | 'location' | 'lookingFor'>
>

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

/** A "read more" link: a site path (/projects/…) or an https URL. */
export type AboutLink = { label: string; to: string }

export type AboutFact = { label: string; value: string }

export type AboutCard = { title: string; text: string; link?: AboutLink }

export type AboutStep = {
  when: string
  title: string
  place?: string
  text: string
  link?: AboutLink
}

export const aboutIcons = ['dance', 'mountain', 'language', 'heart', 'code', 'star'] as const
export type AboutIcon = (typeof aboutIcons)[number]

export type AboutHobby = AboutCard & { icon: AboutIcon }

/** The About page, stored in Firestore at profile/about. */
export type About = {
  /** Paragraphs separated by a blank line. */
  intro: string
  facts: AboutFact[]
  strengths: AboutCard[]
  /** Newest first. */
  journey: AboutStep[]
  beyondCode: AboutHobby[]
}

/** Everything the public pages show, as served by /api/content. */
export type Content = {
  profile: Profile
  about?: About
  /** The Dutch About page (profile/about-nl); /nl shows the English one while it's missing. */
  aboutNl?: About
  skills: Skill[]
  projects: Project[]
}
