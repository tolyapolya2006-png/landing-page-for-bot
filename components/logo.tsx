import { Send } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/30">
        <Send className="size-4.5" strokeWidth={2.5} />
      </span>
      <span className="text-lg font-semibold tracking-tight text-foreground">
        Campus Market
      </span>
    </div>
  )
}
