import { GravityText } from '@components/space/GravityText'
import type { Project } from '@/types'

interface ProjectRowProps {
  project: Project
  index: number
  summary: string
  privateLabel: string
}

/** One line of the project list. Private work (no href) renders as plain text, not a link. */
export function ProjectRow({ project, index, summary, privateLabel }: ProjectRowProps) {
  const { title, stack, image, href } = project
  const number = String(index + 1).padStart(2, '0')
  const rowClass = 'group flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-line py-8'

  const content = (
    <>
      <span className="hidden w-10 self-start pt-2 font-mono text-label text-muted md:block">{number}</span>
      <span className="block w-full overflow-hidden border border-line bg-fg/5 md:w-[200px] md:flex-none">
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="block aspect-[16/10] w-full object-cover opacity-75 transition duration-200 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
        />
      </span>
      <span className="min-w-0 flex-[1_1_320px]">
        <span className="block text-item transition-colors duration-200 ease-out group-hover:text-accent">
          <GravityText text={title} />
        </span>
        <span className="block text-small text-muted">
          <GravityText text={summary} />
        </span>
        <span className="mt-3 block font-mono text-label text-muted">
          <GravityText text={stack.join(' · ')} />
        </span>
      </span>
      {href ? (
        <span
          aria-hidden="true"
          className="text-body text-muted transition duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent"
        >
          →
        </span>
      ) : (
        <span className="font-mono text-label uppercase text-muted">{privateLabel}</span>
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
