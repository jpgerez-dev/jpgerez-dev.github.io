import { createContext, useContext, useEffect, useRef, useState } from 'react'

// ─────────────────────────────────────────────────────────────
// Datos del portfolio. Para actualizarlo, alcanza con editar esta parte.
// Cada texto está en los dos idiomas: es (español) y en (inglés).
// Regla: solo va lo que hiciste vos y podés explicar en una entrevista.
// ─────────────────────────────────────────────────────────────

// Poné false para ocultar tu foto.
const SHOW_PHOTO = true

const NAME = 'Juan Pablo Gerez'
const LINKEDIN = 'https://www.linkedin.com/in/juan-pablo-gerez'
const GITHUB = 'https://github.com/jpgerez-dev'
const MAIL = 'jpgerez.sistemas@gmail.com'
const CV = './CV_Juan_Pablo_Gerez.pdf' // está en español (en inglés el botón lo aclara)
const DATACAMP = 'https://www.datacamp.com/completed/statement-of-accomplishment/course/'

const PROFILE = {
  es: {
    role: 'Estudiante de Ingeniería en Sistemas de Información',
    intro: 'Estoy en 4.º año y me estoy formando en Python, inteligencia artificial y automatizaciones.',
    status: 'Buscando trainee, junior o pasantía',
    badge: ['4.º año', 'Ing. en Sistemas'],
    location: 'Las Talitas, Tucumán, Argentina',
    about: [
      'Curso 4.º año de Ingeniería en Sistemas de Información en la UTN FRT. Tengo base en bases de datos relacionales, en análisis y diseño de sistemas y en programación orientada a objetos: hice aplicaciones de escritorio en Java conectadas a MySQL.',
      'Hoy me estoy formando en Python y en IA aplicada: agentes, automatizaciones y APIs. Participé en un hackathon de Solana con el equipo de MatePay y en una sesión introductoria sobre cómo construir agentes de IA.',
      'Me importa dejar el trabajo documentado y fácil de retomar. Pregunto cuando algo no me cierra y trabajo bien en equipo.',
    ],
    facts: [
      ['Carrera', 'Ingeniería en Sistemas de Información, UTN FRT'],
      ['Año', '4.º'],
      ['Ubicación', 'Las Talitas, Tucumán'],
      ['Busco', 'Trainee, junior o pasantía'],
    ],
    contact: 'Busco mi primera experiencia profesional: trainee, junior o pasantía. Escribime y lo hablamos.',
  },
  en: {
    role: 'Information Systems Engineering student',
    intro: "I'm in my fourth year, currently learning Python, artificial intelligence and automation.",
    status: 'Open to trainee, junior or internship roles',
    badge: ['4th year', 'Information Systems Eng.'],
    location: 'Las Talitas, Tucumán, Argentina',
    about: [
      "I'm a fourth-year Information Systems Engineering student at UTN FRT (Universidad Tecnológica Nacional, Tucumán). I have a foundation in relational databases, systems analysis and design, and object-oriented programming: I've built Java desktop applications connected to MySQL.",
      "I'm currently learning Python and applied AI: agents, automation and APIs. I took part in a Solana hackathon with the MatePay team and in an introductory session on building AI agents.",
      "I care about documenting my work so it's easy to pick up later. I ask questions when something doesn't add up, and I work well in a team.",
    ],
    facts: [
      ['Program', 'Information Systems Engineering, UTN FRT'],
      ['Year', '4th of 5'],
      ['Location', 'Las Talitas, Tucumán, Argentina'],
      ['Looking for', 'Trainee, junior or internship role'],
    ],
    contact: "I'm looking for my first professional role: a trainee, junior or internship position. Email me and let's talk.",
  },
}

