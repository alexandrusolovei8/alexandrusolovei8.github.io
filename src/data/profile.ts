/**
 * ALL the content of the site lives in this file, in English and Spanish.
 * This file is public: keep ID numbers, phone, date of birth and street address out of it.
 */
import type {
  Category,
  JourneyEntry,
  Language,
  Project,
  ResearchItem,
  SkillColumn,
  Text,
} from './types'

const GITHUB = 'https://github.com/alexandrusolovei8'

/** The same string in both languages (product names, numbers). */
const same = (value: string): Text => ({ en: value, es: value })

// ---------------------------------------------------------------------------
// Profile
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Alexandru Solovei Popa',
  monogram: 'AS',
  github: GITHUB,
  email: 'alexandrusolovei8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alexandru-solovei-popa-3ba850400',

  /**
   * The CV files in public/. If this is null, the CV buttons open an email that asks for it.
   * Only publish a version without ID number, phone, date of birth or address.
   */
  cv: { en: './Alexandru-Solovei-CV-EN.pdf', es: './Alexandru-Solovei-CV-ES.pdf' } as Text | null,

  availability: {
    en: 'Spain × China · Open to international opportunities',
    es: 'España × China · Abierto a oportunidades internacionales',
  } satisfies Text,

  role: {
    en: 'M.Sc. Computer Science Student & Full-Stack / AI Software Engineer',
    es: 'Estudiante de máster en Informática e ingeniero Full-Stack / IA',
  } satisfies Text,
  positioning: {
    en: 'shipping local-first tools & human-centered ML systems',
    es: 'creo herramientas local-first y sistemas de ML centrados en las personas',
  } satisfies Text,
  narrative: {
    en: 'I am taking an M.Sc. in Computer Science and Technology at Beihang University’s Hangzhou Campus, in a programme with UPV, after a Computer Engineering degree in Cantabria, an Erasmus+ year in Sweden and an internship at SEIDOR. I build the tools I need and hold them to the standards of machine learning work: measured, tested and explainable.',
    es: 'Curso un máster en Informática y Tecnología en el campus de Hangzhou de la Universidad de Beihang, en un programa con la UPV, tras el grado en Ingeniería Informática en Cantabria, un año Erasmus+ en Suecia y unas prácticas en SEIDOR. Construyo las herramientas que necesito y les exijo lo mismo que a un sistema de machine learning: que se midan, se prueben y se puedan explicar.',
  } satisfies Text,

  proof: [
    {
      value: same('5'),
      label: { en: 'shipped products', es: 'productos publicados' },
      detail: {
        en: 'Three web apps, one desktop release, one Docker stack',
        es: 'Tres apps web, una de escritorio y un stack con Docker',
      },
    },
    {
      value: { en: '2,400+', es: '2.400+' },
      label: { en: 'automated tests', es: 'tests automatizados' },
      detail: {
        en: 'Unit, property-based and end-to-end, across the five repos',
        es: 'Unitarios, de propiedades y end-to-end, entre los cinco repos',
      },
    },
    {
      value: same('4'),
      label: { en: 'spoken languages', es: 'idiomas' },
      detail: {
        en: 'Spanish and Romanian (native), English C1, French B2',
        es: 'Español y rumano (nativos), inglés C1 y francés B2',
      },
    },
  ] satisfies { value: Text; label: Text; detail: Text }[],
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export const filters: { id: 'all' | Category; label: Text }[] = [
  { id: 'all', label: { en: 'All', es: 'Todos' } },
  { id: 'ai', label: { en: 'AI & ML', es: 'IA y ML' } },
  { id: 'fullstack', label: { en: 'Full-Stack Web', es: 'Web full-stack' } },
  { id: 'local', label: { en: 'Local-First & PWA', es: 'Local-first y PWA' } },
]

