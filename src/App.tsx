import architectureIllustration from './assets/architecture-illustration.jpg'
import profilePic from './assets/profile.png'
import {
  SiAngular,
  SiBootstrap,
  SiClaude,
  SiEslint,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGithubcopilot,
  SiGithubpages,
  SiGoogleanalytics,
  SiGooglegemini,
  SiJest,
  SiJira,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNgrx,
  SiNodedotjs,
  SiNuxt,
  SiOpenai,
  SiOxc,
  SiPrettier,
  SiPython,
  SiRadixui,
  SiReact,
  SiShadcnui,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiUbuntu,
  SiV0,
  SiVercel,
  SiVite,
  SiVitest,
  SiVuedotjs,
  SiVuetify,
} from 'react-icons/si'
import { BiLogoVuejs } from 'react-icons/bi'

import {
  Bot,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  CircleUserRound,
  Code2,
  Database,
  Download,
  ExternalLink,
  FolderCode,
  Globe,
  Globe2,
  GraduationCap,
  Kanban,
  Languages,
  Layers,
  Mail,
  MapPin,
  Menu,
  MousePointerClick,
  Palette,
  Phone,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Waypoints,
  X,
} from 'lucide-react'
import { useEffect, useState, type ComponentType, type Dispatch, type SetStateAction } from 'react'
import ReactGA from 'react-ga4'
import myCV from './assets/Ajin_Gopi_CV_ATS.pdf'
import myCV_DE from './assets/Ajin_Gopi_CV_ATS_DE.pdf'
import VueRolesPanel from './components/VueRolesPanel'
import AngularProjectsPanel from './components/AngularProjectsPanel'

const GA = ReactGA
const copyrightYear = new Date().getFullYear()

const translations = {
  EN: {
    role: 'Frontend Architect',
    profileTab: 'Profile',
    rolesTab: 'Roles and Responsibilities',
    projectsTab: 'Projects',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    downloadCv: 'Download CV (EN)',
    openToWorkBadge: 'Open to Opportunities',
    openToWorkRole1: 'Senior Frontend Developer',
    openToWorkRole2: 'Senior Fullstack Developer (Frontend Focus)',
    coreFrameworks: 'Frameworks',
    uiDesign: 'UI & Design',
    engineering: 'Engineering',
    backendTitle: 'Technical Versatility & Full-Stack Context',
    backendDesc:
      'In addition to my core focus on Frontend Architecture, I have professional experience handling backend tasks across various projects. I am comfortable working with server-side logic and databases, and I am ready to leverage these skills for full-stack opportunities as they arise.',
    aiTitle: 'AI-Assisted Development',
    aiBadge: 'Since 2023',
    aiDesc:
      'Using AI-assisted tools in daily engineering workflows since 2023, accelerating delivery and refactoring while upholding architectural standards, peer reviews, and automated quality gates.',
    communicationTitle: 'Communication',
    communicationDesc:
      'Leveraging native-level English for global leadership while actively integrating into the German professional landscape.',
    englishTitle: 'English',
    englishTag: 'Fluent',
    englishSkill1: 'Advanced Reading, Writing & Speaking',
    englishSkill2: 'Direct Stakeholder & Client Collaboration',
    deutschTitle: 'Deutsch',
    deutschTag: 'B1 CERTIFIED',
    deutschCert: 'Communication with native speakers in everyday life',
    deutschCourse: 'Active and daily vocabulary expansion',
    footer: 'B.Tech • Computer Science & Engineering • 2010 • MG University',
    githubLabel: 'View source on GitHub',
  },
  DE: {
    role: 'Frontend-Architekt',
    profileTab: 'Profil',
    rolesTab: 'Rollen & Verantwortung',
    projectsTab: 'Projekte',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    downloadCv: 'CV herunterladen (DE)',
    openToWorkBadge: 'Offen für neue Rollen',
    openToWorkRole1: 'Senior Frontend Developer',
    openToWorkRole2: 'Senior Fullstack Developer (Frontend-Fokus)',
    coreFrameworks: 'Frameworks',
    uiDesign: 'UI & Design',
    engineering: 'Ingenieurwesen',
    backendTitle: 'Technische Vielseitigkeit & Full-Stack-Kontext',
    backendDesc:
      'Zusätzlich zu meinem Kernfokus auf Frontend-Architektur habe ich berufliche Erfahrung in der Bearbeitung von Backend-Aufgaben in verschiedenen Projekten. Ich bin komfortabel mit serverseitiger Logik und Datenbanken und bin bereit, diese Fähigkeiten für Full-Stack-Möglichkeiten zu nutzen.',
    aiTitle: 'KI-gestützte Entwicklung',
    aiBadge: 'Seit 2023',
    aiDesc:
      'Seit 2023 täglicher Einsatz KI-gestützter Entwicklungswerkzeuge für höhere Umsetzungsgeschwindigkeit bei gleichbleibender Architekturqualität, Code-Reviews und automatisierten Qualitätsprüfungen.',
    communicationTitle: 'Kommunikation',
    communicationDesc:
      'Meine native englische Sprachkompetenz für globale Führung nutzen, während ich mich aktiv in die deutsche Fachlandschaft integriere.',
    englishTitle: 'Englisch',
    englishTag: 'Gute Kenntnisse',
    englishSkill1: 'Fortgeschrittene Text-, Schreib- und Sprachfertigkeit',
    englishSkill2: 'Direkte Zusammenarbeit mit Stakeholdern & Kunden',
    deutschTitle: 'Deutsch',
    deutschTag: 'B1 ZERTIFIZIERT',
    deutschCert: 'Direkte Kommunikation mit Muttersprachlern im Alltag',
    deutschCourse: 'Aktive und tägliche Wortschatzerweiterung',
    footer: 'B.Tech • Informatik & Ingenieurwesen • 2010 • MG Universität',
    githubLabel: 'Quellcode auf GitHub ansehen',
  },
} as const

