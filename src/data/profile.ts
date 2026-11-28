import type { Project, SocialLink, StackGroup } from '@/types'

export const EMAIL = 'oscardavidestradabetancourth@gmail.com'
export const CV_PATH = '/assets/hoja-de-vida.pdf'
export const CV_FILENAME = 'CV Oscar Estrada.pdf'

export const PROJECTS: Project[] = [
  {
    title: 'MMaintenance',
    summary: 'Gestión de mantenimiento industrial. En producción en Celco S.A.S.',
    stack: ['Django', 'PostgreSQL', 'Nginx'],
  },
  {
    title: 'NaturalSQL',
    summary: 'RAG que convierte tu esquema SQL en contexto para que un LLM escriba SQL preciso.',
    stack: ['Python', 'Chroma', 'Gemini'],
    href: 'https://naturalsql.online',
  },
  {
    title: 'NoLimitAI',
    summary: 'Router de LLMs con balanceo round-robin y failover entre proveedores.',
    stack: ['Python', 'Groq', 'Mistral'],
    href: 'https://pypi.org/project/nolimit-ai/',
  },
  {
    title: 'Estructuras Soldadas',
    summary: 'Sitio web para una empresa de soldadura industrial. Cliente real.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    href: 'https://www.estructurassoldadas.es',
  },
  {
    title: 'ExploraPulmones 3D',
    summary: 'Anatomía pulmonar con modelos 3D interactivos y un minijuego.',
    stack: ['React', 'Three.js', 'MongoDB'],
    href: 'https://proyecto-web-3d.vercel.app/',
  },
  {
    title: 'TuRifa',
    summary: 'Plataforma para crear, administrar y participar en rifas.',
    stack: ['React', 'Express', 'Firebase'],
    href: 'https://tu-rifa-h6e6.vercel.app/',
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
