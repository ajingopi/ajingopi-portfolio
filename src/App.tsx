import profilePic from './assets/profile.png'
import { SiAngular, SiReact } from 'react-icons/si'
import { SlGlobe } from 'react-icons/sl'
import { BiLogoVuejs } from 'react-icons/bi'
import { IoMdArrowDropright } from 'react-icons/io'

import {
  Users,
  ShieldCheck,
  Target,
  MessageSquare,
  Search,
  Globe2,
  GraduationCap,
  Languages,
  Database,
  Zap,
  Download,
  Code2,
  FolderKanban,
  Menu,
  X,
} from 'lucide-react'
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import ReactGA from 'react-ga4'
import myCV from './assets/Ajin_Gopi_CV_ATS.pdf'
import myCV_DE from './assets/Ajin_Gopi_CV_ATS_DE.pdf'
import VueRolesPanel from './components/VueRolesPanel'

const GA = ReactGA
const copyrightYear = new Date().getFullYear()

const translations = {
  EN: {
    role: 'Frontend Architect',
    coreFrameworks: 'Core Frameworks',
    uiDesign: 'UI & Design',
    engineering: 'Engineering',
    backendTitle: 'Technical Versatility & Full-Stack Context',
    backendDesc:
      'In addition to my core focus on Frontend Architecture, I have professional experience handling backend tasks across various projects. I am comfortable working with server-side logic and databases, and I am ready to leverage these skills for full-stack opportunities as they arise.',
    leadershipTitle: 'Leadership & Architectural Process',
    leadershipDesc:
      'From hands-on development to technical leadership—I focus on building robust engineering cultures and delivering high-quality web applications.',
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
    pillars: [
      {
        icon: Zap,
        title: 'Frontend Architecture',
        description:
          'Designing scalable frontend structures. I focus on creating a balance between modern development speed and architectural stability.',
        tools: ['React', 'Architecture Design', 'Best Practices'],
      },
      {
        icon: Users,
        title: 'Team Mentorship',
        description:
          "Moving beyond individual contribution to lead teams at Bridge Global and IQness. I focus on bridging the experience gap in AI-driven workflows, ensuring speed doesn't compromise code integrity.",
        tools: ['Team Lead', 'AI Oversight', 'Knowledge Sharing'],
      },
      {
        icon: ShieldCheck,
        title: 'Quality Governance',
        description:
          'Enforcing high engineering standards through automated gatekeeping. I implement coding standards that the whole team follows to ensure long-term maintainability.',
        tools: ['Husky', 'ESLint', 'Prettier', 'Code Reviews'],
      },
      {
        icon: Search,
        title: 'QA-Centric Development',
        description:
          "I approach development with a tester's mindset. By identifying edge cases early, I significantly reduce the bug-count reported by QA teams and ensure smoother release cycles.",
        tools: ['Defensive Coding', 'Unit Testing', 'Regression Prevention'],
      },
      {
        icon: Target,
        title: 'Strategic Delivery',
        description:
          'Analyzing client requirements and providing realistic estimations. I manage the lifecycle from initial analysis to final delivery, ensuring milestones are met on time.',
        tools: ['Jira', 'Kanban', 'Estimation', 'Project Planning'],
      },
      {
        icon: MessageSquare,
        title: 'Stakeholder Synergy',
        description:
          'Direct communication with clients and management. I translate complex technical requirements into clear business value and vice versa to prevent communication silos.',
        tools: ['Client Relations', 'Leadership', 'Technical Consulting'],
      },
    ],
    profile: [
      'Strategic Frontend Architect with over a decade of experience bridging the gap between complex client requirements and high-performance technical execution.',
      "My approach goes beyond standard development; I specialize in establishing robust engineering cultures through automated standards (Husky, Linting), rigorous peer reviews, and a 'test-like-a-QA' mindset that drastically reduces regression cycles.",
      'From my leadership origins at Bridge Global to my current architectural role at IQness, I have mastered the art of balancing hands-on development with technical mentorship.',
      "I don't just deliver features—I manage the entire delivery pipeline: from analyzing client requirements and providing precise estimations to guiding teams through the nuances of AI-assisted development.",
      "I ensure that while AI speeds up our velocity, my architectural oversight maintains the code integrity and best practices that prevent 'inexperience-driven' bugs.",
    ],
    projectsTitle: 'Featured Projects & Case Studies',
    projectsDesc:
      "These projects highlight my journey through leading teams at Bridge Global and IQness, focusing on scalable React architectures, mentored development workflows, and a 'test-first' methodology to ensure enterprise-grade reliability.",
    projects: [
      {
        title: 'Ajin Gopi Portfolio Site',
        company: 'Personal Project',
        role: 'Architect & Developer',
        desc: 'Architected this portfolio as a React host with a Vue 3 remote using Module Federation. Both applications live in one repository and are built for separate GitHub Pages paths. Configured Vite base paths and remote entry URLs through environment variables, with Oxfmt, Oxlint, ESLint, TypeScript, Husky hooks, and GitHub Actions automating code quality checks.',
        stack: [
          'React',
          'Vue 3',
          'Module Federation',
          'Vite',
          'GitHub Pages',
          'TypeScript',
          'Husky',
        ],
      },
      {
        title: 'Vamana & Workwell Dashboards',
        company: 'IQness Technologies',
        role: 'Frontend Architect',
        desc: 'Workplace management platforms with unified dashboards and visitor tracking. Leading frontend architecture for data-driven web application in React and Next.js, I built reusable starter foundations and scalable component libraries with TypeScript, Redux Toolkit, Tailwind CSS, Material UI, and SCSS, while enforcing code health through structured code reviews, automated ESLint and pre-commit checks, unit testing, and mentoring developers.',
        stack: ['Next.js', 'Vite', 'React', 'MUI', 'Radix UI', 'Jest'],
      },
      {
        title: 'Sessionly',
        company: 'Bridge Global',
        role: 'Senior Frontend Developer',
        desc: 'An event booking and ticketing platform for live experiences. Working across Vue, Nuxt, and modern frontend stacks, I built responsive, data-intensive interfaces and scalable UI architectures while partnering with designers, backend engineers, and clients, helping choose suitable tools, and supporting API alignment and cross-stack troubleshooting in agile, remote, and hybrid teams.',
        stack: ['Nuxt', 'Vue', 'Vuex', 'i18n'],
      },
      {
        title: 'Valency Retail ERP',
        company: 'Bridge Global',
        role: 'Senior Frontend Developer',
        desc: 'B2B ERP software for retail operators, I set up the Angular 7 frontend architecture from scratch, configured reactive store patterns with NgRx, implemented JWT authentication with token-refresh flows, resolved early ecosystem and plugin bottlenecks, and collaborated directly with clients to turn requirements into wireframes and keep the team aligned.',
        stack: ['Angular 7', 'NgRx', 'RxJS', 'Kendo UI'],
      },
    ],
    footer: 'B.Tech • Computer Science & Engineering • 2010 • MG University',
  },
  DE: {
    role: 'Frontend-Architekt',
    coreFrameworks: 'Kern-Frameworks',
    uiDesign: 'UI & Design',
    engineering: 'Ingenieurwesen',
    backendTitle: 'Technische Vielseitigkeit & Full-Stack-Kontext',
    backendDesc:
      'Zusätzlich zu meinem Kernfokus auf Frontend-Architektur habe ich berufliche Erfahrung in der Bearbeitung von Backend-Aufgaben in verschiedenen Projekten. Ich bin komfortabel mit serverseitiger Logik und Datenbanken und bin bereit, diese Fähigkeiten für Full-Stack-Möglichkeiten zu nutzen.',
    leadershipTitle: 'Führung & Architekturprozess',
    leadershipDesc:
      'Von der praktischen Entwicklung zur technischen Führung – ich konzentriere mich auf den Aufbau robuster Engineering-Kulturen und die Bereitstellung hochwertiger Webanwendungen.',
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
    pillars: [
      {
        icon: Zap,
        title: 'Frontend-Architektur',
        description:
          'Entwurf skalierbarer Frontend-Strukturen. Ich konzentriere mich auf die Schaffung eines Gleichgewichts zwischen moderner Entwicklungsgeschwindigkeit und architektonischer Stabilität.',
        tools: ['React', 'Architektur-Design', 'Bewährte Praktiken'],
      },
      {
        icon: Users,
        title: 'Team-Mentoring',
        description:
          'Über den individuellen Beitrag hinausgehend, um Teams bei Bridge Global und IQness zu führen. Ich konzentriere mich auf die Überbrückung der Erfahrungslücke in KI-gesteuerten Workflows und stelle sicher, dass Geschwindigkeit die Code-Integrität nicht beeinträchtigt.',
        tools: ['Team-Leiter', 'KI-Überwachung', 'Wissensweitergabe'],
      },
      {
        icon: ShieldCheck,
        title: 'Qualitätssteuerung',
        description:
          'Durchsetzung hoher Engineering-Standards durch automatisierte Gatekeeping. Ich implementiere Coding-Standards, denen das gesamte Team folgt, um langfristige Wartbarkeit zu gewährleisten.',
        tools: ['Husky', 'ESLint', 'Prettier', 'Code Reviews'],
      },
      {
        icon: Search,
        title: 'QA-zentrierte Entwicklung',
        description:
          'Ich nähere mich der Entwicklung mit der Denkweise eines Testers. Durch frühzeitige Identifizierung von Edge-Cases reduziere ich die Anzahl der von QA-Teams gemeldeten Bugs erheblich und gewährleiste reibungslosere Release-Zyklen.',
        tools: ['Defensives Coding', 'Unit-Tests', 'Regressionsprävention'],
      },
      {
        icon: Target,
        title: 'Strategische Lieferung',
        description:
          'Analyse von Kundenanforderungen und Bereitstellung realistischer Schätzungen. Ich verwalte den Lebenszyklus von der ersten Analyse bis zur endgültigen Lieferung und stelle sicher, dass Meilensteine pünktlich erreicht werden.',
        tools: ['Jira', 'Kanban', 'Schätzung', 'Projektplanung'],
      },
      {
        icon: MessageSquare,
        title: 'Stakeholder-Synergie',
        description:
          'Direkte Kommunikation mit Kunden und Management. Ich übersetze komplexe technische Anforderungen in klaren Geschäftswert und umgekehrt, um Kommunikationssilos zu verhindern.',
        tools: ['Kundenbeziehungen', 'Führung', 'Technische Beratung'],
      },
    ],
    profile: [
      'Strategischer Frontend-Architekt mit über einem Jahrzehnt Erfahrung in der Überbrückung der Kluft zwischen komplexen Kundenanforderungen und leistungsstarker technischer Ausführung.',
      "Mein Ansatz geht über die Standardentwicklung hinaus; ich spezialisiere mich auf die Etablierung robuster Engineering-Kulturen durch automatisierte Standards (Husky, Linting), strenge Peer-Reviews und eine 'test-like-a-QA'-Denkweise, die Regressionszyklen drastisch reduziert.",
      'Von meinen Führungsanfängen bei Bridge Global bis zu meiner aktuellen architektonischen Rolle bei IQness habe ich die Kunst beherrscht, praktische Entwicklung mit technischer Mentorschaft zu balancieren.',
      'Ich liefere nicht nur Features - ich verwalte die gesamte Lieferpipeline: von der Analyse von Kundenanforderungen und der Bereitstellung präziser Schätzungen bis zur Führung von Teams durch die Nuancen der KI-unterstützten Entwicklung.',
      "Ich stelle sicher, dass während KI unsere Geschwindigkeit beschleunigt, meine architektonische Überwachung die Code-Integrität und bewährten Praktiken aufrechterhält, die 'unerfahrenheit-getriebene' Bugs verhindern.",
    ],
    projectsTitle: 'Ausgewählte Projekte & Fallstudien',
    projectsDesc:
      "Diese Projekte heben meine Reise durch die Führung von Teams bei Bridge Global und IQness hervor, mit Fokus auf skalierbare React-Architekturen, betreute Entwicklungsworkflows und einer 'test-first'-Methodologie zur Sicherstellung von Enterprise-Grade-Reliabilität.",
    projects: [
      {
        title: 'Ajin Gopi Portfolio-Site',
        company: 'Persönliches Projekt',
        role: 'Architekt & Entwickler',
        desc: 'Konzipierte diese Portfolio-Site als React-Host mit einer Vue-3-Remote auf Basis von Module Federation. Beide Anwendungen liegen in einem Repository und werden über separate Pfade gemeinsam auf GitHub Pages bereitgestellt. Vite-Basispfade und Remote-Entry-URLs werden über Umgebungsvariablen konfiguriert. Oxfmt, Oxlint, ESLint, TypeScript, Husky-Hooks und GitHub Actions automatisieren die Qualitätsprüfungen.',
        stack: [
          'React',
          'Vue 3',
          'Module Federation',
          'Vite',
          'GitHub Pages',
          'TypeScript',
          'Husky',
        ],
      },
      {
        title: 'Vamana & Workwell Dashboards',
        company: 'IQness Technologies',
        role: 'Frontend-Architekt',
        desc: 'Plattformen für das Workplace-Management mit einheitlichen Dashboards und Besucherverfolgung. Als verantwortlicher Frontend-Architekt für eine datenintensive Webanwendung auf Basis von React und Next.js entwickelte ich wiederverwendbare Starter-Grundlagen sowie skalierbare Komponentenbibliotheken mit TypeScript, Redux Toolkit, Tailwind CSS, Material UI und SCSS. Gleichzeitig sicherte ich die langfristige Codequalität durch strukturierte Code-Reviews, automatisierte ESLint- und Pre-Commit-Prüfungen, Unit-Tests sowie das Mentoring von Entwicklern.',
        stack: ['Next.js', 'Vite', 'React', 'MUI', 'Radix UI', 'Jest'],
      },
      {
        title: 'Sessionly',
        company: 'Bridge Global',
        role: 'Senior Frontend Developer',
        desc: 'Eine Event-Buchungs- und Ticketing-Plattform für Live-Erlebnisse. Durch meine Arbeit mit Vue, Nuxt und modernen Frontend-Stacks entwickelte ich responsive, datenintensive Benutzeroberflächen und skalierbare UI-Architekturen. Dabei arbeitete ich eng mit Designern, Backend-Entwicklern und Kunden zusammen, unterstützte bei der Auswahl geeigneter Tools und sorgte in agilen, Remote- und hybriden Teams für eine reibungslose API-Abstimmung sowie die systemübergreifende Fehlerbehebung.',
        stack: ['Nuxt', 'Vue', 'Vuex', 'i18n'],
      },
      {
        title: 'Valency Retail ERP',
        company: 'Bridge Global',
        role: 'Senior Frontend Developer',
        desc: 'B2B-ERP-Software für Einzelhandelsbetreiber. Ich baute die Angular-7-Frontend-Architektur von Grund auf neu auf, konfigurierte reaktive Store-Muster mit NgRx, implementierte eine JWT-Authentifizierung inklusive Token-Refresh-Abläufen und löste frühe Engpässe im Ökosystem sowie bei Plugins. Zudem arbeitete ich direkt mit Kunden zusammen, um Anforderungen in Wireframes zu übersetzen und das Team auf einem gemeinsamen Kurs zu halten.',
        stack: ['Angular 7', 'NGXS', 'RxJS', 'Kendo UI'],
      },
    ],
    footer: 'B.Tech • Informatik & Ingenieurwesen • 2010 • MG Universität',
  },
} as const

