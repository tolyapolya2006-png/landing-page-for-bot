import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { steps } from '@/lib/content'
import { ArrowRight, Check, Send } from 'lucide-react'

export function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-24 bg-secondary/40 px-4 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Как это работает"
          title="От задачи до контакта — за пять простых шагов"
          description="Весь путь проходит внутри Telegram: выбери роль, создай объявление или откликнись, а дальше договорись напрямую."
        />

        <div className="relative mt-12">
          <div className="absolute left-[10%] right-[10%] top-9 hidden h-px bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10 lg:block" />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-3">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={(i % 3) * 100}>
              <div className="group relative flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-foreground/5">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                    <step.icon className="size-6" />
                  </span>
                  <span className="text-sm font-semibold text-primary/50">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-semibold leading-snug text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground lg:text-sm">
                  {step.description}
                </p>
                {i < steps.length - 1 && (
                  <span className="absolute -right-3 top-7 z-20 hidden size-6 items-center justify-center rounded-full border border-border bg-background text-primary shadow-sm lg:flex">
                    <ArrowRight className="size-3.5" />
                  </span>
                )}
                {i === 1 && (
                  <div className="mt-auto pt-5">
                    <div className="flex items-center gap-2 rounded-xl bg-secondary px-3 py-2 text-[11px] font-medium text-foreground">
                      <span className="flex size-5 items-center justify-center rounded-md bg-telegram text-white">
                        <Send className="size-3" />
                      </span>
                      Новое объявление
                    </div>
                  </div>
                )}
                {i === 3 && (
                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2 text-[11px] font-semibold text-primary-foreground">
                      <Check className="size-3.5" />
                      Откликнуться
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
