import '@fontsource/vt323'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/600.css'

// ─────────────────────────────────────────────────────────────
// Datos del portfolio. Para actualizarlo, alcanza con editar esto.
// Regla: solo va lo que hiciste vos y podés explicar en una entrevista.
// ─────────────────────────────────────────────────────────────

// Poné false para ocultar tu foto.
const SHOW_PHOTO = true

const LINKEDIN = 'https://www.linkedin.com/in/juan-pablo-gerez'
const GITHUB = 'https://github.com/jpgerez-dev'
const MAIL = 'jpgerez.sistemas@gmail.com'
const CV = './CV_Juan_Pablo_Gerez.pdf'

const PROFILE = 'Estudiante de 4.º año de Ingeniería en Sistemas de Información (UTN FRT). Me estoy formando en Python, inteligencia artificial y automatizaciones.'
const STATUS = 'Buscando trainee, junior o pasantía'

const ABOUT = [
  'Curso 4.º año de Ingeniería en Sistemas de Información en la UTN FRT. Tengo base en bases de datos relacionales, en análisis y diseño de sistemas y en programación orientada a objetos: hice aplicaciones de escritorio en Java conectadas a MySQL.',
  'Hoy me estoy formando en Python y en IA aplicada: agentes, automatizaciones y APIs. Participé en dos hackathons, donde vi de cerca cómo se construyen proyectos con agentes de IA.',
  'Me importa dejar el trabajo documentado y fácil de retomar. Pregunto cuando algo no me cierra y trabajo bien en equipo.',
]

const FACTS = [
  ['carrera', 'Ingeniería en Sistemas de Información, UTN FRT'],
  ['año', '4.º'],
  ['ubicación', 'Las Talitas, Tucumán'],
  ['busco', 'Trainee, junior o pasantía'],
]

const PROJECTS = [
  {
    dir: 'gestion-de-datos/',
    year: '2023',
    title: 'Modelo relacional en MySQL',
    context: 'Trabajo final de Gestión de Datos, UTN FRT',
    text: 'Diseñé e implementé la base de datos del trabajo final.',
    points: [
      'Modelo relacional de 44 tablas con claves foráneas y restricciones de integridad.',
      'Scripts de creación y carga de datos que corren de punta a punta.',
      'Consultas SQL con múltiples joins.',
    ],
    tags: ['MySQL', 'MariaDB', 'SQL', 'Modelado de datos'],
    repo: GITHUB + '/TFI-Gestion_De_Datos',
  },
  {
    dir: 'jfa-distribuciones/',
    year: '2023, demo en 2026',
    title: 'JFA Distribuciones',
    context: 'Trabajo final de Diseño de Sistemas, UTN FRT, en un equipo de cuatro',
    text: 'Sistema web para una distribuidora de materiales eléctricos. Mi parte:',
    points: [
      'Análisis y diseño: casos de uso, modelo de dominio y diagramas de secuencia, clases y despliegue (informe de 36 páginas).',
      'En 2026 subí el proyecto a mi GitHub y lo documenté: README, credenciales fuera del código y validaciones.',
      'Publiqué una demo en la nube con Docker (Render) y base de datos MySQL (Aiven).',
    ],
    tags: ['Análisis y diseño', 'UML', 'Docker', 'MySQL'],
    repo: GITHUB + '/DS_TFI_backend',
    demo: 'https://ds-tfi-backend.onrender.com/',
    note: 'La demo está en un servidor gratuito: la primera carga puede tardar cerca de un minuto. No cargues datos reales.',
  },
]

const PRACTICE = [
  { title: 'Mi Tienda', text: 'Práctica del flujo con Git: ramas, pull requests y despliegue automático en Azure Static Web Apps.', href: GITHUB + '/mi-tienda' },
  { title: 'Práctica de C#', text: 'Ejercicios de programación en C#.', href: GITHUB },
]

// Orden cronológico.
const HACKATHONS = [
  {
    date: '2026-10',
    title: 'Hackathon Solana x Superteam Argentina (Road to Colosseum)',
    text: 'Integrante del equipo de MatePay, un prototipo de pagos en USDC con QR de Solana Pay. Acompañé el desarrollo y la presentación final.',
    links: [['Ver el proyecto del equipo', GITHUB + '/matepay']],
  },
  {
    date: '2026-10',
    title: 'BNB Builder Session, Tucumán',
    text: 'Participante: introducción a la construcción de agentes de IA con BNB Agent Studio.',
    links: [],
  },
]

const CERTS = [
  ['Introduction to Python for Developers', 'DataCamp, dic 2026'],
  ['Intermediate Python for Developers', 'DataCamp, dic 2026'],
  ['Introduction to Git', 'DataCamp'],
  ['Intermediate Git', 'DataCamp'],
  ['Advanced Git', 'DataCamp'],
]

const STACK = [
  ['lenguajes', ['Python', 'Java', 'SQL', 'C#', 'JavaScript']],
  ['web', ['HTML', 'CSS']],
  ['bases_de_datos', ['MySQL', 'MariaDB']],
  ['herramientas', ['Git', 'GitHub', 'VS Code', 'Docker (básico)']],
  ['aprendiendo', ['FastAPI', 'Agentes de IA', 'n8n', 'React']],
]

// ─────────────────────────────────────────────────────────────

