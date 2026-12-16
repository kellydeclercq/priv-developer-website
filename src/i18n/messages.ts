import type { ProjectStatus, SkillCategory } from '../types'
import type { Locale } from './locale.ts'

// Every text the public pages show that doesn't come from Firestore. The Dutch version must
// have the same keys (TypeScript checks it). Write each language as a native speaker would
// say it, not word for word: "Selected work" is "Een greep uit mijn werk", not "Geselecteerd werk".

const en = {
  nav: {
    label: 'Main',
    projects: 'Projects',
    skills: 'Skills',
    about: 'About',
    contact: 'Contact',
    home: (name: string) => `${name}, home`,
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    skipToContent: 'Skip to content',
  },
  common: {
    downloadCv: 'Download CV',
    getInTouch: 'Get in touch',
    openToWork: 'Open to work',
    email: 'Email',
    basedIn: 'Based in',
    opensInNewTab: '(opens in a new tab)',
    allProjects: 'All projects',
    whatILearned: 'What I learned',
    now: 'present',
  },
  status: {
    finished: 'Finished',
    'in-progress': 'In progress',
    archived: 'Archived',
  } satisfies Record<ProjectStatus, string>,
  home: {
    greeting: "Hi, I'm",
    viewProjects: 'View projects',
    coreStack: 'Core stack',
    selectedWork: 'Selected work',
  },
  contactCta: {
    title: "Let's build something together",
    fallback: 'Have a role or a project in mind? I would love to hear about it.',
  },
  projects: {
    title: 'Projects',
    intro: "Things I've built, and what each one taught me.",
    readMore: 'Read more',
    code: 'Code',
    liveDemo: 'Live demo',
  },
  project: {
    problem: 'The problem',
    built: 'What I built',
    screenshots: 'Screenshots',
    techStack: 'Tech stack',
    repositories: 'Repositories',
    githubRepo: 'GitHub repo',
    moreProjects: 'More projects',
    viewCover: (alt: string) => `View screenshot full screen: ${alt}`,
    viewScreenshot: (n: number, alt: string) => `View screenshot ${n} full screen: ${alt}`,
  },
  lightbox: {
    label: 'Screenshot viewer',
    close: 'Close',
    previous: 'Previous screenshot',
    next: 'Next screenshot',
  },
  skills: {
    title: 'Skills',
    intro: 'Every skill links to the projects where I used it.',
    categories: {
      language: 'Languages',
      framework: 'Frameworks & libraries',
      tool: 'Tools & platforms',
      soft: 'Soft skills',
    } satisfies Record<SkillCategory, string>,
    usedIn: (count: number) => `Used in ${count} ${count === 1 ? 'project' : 'projects'}`,
    alsoFamiliar: 'Also familiar with',
  },
  about: {
    title: 'About me',
    greeting: (firstName: string) => `Hi, I'm ${firstName}.`,
    quickFacts: 'Quick facts',
    whatIBring: 'What I bring',
    journey: 'My journey',
    beyondCode: 'Beyond code',
    placeholderTitle: 'About',
    placeholder: 'Nothing here yet.',
  },
  contact: {
    title: 'Get in touch',
    intro:
      'Have a role, a project or a question? Email is the quickest way to reach me; you can also find me on LinkedIn.',
    writeEmail: 'Write an email',
    copyEmail: 'Copy email',
    copied: '✓ Copied',
    copiedStatus: 'Email address copied',
    copyFailed: "Copying didn't work here: select the address above instead.",
    recruiter: 'Recruiter?',
    recruiterTip:
      'Mention the role, the team and where it is based, so I can give you a useful answer straight away.',
    linkedinText: 'Experience, education and recommendations',
  },
  errors: {
    notFoundTitle: 'Lost in space',
    notFound: "This page doesn't exist, or it drifted off.",
    projectNotFoundTitle: 'Project not found',
    projectNotFound: "There's no project at this address.",
    errorTitle: 'Something went wrong',
    error: "The content couldn't be loaded. Please try again, or go back to the homepage.",
    backHome: 'Back to home',
    tryAgain: 'Try again',
    loadFailed: "The content couldn't be loaded. Please try again in a moment.",
  },
}

export type Messages = typeof en