// tags: nombres de TECH (más abajo), que se traducen solos.
// image: captura del proyecto (en public/projects/). Sin image, se muestra el dato de highlight.
const PROJECTS = [
  {
    dir: 'gestion-de-datos/',
    repo: GITHUB + '/TFI-Gestion_De_Datos',
    tags: ['MySQL', 'MariaDB', 'SQL', 'Modelado de datos'],
    highlight: { value: '44', es: 'tablas relacionadas', en: 'interrelated tables' },
    es: {
      year: '2023',
      title: 'Modelo relacional en MySQL',
      context: 'Trabajo final de Gestión de Datos, UTN FRT',
      text: 'Diseñé e implementé la base de datos del trabajo final.',
      points: [
        'Modelo relacional de 44 tablas con claves foráneas y restricciones de integridad.',
        'Scripts de creación y carga de datos que corren de punta a punta.',
        'Consultas SQL con múltiples joins.',
      ],
    },
    en: {
      year: '2023',
      title: 'Relational model in MySQL',
      context: 'Final project for Data Management, UTN FRT',
      text: 'I designed and implemented the database for the final project.',
      points: [
        'Relational model with 44 tables, foreign keys and integrity constraints.',
        'Schema creation and data loading scripts that run end to end.',
        'SQL queries with multiple joins.',
      ],
    },
  },
  {
    dir: 'jfa-distribuciones/',
    repo: GITHUB + '/DS_TFI_backend',
    demo: 'https://ds-tfi-backend.onrender.com/',
    // Cuando la demo ande, podés poner una captura: image: './projects/jfa-demo.jpg' (y imageAlt en es/en).
    tags: ['Análisis y diseño', 'UML', 'Docker', 'MySQL'],
    highlight: { value: '36', es: 'páginas de análisis y diseño', en: 'pages of analysis and design' },
    es: {
      year: '2023, demo en 2026',
      title: 'JFA Distribuciones',
      context: 'Trabajo final de Diseño de Sistemas, UTN FRT, en un equipo de cuatro',
      text: 'Sistema web para una distribuidora de materiales eléctricos. Mi parte:',
      points: [
        'Análisis y diseño: casos de uso, modelo de dominio y diagramas de secuencia, clases y despliegue (informe de 36 páginas).',
        'En 2026 subí el proyecto a mi GitHub: escribí el README, saqué las credenciales del código y agregué validaciones.',
        'Publiqué una demo en la nube con Docker (Render). Cuando Aiven discontinuó su plan gratis de MySQL, migré la base a TiDB Cloud, compatible con MySQL, sin tocar el código.',
      ],
      note: 'La demo está en un servidor gratuito: la primera carga puede tardar cerca de un minuto. No cargues datos reales.',
    },
    en: {
      year: '2023, demo in 2026',
      title: 'JFA Distribuciones',
      context: 'Final project for Systems Design, UTN FRT, in a team of four',
      text: 'Web application for an electrical supplies distributor. My contributions:',
      points: [
        'Analysis and design: use cases, domain model, and sequence, class and deployment diagrams (36-page report).',
        'In 2026 I published the project on my GitHub: I wrote the README, kept credentials out of the code and added validations.',
        'I deployed a demo to the cloud with Docker (Render). When Aiven retired its free MySQL plan, I moved the database to TiDB Cloud, which is MySQL-compatible, without changing the code.',
      ],
      note: "The demo runs on a free-tier server, so the first load can take about a minute. Please don't enter real data.",
    },
  },
]

const PRACTICE = [
  {
    href: GITHUB + '/mi-tienda',
    es: { title: 'Mi Tienda', text: 'Práctica del flujo con Git: ramas, pull requests y despliegue automático en Azure Static Web Apps.' },
    en: { title: 'Mi Tienda', text: 'Git workflow practice: branches, pull requests and automatic deployment to Azure Static Web Apps.' },
  },
  {
    href: GITHUB,
    es: { title: 'Práctica de C#', text: 'Ejercicios de programación en C#.' },
    en: { title: 'C# practice', text: 'Programming exercises in C#.' },
  },
]

