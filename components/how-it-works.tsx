import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { steps } from '@/lib/content'

export function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-24 bg-secondary/40 px-4 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Как это работает"
          title="От идеи до контакта — пять простых шагов"
          description="Весь путь занимает пару минут и проходит прямо в Telegram."
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={(i % 3) * 100}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/5">
                <span className="text-5xl font-semibold tracking-tight text-primary/15 transition-colors duration-300 group-hover:text-primary/30">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
