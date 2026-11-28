import type { Dictionary } from './es'

export const ca: Dictionary = {
  meta: {
    title: 'Oscar Estrada — desenvolupador full stack',
    description: 'Oscar David Estrada — desenvolupador full stack. Python, FastAPI, Django, React i TypeScript.',
  },
  nav: {
    projects: 'Projectes',
    experience: 'Experiència',
    about: 'Sobre mi',
    contact: 'Contacte',
    cv: 'CV ↓',
    home: 'Oscar Estrada, inici',
    label: 'Principal',
    language: 'Idioma',
  },
  hero: {
    role: 'Desenvolupador full stack',
    intro:
      "Construeixo programari que s'utilitza en operacions reals: plataformes de manteniment industrial, CRM i eines d'IA.",
    hint: 'El teu cursor també té gravetat',
    canvas: "Forat negre amb un disc d'acreció corbat per la gravetat",
  },
  projects: {
    title: 'Treball seleccionat',
    eyebrow: '01 — Projectes',
    private: 'Privat',
    items: {
      mmaintenance: 'Gestió del manteniment industrial. En producció a Celco S.A.S.',
      naturalsql: 'RAG que converteix el teu esquema SQL en context perquè un LLM escrigui SQL precís.',
      nolimitai: 'Router de LLM amb balanceig round-robin i failover entre proveïdors.',
      estructuras: 'Lloc web per a una empresa de soldadura industrial. Client real.',
      explorapulmones: 'Anatomia pulmonar amb models 3D interactius i un minijoc.',
      turifa: 'Plataforma per crear, gestionar i participar en rifes.',
    },
  },
  experience: {
    title: 'Experiència',
    eyebrow: '02 — Trajectòria',
    remote: 'remot',
    items: {
      rgHolding: {
        role: 'Desenvolupador full stack',
        period: 'Març 2026 — avui',
        summary:
          'CRM per a un e-commerce de dropshipping: requisits i PRD, backend amb FastAPI i frontend amb Preact sobre una arquitectura modular, aplicant TDD, DDD i KISS.',
      },
      estructuras: {
        role: 'Desenvolupador freelance',
        period: '2026',
        summary: 'Lloc web en producció per a una empresa de soldadura i estructures metàl·liques.',
      },
      siesa: {
        role: 'Desenvolupador júnior · pràctiques',
        period: 'Set. 2025 — Febr. 2026',
        summary:
          "Plataforma interna de plantilles IT amb control d'accés. Incidències en producció i suport a usuaris amb Freshdesk.",
      },
      celco: {
        role: 'Desenvolupador full stack / DevOps',
        period: 'Gen. 2025 — Ag. 2025',
        summary:
          'Vaig dissenyar i desplegar MMaintenance, que va reduir un 80 % el temps de documentació manual, i una app mòbil offline per a tècnics de camp amb signatures digitals i informes PDF.',
      },
    },
  },
  about: {
    eyebrow: '03 — Sobre mi',
    lead: "Desenvolupador full stack amb experiència en Python, FastAPI, Django, React i TypeScript. M'interessa el programari que resol problemes operatius reals.",
    body: "Tecnòleg en Desenvolupament de Programari per la Universidad del Valle. Fora del codi, l'astronomia.",
    stack: { backend: 'Backend', frontend: 'Frontend', data: 'Dades i IA', infra: 'Infra' },
  },
  contact: {
    eyebrow: '04 — Contacte',
    title: 'Parlem.',
    downloadCv: 'Descarregar CV ↓',
  },
  footer: {
    made: 'Fet amb React i una mica de relativitat general',
  },
  notFound: {
    eyebrow: 'Error 404',
    title: "Aquesta pàgina ha creuat l'horitzó d'esdeveniments.",
    back: "← Tornar a l'inici",
  },
}
