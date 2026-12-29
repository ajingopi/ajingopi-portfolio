import profilePic from './assets/profile.png'
import { SiAngular, SiGithub, SiReact } from 'react-icons/si'
import { SlGlobe } from 'react-icons/sl'
import { BiLogoVuejs } from 'react-icons/bi'

import {
  BriefcaseBusiness,
  CircleUserRound,
  ShieldCheck,
  Target,
  MessageSquare,
  Globe2,
  GraduationCap,
  Languages,
  Database,
  Zap,
  Download,
  FolderCode,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  ExternalLink,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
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
    openToWorkHeadline: 'Open to Senior Frontend & Fullstack Roles',
    openToWorkDesc:
      'Available for Senior Frontend Developer or Senior Fullstack Developer positions with a strong Frontend focus.',
    openToWorkRole1: 'Senior Frontend Developer',
    openToWorkRole2: 'Senior Fullstack Developer (Frontend Focus)',
    coreFrameworks: 'Core Frameworks',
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
    englishTag: 'Proficient in English',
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
    openToWorkHeadline: 'Offen für Senior Frontend- & Fullstack-Rollen',
    openToWorkDesc:
      'Verfügbar für Positionen als Senior Frontend Developer oder Senior Fullstack Developer mit starkem Frontend-Fokus.',
    openToWorkRole1: 'Senior Frontend Developer',
    openToWorkRole2: 'Senior Fullstack Developer (Frontend-Fokus)',
    coreFrameworks: 'Kern-Frameworks',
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
    englishTag: 'Verhandlungssicher in Englisch',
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

const SkillBadge = ({ text }: { text: string }) => (
  <span className="ds-meta ds-chip px-2 py-1 font-mono">{text}</span>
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

  const handleLanguageToggle = () => {
    const next: Language = lang === 'EN' ? 'DE' : 'EN'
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

          {/* Right: Desktop Tabs + Language Toggle */}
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

            <button
              type="button"
              onClick={handleLanguageToggle}
              aria-label="Toggle language"
              title="Toggle language"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:text-blue-400"
            >
              <SlGlobe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang}</span>
            </button>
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
      {/* Profile Photo & Primary Framework Icons */}
      <div className="flex flex-col items-center gap-4 text-center">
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
      </div>

      {/* Beautiful Open-to-Opportunities Card */}
      <section
        aria-label={t.openToWorkBadge}
        className="relative overflow-hidden rounded-[calc(var(--ds-radius-card)-2px)] border border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 via-white to-blue-50/80 p-[var(--ds-space-card-pad-sm)] shadow-2xs dark:border-emerald-800/70 dark:from-emerald-950/40 dark:via-slate-800/90 dark:to-blue-950/40"
      >
        <div className="mb-2 flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="ds-overline font-mono font-semibold text-emerald-700 dark:text-emerald-300">
            {t.openToWorkBadge}
          </span>
        </div>

        <h3 className="ds-card-title mb-2 flex items-start gap-2 font-bold text-slate-900 dark:text-white">
          <Briefcase
            size={16}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
          />
          <span>{t.openToWorkHeadline}</span>
        </h3>

        <p className="ds-body-sm ds-card-muted mb-[var(--ds-space-card-content)]">
          {t.openToWorkDesc}
        </p>

        <div className="flex flex-wrap gap-2">
          <span className="ds-meta inline-flex items-center rounded-md border border-blue-200/80 bg-blue-50/90 px-2.5 py-1 font-semibold text-blue-700 dark:border-blue-800/80 dark:bg-blue-950/60 dark:text-blue-300">
            {t.openToWorkRole1}
          </span>
          <span className="ds-meta inline-flex items-center rounded-md border border-emerald-200/80 bg-emerald-50/90 px-2.5 py-1 font-semibold text-emerald-700 dark:border-emerald-800/80 dark:bg-emerald-950/60 dark:text-emerald-300">
            {t.openToWorkRole2}
          </span>
        </div>
      </section>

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
        <h3 className="ds-overline mb-[var(--ds-space-card-content)] font-bold text-blue-600 dark:text-blue-400">
          {t.coreFrameworks}
        </h3>
        <div className="flex flex-wrap gap-2">
          {['React', 'Vue 2', 'Angular', 'TypeScript', 'Jest', 'Next.js', 'Nuxt', 'Vite'].map(
            (s) => (
              <SkillBadge key={s} text={s} />
            ),
          )}
        </div>
      </div>
      <div className="ds-card ds-card-interactive">
        <h3 className="ds-overline mb-[var(--ds-space-card-content)] font-bold text-blue-600 dark:text-blue-400">
          {t.uiDesign}
        </h3>
        <div className="flex flex-wrap gap-2">
          {['Bootstrap', 'Tailwind CSS', 'MUI', 'Shadcn UI', 'Radix UI', 'Figma'].map((s) => (
            <SkillBadge key={s} text={s} />
          ))}
        </div>
      </div>
      <div className="ds-card ds-card-interactive">
        <h3 className="ds-overline mb-[var(--ds-space-card-content)] font-bold text-blue-600 dark:text-blue-400">
          {t.engineering}
        </h3>
        <div className="flex flex-wrap gap-2">
          {['Kanban', 'JIRA', 'Git', 'GitHub', 'Browserstack', 'Ubuntu'].map((s) => (
            <SkillBadge key={s} text={s} />
          ))}
        </div>
      </div>
    </section>
  )
}

const aiTools = [
  'Claude',
  'Cursor',
  'GitHub Copilot',
  'Codex',
  'Gemini',
  'ChatGPT',
  'DeepSeek',
  'Cline',
  'v0',
] as const

const BackendContext = ({ lang }: { lang: Language }) => {
  const t = translations[lang]
  return (
    <section className="ds-card">
      <div className="ds-section-header">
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
      <div className="ds-card-grid sm:grid-cols-2">
        <div className="ds-card-sub ds-card-interactive">
          <div className="ds-body-sm ds-card-muted space-y-2">
            <div className="flex items-center gap-2">
              <Zap size={14} aria-hidden="true" className="shrink-0 text-amber-500" />
              <span>Python / PHP</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={14} aria-hidden="true" className="shrink-0 text-green-500" />
              <span>Node.js / Express</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={14} aria-hidden="true" className="shrink-0 text-purple-500" />
              <span>MongoDB / MySQL</span>
            </div>
          </div>
        </div>

        <div className="ds-card-sub ds-card-interactive">
          <div className="ds-body-sm ds-card-muted space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} aria-hidden="true" className="shrink-0 text-emerald-500" />
              <span>Monolithic & Microservice Architecture</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageSquare size={14} aria-hidden="true" className="shrink-0 text-blue-500" />
              <span>API Design & Integration</span>
            </div>
            <div className="flex items-center gap-2">
              <Target size={14} aria-hidden="true" className="shrink-0 text-orange-500" />
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                Open to Full-Stack Projects
              </span>
            </div>
          </div>
        </div>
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
            <SkillBadge key={tool} text={tool} />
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
            <h3 className="ds-card-title font-bold text-slate-900 dark:text-white">
              {t.englishTitle}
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
            <h3 className="ds-card-title font-bold text-slate-900 dark:text-white">
              {t.deutschTitle}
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