// Orden cronológico. date: año-mes.
const HACKATHONS = [
  {
    date: '2026-10',
    links: [{ href: GITHUB + '/matepay', es: 'Ver el proyecto del equipo', en: "View the team's project" }],
    es: {
      title: 'Hackathon Solana x Superteam Argentina (Road to Colosseum)',
      text: 'Integrante del equipo de MatePay, un prototipo de pagos en USDC con QR de Solana Pay. Acompañé el desarrollo y la presentación final.',
    },
    en: {
      title: 'Solana x Superteam Argentina Hackathon (Road to Colosseum)',
      text: 'Member of the team behind MatePay, a prototype for USDC payments using Solana Pay QR codes. I supported the team during development and at the final presentation.',
    },
  },
  {
    date: '2026-10',
    links: [],
    es: { title: 'BNB Builder Session, Tucumán', text: 'Participante: introducción a la construcción de agentes de IA con BNB Agent Studio.' },
    en: { title: 'BNB Builder Session, Tucumán', text: 'Participant: introduction to building AI agents with BNB Agent Studio.' },
  },
]

// date: año-mes en que lo completaste. url: el link público del certificado.
const CERTS = [
  { name: 'Introduction to Python for Developers', issuer: 'DataCamp', date: '2026-12', url: DATACAMP + '35ae29daceb91ea57175579c33218e742ddd7717' },
  { name: 'Intermediate Python for Developers', issuer: 'DataCamp', date: '2026-12', url: DATACAMP + '720e671762ac0af725418ffdd4700bcbc157797a' },
  { name: 'Introduction to Git', issuer: 'DataCamp', date: '2026-08', url: DATACAMP + 'b3d85984af6295cb015a47a59351782be16f7d58' },
  { name: 'Intermediate Git', issuer: 'DataCamp', date: '2026-08', url: DATACAMP + 'bab80a1f5e44a893dd7ebc7e6405c3e23cb983c8' },
  { name: 'Advanced Git', issuer: 'DataCamp', date: '2026-08', url: DATACAMP + '778be53a7eee9dd93bd6ecb57012c6476d92fd54' },
]

