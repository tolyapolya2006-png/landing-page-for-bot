import { ShoppingBag, Wallet, Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const audiences = [
  {
    role: 'Для заказчиков',
    icon: ShoppingBag,
    accent: 'primary' as const,
    description:
      'Опубликуй задачу и быстро найди студента, который поможет — честно, по делу и без переплат.',
    points: [
      'Публикуй запросы в любой категории',
      'Получай отклики от подходящих исполнителей',
      'Сравнивай условия и выбирай сам',
      'Общайся напрямую в Telegram',
    ],
  },
  {
    role: 'Для исполнителей',
    icon: Wallet,
    accent: 'earn' as const,
    description:
      'Зарабатывай на своих навыках: предлагай услуги или откликайся на задачи других студентов.',
    points: [
      'Публикуй свои услуги и портфолио',
      'Откликайся на интересные задачи',
      'Сам решаешь, сколько брать за работу',
      'Получай контакт заказчика после отклика',
    ],
  },
]

export function Audience() {
  return (
    <section className="px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Две роли"
          title="Одна платформа — для тех, кому нужна помощь, и тех, кто помогает"
          description="Заказчики находят исполнителей, исполнители находят задачи. Переключайся между ролями в любой момент."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {audiences.map((a, i) => {
            const Icon = a.icon
            const isEarn = a.accent === 'earn'
            return (
              <Reveal key={a.role} delay={i * 120}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/5 sm:p-8">
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 size-40 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${isEarn ? 'bg-earn/15 opacity-60' : 'bg-primary/15 opacity-60'}`}
                  />
                  <span
                    className={`relative flex size-12 items-center justify-center rounded-2xl ${isEarn ? 'bg-earn/15 text-earn-foreground' : 'bg-primary/10 text-primary'}`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="relative mt-5 text-xl font-semibold text-foreground">
                    {a.role}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                    {a.description}
                  </p>
                  <ul className="relative mt-6 space-y-3">
                    {a.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-foreground">
                        <span
                          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${isEarn ? 'bg-earn/20 text-earn-foreground' : 'bg-primary/10 text-primary'}`}
                        >
                          <Check className="size-3.5" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
