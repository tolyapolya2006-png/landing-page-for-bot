import Image from 'next/image'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/stud-me-logo.png"
      alt=""
      width={256}
      height={256}
      className={cn('shrink-0 mix-blend-multiply', className)}
    />
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <LogoMark className="size-9" />
      <span className="text-lg font-bold tracking-tight text-foreground">
        Stud Me
      </span>
    </div>
  )
}