const STACK = [
  { es: 'Lenguajes', en: 'Languages', items: ['Python', 'Java', 'SQL', 'C#', 'JavaScript'] },
  { es: 'Web', en: 'Web', items: ['HTML', 'CSS'] },
  { es: 'Bases de datos', en: 'Databases', items: ['MySQL', 'MariaDB'] },
  { es: 'Herramientas', en: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Docker (básico)'] },
  { es: 'Aprendiendo', en: 'Learning', learning: true, items: ['FastAPI', 'Agentes de IA', 'n8n', 'React'] },
]

// Tecnologías: logo (archivo en public/logos/, sin .svg) o ícono genérico (icon),
// y el nombre en inglés si cambia (en). Para sumar una, agregala acá.
const TECH = {
  'Python': { logo: 'python' },
  'Java': { logo: 'java' },
  'C#': { logo: 'csharp' },
  'JavaScript': { logo: 'javascript' },
  'HTML': { logo: 'html5' },
  'CSS': { logo: 'css3' },
  'MySQL': { logo: 'mysql' },
  'MariaDB': { logo: 'mariadb' },
  'Git': { logo: 'git' },
  'GitHub': { logo: 'github' },
  'VS Code': { logo: 'vscode' },
  'Docker': { logo: 'docker' },
  'Docker (básico)': { logo: 'docker', en: 'Docker (basics)' },
  'FastAPI': { logo: 'fastapi' },
  'n8n': { logo: 'n8n' },
  'React': { logo: 'react' },
  'SQL': { icon: 'database' },
  'Modelado de datos': { icon: 'database', en: 'Data modeling' },
  'UML': { icon: 'diagram' },
  'Análisis y diseño': { icon: 'diagram', en: 'Analysis & design' },
  'Agentes de IA': { icon: 'sparkle', en: 'AI agents' },
}

// ─────────────────────────────────────────────────────────────
// Textos de la interfaz (menú, botones, títulos). Casi nunca hace falta tocarlos.
// ─────────────────────────────────────────────────────────────

const UI = {
  es: {
    skip: 'Saltar al contenido',
    sections: 'Secciones',
    toTop: 'ir al inicio',
    language: 'Idioma',
    nav: { 'sobre-mi': 'Sobre mí', proyectos: 'Proyectos', hackathons: 'Hackathons', stack: 'Stack', contacto: 'Contacto' },
    about: 'Sobre mí',
    projects: 'Proyectos',
    projectsLead: 'Trabajos de la facultad en los que hice una parte concreta que puedo explicar.',
    practice: 'Prácticas',
    hackathons: 'Hackathons y eventos',
    certs: 'Certificados',
    stack: 'Stack',
    contact: 'Hablemos',
    cv: 'Descargar CV',
    cvLang: '',
    cvPdf: 'Descargar CV (PDF)',
    emailMe: 'Escribime',
    repo: 'Repositorio',
    demo: 'Ver demo',
    viewCert: 'Ver certificado',
    newTab: '(se abre en otra pestaña)',
    techList: 'Tecnologías',
    photoAlt: `Foto de ${NAME}`,
  },
  en: {
    skip: 'Skip to content',
    sections: 'Sections',
    toTop: 'back to top',
    language: 'Language',
    nav: { 'sobre-mi': 'About', proyectos: 'Projects', hackathons: 'Hackathons', stack: 'Stack', contacto: 'Contact' },
    about: 'About me',
    projects: 'Projects',
    projectsLead: 'University projects where I handled a specific part that I can explain.',
    practice: 'Practice projects',
    hackathons: 'Hackathons & events',
    certs: 'Certificates',
    stack: 'Stack',
    contact: "Let's talk",
    cv: 'Download CV',
    cvLang: 'ES', // el CV está en español
    cvLangLong: 'in Spanish',
    cvPdf: 'Download CV (PDF, in Spanish)',
    emailMe: 'Email me',
    repo: 'Repository',
    demo: 'View demo',
    viewCert: 'View certificate',
    newTab: '(opens in a new tab)',
    techList: 'Technologies',
    photoAlt: `Photo of ${NAME}`,
  },
}

const LANGS = [['es', 'Español'], ['en', 'English']]
const MONTHS = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}
const NAV_IDS = ['sobre-mi', 'proyectos', 'hackathons', 'stack', 'contacto']

// ─────────────────────────────────────────────────────────────

const LangContext = createContext({ lang: 'es', t: UI.es })
const useLang = () => useContext(LangContext)

// '2026-10' → 'oct 2026' / 'Oct 2026'
function monthYear(ym, lang) {
  const [y, m] = ym.split('-')
  const name = MONTHS[lang][Number(m) - 1]
  return name ? `${name} ${y}` : ym
}

// Íconos en línea (sin dependencias). Decorativos: el texto al lado ya dice qué es.
const ICONS = {
  github: 'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z',
  linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
}

function Icon({ name, size = 18 }) {
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const svg = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false', className: 'icon' }
  if (ICONS[name]) return <svg {...svg} fill="currentColor"><path d={ICONS[name]} /></svg>
  const paths = {
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
    arrow: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    file: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /></>,
    folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
    database: <><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" /><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></>,
    sparkle: <><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z" /></>,
    diagram: <><rect x="3" y="3" width="7" height="6" rx="1.5" /><rect x="14" y="15" width="7" height="6" rx="1.5" /><path d="M6.5 9v4.5a1.5 1.5 0 0 0 1.5 1.5h6" /></>,
  }
  return <svg {...svg} {...stroke}>{paths[name]}</svg>
}