type Language = keyof typeof translations
type Tab = 'profile' | 'roles' | 'projects'

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>

type SkillItem = {
  name: string
  icon: IconComponent
  colorClass: string
}

const coreFrameworkItems: readonly SkillItem[] = [
  { name: 'React', icon: SiReact, colorClass: 'text-sky-500 dark:text-sky-400' },
  { name: 'Vue 2 / 3', icon: SiVuedotjs, colorClass: 'text-emerald-600 dark:text-emerald-400' },
  { name: 'Angular', icon: SiAngular, colorClass: 'text-red-600 dark:text-red-400' },
  { name: 'TypeScript', icon: SiTypescript, colorClass: 'text-blue-600 dark:text-blue-400' },
  { name: 'Next.js', icon: SiNextdotjs, colorClass: 'text-slate-900 dark:text-slate-100' },
  { name: 'Nuxt', icon: SiNuxt, colorClass: 'text-emerald-500 dark:text-emerald-400' },
  { name: 'Vite', icon: SiVite, colorClass: 'text-violet-600 dark:text-violet-400' },
  { name: 'Module Federation', icon: Boxes, colorClass: 'text-indigo-600 dark:text-indigo-400' },
  { name: 'NgRx', icon: SiNgrx, colorClass: 'text-purple-600 dark:text-purple-400' },
  { name: 'Vitest', icon: SiVitest, colorClass: 'text-lime-600 dark:text-lime-400' },
  { name: 'Jest', icon: SiJest, colorClass: 'text-rose-600 dark:text-rose-400' },
  { name: 'Testing Library', icon: SiTestinglibrary, colorClass: 'text-red-500 dark:text-red-400' },
]

