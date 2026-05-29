interface CardProps {
  children: React.ReactNode
  className?: string
  as?: React.ElementType
  hoverable?: boolean
}

export function Card({ children, className = '', as: Tag = 'div', hoverable = false }: CardProps) {
  return (
    <Tag
      className={[
        'rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]',
        'shadow-card',
        hoverable && 'transition-shadow duration-200 hover:shadow-card-hover focus-within:shadow-focus',
        className,
      ].filter(Boolean).join(' ')}
    >
      {children}
    </Tag>
  )
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={['px-6 pt-6 pb-4', className].join(' ')}>
      {children}
    </div>
  )
}

export function CardBody({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={['px-6 py-4', className].join(' ')}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={['px-6 pt-4 pb-6 border-t border-[var(--color-border)]', className].join(' ')}>
      {children}
    </div>
  )
}