// Etiqueta de una tecnología con su logo (o un ícono genérico si no tiene).
function Tech({ name }) {
  const { lang } = useLang()
  const tech = TECH[name] || {}
  return (
    <li className="tech">
      {tech.logo && <img className="logo" src={`./logos/${tech.logo}.svg`} alt="" width="16" height="16" decoding="async" />}
      {!tech.logo && tech.icon && <span className="logo gen"><Icon name={tech.icon} size={13} /></span>}
      {tech[lang] || name}
    </li>
  )
}

// Link externo: abre en otra pestaña y lo anuncia al lector de pantalla.
function Ext({ href, className, children }) {
  const { t } = useLang()
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> {t.newTab}</span>
    </a>
  )
}

// Encabezado de sección: número + título.
function SectionHead({ id, n, title, lead }) {
  return (
    <header className="sec-head">
      <p className="eyebrow" aria-hidden="true">{n}</p>
      <h2 id={id}>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}

// Imagen del proyecto: la captura en una ventana de navegador, o el dato destacado.
function ProjectMedia({ p, lang }) {
  if (p.image) {
    return (
      <figure className="media">
        <div className="browser">
          <div className="browser-bar" aria-hidden="true">
            <i /><i /><i />
            <span>{p.demo ? new URL(p.demo).host : p.dir}</span>
          </div>
          <img src={p.image} alt={p[lang].imageAlt} width="1280" height="800" loading="lazy" decoding="async" />
        </div>
      </figure>
    )
  }
  if (p.highlight) {
    // Repite un dato que ya está en el texto: el lector de pantalla lo saltea.
    return (
      <div className="media stat" aria-hidden="true">
        <strong>{p.highlight.value}</strong>
        <span>{p.highlight[lang]}</span>
        <ul className="stat-logos">
          {p.tags.filter((tag) => TECH[tag]?.logo).map((tag) => (
            <li key={tag}><img className="logo" src={`./logos/${TECH[tag].logo}.svg`} alt="" width="16" height="16" /></li>
          ))}
        </ul>
      </div>
    )
  }
  return null
}

// Idioma: ?lang=en en la dirección, después la última elección guardada, y si no, español.
function initialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (UI[fromUrl]) return fromUrl
    const saved = window.localStorage.getItem('lang')
    if (UI[saved]) return saved
  } catch { /* sin acceso a localStorage: queda el idioma por defecto */ }
  return 'es'
}

function useLanguage() {
  const [lang, setLang] = useState(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
    try { window.localStorage.setItem('lang', lang) } catch { /* no pasa nada si no se puede guardar */ }
    // La dirección refleja el idioma, así se puede compartir el link en inglés.
    const url = new URL(window.location.href)
    if (lang === 'es') url.searchParams.delete('lang')
    else url.searchParams.set('lang', lang)
    window.history.replaceState(window.history.state, '', url)
  }, [lang])
  return [lang, setLang]
}

// Marca en la barra la sección que se está leyendo.
function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    // El id está en el título (h2); se observa la sección entera que lo contiene.
    const idOf = new Map()
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(idOf.get(e.target))),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)?.closest('section')
      if (el) { idOf.set(el, id); io.observe(el) }
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

// En el celular el menú se desliza de costado: avisa si hay más opciones a la derecha
// (con un degradé, ver .nav nav.more) y mantiene visible la sección actual.
function useNavScroll(navRef, active, lang) {
  const [more, setMore] = useState(false)
  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const update = () => setMore(nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 2)
    update()
    nav.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { nav.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [navRef, lang])
  useEffect(() => {
    const nav = navRef.current
    const link = nav && nav.querySelector('a.on')
    if (!link || nav.scrollWidth <= nav.clientWidth) return
    const l = link.getBoundingClientRect()
    const n = nav.getBoundingClientRect()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    nav.scrollBy({ left: (l.left + l.width / 2) - (n.left + n.width / 2), behavior: reduce ? 'auto' : 'smooth' })
  }, [active, navRef, lang])
  return more
}

