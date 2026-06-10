import { ShieldCheck, Check, X } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const allowed = [
  'Консультации и объяснения тем',
  'Помощь с кодом и дизайном',
  'Презентации и оформление',
  'Совместная работа над проектами',
]

const forbidden = [
  'Сдача экзаменов за другого человека',
  'Плагиат и списывание',
  'Покупка готовых работ под чужим именем',
  'Любое академическое мошенничество',
]

export function Safety() {
  return (
    <section id="rules" className="scroll-mt-24 px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-7 shadow-lg shadow-foreground/5 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/5 blur-3xl" />

            <div className="relative flex flex-col items-start gap-5 lg:flex-row lg:items-center">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <ShieldCheck className="size-7" />
              </span>
              <div>
                <span className="inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                  Правила и безопасность
                </span>
                <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Платформа для честной помощи, а не для обмана
                </h2>
              </div>
            </div>

            <p className="relative mt-6 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground">
              Мы не поддерживаем академическое мошенничество: сдачу экзаменов за
              другого человека, плагиат и покупку готовых работ для выдачи за
              свои. Платформа создана для честной помощи, консультаций,
              объяснений, дизайна, кода, презентаций и совместной работы.
            </p>

            <div className="relative mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-earn/30 bg-earn/5 p-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <span className="flex size-6 items-center justify-center rounded-full bg-earn/20 text-earn-foreground">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                  Что приветствуется
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {allowed.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-earn-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <span className="flex size-6 items-center justify-center rounded-full bg-destructive/15 text-destructive">
                    <X className="size-4" strokeWidth={3} />
                  </span>
                  Что запрещено
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {forbidden.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