const uiDesignItems: readonly SkillItem[] = [
  { name: 'Tailwind CSS', icon: SiTailwindcss, colorClass: 'text-cyan-500 dark:text-cyan-400' },
  { name: 'MUI', icon: SiMui, colorClass: 'text-blue-600 dark:text-blue-400' },
  { name: 'Vuetify', icon: SiVuetify, colorClass: 'text-sky-500 dark:text-sky-400' },
  { name: 'Angular Material', icon: SiAngular, colorClass: 'text-red-600 dark:text-red-400' },
  { name: 'Shadcn UI', icon: SiShadcnui, colorClass: 'text-slate-900 dark:text-slate-100' },
  { name: 'Radix UI', icon: SiRadixui, colorClass: 'text-slate-900 dark:text-slate-100' },
  { name: 'Bootstrap', icon: SiBootstrap, colorClass: 'text-purple-600 dark:text-purple-400' },
  {
    name: 'Shadow DOM & Design Tokens',
    icon: Layers,
    colorClass: 'text-blue-600 dark:text-blue-400',
  },
  { name: 'Figma', icon: SiFigma, colorClass: 'text-orange-500 dark:text-orange-400' },
]

const engineeringItems: readonly SkillItem[] = [
  { name: 'Git', icon: SiGit, colorClass: 'text-orange-600 dark:text-orange-400' },
  { name: 'GitHub', icon: SiGithub, colorClass: 'text-slate-900 dark:text-slate-100' },
  {
    name: 'GitHub Actions',
    icon: SiGithubactions,
    colorClass: 'text-blue-600 dark:text-blue-400',
  },
  { name: 'ESLint', icon: SiEslint, colorClass: 'text-indigo-600 dark:text-indigo-400' },
  { name: 'Oxlint / Oxfmt', icon: SiOxc, colorClass: 'text-teal-600 dark:text-teal-400' },
  { name: 'Prettier', icon: SiPrettier, colorClass: 'text-amber-500 dark:text-amber-400' },
  { name: 'Husky', icon: ShieldCheck, colorClass: 'text-emerald-600 dark:text-emerald-400' },
  { name: 'Vercel', icon: SiVercel, colorClass: 'text-slate-900 dark:text-slate-100' },
  { name: 'GitHub Pages', icon: SiGithubpages, colorClass: 'text-slate-700 dark:text-slate-200' },
  {
    name: 'Google Analytics (GA4)',
    icon: SiGoogleanalytics,
    colorClass: 'text-amber-600 dark:text-amber-400',
  },
  { name: 'Kanban', icon: Kanban, colorClass: 'text-blue-600 dark:text-blue-400' },
  { name: 'JIRA', icon: SiJira, colorClass: 'text-blue-600 dark:text-blue-400' },
  { name: 'Browserstack', icon: Globe, colorClass: 'text-amber-600 dark:text-amber-400' },
  { name: 'Ubuntu', icon: SiUbuntu, colorClass: 'text-orange-600 dark:text-orange-400' },
]

const backendHighlights: readonly SkillItem[] = [
  {
    name: 'API Design & Integration',
    icon: Waypoints,
    colorClass: 'text-blue-600 dark:text-blue-400',
  },
  {
    name: 'Node.js / Express',
    icon: SiNodedotjs,
    colorClass: 'text-emerald-600 dark:text-emerald-400',
  },
  { name: 'Python / PHP', icon: SiPython, colorClass: 'text-blue-600 dark:text-blue-400' },
  {
    name: 'MongoDB / MySQL',
    icon: SiMongodb,
    colorClass: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    name: 'Monolithic & Microservice Architecture',
    icon: Boxes,
    colorClass: 'text-slate-600 dark:text-slate-300',
  },
  {
    name: 'Open to Full-Stack Projects',
    icon: Target,
    colorClass: 'text-blue-600 dark:text-blue-400',
  },
]