// Las secciones aparecen suavemente al entrar en pantalla.
// Sin JS o con "reducir movimiento" se ven de entrada (ver .js-reveal en el CSS).
function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return
    const els = document.querySelectorAll('.reveal')
    document.documentElement.classList.add('js-reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  const [lang, setLang] = useLanguage()
  const t = UI[lang]
  const me = PROFILE[lang]
  const active = useActiveSection(NAV_IDS)
  const navRef = useRef(null)
  const navMore = useNavScroll(navRef, active, lang)
  useReveal()

  return (
    <LangContext.Provider value={{ lang, t }}>
      <a className="skip" href="#contenido">{t.skip}</a>

      <header className="nav">
        <div className="wrap nav-in">
          <a className="brand" href="#inicio" aria-label={`${NAME}, ${t.toTop}`}>
            <span className="mono-mark" aria-hidden="true">JP</span>
            <span className="brand-name">{NAME}</span>
          </a>
          <nav aria-label={t.sections} ref={navRef} className={navMore ? 'more' : undefined}>
            {NAV_IDS.map((id) => (
              <a key={id} href={`#${id}`} className={active === id ? 'on' : undefined} aria-current={active === id ? 'true' : undefined}>
                {t.nav[id]}
              </a>
            ))}
          </nav>
          <div className="lang" role="group" aria-label={t.language}>
            {LANGS.map(([code, label]) => (
              <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)}>
                <span aria-hidden="true">{code.toUpperCase()}</span>
                <span className="sr-only">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="contenido">
        {/* ── Inicio ───────────────────────────── */}
        <section id="inicio" className="hero">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <p className="status"><span className="dot" aria-hidden="true" />{me.status}</p>
              <h1>{NAME}</h1>
              <p className="role">{me.role} <span className="sep" aria-hidden="true">·</span> <span className="nowrap">UTN FRT</span></p>
              <p className="intro">{me.intro}</p>
              <div className="cta">
                <a className="btn primary" href={CV} download>
                  <Icon name="download" />{t.cv}
                  {t.cvLang && <span className="pill" title={t.cvLangLong}><span aria-hidden="true">{t.cvLang}</span><span className="sr-only"> ({t.cvLangLong})</span></span>}
                </a>
                <Ext className="btn" href={GITHUB}><Icon name="github" />GitHub</Ext>
                <Ext className="btn" href={LINKEDIN}><Icon name="linkedin" />LinkedIn</Ext>
              </div>
              <p className="where"><Icon name="pin" size={16} />{me.location}</p>
            </div>

            {SHOW_PHOTO && (
              <figure className="portrait">
                <div className="frame">
                  <img src="./juan-pablo.jpg" alt={t.photoAlt} width="800" height="1000" />
                </div>
                <figcaption className="badge">
                  <strong>{me.badge[0]}</strong>
                  <span>{me.badge[1]}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        <div className="wrap">
          {/* ── Sobre mí ───────────────────────── */}
          <section className="sec reveal" aria-labelledby="sobre-mi">
            <SectionHead id="sobre-mi" n="01" title={t.about} />
            <div className="about">
              <div className="prose">{me.about.map((p) => <p key={p}>{p}</p>)}</div>
              <dl className="facts card">
                {me.facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
              </dl>
            </div>
          </section>

          {/* ── Proyectos ──────────────────────── */}
          <section className="sec reveal" aria-labelledby="proyectos">
            <SectionHead id="proyectos" n="02" title={t.projects} lead={t.projectsLead} />
            <div className="projects">
              {PROJECTS.map((p) => {
                const x = p[lang]
                return (
                  <article key={p.dir} className="project card">
                    <ProjectMedia p={p} lang={lang} />
                    <p className="meta">
                      <span className="path"><Icon name="folder" size={15} />{p.dir}</span>
                      <span>{x.year}</span>
                    </p>
                    <h3>{x.title}</h3>
                    <p className="context">{x.context}</p>
                    <p>{x.text}</p>
                    <ul className="points">
                      {x.points.map((pt) => <li key={pt}><Icon name="check" size={16} />{pt}</li>)}
                    </ul>
                    <ul className="tags" aria-label={t.techList}>{p.tags.map((tag) => <Tech key={tag} name={tag} />)}</ul>
                    {x.note && <p className="note">{x.note}</p>}
                    <p className="actions">
                      <Ext className="link" href={p.repo}><Icon name="github" size={16} />{t.repo}</Ext>
                      {p.demo && <Ext className="link" href={p.demo}>{t.demo}<Icon name="arrow" size={16} /></Ext>}
                    </p>
                  </article>
                )
              })}
            </div>

            <h3 className="sub">{t.practice}</h3>
            <ul className="practice">
              {PRACTICE.map((m) => (
                <li key={m.href + m.es.title} className="card">
                  <Ext className="practice-link" href={m.href}>{m[lang].title}<Icon name="arrow" size={16} /></Ext>
                  <p>{m[lang].text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* ── Hackathons ─────────────────────── */}
          <section className="sec reveal" aria-labelledby="hackathons">
            <SectionHead id="hackathons" n="03" title={t.hackathons} />
            <ol className="timeline">
              {HACKATHONS.map((h) => (
                <li key={h.es.title}>
                  <time dateTime={h.date}>{monthYear(h.date, lang)}</time>
                  <div className="card">
                    <h3>{h[lang].title}</h3>
                    <p>{h[lang].text}</p>
                    {h.links.map((l) => (
                      <p key={l.href} className="actions"><Ext className="link" href={l.href}>{l[lang]}<Icon name="arrow" size={16} /></Ext></p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ── Certificados ───────────────────── */}
          <section className="sec reveal" aria-labelledby="certificados">
            <SectionHead id="certificados" n="04" title={t.certs} />
            <ul className="certs">
              {CERTS.map((c) => (
                <li key={c.name}>
                  <a className="cert card" href={c.url} target="_blank" rel="noreferrer">
                    <span className="cert-ic"><Icon name="check" size={16} /></span>
                    <span className="cert-body">
                      <strong>{c.name}</strong>
                      <span className="muted">{c.issuer}{c.date && `, ${monthYear(c.date, lang)}`}</span>
                    </span>
                    <span className="cert-go"><Icon name="arrow" size={16} /></span>
                    <span className="sr-only"> {t.viewCert} {t.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* ── Stack ──────────────────────────── */}
          <section className="sec reveal" aria-labelledby="stack">
            <SectionHead id="stack" n="05" title={t.stack} />
            <dl className="stack card">
              {STACK.map((g) => (
                <div key={g.es} className={g.learning ? 'learning' : undefined}>
                  <dt>{g[lang]}</dt>
                  <dd><ul className="chips">{g.items.map((it) => <Tech key={it} name={it} />)}</ul></dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── Contacto ───────────────────────── */}
          <section className="sec reveal" aria-labelledby="contacto">
            <div className="contact card">
              <div className="contact-copy">
                <p className="eyebrow" aria-hidden="true">06</p>
                <h2 id="contacto">{t.contact}</h2>
                <p>{me.contact}</p>
                <a className="btn primary" href={`mailto:${MAIL}`}><Icon name="mail" />{t.emailMe}</a>
              </div>
              <ul className="contact-list">
                <li><Icon name="mail" /><a href={`mailto:${MAIL}`}>{MAIL}</a></li>
                <li><Icon name="linkedin" /><Ext href={LINKEDIN}>linkedin.com/in/juan-pablo-gerez</Ext></li>
                <li><Icon name="github" /><Ext href={GITHUB}>github.com/jpgerez-dev</Ext></li>
                <li><Icon name="file" /><a href={CV} download>{t.cvPdf}</a></li>
              </ul>
            </div>
          </section>
        </div>
      </main>

      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} {NAME}</span>
        <span className="muted">Las Talitas, Tucumán</span>
      </footer>
    </LangContext.Provider>
  )
}
