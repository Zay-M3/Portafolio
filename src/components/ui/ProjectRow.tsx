import { GravityText } from '@components/space/GravityText'
import type { Project } from '@/types'

interface ProjectRowProps {
  project: Project
  index: number
}

/** One line of the project list. Private work (no href) renders as plain text, not a link. */
export function ProjectRow({ project, index }: ProjectRowProps) {
  const { title, summary, stack, href } = project
  const number = String(index + 1).padStart(2, '0')
  const rowClass = 'group flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-line py-8'

  const content = (
    <>
      <span className="w-10 font-mono text-label text-muted">{number}</span>
      <span className="min-w-0 flex-[1_1_380px]">
        <span className="block text-item transition-colors duration-200 ease-out group-hover:text-accent"><GravityText text={title} /></span>
        <span className="block text-small text-muted"><GravityText text={summary} /></span>
      </span>
      <span className="flex-[0_1_280px] font-mono text-label text-muted normal-case"><GravityText text={stack.join(' · ')} /></span>
      {href ? (
        <span
          aria-hidden="true"
          className="text-body text-muted transition duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent"
        >
          →
        </span>
      ) : (
        <span className="font-mono text-label uppercase text-muted">Privado</span>
      )}
    </>
  )

  if (!href) return <div className={rowClass}>{content}</div>

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${rowClass} text-fg no-underline`}>
      {content}
    </a>
  )
}
