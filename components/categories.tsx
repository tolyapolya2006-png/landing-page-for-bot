import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { categories, type Category } from '@/lib/content'

const accentClasses: Record<Category['accent'], string> = {
  primary: 'bg-primary/10 text-primary',
  purple: 'bg-purple/10 text-purple',
  earn: 'bg-earn/15 text-earn-foreground',
  telegram: 'bg-telegram/10 text-telegram',
}

export function Categories() {
  return (
    <section id="categories" className="scroll-mt-24 px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Направления"
          title="Найди помощь или подработку в том, что актуально студентам"
          description="От учебных задач и презентаций до дизайна, кода, карьеры и стартап-проектов — выбирай направление и находи подходящих людей быстрее."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const Icon = c.icon
            return (
              <Reveal key={c.title} delay={(i % 3) * 100}>
                <article className="group h-full rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-foreground/5">
                  <span
                    className={`flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${accentClasses[c.accent]}`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                    {c.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