const aiTools: readonly SkillItem[] = [
  { name: 'Claude', icon: SiClaude, colorClass: 'text-orange-600 dark:text-orange-400' },
  { name: 'Cursor', icon: MousePointerClick, colorClass: 'text-slate-700 dark:text-slate-200' },
  {
    name: 'GitHub Copilot',
    icon: SiGithubcopilot,
    colorClass: 'text-slate-900 dark:text-slate-100',
  },
  { name: 'Codex', icon: Terminal, colorClass: 'text-slate-700 dark:text-slate-200' },
  { name: 'Gemini', icon: SiGooglegemini, colorClass: 'text-blue-600 dark:text-blue-400' },
  { name: 'ChatGPT', icon: SiOpenai, colorClass: 'text-slate-900 dark:text-slate-100' },
  { name: 'DeepSeek', icon: BrainCircuit, colorClass: 'text-blue-600 dark:text-blue-400' },
  { name: 'Cline', icon: Bot, colorClass: 'text-slate-700 dark:text-slate-200' },
  { name: 'v0', icon: SiV0, colorClass: 'text-slate-900 dark:text-slate-100' },
]

const SkillBadge = ({ item }: { item: SkillItem }) => {
  const Icon = item.icon
  return (
    <span className="ds-meta ds-chip inline-flex items-center gap-1.5 px-2.5 py-1 font-mono">
      <Icon className={`h-3.5 w-3.5 shrink-0 ${item.colorClass}`} aria-hidden={true} />
      <span>{item.name}</span>
    </span>
  )
}

const UkFlagIcon = () => (
  <svg
    viewBox="0 0 28 20"
    className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-slate-900/15 dark:ring-white/15"
    aria-hidden="true"
  >
    <rect width="28" height="20" fill="#012169" />
    <path d="M0 0L28 20M28 0L0 20" stroke="#ffffff" strokeWidth="4" />
    <path d="M0 0L28 20M28 0L0 20" stroke="#C8102E" strokeWidth="2" />
    <path d="M14 0V20M0 10H28" stroke="#ffffff" strokeWidth="6" />
    <path d="M14 0V20M0 10H28" stroke="#C8102E" strokeWidth="3.5" />
  </svg>
)

const GermanyFlagIcon = () => (
  <svg
    viewBox="0 0 28 20"
    className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-slate-900/15 dark:ring-white/15"
    aria-hidden="true"
  >
    <rect width="28" height="6.67" y="0" fill="#111827" />
    <rect width="28" height="6.67" y="6.67" fill="#DD0000" />
    <rect width="28" height="6.67" y="13.33" fill="#FFCE00" />
  </svg>
)

type TopNavProps = {
  lang: Language
  setLang: Dispatch<SetStateAction<Language>>
  sendGaEvent: (category: string, action: string, label: string) => void
  activeTab: Tab
  setActiveTab: Dispatch<SetStateAction<Tab>>
}