type Language = keyof typeof translations
type Tab = 'skills' | 'roles' | 'projects'

const LanguageStatus = ({ lang }: { lang: Language }) => {
  const t = translations[lang]
  return (
    <section className="mt-4 mb-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-2">
          <Languages size={24} /> {t.communicationTitle}
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mx-auto px-8">{t.communicationDesc}</p>
      </div>
      <div className="border border-slate-300 dark:border-slate-700 rounded-lg p-6 bg-white dark:bg-slate-800 hover:shadow-md transition-shadow">
        <div className="flex flex-wrap gap-4 w-full md:w-auto justify-center">
          {/* English - Professional */}
          <div className="flex-1 min-w-[200px] p-5 bg-white dark:bg-slate-800 dark:border-slate-700 rounded-lg hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-2xl font-light text-slate-900 dark:text-white">
                {t.englishTitle}
              </span>
              <span className="text-[10px] font-mono text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">
                {t.englishTag}
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="text-slate-500 group-hover:text-blue-400 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <span>{t.englishSkill1}</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="text-slate-500 group-hover:text-blue-400 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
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
          <div className="flex-1 min-w-[200px] p-5 bg-white dark:bg-slate-800 dark:border-slate-700 rounded-lg hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-2xl font-light text-slate-900 dark:text-white">
                {t.deutschTitle}
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                {t.deutschTag}
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                <GraduationCap size={12} className="text-slate-500" />
                <span>{t.deutschCert}</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                <Globe2 size={12} className="text-slate-500" />
                <span>{t.deutschCourse}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const BackendContext = ({ lang }: { lang: Language }) => {
  const t = translations[lang]
  return (
    <section className="mt-4 mb-12">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-2 flex-wrap">
          <Database size={24} className="flex-shrink-0" /> <span>{t.backendTitle}</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mx-auto px-8">{t.backendDesc}</p>
      </div>
      <div className="flex flex-wrap gap-4 w-full md:w-auto justify-center">
        {/* Past Experience - Left Side */}
        <div className="flex-1 min-w-[200px] p-5 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <Zap size={12} className="text-amber-500" />
              <span>Python / PHP</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <Zap size={12} className="text-green-500" />
              <span>Node.js / Express</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <Zap size={12} className="text-purple-500" />
              <span>MongoDB / MySQL</span>
            </div>
          </div>
        </div>

        {/* Future Opportunities - Right Side */}
        <div className="flex-1 min-w-[200px] p-5 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <ShieldCheck size={12} className="text-emerald-500" />
              <span>Monolithic & Microservice Architecture</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <MessageSquare size={12} className="text-blue-500" />
              <span>API Design & Integration</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <Target size={12} className="text-orange-500" />
              <span className="text-emerald-600">Open to Full-Stack Projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const SkillBadge = ({ text }: { text: string }) => (
  <span className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-mono border border-slate-300 dark:border-slate-600">
    {text}
  </span>
)

type HeaderProps = {
  lang: Language
  setLang: Dispatch<SetStateAction<Language>>
  sendGaEvent: (category: string, action: string, label: string) => void
  activeTab: Tab
  setActiveTab: Dispatch<SetStateAction<Tab>>
}

const Header = ({ lang, setLang, sendGaEvent, activeTab, setActiveTab }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const tabs = [
    { id: 'skills', label: lang === 'DE' ? 'Fähigkeiten' : 'Skills', icon: Code2 },
    {
      id: 'roles',
      label: lang === 'DE' ? 'Rollen & Verantwortung' : 'Roles and Responsibilities',
      icon: Users,
    },
    { id: 'projects', label: lang === 'DE' ? 'Projekte' : 'Projects', icon: FolderKanban },
  ] as const

  return (
    <header className="relative mb-4 flex flex-col rounded-lg bg-white px-4 py-3 shadow-sm shadow-slate-300/60 dark:bg-slate-900 dark:shadow-slate-700/60 sm:sticky sm:top-0 sm:z-50 md:px-6 md:py-4">
      <button
        type="button"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
        aria-label={
          menuOpen
            ? lang === 'DE'
              ? 'Menü schließen'
              : 'Close menu'
            : lang === 'DE'
              ? 'Menü öffnen'
              : 'Open menu'
        }
        aria-expanded={menuOpen}
        aria-controls="portfolio-tabs"
        className="absolute right-4 top-3 z-10 inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-slate-700 transition hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400 sm:hidden"
      >
        {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      <div
        className={`order-1 grid overflow-hidden transition-all duration-300 ease-in-out sm:order-2 sm:mt-3 sm:grid-rows-[1fr] sm:overflow-visible sm:opacity-100 sm:transition-none sm:visible ${
          menuOpen
            ? 'visible mt-10 grid-rows-[1fr] opacity-100'
            : 'invisible mt-0 grid-rows-[0fr] opacity-0'
        }`}
      >
        <div
          id="portfolio-tabs"
          className="mx-auto grid min-h-0 w-full max-w-full grid-cols-1 items-stretch gap-1 overflow-hidden px-0 py-1 sm:flex sm:w-fit sm:items-center sm:justify-center sm:gap-2 sm:overflow-visible sm:px-1"
          aria-label="Portfolio sections"
          role="tablist"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`${tab.id}-panel`}
              id={`${tab.id}-tab`}
              onClick={() => {
                if (activeTab !== tab.id) {
                  sendGaEvent('UI', 'Tab Switching', tab.id)
                }
                setActiveTab(tab.id)
                setMenuOpen(false)
                if (window.scrollY > 0) {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className={`inline-flex w-full min-w-0 cursor-pointer flex-row items-center justify-start gap-2 rounded-md border-0 px-3 py-2 text-left text-xs font-semibold tracking-tight shadow-sm transition-all duration-200 sm:w-auto sm:flex-none sm:justify-center sm:gap-2 sm:rounded-full sm:border sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                activeTab === tab.id
                  ? 'border-blue-200 bg-blue-50 text-blue-600 shadow-blue-100/60 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-400'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <tab.icon size={16} strokeWidth={2} aria-hidden="true" className="shrink-0" />
              <span className="min-w-0">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="order-2 flex flex-col items-center justify-center gap-4 md:flex-row md:items-end md:gap-7 sm:order-1">
        {/* Text Content */}
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-1">
            Ajin Gopi
          </h1>
          <p className="text-xs md:text-sm text-blue-600 font-semibold uppercase tracking-widest mb-4">
            {translations[lang].role}
          </p>

          <div className="flex flex-wrap justify-center gap-2 md:gap-4 text-xs text-slate-600 font-mono">
            <a href="mailto:ajingopi@gmail.com" className="hover:text-blue-600 transition-colors">
              ajingopi@gmail.com
            </a>
            <span className="text-slate-400">•</span>
            <a
              href="https://linkedin.com/in/ajingopi"
              className="hover:text-blue-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <span className="text-slate-400">•</span>
            <span>+49-15510942932</span>
          </div>

          <div className="flex flex-wrap justify-center items-center text-xs text-slate-600 font-mono">
            <span>Eibenstockerstr. 8, 01309, Dresden</span>
            <button
              type="button"
              onClick={() => {
                const next = lang === 'EN' ? 'DE' : 'EN'
                setLang(next)
                sendGaEvent('UI', 'Language Toggle', next)
              }}
              aria-label="Toggle language"
              title="Toggle language"
              className="inline-flex items-center gap-1 px-2 py-1 font-semibold text-slate-700 dark:text-slate-300 transition hover:text-blue-600 dark:hover:text-blue-900 focus:outline-none focus-visible:none focus-visible:text-blue-600 cursor-pointer"
            >
              <SlGlobe className="h-3.5 w-3.5" />
              <span>{lang}</span>
            </button>
            <a
              href={lang === 'DE' ? myCV_DE : myCV}
              target="_blank"
              download
              onClick={() => sendGaEvent('CV', 'Download', `CV ${lang}`)}
              aria-label={`Download CV (${lang})`}
              title={`Download CV (${lang})`}
              className="inline-flex items-center gap-1 py-1 font-semibold text-slate-700 dark:text-slate-300 transition hover:text-blue-600 dark:hover:text-blue-900 focus:outline-none focus-visible:text-blue-600 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Profile Picture with Icons */}
        <div className="flex flex-col md:flex-row md:items-center items-center gap-2 md:gap-4">
          <img
            src={profilePic}
            alt="Ajin Gopi"
            className="w-20 h-20 md:w-30 md:h-30 rounded-full border-0 object-contain"
          />
          {/* Technology Icons */}
          <div className="flex flex-row md:flex-col gap-2 md:gap-3">
            {/* React Icon */}
            <div className="w-5 h-5 md:w-7 md:h-7 flex items-center justify-center">
              <SiReact className="w-5 h-5 md:w-7 md:h-7 text-blue-600" />
            </div>

            {/* Angular Icon */}
            <div className="w-5 h-5 md:w-7 md:h-7 flex items-center justify-center">
              <SiAngular className="w-5 h-5 md:w-7 md:h-7 text-red-600" />
            </div>

            {/* Vue Icon */}
            <div className="w-5 h-5 md:w-7 md:h-7 flex items-center justify-center">
              <BiLogoVuejs className="w-5 h-5 md:w-7 md:h-7 text-green-600" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

const TechnicalStack = ({ lang }: { lang: Language }) => {
  const t = translations[lang]
  return (
    <section className="mb-4 grid md:grid-cols-3 gap-7">
      <div className="text-center border border-slate-300 dark:border-slate-700 rounded-lg p-6 bg-white dark:bg-slate-800 hover:shadow-md transition-shadow">
        <h3 className="text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold mb-3">
          {t.coreFrameworks}
        </h3>
        <div className="flex flex-wrap gap-2 justify-center">
          {['React', 'Vue 2', 'Angular', 'TypeScript', 'Jest', 'Next.js', 'Nuxt', 'Vite'].map(
            (s) => (
              <SkillBadge key={s} text={s} />
            ),
          )}
        </div>
      </div>
      <div className="text-center border border-slate-300 dark:border-slate-700 rounded-lg p-6 bg-white dark:bg-slate-800 hover:shadow-md transition-shadow">
        <h3 className="text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold mb-3">
          {t.uiDesign}
        </h3>
        <div className="flex flex-wrap gap-2 justify-center">
          {['Bootstrap', 'Tailwind CSS', 'MUI', 'Shadcn UI', 'Radix UI', 'Figma'].map((s) => (
            <SkillBadge key={s} text={s} />
          ))}
        </div>
      </div>
      <div className="text-center border border-slate-300 dark:border-slate-700 rounded-lg p-6 bg-white dark:bg-slate-800 hover:shadow-md transition-shadow">
        <h3 className="text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold mb-3">
          {t.engineering}
        </h3>
        <div className="flex flex-wrap gap-2 justify-center">
          {['Kanban', 'JIRA', 'Git', 'GitHub', 'Browserstack', 'Ubuntu'].map((s) => (
            <SkillBadge key={s} text={s} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Portfolio() {
  const [lang, setLang] = useState<Language>('DE')
  const [activeTab, setActiveTab] = useState<Tab>('skills')
  const t = translations[lang]

  useEffect(() => {
    GA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search })
  }, [])

  const sendGaEvent = (category: string, action: string, label: string) => {
    GA.event({ category, action, label })
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-sans selection:bg-blue-500/30">
      <div className="max-w-4xl mx-auto px-6 py-8 relative">
        {/* Header - With Profile Picture */}
        <Header
          lang={lang}
          setLang={setLang}
          sendGaEvent={sendGaEvent}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {activeTab === 'skills' && (
          <div id="skills-panel" role="tabpanel">
            {/* Technical Stack - Grouped by Architecture */}
            <TechnicalStack lang={lang} />
            <BackendContext lang={lang} />
            <LanguageStatus lang={lang} />
          </div>
        )}

        <div id="roles-panel" role="tabpanel" hidden={activeTab !== 'roles'}>
          <VueRolesPanel lang={lang} active={activeTab === 'roles'} />
        </div>

        {activeTab === 'projects' && (
          <section id="projects-panel" role="tabpanel" className="mb-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                {t.projectsTitle}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mx-auto px-8">{t.projectsDesc}</p>
            </div>
            <div className="space-y-6">
              {t.projects.map((p) => (
                <article
                  key={p.title}
                  className="border border-slate-300 dark:border-slate-700 rounded-lg p-5 transition-all dark:bg-slate-800"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <div className="mb-3">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1 text-left">
                          {p.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {p.company}
                          </span>
                          <span className="text-slate-400 dark:text-slate-500">•</span>
                          <span className="text-slate-600 dark:text-slate-400">{p.role}</span>
                        </div>
                      </div>
                      <p className="text-sm text-left text-slate-700 dark:text-slate-300 leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                    <div>
                      <div className="space-y-2">
                        {p.stack.map((s) => (
                          <div key={s} className="flex items-center gap-2">
                            <IoMdArrowDropright className="w-4 h-4 text-blue-600" />
                            <span className="font-bold text-sm text-slate-700 dark:text-slate-300">
                              {s}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Footer / Education */}
        <footer className="text-slate-600 text-xs text-center">
          <p className="mb-2">B.Tech • Computer Science & Engineering • 2010 • MG University</p>
          <p className="uppercase tracking-widest">© {copyrightYear} Ajin Gopi</p>
        </footer>
      </div>
    </div>
  )
}
