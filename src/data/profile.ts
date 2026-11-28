import type { Experience, Project, SocialLink, StackGroup } from '@/types'
import imgMMaintenance from '@assets/projects/mmaintenance.webp'
import imgNaturalSQL from '@assets/projects/naturalsql.webp'
import imgNoLimitAI from '@assets/projects/nolimitai.webp'
import imgEstructuras from '@assets/projects/estructuras-soldadas.webp'
import imgPulmones from '@assets/projects/explorapulmones.webp'
import imgTuRifa from '@assets/projects/turifa.webp'

export const EMAIL = 'oscardavidestradabetancourth@gmail.com'
export const CV_PATH = '/assets/hoja-de-vida.pdf'
export const CV_FILENAME = 'CV Oscar Estrada.pdf'

export const PROJECTS: Project[] = [
  {
    title: 'MMaintenance',
    image: imgMMaintenance,
    summary: 'Gestión de mantenimiento industrial. En producción en Celco S.A.S.',
    stack: ['Django', 'PostgreSQL', 'Nginx'],
  },
  {
    title: 'NaturalSQL',
    image: imgNaturalSQL,
    summary: 'RAG que convierte tu esquema SQL en contexto para que un LLM escriba SQL preciso.',
    stack: ['Python', 'Chroma', 'Gemini'],
    href: 'https://github.com/Zay-M3/NaturalSQL',
  },
  {
    title: 'NoLimitAI',
    image: imgNoLimitAI,
    summary: 'Router de LLMs con balanceo round-robin y failover entre proveedores.',
    stack: ['Python', 'Groq', 'Mistral'],
    href: 'https://pypi.org/project/nolimit-ai/',
  },
  {
    title: 'Estructuras Soldadas',
    image: imgEstructuras,
    summary: 'Sitio web para una empresa de soldadura industrial. Cliente real.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    href: 'https://github.com/Zay-M3/estructuras-soldadas',
  },
  {
    title: 'ExploraPulmones 3D',
    image: imgPulmones,
    summary: 'Anatomía pulmonar con modelos 3D interactivos y un minijuego.',
    stack: ['React', 'Three.js', 'MongoDB'],
    href: 'https://proyecto-web-3d.vercel.app/',
  },
  {
    title: 'TuRifa',
    image: imgTuRifa,
    summary: 'Plataforma para crear, administrar y participar en rifas.',
    stack: ['React', 'Express', 'Firebase'],
    href: 'https://tu-rifa-h6e6.vercel.app/',
  },
]

export const EXPERIENCE: Experience[] = [
  {
    role: 'Desarrollador full stack',
    company: 'Startup española · remoto',
    period: 'Mar 2026 — hoy',
    summary:
      'CRM para un e-commerce de dropshipping: requisitos y PRD, backend con FastAPI y frontend con Preact sobre una arquitectura modular, aplicando TDD, DDD y KISS.',
    stack: ['Python', 'FastAPI', 'Preact', 'SQL'],
  },
  {
    role: 'Desarrollador freelance',
    company: 'Estructuras Soldadas',
    period: '2026',
    summary: 'Sitio web en producción para una empresa de soldadura y estructuras metálicas.',
    stack: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    role: 'Desarrollador junior · prácticas',
    company: 'Siesa',
    period: 'Sep 2025 — Feb 2026',
    summary:
      'Plataforma interna de plantillas IT con control de acceso. Incidentes en producción y soporte a usuarios con Freshdesk.',
    stack: ['Laravel', 'React', 'Freshdesk'],
  },
  {
    role: 'Desarrollador full stack / DevOps',
    company: 'Celco S.A.S',
    period: 'Ene 2025 — Ago 2025',
    summary:
      'Diseñé y desplegué MMaintenance, que redujo un 80 % el tiempo de documentación manual, y una app móvil offline para técnicos de campo con firmas digitales y reportes PDF.',
    stack: ['Django', 'PostgreSQL', 'React Native'],
  },
]

export const STACK: StackGroup[] = [
  { label: 'Backend', items: ['Python', 'FastAPI', 'Django', 'Express'] },
  { label: 'Frontend', items: ['React', 'TypeScript', 'Tailwind'] },
  { label: 'Datos e IA', items: ['PostgreSQL', 'MongoDB', 'Chroma', 'Gemini'] },
  { label: 'Infra', items: ['Nginx', 'Gunicorn', 'Ubuntu'] },
]

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/Zay-M3' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/oscar-david-estrada-betancourt-491732331/' },
]
