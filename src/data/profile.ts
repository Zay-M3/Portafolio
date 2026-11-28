import type { Experience, Project, SocialLink, StackGroup } from '@/types'
import imgMMaintenance from '@assets/projects/mmaintenance.webp'
import imgNaturalSQL from '@assets/projects/naturalsql.webp'
import imgNoLimitAI from '@assets/projects/nolimitai.webp'
import imgEstructuras from '@assets/projects/estructuras-soldadas.webp'
import imgPulmones from '@assets/projects/explorapulmones.webp'
import imgTuRifa from '@assets/projects/turifa.webp'

/*
 * Facts that don't change with the language. Every translatable sentence lives in
 * src/i18n/<locale>.ts under the same id.
 */

export const EMAIL = 'oscardavidestradabetancourth@gmail.com'
export const CV_PATH = '/assets/hoja-de-vida.pdf'
export const CV_FILENAME = 'CV Oscar Estrada.pdf'

export const PROJECTS: Project[] = [
  { id: 'mmaintenance', title: 'MMaintenance', image: imgMMaintenance, stack: ['Django', 'PostgreSQL', 'Nginx'] },
  {
    id: 'naturalsql',
    title: 'NaturalSQL',
    image: imgNaturalSQL,
    stack: ['Python', 'Chroma', 'Gemini'],
    href: 'https://github.com/Zay-M3/NaturalSQL',
  },
  {
    id: 'nolimitai',
    title: 'NoLimitAI',
    image: imgNoLimitAI,
    stack: ['Python', 'Groq', 'Mistral'],
    href: 'https://pypi.org/project/nolimit-ai/',
  },
  {
    id: 'estructuras',
    title: 'Estructuras Soldadas',
    image: imgEstructuras,
    stack: ['React', 'TypeScript', 'Tailwind'],
    href: 'https://github.com/Zay-M3/estructuras-soldadas',
  },
  {
    id: 'explorapulmones',
    title: 'ExploraPulmones 3D',
    image: imgPulmones,
    stack: ['React', 'Three.js', 'MongoDB'],
    href: 'https://proyecto-web-3d.vercel.app/',
  },
  {
    id: 'turifa',
    title: 'TuRifa',
    image: imgTuRifa,
    stack: ['React', 'Express', 'Firebase'],
    href: 'https://tu-rifa-h6e6.vercel.app/',
  },
]

export const EXPERIENCE: Experience[] = [
  { id: 'rgHolding', company: 'RG Holding Forniture EU', remote: true, stack: ['Python', 'FastAPI', 'Preact', 'SQL'] },
  { id: 'estructuras', company: 'Estructuras Soldadas', stack: ['React', 'TypeScript', 'Tailwind'] },
  { id: 'siesa', company: 'Siesa', stack: ['Laravel', 'React', 'Freshdesk'] },
  { id: 'celco', company: 'Celco S.A.S', stack: ['Django', 'PostgreSQL', 'React Native'] },
]

export const STACK: StackGroup[] = [
  { id: 'backend', items: ['Python', 'FastAPI', 'Django', 'Express'] },
  { id: 'frontend', items: ['React', 'TypeScript', 'Tailwind'] },
  { id: 'data', items: ['PostgreSQL', 'MongoDB', 'Chroma', 'Gemini'] },
  { id: 'infra', items: ['Nginx', 'Gunicorn', 'Ubuntu'] },
]

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/Zay-M3' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/oscar-david-e-491732331/' },
]
