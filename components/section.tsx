import { cn } from '@/lib/utils'
import { Container } from './container'

interface SectionProps {
  children: React.ReactNode
  className?: string
  containerClassName?: string
  id?: string
}

export function Section({ children, className, containerClassName, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('w-full py-12 md:py-20 lg:py-24', className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