const TopNav = ({ lang, setLang, sendGaEvent, activeTab, setActiveTab }: TopNavProps) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const t = translations[lang]

  const tabs = [
    { id: 'profile', label: t.profileTab, icon: CircleUserRound },
    { id: 'roles', label: t.rolesTab, icon: BriefcaseBusiness },
    { id: 'projects', label: t.projectsTab, icon: FolderCode },
  ] as const

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const handleTabSelect = (tabId: Tab) => {
    if (activeTab !== tabId) {
      sendGaEvent('UI', 'Tab Switching', tabId)
    }
    setActiveTab(tabId)
    setMenuOpen(false)
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleLanguageSelect = (next: Language) => {
    if (lang === next) return
    setLang(next)
    sendGaEvent('UI', 'Language Toggle', next)
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Left: Mobile Hamburger + Brand (Big Name, Smaller Designation) */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:bg-slate-700 dark:hover:text-blue-400 md:hidden"
            >
              <Menu size={20} aria-hidden="true" />
            </button>

            <div className="min-w-0 text-left">
              <h1 className="ds-brand truncate font-bold text-slate-900 dark:text-white">
                Ajin Gopi
              </h1>
              <p className="ds-overline mt-0.5 truncate font-semibold text-blue-600 dark:text-blue-400">
                {t.role}
              </p>
            </div>
          </div>

          {/* Right: Desktop Tabs + EN/DE Language Switcher */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              id="portfolio-tabs"
              role="tablist"
              aria-label="Portfolio sections"
              className="hidden items-center gap-1 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 dark:border-slate-700/80 dark:bg-slate-800/70 md:flex"
            >
              {tabs.map((tab) => {
                const isSelected = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`${tab.id}-tab`}
                    aria-selected={isSelected}
                    aria-controls={`${tab.id}-panel`}
                    onClick={() => handleTabSelect(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold tracking-tight whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-xs dark:bg-blue-500'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white'
                    }`}
                  >
                    <tab.icon size={15} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            <fieldset
              aria-label="Language switcher"
              className="m-0 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50/90 p-0.5 shadow-2xs dark:border-slate-700 dark:bg-slate-800/80"
            >
              <Globe
                className="ml-2 h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />
              <div className="relative grid grid-cols-2 items-center">
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-blue-600 shadow-2xs transition-transform duration-200 ease-out dark:bg-blue-500 ${
                    lang === 'DE' ? 'translate-x-full' : 'translate-x-0'
                  }`}
                />
                {(['EN', 'DE'] as const).map((code) => {
                  const isActive = lang === code
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleLanguageSelect(code)}
                      className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {code}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          </div>
        </div>
      </header>

      {/* Mobile Left Slide-Over Overlay Drawer */}
      <button
        type="button"
        tabIndex={-1}
        data-testid="mobile-nav-backdrop"
        aria-label={t.closeMenu}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-50 border-0 bg-slate-950/50 p-0 backdrop-blur-[2px] transition-opacity duration-300 ease-out md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[82vw] flex-col border-r border-slate-200 bg-white shadow-2xl transition-transform duration-300 ease-out dark:border-slate-800 dark:bg-slate-900 md:hidden ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="text-left">
            <p className="ds-card-title font-bold text-slate-900 dark:text-white">Ajin Gopi</p>
            <p className="ds-overline mt-0.5 font-semibold text-blue-600 dark:text-blue-400">
              {t.role}
            </p>
          </div>

          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            aria-label={t.closeMenu}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile sections" className="flex flex-1 flex-col gap-1.5 p-4">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                aria-current={isSelected ? 'page' : undefined}
                onClick={() => handleTabSelect(tab.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                  isSelected
                    ? 'bg-blue-50 text-blue-600 ring-1 ring-blue-200/80 dark:bg-blue-950/60 dark:text-blue-400 dark:ring-blue-800/70'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <tab.icon size={18} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="border-t border-slate-200 px-5 py-4 text-left text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Dresden, Germany • EN / DE
        </div>
      </aside>
    </>
  )
}

type ProfileSidebarProps = {
  lang: Language
  sendGaEvent: (category: string, action: string, label: string) => void
}

const ProfileSidebar = ({ lang, sendGaEvent }: ProfileSidebarProps) => {
  const t = translations[lang]

  return (
    <aside
      aria-label="Personal information"
      className="ds-card flex flex-col gap-[var(--ds-space-card-gap)]"
    >
      {/* Open-to-Opportunities Status, Profile Photo, Primary Frameworks & Target Roles */}
      <div className="flex flex-col items-center gap-3.5 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 dark:border-slate-700 dark:bg-slate-800/70">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="ds-overline font-mono font-semibold text-slate-600 dark:text-slate-300">
            {t.openToWorkBadge}
          </span>
        </div>

        <div className="relative">
          <img
            src={profilePic}
            alt="Ajin Gopi"
            className="h-28 w-28 rounded-full object-contain ring-4 ring-blue-50 shadow-sm dark:ring-slate-700/80"
          />
        </div>

        <div
          aria-label="Primary frameworks"
          className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 dark:border-slate-700 dark:bg-slate-900/60"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
            <SiReact className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            React
          </span>
          <span className="text-slate-300 dark:text-slate-600">•</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
            <SiAngular className="h-4 w-4 text-red-600 dark:text-red-400" aria-hidden="true" />
            Angular
          </span>
          <span className="text-slate-300 dark:text-slate-600">•</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
            <BiLogoVuejs
              className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            Vue
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <span className="ds-meta inline-flex items-center rounded-md border border-slate-200 bg-slate-50/80 px-2.5 py-1 font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
            {t.openToWorkRole1}
          </span>
          <span className="ds-meta inline-flex items-center rounded-md border border-slate-200 bg-slate-50/80 px-2.5 py-1 font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
            {t.openToWorkRole2}
          </span>
        </div>
      </div>

      {/* Contact & Personal Details */}
      <div className="ds-meta ds-card-muted space-y-2.5 border-t border-[var(--ds-color-border-subtle)] pt-[var(--ds-space-card-gap)] font-mono">
        <div className="flex items-center gap-2.5">
          <Mail
            size={14}
            aria-hidden="true"
            className="shrink-0 text-blue-600 dark:text-blue-400"
          />
          <a
            href="mailto:ajingopi@gmail.com"
            className="truncate transition-colors hover:text-blue-600 dark:hover:text-blue-400"
          >
            ajingopi@gmail.com
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <ExternalLink
            size={14}
            aria-hidden="true"
            className="shrink-0 text-blue-600 dark:text-blue-400"
          />
          <a
            href="https://linkedin.com/in/ajingopi"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
          >
            LinkedIn
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <Phone size={14} aria-hidden="true" className="shrink-0 text-slate-400" />
          <span>+49-15510942932</span>
        </div>

        <div className="flex items-start gap-2.5">
          <MapPin size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-slate-400" />
          <span>Eibenstockerstr. 8, 01309, Dresden</span>
        </div>
      </div>

      {/* Download CV CTA */}
      <a
        href={lang === 'DE' ? myCV_DE : myCV}
        target="_blank"
        rel="noopener noreferrer"
        download
        onClick={() => sendGaEvent('CV', 'Download', `CV ${lang}`)}
        aria-label={`Download CV (${lang})`}
        title={`Download CV (${lang})`}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{t.downloadCv}</span>
      </a>
    </aside>
  )
}

const TechnicalStack = ({ lang }: { lang: Language }) => {
  const t = translations[lang]
  return (
    <section className="ds-card-grid sm:grid-cols-3">
      <div className="ds-card ds-card-interactive">
        <h3 className="ds-overline mb-[var(--ds-space-card-content)] flex items-center gap-2 font-bold text-blue-600 dark:text-blue-400">
          <Code2 size={15} aria-hidden="true" className="shrink-0" />
          <span>{t.coreFrameworks}</span>
        </h3>
        <ul className="space-y-2">
          {coreFrameworkItems.map((item) => {
            const Icon = item.icon
            return (
              <li
                key={item.name}
                className="ds-body-sm flex items-center gap-2.5 font-medium text-slate-700 dark:text-slate-200"
              >
                <Icon className={`h-4 w-4 shrink-0 ${item.colorClass}`} aria-hidden={true} />
                <span>{item.name}</span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="ds-card ds-card-interactive">
        <h3 className="ds-overline mb-[var(--ds-space-card-content)] flex items-center gap-2 font-bold text-blue-600 dark:text-blue-400">
          <Palette size={15} aria-hidden="true" className="shrink-0" />
          <span>{t.uiDesign}</span>
        </h3>
        <ul className="space-y-2">
          {uiDesignItems.map((item) => {
            const Icon = item.icon
            return (
              <li
                key={item.name}
                className="ds-body-sm flex items-center gap-2.5 font-medium text-slate-700 dark:text-slate-200"
              >
                <Icon className={`h-4 w-4 shrink-0 ${item.colorClass}`} aria-hidden={true} />
                <span>{item.name}</span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="ds-card ds-card-interactive">
        <h3 className="ds-overline mb-[var(--ds-space-card-content)] flex items-center gap-2 font-bold text-blue-600 dark:text-blue-400">
          <Settings size={15} aria-hidden="true" className="shrink-0" />
          <span>{t.engineering}</span>
        </h3>
        <ul className="space-y-2">
          {engineeringItems.map((item) => {
            const Icon = item.icon
            return (
              <li
                key={item.name}
                className="ds-body-sm flex items-center gap-2.5 font-medium text-slate-700 dark:text-slate-200"
              >
                <Icon className={`h-4 w-4 shrink-0 ${item.colorClass}`} aria-hidden={true} />
                <span>{item.name}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const BackendContext = ({ lang }: { lang: Language }) => {
  const t = translations[lang]
  return (
    <section className="ds-card">
      <div className="mb-[var(--ds-space-header-body)] grid grid-cols-1 items-center gap-5 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="text-left">
          <h2 className="ds-card-title flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <Database
              size={16}
              aria-hidden="true"
              className="shrink-0 text-blue-600 dark:text-blue-400"
            />
            <span>{t.backendTitle}</span>
          </h2>
          <p className="ds-body-sm ds-section-desc">{t.backendDesc}</p>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-2xs dark:border-slate-700/80 dark:bg-slate-900/80">
            <img
              src={architectureIllustration}
              alt=""
              aria-hidden="true"
              className="h-auto w-full max-w-[220px] rounded-lg object-cover dark:opacity-90"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {backendHighlights.map((item) => {
          const Icon = item.icon
          return (
            <span
              key={item.name}
              className="ds-meta inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-800 shadow-2xs dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
            >
              <Icon className={`h-3.5 w-3.5 shrink-0 ${item.colorClass}`} aria-hidden={true} />
              <span>{item.name}</span>
            </span>
          )
        })}
      </div>

      {/* AI-Assisted Development Context */}
      <div className="ds-card-sub ds-card-interactive mt-[var(--ds-space-card-gap)] border-blue-200/80 bg-gradient-to-br from-blue-50/70 via-white to-slate-50 dark:border-blue-800/60 dark:from-blue-950/35 dark:via-slate-800/80 dark:to-slate-800/70">
        <div className="mb-[var(--ds-space-card-content)] flex flex-wrap items-center justify-between gap-2">
          <h3 className="ds-card-title flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <Sparkles
              size={16}
              aria-hidden="true"
              className="shrink-0 text-blue-600 dark:text-blue-400"
            />
            <span>{t.aiTitle}</span>
          </h3>
          <span className="ds-overline rounded bg-blue-500/10 px-2 py-0.5 font-mono font-semibold text-blue-600 dark:text-blue-400">
            {t.aiBadge}
          </span>
        </div>
        <p className="ds-body-sm ds-card-muted mb-[var(--ds-space-card-content)]">{t.aiDesc}</p>
        <div className="flex flex-wrap gap-2">
          {aiTools.map((tool) => (
            <SkillBadge key={tool.name} item={tool} />
          ))}
        </div>
      </div>
    </section>
  )
}

const LanguageStatus = ({ lang }: { lang: Language }) => {
  const t = translations[lang]
  return (
    <section className="ds-card">
      <div className="ds-section-header">
        <h2 className="ds-card-title flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <Languages
            size={16}
            aria-hidden="true"
            className="shrink-0 text-blue-600 dark:text-blue-400"
          />
          <span>{t.communicationTitle}</span>
        </h2>
        <p className="ds-body-sm ds-section-desc">{t.communicationDesc}</p>
      </div>
      <div className="ds-card-grid sm:grid-cols-2">
        {/* English - Professional */}
        <div className="ds-card-sub ds-card-interactive">
          <div className="mb-[var(--ds-space-card-content)] flex flex-wrap items-center justify-between gap-2">
            <h3 className="ds-card-title flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <UkFlagIcon />
              <span>{t.englishTitle}</span>
            </h3>
            <span className="ds-overline rounded bg-blue-500/10 px-2 py-0.5 font-mono font-semibold text-blue-600 dark:text-blue-400">
              {t.englishTag}
            </span>
          </div>
          <div className="ds-body-sm ds-card-muted space-y-2">
            <div className="flex items-start gap-2">
              <div className="shrink-0 pt-1 text-slate-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <span>{t.englishSkill1}</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="shrink-0 pt-1 text-slate-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4 v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <span>{t.englishSkill2}</span>
            </div>
          </div>
        </div>

        {/* German - Strategic Learning */}
        <div className="ds-card-sub ds-card-interactive">
          <div className="mb-[var(--ds-space-card-content)] flex flex-wrap items-center justify-between gap-2">
            <h3 className="ds-card-title flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <GermanyFlagIcon />
              <span>{t.deutschTitle}</span>
            </h3>
            <span className="ds-overline rounded bg-emerald-500/10 px-2 py-0.5 font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              {t.deutschTag}
            </span>
          </div>
          <div className="ds-body-sm ds-card-muted space-y-2">
            <div className="flex items-start gap-2">
              <GraduationCap
                size={13}
                aria-hidden="true"
                className="mt-1 shrink-0 text-slate-500"
              />
              <span>{t.deutschCert}</span>
            </div>
            <div className="flex items-start gap-2">
              <Globe2 size={13} aria-hidden="true" className="mt-1 shrink-0 text-slate-500" />
              <span>{t.deutschCourse}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Portfolio() {
  const [lang, setLang] = useState<Language>('DE')
  const [activeTab, setActiveTab] = useState<Tab>('profile')

  useEffect(() => {
    GA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search })
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase()
  }, [lang])

  const sendGaEvent = (category: string, action: string, label: string) => {
    GA.event({ category, action, label })
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 font-sans selection:bg-blue-500/30 dark:bg-slate-900 dark:text-white">
      {/* Sticky Top Navigation Bar */}
      <TopNav
        lang={lang}
        setLang={setLang}
        sendGaEvent={sendGaEvent}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'profile' && (
          <div
            id="profile-panel"
            role="tabpanel"
            aria-labelledby="profile-tab"
            className="grid grid-cols-1 items-start gap-[var(--ds-space-section)] lg:grid-cols-[330px_minmax(0,1fr)]"
          >
            {/* Left: Personal Info + Open-to-Work Callout (non-sticky) */}
            <ProfileSidebar lang={lang} sendGaEvent={sendGaEvent} />

            {/* Right: Existing Skills Content */}
            <div className="flex min-w-0 flex-col gap-[var(--ds-space-section)]">
              <TechnicalStack lang={lang} />
              <BackendContext lang={lang} />
              <LanguageStatus lang={lang} />
            </div>
          </div>
        )}

        <div
          id="roles-panel"
          role="tabpanel"
          aria-labelledby="roles-tab"
          hidden={activeTab !== 'roles'}
        >
          <VueRolesPanel lang={lang} active={activeTab === 'roles'} />
        </div>

        <div
          id="projects-panel"
          role="tabpanel"
          aria-labelledby="projects-tab"
          hidden={activeTab !== 'projects'}
        >
          <AngularProjectsPanel lang={lang} active={activeTab === 'projects'} />
        </div>
      </main>

      {/* Footer / Education */}
      <footer className="border-t border-slate-200/80 px-4 py-6 text-center text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
        <p className="mb-2">{translations[lang].footer}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
          <p className="uppercase tracking-widest">© {copyrightYear} Ajin Gopi</p>
          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
            •
          </span>
          <a
            href="https://github.com/ajingopi/ajingopi-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sendGaEvent('Footer', 'GitHub Link', 'ajingopi-portfolio')}
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-slate-300 dark:hover:text-blue-400"
          >
            <SiGithub className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{translations[lang].githubLabel}</span>
          </a>
        </div>
      </footer>
    </div>
  )
}