// Sesión que se "escribe" al cargar la página (solo CSS; respeta "reducir movimiento").
function Session() {
  const lines = [
    { cmd: 'whoami', out: <h1 className="name">Juan Pablo Gerez</h1> },
    { cmd: 'cat perfil.txt', out: <p className="out">{PROFILE}</p> },
    { cmd: 'estado', out: <p className="out status">{STATUS}<span className="cursor" aria-hidden="true" /></p> },
  ]
  // Tiempos en milisegundos enteros (con decimales el último comando quedaba cortado).
  let t = 300
  return (
    <div className="session">
      {lines.map(({ cmd, out }) => {
        const start = t
        const typed = start + cmd.length * 50
        t = typed + 550
        return (
          <div key={cmd}>
            <p className="line" style={{ '--d': `${start}ms` }} aria-hidden="true">
              <span className="ps1">~$</span>{' '}
              <span className="typed" style={{ '--n': cmd.length, '--d': `${start}ms` }}>{cmd}</span>
            </p>
            <div className="show" style={{ '--d': `${typed + 150}ms` }}>{out}</div>
          </div>
        )
      })}
      <div className="cta show" style={{ '--d': `${t - 200}ms` }}>
        <a className="btn primary" href={CV} download>Descargar CV</a>
        <a className="btn" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </div>
  )
}

// Título de sección con forma de comando. El lector de pantalla lee solo el nombre.
function Cmd({ id, label, children }) {
  return (
    <h2 id={id} className="cmd" aria-label={label}>
      <span className="ps1" aria-hidden="true">~$</span> <span aria-hidden="true">{children}</span>
    </h2>
  )
}

export default function App() {
  return (
    <>
      <header className="bar">
        <div className="wrap bar-in">
          <a className="host" href="#inicio">juan-pablo@portfolio:~</a>
          <nav aria-label="Secciones">
            <a href="#sobre-mi">sobre mí</a>
            <a href="#proyectos">proyectos</a>
            <a href="#hackathons">hackathons</a>
            <a href="#stack">stack</a>
            <a href="#contacto">contacto</a>
          </nav>
        </div>
      </header>

      <main className="wrap">
        <section id="inicio" className="hero">
          <Session />
          {SHOW_PHOTO && (
            <figure className="photo">
              <img src="./juan-pablo.jpg" alt="Juan Pablo Gerez" width="320" height="400" />
            </figure>
          )}
        </section>

        <section className="sec" aria-labelledby="sobre-mi">
          <Cmd id="sobre-mi" label="Sobre mí">cat sobre-mi.txt</Cmd>
          <div className="about">
            <div className="prose">{ABOUT.map((p) => <p key={p}>{p}</p>)}</div>
            <dl className="facts">
              {FACTS.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </div>
        </section>

        <section className="sec" aria-labelledby="proyectos">
          <Cmd id="proyectos" label="Proyectos">ls proyectos/</Cmd>
          {PROJECTS.map((p) => (
            <article key={p.dir} className="project">
              <p className="path"><span>{p.dir}</span><span className="dim">{p.year}</span></p>
              <h3>{p.title}</h3>
              <p className="dim">{p.context}</p>
              <p>{p.text}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</p>
              <p className="actions">
                <a href={p.repo} target="_blank" rel="noreferrer">Ver repositorio</a>
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Ver demo</a>}
              </p>
              {p.note && <p className="note"># {p.note}</p>}
            </article>
          ))}

          <h3 className="sub">Prácticas</h3>
          <ul className="practice">
            {PRACTICE.map((m) => (
              <li key={m.title}>
                <a href={m.href} target="_blank" rel="noreferrer">{m.title}</a>
                <span className="dim">{m.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec" aria-labelledby="hackathons">
          <Cmd id="hackathons" label="Hackathons">cat hackathons.log</Cmd>
          <ol className="log">
            {HACKATHONS.map((h) => (
              <li key={h.title}>
                <span className="stamp">[{h.date}]</span>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                  {h.links.map(([label, href]) => (
                    <p key={href} className="actions"><a href={href} target="_blank" rel="noreferrer">{label}</a></p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="sec" aria-labelledby="certificados">
          <Cmd id="certificados" label="Certificados">ls certificados/</Cmd>
          <ul className="certs">
            {CERTS.map(([name, where]) => (
              <li key={name}><span className="ok" aria-hidden="true">✓</span>{name} <span className="dim">({where})</span></li>
            ))}
          </ul>
        </section>

        <section className="sec" aria-labelledby="stack">
          <Cmd id="stack" label="Stack">cat stack.json</Cmd>
          <pre className="json">
            <code>
              {'{\n'}
              {STACK.map(([k, items], i) => (
                <span key={k}>
                  {'  '}<span className="key">"{k}"</span>{': ['}
                  {items.map((it, j) => (
                    <span key={it}><span className="str">"{it}"</span>{j < items.length - 1 ? ', ' : ''}</span>
                  ))}
                  {']'}{i < STACK.length - 1 ? ',' : ''}{'\n'}
                </span>
              ))}
              {'}'}
            </code>
          </pre>
        </section>

        <section className="sec" aria-labelledby="contacto">
          <Cmd id="contacto" label="Contacto">./contacto.sh</Cmd>
          <p className="prose">Busco mi primera experiencia profesional: trainee, junior o pasantía. Escribime y lo hablamos.</p>
          <dl className="facts contact">
            <div><dt>mail</dt><dd><a href={`mailto:${MAIL}`}>{MAIL}</a></dd></div>
            <div><dt>linkedin</dt><dd><a href={LINKEDIN} target="_blank" rel="noreferrer">linkedin.com/in/juan-pablo-gerez</a></dd></div>
            <div><dt>github</dt><dd><a href={GITHUB} target="_blank" rel="noreferrer">github.com/jpgerez-dev</a></dd></div>
            <div><dt>cv</dt><dd><a href={CV} download>Descargar CV (PDF)</a></dd></div>
          </dl>
        </section>
      </main>

      <footer className="wrap foot">
        <span className="ps1">~$</span> exit
        <span className="dim">© {new Date().getFullYear()} Juan Pablo Gerez, Las Talitas, Tucumán</span>
      </footer>
    </>
  )
}
