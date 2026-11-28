/** Spanish is the source language: every other dictionary must match this shape. */
export const es = {
  meta: {
    title: 'Oscar Estrada — desarrollador full stack',
    description: 'Oscar David Estrada — desarrollador full stack. Python, FastAPI, Django, React y TypeScript.',
  },
  nav: {
    projects: 'Proyectos',
    experience: 'Experiencia',
    about: 'Sobre mí',
    contact: 'Contacto',
    cv: 'CV ↓',
    home: 'Oscar Estrada, inicio',
    label: 'Principal',
    language: 'Idioma',
  },
  hero: {
    role: 'Desarrollador full stack',
    intro:
      'Construyo software que se usa en operaciones reales: plataformas de mantenimiento industrial, CRMs y herramientas de IA.',
    hint: 'Tu cursor también tiene gravedad',
    canvas: 'Agujero negro con disco de acreción que se curva por la gravedad',
  },
  projects: {
    title: 'Trabajo seleccionado',
    eyebrow: '01 — Proyectos',
    private: 'Privado',
    items: {
      mmaintenance: 'Gestión de mantenimiento industrial. En producción en Celco S.A.S.',
      naturalsql: 'RAG que convierte tu esquema SQL en contexto para que un LLM escriba SQL preciso.',
      nolimitai: 'Router de LLMs con balanceo round-robin y failover entre proveedores.',
      estructuras: 'Sitio web para una empresa de soldadura industrial. Cliente real.',
      explorapulmones: 'Anatomía pulmonar con modelos 3D interactivos y un minijuego.',
      turifa: 'Plataforma para crear, administrar y participar en rifas.',
    },
  },
  experience: {
    title: 'Experiencia',
    eyebrow: '02 — Trayectoria',
    remote: 'remoto',
    items: {
      rgHolding: {
        role: 'Desarrollador full stack',
        period: 'Mar 2026 — hoy',
        summary:
          'CRM para un e-commerce de dropshipping: requisitos y PRD, backend con FastAPI y frontend con Preact sobre una arquitectura modular, aplicando TDD, DDD y KISS.',
      },
      estructuras: {
        role: 'Desarrollador freelance',
        period: '2026',
        summary: 'Sitio web en producción para una empresa de soldadura y estructuras metálicas.',
      },
      siesa: {
        role: 'Desarrollador junior · prácticas',
        period: 'Sep 2025 — Feb 2026',
        summary:
          'Plataforma interna de plantillas IT con control de acceso. Incidentes en producción y soporte a usuarios con Freshdesk.',
      },
      celco: {
        role: 'Desarrollador full stack / DevOps',
        period: 'Ene 2025 — Ago 2025',
        summary:
          'Diseñé y desplegué MMaintenance, que redujo un 80 % el tiempo de documentación manual, y una app móvil offline para técnicos de campo con firmas digitales y reportes PDF.',
      },
    },
  },
  about: {
    eyebrow: '03 — Sobre mí',
    lead: 'Desarrollador full stack con experiencia en Python, FastAPI, Django, React y TypeScript. Me interesa el software que resuelve problemas operativos reales.',
    body: 'Tecnólogo en Desarrollo de Software por la Universidad del Valle. Fuera del código, la astronomía.',
    stack: { backend: 'Backend', frontend: 'Frontend', data: 'Datos e IA', infra: 'Infra' },
  },
  contact: {
    eyebrow: '04 — Contacto',
    title: 'Hablemos.',
    downloadCv: 'Descargar CV ↓',
  },
  footer: {
    made: 'Hecho con React y un poco de relatividad general',
  },
  notFound: {
    eyebrow: 'Error 404',
    title: 'Esta página cruzó el horizonte de eventos.',
    back: '← Volver al inicio',
  },
}

export type Dictionary = typeof es