export const projects: Project[] = [
  {
    id: 'hcai-automl',
    name: 'HCAI AutoML',
    flagship: true,
    categories: ['ai', 'fullstack'],
    summary: {
      en: 'AutoML hides its reasoning from the people who have to trust it, so this app trains the models and then explains, stress-tests and audits every prediction in plain language.',
      es: 'El AutoML esconde su razonamiento a quien tiene que fiarse de él. Esta app entrena los modelos y después explica, pone a prueba y audita cada predicción en lenguaje claro.',
    },
    preview: { kind: 'what-if' },
    metrics: [
      {
        value: same('AutoGluon + SHAP'),
        label: { en: 'with a What-If simulator', es: 'con simulador What-If' },
      },
      {
        value: { en: 'Fairness loop', es: 'Ciclo de equidad' },
        label: { en: 'audit, retrain, compare', es: 'auditar, reentrenar, comparar' },
      },
      {
        value: same('FastAPI + Angular 21'),
        label: { en: 'and an MCP server', es: 'y un servidor MCP' },
      },
    ],
    demo: {
      label: { en: 'Run with Docker', es: 'Ejecutar con Docker' },
      url: `${GITHUB}/hcai-automl#run-with-docker-one-command`,
      kind: 'docs',
      note: {
        en: 'Training needs real compute, so it runs on your machine with one command.',
        es: 'Entrenar necesita cómputo real, así que se ejecuta en tu equipo con un comando.',
      },
    },
    github: `${GITHUB}/hcai-automl`,
    caseStudy: {
      why: {
        en: 'It began as my bachelor’s thesis: could someone who is not a data scientist train a model and still understand it well enough to question it? Three experts reviewed the first version against a human-centred AI heuristic matrix. This repository is what I built from their findings.',
        es: 'Empezó como mi trabajo de fin de grado: ¿puede alguien que no es científico de datos entrenar un modelo y entenderlo lo bastante como para cuestionarlo? Tres expertos evaluaron la primera versión con una matriz heurística de IA centrada en las personas. Este repositorio es lo que construí a partir de sus conclusiones.',
      },
      what: [
        {
          en: 'Upload a dataset or pick an OpenML task, describe its columns and train with AutoGluon: classification, regression or time series.',
          es: 'Sube un dataset o elige una tarea de OpenML, describe sus columnas y entrena con AutoGluon: clasificación, regresión o series temporales.',
        },
        {
          en: 'Change an input and see how the prediction moves, with SHAP values showing what pushed it.',
          es: 'Cambia un dato y mira cómo se mueve la predicción, con valores SHAP que muestran qué la empujó.',
        },
        {
          en: 'Compare two or three runs side by side, with one sentence that sums up the trade-off.',
          es: 'Compara dos o tres entrenamientos en paralelo, con una frase que resume qué ganas y qué pierdes.',
        },
        {
          en: 'The interface adapts to your experience and to how critical the project is.',
          es: 'La interfaz se adapta a tu experiencia y a lo crítico que sea el proyecto.',
        },
      ],
      flow: [
        {
          name: 'Angular 21',
          role: { en: 'Training wizard, What-If, comparison', es: 'Asistente, What-If, comparación' },
          link: { en: 'HTTP, httpOnly session cookie', es: 'HTTP, cookie de sesión httpOnly' },
        },
        {
          name: 'FastAPI',
          role: { en: 'Ownership checks, background training', es: 'Control de acceso, entrenamiento en segundo plano' },
          link: { en: 'one config and seed per experiment', es: 'una configuración y semilla por experimento' },
        },
        {
          name: 'AutoGluon',
          role: { en: 'Fits and ensembles the models', es: 'Entrena y combina los modelos' },
          link: { en: 'predictions on the test split', es: 'predicciones sobre el conjunto de test' },
        },
        {
          name: 'SHAP + fairness',
          role: { en: 'Explanations and per-group metrics', es: 'Explicaciones y métricas por grupo' },
          link: { en: 'results as JSON', es: 'resultados en JSON' },
        },
        {
          name: 'PostgreSQL',
          role: { en: 'Projects, experiments, API tokens', es: 'Proyectos, experimentos, tokens de API' },
        },
      ],
      flowNote: {
        en: 'An MCP server sits on the same REST API, read-only by default, so an assistant can compare runs under the same access rules as the UI.',
        es: 'Un servidor MCP usa la misma API REST, en solo lectura por defecto: un asistente puede comparar entrenamientos con las mismas reglas de acceso que la interfaz.',
      },
      challenges: [
        {
          title: {
            en: 'A model can be unfair about a column it never saw',
            es: 'Un modelo puede ser injusto con una columna que nunca vio',
          },
          body: {
            en: 'Dropping “sex” from training does not prove anything. The app keeps excluded columns next to the test predictions, so after retraining you can still check each group and see whether the gap really closed.',
            es: 'Quitar «sexo» del entrenamiento no demuestra nada. La app guarda las columnas excluidas junto a las predicciones de test, así que después de reentrenar puedes revisar cada grupo y ver si la diferencia se redujo de verdad.',
          },
        },
        {
          title: { en: 'Bugs that pass every test', es: 'Errores que pasan todos los tests' },
          body: {
            en: 'A review focused only on ML correctness found four, including confidence shown for the wrong class. Each one now has a regression test, and fairness metrics are checked against values computed by hand.',
            es: 'Una revisión centrada solo en la corrección del ML encontró cuatro, entre ellos la confianza mostrada para la clase equivocada. Cada uno tiene ya su test de regresión, y las métricas de equidad se comprueban con valores calculados a mano.',
          },
        },
        {
          title: { en: 'Training is slow, and people change their minds', es: 'Entrenar es lento y la gente cambia de idea' },
          body: {
            en: 'Runs report progress by stage and can be cancelled between models. A run that would not fit in memory is stopped before it starts, and one cut off by a server restart is marked as failed instead of hanging.',
            es: 'Cada entrenamiento informa de su progreso por etapas y se puede cancelar entre modelos. Si no va a caber en memoria se detiene antes de empezar, y si un reinicio del servidor lo corta queda marcado como fallido en lugar de colgado.',
          },
        },
      ],
      stack: ['Python', 'FastAPI', 'AutoGluon', 'SHAP', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Angular 21', 'TypeScript', 'Chart.js', 'Docker', 'MCP', 'pytest', 'Vitest'],
    },
  },
  {
    id: 'photo-dock',
    name: 'PhotoDock',
    flagship: true,
    categories: ['local'],
    summary: {
      en: 'Freeing up a phone usually means trusting a cloud, so PhotoDock moves photos to your computer over Wi-Fi and deletes one only after its copy is proven byte-for-byte identical.',
      es: 'Liberar espacio en el móvil suele implicar fiarse de una nube. PhotoDock pasa las fotos al ordenador por Wi-Fi y solo borra una cuando su copia es idéntica byte a byte.',
    },
    preview: {
      kind: 'laptop',
      caption: {
        en: 'Real screenshots. The photos are synthetic landscapes drawn by code.',
        es: 'Capturas reales. Las fotos son paisajes sintéticos generados por código.',
      },
      screens: [
        {
          src: 'photodock-library.webp',
          tab: { en: 'Library', es: 'Biblioteca' },
          alt: {
            en: 'PhotoDock library with photos grouped by month and a QR code to pair the phone',
            es: 'Biblioteca de PhotoDock con fotos agrupadas por mes y un código QR para conectar el móvil',
          },
        },
        {
          src: 'photodock-review.webp',
          tab: { en: 'Review', es: 'Revisar' },
          alt: {
            en: 'Review mode: one photo at a time with discard, favorite and keep buttons',
            es: 'Modo revisión: una foto cada vez, con botones para descartar, marcar como favorita o conservar',
          },
        },
        {
          src: 'photodock-similar.webp',
          tab: { en: 'Similar', es: 'Similares' },
          alt: {
            en: 'Groups of similar photos with the best shot of each group highlighted',
            es: 'Grupos de fotos parecidas con la mejor toma de cada grupo destacada',
          },
        },
        {
          src: 'photodock-map.webp',
          tab: { en: 'Map', es: 'Mapa' },
          alt: {
            en: 'Offline world map with photos shown as bubbles where they were taken',
            es: 'Mapa del mundo sin conexión con las fotos como burbujas en el lugar donde se hicieron',
          },
        },
      ],
    },
    metrics: [
      {
        value: same('SHA-256'),
        label: { en: 'verified transfer over LAN', es: 'transferencia verificada por LAN' },
      },
      {
        value: { en: 'Pro lightbox', es: 'Visor profesional' },
        label: { en: 'with synced compare', es: 'con comparación sincronizada' },
      },
      {
        value: same('Electron + Expo'),
        label: { en: 'indexed with SQLite', es: 'con índice en SQLite' },
      },
    ],
    demo: {
      label: { en: 'Download', es: 'Descargar' },
      url: `${GITHUB}/photo-dock/releases/latest`,
      kind: 'download',
      note: {
        en: 'Installers for Windows, macOS and Linux. They are not signed yet, so your system will ask first.',
        es: 'Instaladores para Windows, macOS y Linux. Todavía no están firmados, así que el sistema pedirá confirmación.',
      },
    },
    github: `${GITHUB}/photo-dock`,
    caseStudy: {
      why: {
        en: 'Deleting photos from a phone is a leap of faith: did the copy finish, and is it really the same file? I wanted a tool that answers with proof, keeps everything on my own network and leaves the photos in plain folders that any program can open.',
        es: 'Borrar fotos del móvil es un acto de fe: ¿terminó la copia?, ¿es de verdad el mismo archivo? Quería una herramienta que respondiera con pruebas, que no saliera de mi red y que dejara las fotos en carpetas normales que cualquier programa pueda abrir.',
      },
      what: [
        {
          en: 'Pair with a QR code, then import over Wi-Fi: resumable, three files at a time, skipping what is already there.',
          es: 'Conecta con un código QR e importa por Wi-Fi: se puede reanudar, envía tres archivos a la vez y omite lo que ya está.',
        },
        {
          en: 'Review from the keyboard, with undo for every decision. Nothing is deleted outright; it goes to the system trash.',
          es: 'Revisa con el teclado y deshaz cualquier decisión. Nada se borra directamente: va a la papelera del sistema.',
        },
        {
          en: 'Group bursts and re-saved copies with a 128-bit perceptual hash, then compare two shots side by side with the zoom in sync.',
          es: 'Agrupa ráfagas y copias reguardadas con un hash perceptual de 128 bits y compara dos tomas en paralelo con el zoom sincronizado.',
        },
        {
          en: 'Suggest events and name trips by country, with a world map that works offline.',
          es: 'Sugiere eventos y nombra los viajes por país, con un mapa del mundo que funciona sin conexión.',
        },
      ],
      flow: [
        {
          name: 'Phone (Expo)',
          role: { en: 'Hashes each photo and caches the result', es: 'Calcula y guarda el hash de cada foto' },
          link: { en: 'SHA-256 over the local network', es: 'SHA-256 por la red local' },
        },
        {
          name: 'Fastify',
          role: { en: 'LAN only, one-time pairing token', es: 'Solo LAN, token de conexión de un solo uso' },
          link: { en: 'hash checked while it arrives', es: 'hash comprobado mientras llega' },
        },
        {
          name: 'Library',
          role: { en: 'Plain Year/Month folders, read back from disk', es: 'Carpetas Año/Mes, releídas desde el disco' },
          link: { en: 'EXIF, GPS and dHash', es: 'EXIF, GPS y dHash' },
        },
        {
          name: 'SQLite + Electron',
          role: { en: 'Index and sandboxed React interface', es: 'Índice e interfaz React aislada' },
        },
      ],
      challenges: [
        {
          title: { en: 'Never lose a photo', es: 'No perder nunca una foto' },
          body: {
            en: 'The phone never decides alone that a photo is safe to delete. Right before freeing space, the desktop re-reads every copy from disk and hashes it again, and the phone deletes only the ones confirmed at that moment.',
            es: 'El móvil nunca decide por su cuenta que una foto se puede borrar. Justo antes de liberar espacio, el ordenador relee cada copia del disco y vuelve a calcular su hash; el móvil borra solo las que se confirman en ese momento.',
          },
        },
        {
          title: { en: 'Testing two devices in CI', es: 'Probar dos dispositivos en CI' },
          body: {
            en: 'The end-to-end suite starts the real desktop app in a virtual display and pairs a simulated phone over HTTP, then sends duplicates and damaged files to see that they are rejected.',
            es: 'La suite end-to-end arranca la app de escritorio real en una pantalla virtual y conecta un móvil simulado por HTTP; después le envía duplicados y archivos dañados para comprobar que los rechaza.',
          },
        },
        {
          title: { en: 'The index can be thrown away', es: 'El índice es desechable' },
          body: {
            en: 'Files are identified by their content and SQLite only indexes them. If the database is lost, it can be rebuilt from the folders.',
            es: 'Los archivos se identifican por su contenido y SQLite solo los indexa. Si se pierde la base de datos, se reconstruye a partir de las carpetas.',
          },
        },
      ],
      stack: ['TypeScript', 'Electron', 'React 19', 'React Native', 'Expo', 'Fastify 5', 'SQLite', 'd3-geo', 'pnpm workspaces', 'Vitest', 'Playwright', 'electron-builder'],
    },
  },
  {
    id: 'life-dashboard',
    name: 'Life Dashboard',
    flagship: false,
    categories: ['fullstack'],
    summary: {
      en: 'Spending in several currencies, habits and deadlines lived in separate apps; this puts them on one screen that answers what matters today and where the money went.',
      es: 'Gastos en varias monedas, hábitos y plazos vivían en apps distintas. Aquí están en una pantalla que responde qué importa hoy y adónde se fue el dinero.',
    },
    preview: {
      kind: 'phone',
      statusBar: { background: '#edf1ef', color: '#1b2430' },
      caption: { en: 'Real screenshots of the demo mode.', es: 'Capturas reales del modo demo.' },
      screens: [
        {
          src: 'life-today.webp',
          tab: { en: 'Today', es: 'Hoy' },
          alt: {
            en: 'Today screen with habits stamped, tasks due and spending this month',
            es: 'Pantalla de hoy con hábitos sellados, tareas pendientes y gasto del mes',
          },
        },
        {
          src: 'life-expenses.webp',
          tab: { en: 'Expenses', es: 'Gastos' },
          alt: {
            en: 'Expenses screen with the monthly total in euros and a breakdown by category',
            es: 'Pantalla de gastos con el total del mes en euros y el desglose por categoría',
          },
        },
        {
          src: 'life-habits.webp',
          tab: { en: 'Habits', es: 'Hábitos' },
          alt: {
            en: 'Habits screen with a 23-day streak drawn as red seal stamps',
            es: 'Pantalla de hábitos con una racha de 23 días dibujada con sellos rojos',
          },
        },
      ],
    },
    metrics: [
      {
        value: same('Next.js 16'),
        label: { en: 'and Supabase row-level security', es: 'y seguridad por fila en Supabase' },
      },
      {
        value: { en: 'Multi-currency', es: 'Multidivisa' },
        label: same('Apple Pay, Alipay, WeChat Pay'),
      },
      {
        value: same('135 tests'),
        label: { en: 'on dates, money and streaks', es: 'de fechas, dinero y rachas' },
      },
    ],
    demo: {
      label: { en: 'Live demo', es: 'Ver demo' },
      url: 'https://life-dashboard-2k0lsd.amplify.app/demo',
      kind: 'live',
      note: {
        en: 'Opens with sample data. No account needed.',
        es: 'Se abre con datos de ejemplo. No hace falta cuenta.',
      },
    },
    github: `${GITHUB}/life-dashboard`,
    caseStudy: {
      why: {
        en: 'My spending was split between several currencies and Alipay, WeChat Pay and Apple Pay; habits were in one app and deadlines in another. I wanted one screen for the day, with totals that do not shift every time an exchange rate does.',
        es: 'Mis gastos se repartían entre varias monedas y entre Alipay, WeChat Pay y Apple Pay; los hábitos estaban en una app y los plazos en otra. Quería una sola pantalla para el día, con totales que no cambien cada vez que cambia el tipo de cambio.',
      },
      what: [
        {
          en: 'Log an expense in any currency from any screen with Quick Add; the rate is frozen when you save it.',
          es: 'Registra un gasto en cualquier moneda y desde cualquier pantalla; el tipo de cambio se congela al guardarlo.',
        },
        {
          en: 'Import Alipay and WeChat bills, with refunds netted and duplicates skipped.',
          es: 'Importa los extractos de Alipay y WeChat, con reembolsos descontados y sin duplicados.',
        },
        {
          en: 'Log Apple Pay payments automatically through an iPhone shortcut and a personal API key.',
          es: 'Registra los pagos con Apple Pay automáticamente mediante un atajo del iPhone y una clave de API personal.',
        },
        {
          en: 'Tasks, calendar, habits with streaks, goals and budgets, in English and Spanish.',
          es: 'Tareas, calendario, hábitos con rachas, metas y presupuestos, en español y en inglés.',
        },
      ],
      flow: [
        {
          name: 'Browser',
          role: { en: 'Prerendered shell, optimistic updates', es: 'Estructura prerenderizada, cambios inmediatos' },
          link: { en: 'Server Actions', es: 'Server Actions' },
        },
        {
          name: 'Next.js 16',
          role: { en: 'Server Components stream each section', es: 'Server Components que envían cada sección' },
          link: { en: 'queries as the signed-in user', es: 'consultas como el usuario conectado' },
        },
        {
          name: 'Supabase',
          role: { en: 'Postgres with row-level security on every table', es: 'Postgres con seguridad por fila en todas las tablas' },
        },
      ],
      flowNote: {
        en: 'Apple Pay enters through POST /api/expenses with a personal key, stored only as a hash.',
        es: 'Apple Pay entra por POST /api/expenses con una clave personal que solo se guarda como hash.',
      },
      challenges: [
        {
          title: { en: 'A demo that runs the real app', es: 'Una demo que ejecuta la app real' },
          body: {
            en: 'Demo mode swaps the database, not the pages. A small stand-in for the Supabase client serves sample data plus the visitor’s own changes, so the same components and actions run without an account.',
            es: 'El modo demo cambia la base de datos, no las páginas. Un pequeño sustituto del cliente de Supabase sirve datos de ejemplo y los cambios del visitante, así que se ejecutan los mismos componentes sin necesidad de cuenta.',
          },
        },
        {
          title: { en: 'When does today start?', es: '¿Cuándo empieza hoy?' },
          body: {
            en: 'Days are stored as calendar dates and computed in the user’s timezone. A habit ticked at 23:30 in Shanghai counts for the right day, even though the server is somewhere else.',
            es: 'Los días se guardan como fechas de calendario y se calculan en la zona horaria del usuario. Un hábito marcado a las 23:30 en Shanghái cuenta para el día correcto, aunque el servidor esté en otro sitio.',
          },
        },
        {
          title: { en: 'Security that survives app bugs', es: 'Seguridad que resiste los fallos de la app' },
          body: {
            en: 'Access rules live in Postgres, including checks that a child row belongs to the same user as its parent. A mistake in a query still cannot read someone else’s data.',
            es: 'Las reglas de acceso están en Postgres, incluida la comprobación de que una fila hija pertenece al mismo usuario que su padre. Un error en una consulta no puede leer datos de otra persona.',
          },
        },
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'Row-level security', 'Tailwind CSS 4', 'Vitest', 'GitHub Actions', 'AWS Amplify'],
    },
  },
  {
    id: 'hanzi-srs',
    name: 'Hanzi SRS',
    flagship: false,
    categories: ['local'],
    summary: {
      en: 'Studying Mandarin every day should not depend on a signal or a subscription, so this app schedules reviews, teaches stroke order and keeps every word on the device.',
      es: 'Estudiar mandarín a diario no debería depender de la cobertura ni de una suscripción. Esta app programa los repasos, enseña el orden de los trazos y guarda cada palabra en el dispositivo.',
    },
    preview: {
      kind: 'phone',
      statusBar: { background: '#f1f9f3', color: '#152033' },
      caption: { en: 'Real screenshots of the HSK 1 demo deck.', es: 'Capturas reales del mazo de ejemplo HSK 1.' },
      screens: [
        {
          src: 'hanzi-review.webp',
          tab: { en: 'Review', es: 'Repaso' },
          alt: {
            en: 'Review card for 吃, chī, to eat, with the next interval shown on each rating button',
            es: 'Tarjeta de repaso de 吃, chī, comer, con el próximo intervalo en cada botón de valoración',
          },
        },
        {
          src: 'hanzi-strokes.webp',
          tab: { en: 'Strokes', es: 'Trazos' },
          alt: {
            en: 'Stroke order for 人, rén, person, drawn stroke by stroke',
            es: 'Orden de trazos de 人, rén, persona, dibujado trazo a trazo',
          },
        },
        {
          src: 'hanzi-home.webp',
          tab: { en: 'Home', es: 'Inicio' },
          alt: {
            en: 'Home screen with 20 cards due and shortcuts to practice, exams, words and statistics',
            es: 'Pantalla de inicio con 20 tarjetas pendientes y accesos a práctica, exámenes, palabras y estadísticas',
          },
        },
      ],
    },
    metrics: [
      {
        value: same('FSRS-7'),
        label: { en: 'spaced-repetition scheduler', es: 'planificador de repasos' },
      },
      {
        value: { en: '1,260+ tests', es: '1.260+ tests' },
        label: { en: '97.5% coverage', es: '97,5 % de cobertura' },
      },
      {
        value: { en: 'Offline PWA', es: 'PWA sin conexión' },
        label: { en: 'stroke practice and MCP server', es: 'práctica de trazos y servidor MCP' },
      },
    ],
    demo: {
      label: { en: 'Live demo', es: 'Ver demo' },
      url: 'https://alexandrusolovei8.github.io/hanzi-srs/',
      kind: 'live',
      note: {
        en: 'Load the HSK 1 demo deck to start with 20 words.',
        es: 'Carga el mazo de ejemplo HSK 1 para empezar con 20 palabras.',
      },
    },
    github: `${GITHUB}/hanzi-srs`,
    caseStudy: {
      why: {
        en: 'I am teaching myself Mandarin and wanted to review my own word lists on my phone every day with a modern scheduler, without an account and without a server that might disappear.',
        es: 'Estudio mandarín por mi cuenta y quería repasar mis propias listas de palabras cada día en el móvil con un planificador moderno, sin cuenta y sin un servidor que pueda desaparecer.',
      },
      what: [
        {
          en: 'FSRS-7 decides when each card returns, and shows the interval before you rate it.',
          es: 'FSRS-7 decide cuándo vuelve cada tarjeta y muestra el intervalo antes de valorarla.',
        },
        {
          en: 'Write characters with your finger, then watch the stroke order.',
          es: 'Escribe los caracteres con el dedo y después mira el orden de los trazos.',
        },
        {
          en: 'Import a CSV with a full preview: new, duplicate, changed or wrong, row by row.',
          es: 'Importa un CSV con vista previa completa: nueva, duplicada, cambiada o con error, fila a fila.',
        },
        {
          en: 'Merge two devices with a backup file, or turn on the optional cloud sync.',
          es: 'Combina dos dispositivos con una copia de seguridad o activa la sincronización opcional en la nube.',
        },
      ],
      flow: [
        {
          name: 'React PWA',
          role: { en: 'Screens and the canvas for writing', es: 'Pantallas y lienzo para escribir' },
          link: { en: 'plain function calls', es: 'llamadas a funciones' },
        },
        {
          name: 'Domain',
          role: { en: 'Pure TypeScript: queue, merge, statistics', es: 'TypeScript puro: cola, fusión, estadísticas' },
          link: { en: 'scheduler port to FSRS-7', es: 'puerto del planificador hacia FSRS-7' },
        },
        {
          name: 'Dexie',
          role: { en: 'Versioned schema, typed repositories', es: 'Esquema versionado, repositorios tipados' },
          link: { en: 'everything stays on the device', es: 'todo se queda en el dispositivo' },
        },
        {
          name: 'IndexedDB',
          role: { en: 'Words, cards and an append-only review log', es: 'Palabras, tarjetas y un registro de repasos solo de escritura' },
        },
      ],
      flowNote: {
        en: 'A local MCP server reuses the same domain code to read backups and propose new words from Claude Code.',
        es: 'Un servidor MCP local reutiliza el mismo código de dominio para leer copias y proponer palabras desde Claude Code.',
      },
      challenges: [
        {
          title: { en: 'Merging two phones without a server', es: 'Fusionar dos móviles sin servidor' },
          body: {
            en: 'The merge is a pure function. Property-based tests check that it is idempotent, commutative and associative, so the order never matters. They found two real bugs during development.',
            es: 'La fusión es una función pura. Los tests de propiedades comprueban que es idempotente, conmutativa y asociativa, así que el orden nunca importa. Encontraron dos errores reales durante el desarrollo.',
          },
        },
        {
          title: { en: 'Time and randomness as inputs', es: 'El tiempo y el azar como entradas' },
          body: {
            en: 'The domain never reads the clock or creates an ID by itself; both are passed in. That is what makes a scheduling app testable, and why the same code also runs in Node.',
            es: 'El dominio nunca consulta el reloj ni crea un ID por su cuenta: los recibe. Eso hace que una app de planificación se pueda probar, y que el mismo código funcione también en Node.',
          },
        },
        {
          title: { en: 'Honest about the browser', es: 'Claridad sobre el navegador' },
          body: {
            en: 'iOS can delete the storage of a web app. The app asks for persistent storage, shows the age of the last backup and explains the limit instead of hiding it.',
            es: 'iOS puede borrar el almacenamiento de una app web. La app pide almacenamiento persistente, muestra la antigüedad de la última copia y explica el límite en lugar de ocultarlo.',
          },
        },
      ],
      stack: ['React 19', 'TypeScript', 'Vite', 'ts-fsrs', 'Dexie', 'IndexedDB', 'Workbox', 'Hanzi Writer', 'fast-check', 'Vitest', 'Supabase (optional)', 'MCP'],
    },
  },
  {
    id: 'my-gym',
    name: 'GymLog',
    flagship: false,
    categories: ['local'],
    summary: {
      en: 'Gyms have bad reception and you only have one free hand, so GymLog records a set in one or two taps, works in airplane mode and keeps the history on your phone.',
      es: 'En el gimnasio hay mala cobertura y solo una mano libre. GymLog registra una serie en uno o dos toques, funciona en modo avión y guarda el historial en tu móvil.',
    },
    preview: {
      kind: 'phone',
      statusBar: { background: '#020618', color: '#f1f5f9' },
      caption: {
        en: 'Real screenshots with sample data. The app is in Spanish.',
        es: 'Capturas reales con datos de ejemplo.',
      },
      screens: [
        {
          src: 'gym-session.webp',
          tab: { en: 'Workout', es: 'Sesión' },
          alt: {
            en: 'Active workout with large buttons for weight and reps and a warm-up set',
            es: 'Entrenamiento activo con botones grandes para peso y repeticiones y una serie de calentamiento',
          },
        },
        {
          src: 'gym-muscles.webp',
          tab: { en: 'Muscles', es: 'Músculos' },
          alt: {
            en: 'Weekly sets per muscle group and a bodyweight trend',
            es: 'Series semanales por grupo muscular y evolución del peso corporal',
          },
        },
        {
          src: 'gym-home.webp',
          tab: { en: 'Home', es: 'Inicio' },
          alt: {
            en: 'Home screen with a 17-week streak, the last session and the next routine',
            es: 'Inicio con una racha de 17 semanas, la última sesión y la siguiente rutina',
          },
        },
      ],
    },
    metrics: [
      {
        value: { en: 'Offline PWA', es: 'PWA sin conexión' },
        label: { en: 'no account, no backend', es: 'sin cuenta ni backend' },
      },
      {
        value: same('240 + 8 E2E'),
        label: { en: 'unit and Playwright tests', es: 'tests unitarios y de Playwright' },
      },
      {
        value: { en: 'Set types & RPE', es: 'Tipos de serie y RPE' },
        label: { en: 'with muscle analytics', es: 'con análisis por músculo' },
      },
    ],
    demo: {
      label: { en: 'Live demo', es: 'Ver demo' },
      url: 'https://my-gym.amplify.app/?demo=1',
      kind: 'live',
      note: {
        en: 'Loads 16 weeks of sample training. One tap removes it.',
        es: 'Carga 16 semanas de entrenamientos de ejemplo. Se quitan con un toque.',
      },
    },
    github: `${GITHUB}/my-gym`,
    caseStudy: {
      why: {
        en: 'I use it every time I train. The rule I set was simple: logging a set has to be faster than remembering it, standing up, with one hand, between sets.',
        es: 'La uso cada vez que entreno. La regla era sencilla: registrar una serie tiene que ser más rápido que recordarla, de pie, con una mano y entre series.',
      },
      what: [
        {
          en: 'Every set starts with what you did last time, so most need one tap.',
          es: 'Cada serie empieza con lo que hiciste la última vez, así que casi todas necesitan un solo toque.',
        },
        {
          en: 'Warm-up, drop and failure sets, optional RPE, bodyweight and timed exercises.',
          es: 'Series de calentamiento, drop y al fallo, RPE opcional, peso corporal y ejercicios por tiempo.',
        },
        {
          en: 'A rest timer that survives a page reload and tells you if you came back late.',
          es: 'Un temporizador de descanso que sobrevive a una recarga y te avisa si vuelves tarde.',
        },
        {
          en: 'Personal records, estimated 1RM and weekly sets per muscle group.',
          es: 'Récords personales, 1RM estimado y series semanales por grupo muscular.',
        },
      ],
      flow: [
        {
          name: 'React PWA',
          role: { en: 'One-handed interface, full precache', es: 'Interfaz para una mano, precache completo' },
          link: { en: 'live queries', es: 'consultas en vivo' },
        },
        {
          name: 'Repositories',
          role: { en: 'Typed access, soft delete, timestamps', es: 'Acceso tipado, borrado lógico, marcas de tiempo' },
          link: { en: 'weights always in kg', es: 'pesos siempre en kg' },
        },
        {
          name: 'Dexie + IndexedDB',
          role: { en: 'All the data, on the device', es: 'Todos los datos, en el dispositivo' },
          link: { en: 'validated with Zod', es: 'validado con Zod' },
        },
        {
          name: 'JSON / CSV',
          role: { en: 'Backups and export for spreadsheets', es: 'Copias de seguridad y exportación a hojas de cálculo' },
        },
      ],
      challenges: [
        {
          title: { en: 'Offline as something you can test', es: 'Sin conexión, y comprobado' },
          body: {
            en: 'Playwright runs the production build, cuts the network and completes a workout. Other end-to-end tests restore a backup and use the app only with the keyboard.',
            es: 'Playwright ejecuta el build de producción, corta la red y completa un entrenamiento. Otros tests end-to-end restauran una copia de seguridad y usan la app solo con el teclado.',
          },
        },
        {
          title: { en: 'Accessible under real conditions', es: 'Accesible en condiciones reales' },
          body: {
            en: 'axe checks every screen against WCAG 2.1 AA with real data in it, not on empty states. Big targets and visible focus help everyone who is out of breath.',
            es: 'axe revisa cada pantalla con WCAG 2.1 AA y con datos reales, no vacía. Los botones grandes y el foco visible ayudan a cualquiera que esté sin aliento.',
          },
        },
        {
          title: { en: 'Light enough for a basement', es: 'Ligera para un sótano' },
          body: {
            en: 'Training needs 137 KiB of JavaScript. Charts and backups load only when they are opened.',
            es: 'Para entrenar bastan 137 KiB de JavaScript. Las gráficas y las copias se cargan solo al abrirlas.',
          },
        },
      ],
      stack: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Dexie', 'Zustand', 'Zod', 'Recharts', 'Workbox', 'Vitest', 'Playwright', 'axe-core', 'AWS Amplify'],
    },
  },
]

// ---------------------------------------------------------------------------
// Research
// ---------------------------------------------------------------------------

export const research: ResearchItem[] = [
  {
    title: { en: 'Offline RAG for emergency manuals', es: 'RAG sin conexión para manuales de emergencias' },
    body: {
      en: 'Question answering over eight official Spanish civil-protection documents with no internet. Retrieval runs on the CPU so a 16 GB GPU is left for Qwen3, and retrieved text is ordered to reuse the KV cache. A four-person deep learning project.',
      es: 'Preguntas y respuestas sobre ocho documentos oficiales de protección civil, sin internet. La búsqueda va en la CPU para dejar una GPU de 16 GB a Qwen3, y el texto recuperado se ordena para reutilizar la caché KV. Proyecto de deep learning de cuatro personas.',
    },
    tags: [same('Qwen3'), same('FAISS'), { en: 'KV and prefix caching', es: 'Caché KV y de prefijos' }],
    url: `${GITHUB}/rag-offline-manuales`,
    status: { en: 'Public repository', es: 'Repositorio público' },
  },
  {
    title: { en: 'Academic engineering projects', es: 'Proyectos académicos de ingeniería' },
    body: {
      en: 'Work from my degree beyond the web: designing and implementing a compiler, architecting relational databases in PostgreSQL, and exploring where AI meets high-performance computing.',
      es: 'Trabajo de la carrera más allá de la web: diseño e implementación de un compilador, arquitectura de bases de datos relacionales en PostgreSQL y exploraciones entre la IA y la computación de alto rendimiento.',
    },
    tags: [
      { en: 'Compilers', es: 'Compiladores' },
      same('PostgreSQL'),
      { en: 'AI and HPC', es: 'IA y HPC' },
    ],
    status: { en: 'Coursework. Ask me about any of it.', es: 'Trabajo académico. Pregúntame por cualquiera.' },
  },
]

// ---------------------------------------------------------------------------
// Journey
// ---------------------------------------------------------------------------

export const journey: JourneyEntry[] = [
  {
    period: { en: '2026 – 2027 (Expected)', es: '2026 – 2027 (previsto)' },
    place: { en: 'Hangzhou, China', es: 'Hangzhou, China' },
    title: { en: 'M.Sc. in Computer Science and Technology', es: 'Máster en Informática y Tecnología' },
    institution: {
      en: 'Beihang University, Hangzhou Campus · Universitat Politècnica de València (UPV) programme',
      es: 'Universidad de Beihang, campus de Hangzhou · programa de la Universitat Politècnica de València (UPV)',
    },
    highlights: [
      {
        en: 'International Spain × China postgraduate programme, with a focus on computer science and AI/ML systems.',
        es: 'Programa de posgrado internacional España × China, centrado en informática y sistemas de IA/ML.',
      },
      {
        en: 'Cross-cultural engineering in an international setting, building on a year of studies in Sweden.',
        es: 'Ingeniería intercultural en un entorno internacional, después de un curso de estudios en Suecia.',
      },
      {
        en: 'Close to my own projects: Hanzi SRS for studying Mandarin, and Life Dashboard for spending across currencies, Alipay and WeChat Pay.',
        es: 'Conecta con mis proyectos: Hanzi SRS para estudiar mandarín y Life Dashboard para los gastos en varias monedas, Alipay y WeChat Pay.',
      },
    ],
  },
  {
    period: { en: 'Oct 2025 – Mar 2026 (6 months)', es: 'oct. 2025 – mar. 2026 (6 meses)' },
    place: { en: 'Bilbao, Spain', es: 'Bilbao, España' },
    title: { en: 'Frontend Developer Intern (Angular)', es: 'Desarrollador Frontend en prácticas (Angular)' },
    institution: {
      en: 'Deusto SEIDOR · Public sector (Q2 division)',
      es: 'Deusto SEIDOR · Sector público (división Q2)',
    },
    highlights: [
      {
        en: 'Built frontend modules for the healthcare claims portal of MUFACE, Spain’s mutual fund for civil servants, with Angular, TypeScript, RxJS, Angular Material, SCSS and the client’s private UI library.',
        es: 'Desarrollé módulos frontend del portal de reclamaciones sanitarias de MUFACE, la mutualidad de funcionarios, con Angular, TypeScript, RxJS, Angular Material, SCSS y la librería de UI privada del cliente.',
      },
      {
        en: 'Implemented dynamic forms with sync and async validation, document attachments, paginated and filterable case-tracking tables and a notifications center, integrated with REST APIs (HttpClient).',
        es: 'Implementé formularios dinámicos con validación síncrona y asíncrona, adjuntos, tablas de expedientes con paginación y filtros y un centro de notificaciones, integrados con APIs REST (HttpClient).',
      },
      {
        en: 'Worked in Scrum sprints (Azure DevOps, SVN) with daily stand-ups, planning and refinement, following the client’s strict style guide with a focus on accessibility.',
        es: 'Trabajé en Scrum con Azure DevOps y SVN, con reuniones diarias, planificación y refinamiento, siguiendo la guía de estilo del cliente y cuidando la accesibilidad.',
      },
    ],
  },
  {
    period: same('2022 – 2026'),
    place: { en: 'Santander, Spain', es: 'Santander, España' },
    title: { en: 'B.Sc. in Computer Engineering', es: 'Grado en Ingeniería Informática' },
    institution: same('Universidad de Cantabria'),
    grade: { en: 'GPA 8.46 / 10', es: 'Nota media 8,46 / 10' },
    highlights: [
      {
        en: 'Bachelor’s thesis on human-centered AutoML, with explanations that adapt to each user. It grew into HCAI AutoML.',
        es: 'Trabajo de fin de grado sobre AutoML centrado en las personas, con explicaciones que se adaptan a cada usuario. Es el origen de HCAI AutoML.',
      },
      {
        en: 'Designed and implemented a compiler, and architected relational databases in PostgreSQL.',
        es: 'Diseñé e implementé un compilador, además de la arquitectura de bases de datos relacionales en PostgreSQL.',
      },
    ],
  },
  {
    period: { en: 'Sep 2024 – Jul 2025', es: 'sept. 2024 – jul. 2025' },
    place: { en: 'Västerås, Sweden', es: 'Västerås, Suecia' },
    title: { en: 'Erasmus+ Exchange, Computer Science', es: 'Intercambio Erasmus+ en Informática' },
    institution: { en: 'Mälardalen University', es: 'Universidad de Mälardalen (Mälardalens universitet)' },
    highlights: [
      {
        en: 'Studied Computer Science in English for a full academic year.',
        es: 'Estudié Informática en inglés durante un curso académico completo.',
      },
      {
        en: 'Joined multicultural engineering teams and adapted quickly to international ways of working.',
        es: 'Me integré en equipos de ingeniería multiculturales y me adapté rápido a formas de trabajo internacionales.',
      },
    ],
  },
]

export const languages: Language[] = [
  { name: { en: 'Spanish', es: 'Español' }, level: { en: 'Native', es: 'Nativo' } },
  { name: { en: 'Romanian', es: 'Rumano' }, level: { en: 'Native', es: 'Nativo' } },
  {
    name: { en: 'English', es: 'Inglés' },
    level: { en: 'C1 Advanced', es: 'C1 Avanzado' },
    certificate: same('Cambridge'),
  },
  { name: { en: 'French', es: 'Francés' }, level: same('B2'), certificate: same('Alliance Française') },
]

// ---------------------------------------------------------------------------
// Skills. Only things used in the projects or the work above.
// ---------------------------------------------------------------------------

export const skills: SkillColumn[] = [
  {
    title: { en: 'AI, ML & XAI', es: 'IA, ML y XAI' },
    items: ['Python', 'AutoGluon', 'SHAP', { en: 'Fairness metrics', es: 'Métricas de equidad' }, 'Pandas', { en: 'RAG with FAISS', es: 'RAG con FAISS' }, { en: 'Qwen3 inference', es: 'Inferencia con Qwen3' }, { en: 'KV and prefix caching', es: 'Caché KV y de prefijos' }],
  },
  {
    title: { en: 'Full-Stack Web', es: 'Web full-stack' },
    items: ['TypeScript', 'React 19', 'Next.js 16', 'Angular 21', 'RxJS', 'Angular Material', 'SCSS', 'FastAPI', 'Fastify', 'PostgreSQL', { en: 'Supabase with RLS', es: 'Supabase con RLS' }],
  },
  {
    title: { en: 'Local-First & Cross-Platform', es: 'Local-first y multiplataforma' },
    items: [{ en: 'PWA and Workbox', es: 'PWA y Workbox' }, { en: 'IndexedDB with Dexie', es: 'IndexedDB con Dexie' }, 'SQLite', 'Electron', { en: 'React Native and Expo', es: 'React Native y Expo' }, { en: 'Merge without a server', es: 'Fusión sin servidor' }, { en: 'LAN transfer protocol', es: 'Protocolo de transferencia LAN' }],
  },
  {
    title: { en: 'Quality, DevOps & MCP', es: 'Calidad, DevOps y MCP' },
    items: [{ en: 'Vitest and pytest', es: 'Vitest y pytest' }, { en: 'Property-based tests', es: 'Tests de propiedades' }, { en: 'Playwright and axe', es: 'Playwright y axe' }, 'GitHub Actions', 'Docker', 'AWS Amplify', 'Azure DevOps', 'Agile / Scrum', { en: 'MCP servers', es: 'Servidores MCP' }, { en: 'Claude Code workflows', es: 'Flujos con Claude Code' }],
  },
]

// ---------------------------------------------------------------------------
// Interface labels
// ---------------------------------------------------------------------------

export const ui = {
  metaTitle: {
    en: 'Alexandru Solovei Popa, Full-Stack & AI Software Engineer',
    es: 'Alexandru Solovei Popa, ingeniero de software full-stack e IA',
  },
  skipToContent: { en: 'Skip to content', es: 'Saltar al contenido' },
  nav: {
    label: { en: 'Main', es: 'Principal' },
    projects: { en: 'Projects', es: 'Proyectos' },
    journey: { en: 'Journey', es: 'Trayectoria' },
    skills: { en: 'Skills', es: 'Habilidades' },
    contact: { en: 'Contact', es: 'Contacto' },
  },
  language: { en: 'Language', es: 'Idioma' },
  toDark: { en: 'Switch to dark mode', es: 'Cambiar a modo oscuro' },
  toLight: { en: 'Switch to light mode', es: 'Cambiar a modo claro' },
  downloadCv: { en: 'Download CV', es: 'Descargar CV' },
  requestCv: { en: 'Request CV', es: 'Solicitar CV' },
  requestCvSubject: { en: 'CV Request', es: 'Solicitud de CV' },
  exploreProjects: { en: 'Explore projects', es: 'Ver proyectos' },
  projectsTitle: { en: 'Projects', es: 'Proyectos' },
  projectsIntro: {
    en: 'Five products I designed, built and tested. The previews are interactive: switch screens, or move a slider and watch the model react.',
    es: 'Cinco productos que he diseñado, construido y probado. Las vistas previas son interactivas: cambia de pantalla o mueve un control y mira cómo reacciona el modelo.',
  },
  filterLabel: { en: 'Filter projects', es: 'Filtrar proyectos' },
  screensOf: { en: 'Screens of', es: 'Pantallas de' },
  caseStudy: { en: 'Case study', es: 'Caso de estudio' },
  opensNewTab: { en: '(opens in a new tab)', es: '(se abre en una pestaña nueva)' },
  close: { en: 'Close', es: 'Cerrar' },
  why: { en: 'Why I built it', es: 'Por qué lo hice' },
  what: { en: 'What it does', es: 'Qué hace' },
  architecture: { en: 'How it fits together', es: 'Cómo encajan las piezas' },
  challenges: { en: 'Problems worth solving', es: 'Problemas que valió la pena resolver' },
  stack: { en: 'Built with', es: 'Hecho con' },
  researchTitle: { en: 'Research and academic projects', es: 'Investigación y proyectos académicos' },
  viewRepository: { en: 'View repository', es: 'Ver repositorio' },
  journeyTitle: { en: 'Journey', es: 'Trayectoria' },
  journeyIntro: {
    en: 'A master’s in China, a frontend internship in the public sector, a degree in Cantabria and a full year in Sweden.',
    es: 'Un máster en China, prácticas de frontend para el sector público, un grado en Cantabria y un curso completo en Suecia.',
  },
  languagesTitle: { en: 'Languages', es: 'Idiomas' },
  languagesNote: {
    en: 'I am also teaching myself Mandarin Chinese, which is why Hanzi SRS exists.',
    es: 'También estudio chino mandarín por mi cuenta; de ahí nació Hanzi SRS.',
  },
  skillsTitle: { en: 'Skills', es: 'Habilidades' },
  skillsIntro: {
    en: 'Everything listed here comes from the projects and work above.',
    es: 'Todo lo que aparece aquí viene de los proyectos y el trabajo de arriba.',
  },
  contactTitle: { en: 'Let’s talk', es: 'Hablemos' },
  contactBody: {
    en: 'If you are hiring for AI or full-stack work, or want to look inside one of these projects, write to me.',
    es: 'Si buscas a alguien para IA o full-stack, o quieres ver por dentro alguno de estos proyectos, escríbeme.',
  },
  email: { en: 'Email', es: 'Correo' },
  colophon: {
    en: 'Built with React, TypeScript and Tailwind CSS. Set in Plus Jakarta Sans, Instrument Serif and JetBrains Mono. No cookies, no tracking.',
    es: 'Hecho con React, TypeScript y Tailwind CSS. Compuesto en Plus Jakarta Sans, Instrument Serif y JetBrains Mono. Sin cookies ni rastreo.',
  },
} satisfies Record<string, Text | Record<string, Text>>

/** Labels of the interactive miniature in the HCAI AutoML card. */
export const whatIf = {
  caption: {
    en: 'Interactive miniature with a toy model and made-up data. The app does this with your own.',
    es: 'Miniatura interactiva con un modelo de juguete y datos inventados. La app lo hace con los tuyos.',
  },
  tabs: {
    simulate: { en: 'What-If', es: 'What-If' },
    fairness: { en: 'Fairness', es: 'Equidad' },
  },
  question: { en: 'Will this loan be repaid?', es: '¿Se devolverá este préstamo?' },
  probability: { en: 'chance of repayment', es: 'probabilidad de devolución' },
  drivers: { en: 'What pushed it', es: 'Qué la empujó' },
  fields: {
    income: { en: 'Monthly income', es: 'Ingresos al mes' },
    amount: { en: 'Loan amount', es: 'Importe' },
    years: { en: 'Years in job', es: 'Años en el puesto' },
    late: { en: 'Late payments', es: 'Pagos atrasados' },
  },
  fairnessQuestion: { en: 'Are both groups approved equally?', es: '¿Se aprueba igual a los dos grupos?' },
  baseline: { en: 'All columns', es: 'Todas las columnas' },
  retrained: { en: 'Without “sex”', es: 'Sin «sexo»' },
  men: { en: 'Men', es: 'Hombres' },
  women: { en: 'Women', es: 'Mujeres' },
  gap: { en: 'approval gap', es: 'de diferencia' },
  accuracy: { en: 'Accuracy', es: 'Exactitud' },
  verdictBaseline: {
    en: 'Women are approved far less often. Retrain and compare.',
    es: 'A las mujeres se les aprueba mucho menos. Reentrena y compara.',
  },
  verdictRetrained: {
    en: 'The gap shrinks but does not disappear, and accuracy drops one point.',
    es: 'La diferencia baja, pero no desaparece, y la exactitud pierde un punto.',
  },
}