const nl: Messages = {
  nav: {
    label: 'Hoofdmenu',
    projects: 'Projecten',
    skills: 'Vaardigheden',
    about: 'Over mij',
    contact: 'Contact',
    home: (name) => `${name}, startpagina`,
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
    language: 'Taal',
    skipToContent: 'Naar de inhoud',
  },
  common: {
    downloadCv: 'Download mijn cv',
    getInTouch: 'Neem contact op',
    openToWork: 'Beschikbaar',
    email: 'E-mail',
    basedIn: 'Woonplaats',
    opensInNewTab: '(opent in een nieuw tabblad)',
    allProjects: 'Alle projecten',
    whatILearned: 'Wat ik heb geleerd',
    now: 'heden',
  },
  status: {
    finished: 'Afgerond',
    'in-progress': 'In ontwikkeling',
    archived: 'Gearchiveerd',
  },
  home: {
    greeting: 'Hallo, ik ben',
    viewProjects: 'Bekijk mijn projecten',
    coreStack: 'Mijn kerntechnologieën',
    selectedWork: 'Een greep uit mijn werk',
  },
  contactCta: {
    title: 'Zin om samen iets te bouwen?',
    fallback: 'Heb je een vacature of een project in gedachten? Ik hoor het graag.',
  },
  projects: {
    title: 'Projecten',
    intro: 'Wat ik heb gebouwd, en wat ik er telkens van heb geleerd.',
    readMore: 'Lees meer',
    code: 'Code',
    liveDemo: 'Live demo',
  },
  project: {
    problem: 'Het probleem',
    built: 'Wat ik heb gebouwd',
    screenshots: 'Screenshots',
    techStack: 'Techstack',
    repositories: 'Repositories',
    githubRepo: 'GitHub-repo',
    moreProjects: 'Meer projecten',
    viewCover: (alt) => `Screenshot schermvullend bekijken: ${alt}`,
    viewScreenshot: (n, alt) => `Screenshot ${n} schermvullend bekijken: ${alt}`,
  },
  lightbox: {
    label: 'Screenshots bekijken',
    close: 'Sluiten',
    previous: 'Vorige screenshot',
    next: 'Volgende screenshot',
  },
  skills: {
    title: 'Vaardigheden',
    intro: 'Bij elke vaardigheid zie je in welke projecten ik ze heb gebruikt.',
    categories: {
      language: 'Programmeertalen',
      framework: 'Frameworks en libraries',
      tool: 'Tools en platformen',
      soft: 'Soft skills',
    },
    usedIn: (count) => `Gebruikt in ${count} ${count === 1 ? 'project' : 'projecten'}`,
    alsoFamiliar: 'Ook vertrouwd met',
  },
  about: {
    title: 'Over mij',
    greeting: (firstName) => `Hallo, ik ben ${firstName}.`,
    quickFacts: 'In het kort',
    whatIBring: 'Wat ik in huis heb',
    journey: 'Mijn traject',
    beyondCode: 'Naast het programmeren',
    placeholderTitle: 'Over mij',
    placeholder: 'Hier staat nog niets.',
  },
  contact: {
    title: 'Neem contact op',
    intro:
      'Heb je een vacature, een project of een vraag? Via e-mail bereik je me het snelst, maar je vindt me ook op LinkedIn.',
    writeEmail: 'Stuur me een e-mail',
    copyEmail: 'Kopieer e-mailadres',
    copied: '✓ Gekopieerd',
    copiedStatus: 'E-mailadres gekopieerd',
    copyFailed: 'Kopiëren lukte hier niet: selecteer het adres hierboven.',
    recruiter: 'Recruiter?',
    recruiterTip:
      'Vermeld de functie, het team en de standplaats, dan kan ik je meteen een gericht antwoord geven.',
    linkedinText: 'Ervaring, opleiding en aanbevelingen',
  },
  errors: {
    notFoundTitle: 'Verdwaald in de ruimte',
    notFound: 'Deze pagina bestaat niet, of ze is weggedreven.',
    projectNotFoundTitle: 'Project niet gevonden',
    projectNotFound: 'Op dit adres staat geen project.',
    errorTitle: 'Er ging iets mis',
    error:
      'De inhoud kon niet geladen worden. Probeer het opnieuw of ga terug naar de startpagina.',
    backHome: 'Terug naar de startpagina',
    tryAgain: 'Opnieuw proberen',
    loadFailed: 'De inhoud kon niet geladen worden. Probeer het straks opnieuw.',
  },
}

export const messages: Record<Locale, Messages> = { en, nl }
