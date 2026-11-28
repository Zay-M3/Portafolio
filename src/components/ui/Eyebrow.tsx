import { GravityText } from '@components/space/GravityText'

interface EyebrowProps {
  children: string
  className?: string
}

/** Small monospace label for metadata: section numbers, roles, stack groups. */
export function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <p className={`m-0 font-mono text-label uppercase text-muted ${className}`}>
      <GravityText text={children} split="char" />
    </p>
  )
}
