import type { Dictionary } from './es'

export const en: Dictionary = {
  meta: {
    title: 'Oscar Estrada — full stack developer',
    description: 'Oscar David Estrada — full stack developer. Python, FastAPI, Django, React and TypeScript.',
  },
  nav: {
    projects: 'Projects',
    experience: 'Experience',
    about: 'About',
    contact: 'Contact',
    cv: 'CV ↓',
    home: 'Oscar Estrada, home',
    label: 'Main',
    language: 'Language',
  },
  hero: {
    role: 'Full stack developer',
    intro: 'I build software used in real operations: industrial maintenance platforms, CRMs and AI tools.',
    hint: 'Your cursor has gravity too',
    canvas: 'Black hole with an accretion disk bent by gravity',
  },
  projects: {
    title: 'Selected work',
    eyebrow: '01 — Projects',
    private: 'Private',
    items: {
      mmaintenance: 'Industrial maintenance management. In production at Celco S.A.S.',
      naturalsql: 'RAG that turns your SQL schema into context so an LLM writes accurate SQL.',
      nolimitai: 'LLM router with round-robin load balancing and failover across providers.',
      estructuras: 'Website for an industrial welding company. Real client.',
      explorapulmones: 'Lung anatomy with interactive 3D models and a mini-game.',
      turifa: 'Platform to create, manage and join raffles.',
    },
  },
  experience: {
    title: 'Experience',
    eyebrow: '02 — Career',
    remote: 'remote',
    items: {
      rgHolding: {
        role: 'Full stack developer',
        period: 'Mar 2026 — present',
        summary:
          'CRM for a dropshipping e-commerce business: requirements and PRDs, FastAPI backend and Preact frontend on a modular architecture, applying TDD, DDD and KISS.',
      },
      estructuras: {
        role: 'Freelance developer',
        period: '2026',
        summary: 'Production website for a welding and steel structures company.',
      },
      siesa: {
        role: 'Junior developer · internship',
        period: 'Sep 2025 — Feb 2026',
        summary:
          'Internal IT templates platform with access control. Production incidents and user support with Freshdesk.',
      },
      celco: {
        role: 'Full stack developer / DevOps',
        period: 'Jan 2025 — Aug 2025',
        summary:
          'Designed and shipped MMaintenance, cutting manual documentation time by 80%, plus an offline mobile app for field technicians with digital signatures and PDF reports.',
      },
    },
  },
  about: {
    eyebrow: '03 — About',
    lead: 'Full stack developer with experience in Python, FastAPI, Django, React and TypeScript. I care about software that solves real operational problems.',
    body: 'Software Development Technologist, Universidad del Valle. Away from code, astronomy.',
    stack: { backend: 'Backend', frontend: 'Frontend', data: 'Data & AI', infra: 'Infra' },
  },
  contact: {
    eyebrow: '04 — Contact',
    title: "Let's talk.",
    downloadCv: 'Download CV ↓',
  },
  footer: {
    made: 'Made with React and a bit of general relativity',
  },
  notFound: {
    eyebrow: 'Error 404',
    title: 'This page crossed the event horizon.',
    back: '← Back home',
  },
}
