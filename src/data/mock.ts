import dutch from '../../content/portfolio.nl.json'
import type { About, Profile, Project, Skill } from '../types/index.ts'

// Sample content used until Firestore is connected. Replace the [placeholders] with your own.
// The Dutch texts come from content/portfolio.nl.json, the same file `yarn upload:dutch` uses.

export const profile: Profile = {
  name: 'Kelly De Clercq',
  title: 'Full-stack developer',
  tagline: 'I build scalable web applications with modern technologies.',
  bio: 'I am a passionate full-stack developer with experience in building responsive and efficient web applications but love figuring out and building backend systems as well. I enjoy solving complex problems and staying up-to-date with the latest industry trends. ',
  location: 'Sint-Laureins, Belgium',
  email: 'kelly.declercq.developer@hotmail.com',
  githubUrl: 'https://github.com/kellydeclercq',
  linkedinUrl: 'https://www.linkedin.com/in/kelly-d-b7a1161b1/',
  openToWork: true,
  lookingFor:
    "I'm open to junior and medior full-stack, .NET and React roles in Belgium: on-site, hybrid or remote.",
  nl: dutch.profile,
}

export const about: About = {
  intro:
    "I'm a full-stack and mobile developer who came to software from healthcare. From 2020 to 2024 I worked as an occupational therapist, in care and coordination.\n\n" +
    'That work taught me to listen first, to bring structure to messy real-world problems, and to keep the people who use a solution at the centre. I now bring that mindset to code: I build everything from database schemas and secure APIs to web and mobile interfaces, CI/CD pipelines and local AI workflows.',
  facts: [
    { label: 'Studying', value: 'Associate Degree in Programming · HoGent' },
    { label: 'Graduating', value: 'January 2027' },
    { label: 'Internship', value: 'Full-stack developer · Volvo Cars, Ghent' },
  ],
  strengths: [
    {
      title: 'From care to code',
      text: 'Four years as an occupational therapist (2020–2024) gave me human-centred thinking, clear communication with stakeholders and a structured way of solving problems. I bring that to technical teams.',
    },
    {
      title: 'Enterprise-ready',
      text: 'In my internship at Volvo Cars I work as a full member of a DevOps team: building internal HR tooling in C# and Razor Pages, running CI/CD pipelines and Kubernetes environments, and automating deployments with GitOps.',
    },
    {
      title: 'End-to-end ownership',
      text: 'I like to understand and build the whole thing: database design, secure APIs, responsive web and mobile interfaces, CI/CD pipelines and local AI automation.',
      link: { label: 'Browse my skills', to: '/skills' },
    },
  ],
  journey: [
    {
      when: 'Sep 2026 – present',
      title: 'Full-stack developer intern · People Experience IT',
      place: 'Volvo Cars, Ghent',
      text: 'Graduation internship in the IT team that supports HR. I build internal tooling that gives HR and production teams real-time insight they used to lack, develop the backend and frontend in C# and Razor Pages, set up and maintain CI/CD pipelines and Kubernetes environments, and implement GitOps workflows for automated deployments.',
      link: { label: 'Read about the project', to: '/projects/volvo-punches-dashboard' },
    },
    {
      when: 'Feb 2025 – Jan 2027',
      title: 'Associate Degree in Programming',
      place: 'HoGent',
      text: 'Full-stack web and mobile development: C# and .NET, React and React Native, relational and NoSQL databases, cloud, identity and DevOps, in solo and team projects.',
      link: { label: 'See my projects', to: '/projects' },
    },
    {
      when: '2020 – 2024',
      title: 'Occupational therapist',
      place: 'IMENS · Ghent area',
      text: 'Care and coordination, part-time: working closely with clients and multidisciplinary care teams, communicating clearly, planning and solving practical problems with the person at the centre.',
    },
    {
      when: '2017 – 2020',
      title: 'Bachelor in Occupational Therapy',
      place: 'HoGent',
      text: 'Graduated with distinction.',
    },
  ],
  beyondCode: [
    {
      icon: 'dance',
      title: 'Contemporary dance',
      text: 'I choreograph, dance and teach with my company Compagnie Cordava in Ghent, and I built its website. Since 2021 I have also taught jazz, modern, urban and hip-hop classes to children and adults as a freelance dance teacher.',
      link: { label: 'See the website project', to: '/projects/compagnie-cordava' },
    },
    {
      icon: 'heart',
      title: 'Off-grid campervan life',
      text: 'I travel off-grid in a campervan I converted myself, together with my two dogs.',
    },
    {
      icon: 'mountain',
      title: 'Hiking and snowboarding',
      text: 'Whenever I can, I head into the mountains: hiking in summer, snowboarding in winter.',
    },
  ],
}

export const aboutNl = dutch.about as About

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
    nl: {
      title: '[Project een]',
      summary: '[Eén zin: wat het doet en voor wie.]',
    },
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
