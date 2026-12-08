import type { Profile, Project, Skill } from '../types/index.ts'

// Sample content used until Firestore is connected. Replace the [placeholders] with your own.

export const profile: Profile = {
  name: 'Kelly De Clercq',
  title: 'Full-stack developer',
  tagline: 'I build scalable web applications with modern technologies.',
  bio: 'I am a passionate full-stack developer with experience in building responsive and efficient web applications but love figuring out and building backend systems as well. I enjoy solving complex problems and staying up-to-date with the latest industry trends. ',
  location: 'Eeklo, Belgium',
  email: 'kelly.declercq.developer@hotmail.com',
  githubUrl: 'https://github.com/kellydeclercq',
  linkedinUrl: 'https://www.linkedin.com/in/kelly-d-b7a1161b1/',
  openToWork: true,
}

export const skills: Skill[] = [
  { highlight: true, id: 'react', name: 'React', category: 'framework' },
  { highlight: true, id: 'typescript', name: 'TypeScript', category: 'language' },
  { id: 'javascript', name: 'JavaScript', category: 'language' },
  { id: 'nodejs', name: 'Node.js', category: 'framework' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'framework' },
  { id: 'sql', name: 'SQL', category: 'language' },
  { id: 'firebase', name: 'Firebase', category: 'tool' },
  { highlight: true, id: 'git', name: 'Git', category: 'tool' },
  { highlight: true, id: 'docker', name: 'Docker', category: 'tool' },
]

const learned = ['[Skill or lesson one]', '[Skill or lesson two]', '[Skill or lesson three]']

export const projects: Project[] = [
  {
    id: 'p1',
    slug: 'project-one',
    title: '[Project one]',
    summary: '[One line: what it does and who it is for.]',
    description:
      '[The problem: why did this project exist? Who had the problem?]\n\n[What you built: what the app does, your role, the interesting technical choices.]',
    whatILearned: learned,
    skillIds: ['react', 'typescript', 'firebase', 'tailwind'],
    repoUrls: [{ label: '[Frontend repo]', url: 'https://github.com/kellydeclercq' }],
    liveUrl: 'https://example.com',
    images: [],
    status: 'finished',
    featured: true,
    order: 1,
    startDate: '2025-02',
    endDate: '2025-06',
    published: true,
  },
  {
    id: 'p2',
    slug: 'project-two',
    title: '[Project two]',
    summary: '[One line: what it does and who it is for.]',
    description: '[The problem.]\n\n[What you built.]',
    whatILearned: learned,
    skillIds: ['nodejs', 'sql', 'docker'],
    repoUrls: [
      { label: '[Frontend repo]', url: 'https://github.com/kellydeclercq' },
      { label: '[Backend repo]', url: 'https://github.com/kellydeclercq' },
    ],
    images: [],
    status: 'in-progress',
    featured: true,
    order: 2,
    startDate: '2026-01',
    published: true,
  },
  {
    id: 'p3',
    slug: 'project-three',
    title: '[Project three]',
    summary: '[One line: what it does and who it is for.]',
    description: '[The problem.]\n\n[What you built.]',
    whatILearned: learned,
    skillIds: ['javascript', 'git'],
    repoUrls: [{ label: '[Repo]', url: 'https://github.com/kellydeclercq' }],
    images: [],
    status: 'archived',
    featured: false,
    order: 3,
    startDate: '2024-09',
    endDate: '2024-12',
    published: true,
  },
]
