import { Map, Radio } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { roadmapItems, type RoadmapItem } from '@/lib/content'
import { cn } from '@/lib/utils'

const statusStyles: Record<RoadmapItem['status'], string> = {
  Сейчас: 'border-primary/25 bg-primary/10 text-primary',
  'Следующий шаг': 'border-telegram/25 bg-telegram/10 text-telegram',
  Планируется: 'border-border bg-secondary text-muted-foreground',
  Дальше: 'border-purple/20 bg-purple/10 text-purple',
  Масштабирование: 'border-earn/25 bg-earn/10 text-earn-foreground',
}

export function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-24 px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-card px-4 py-10 shadow-xl shadow-foreground/5 sm:px-8 sm:py-12 lg:rounded-[2.5rem] lg:px-12 lg:py-14">
            <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_12%_12%,rgba(59,130,246,0.13),transparent_31%),radial-gradient(circle_at_88%_70%,rgba(139,92,246,0.09),transparent_34%),linear-gradient(135deg,#ffffff_0%,#f7f9ff_52%,#f5f7ff_100%)]" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(99,102,241,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.055)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
            <div className="pointer-events-none absolute -left-24 top-1/3 -z-10 size-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 bottom-10 -z-10 size-72 rounded-full bg-purple/10 blur-3xl" />

            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary shadow-sm">
                <Map className="size-3.5" />
                План развития
              </span>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Roadmap Stud Me
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                Мы запускаем Stud Me постепенно: сначала проверяем гипотезу на
                небольшой аудитории, затем расширяем продукт, добавляем новые
                механики и масштабируемся на другие учебные учреждения.
              </p>
            </div>

            <div className="relative mx-auto mt-12 max-w-5xl lg:mt-16">
              <div className="pointer-events-none absolute bottom-8 left-[1.1rem] top-8 w-px bg-gradient-to-b from-primary via-telegram/60 to-purple/20 lg:hidden" />

              <div className="pointer-events-none absolute inset-y-6 left-1/2 hidden w-28 -translate-x-1/2 lg:block">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="h-full w-full overflow-visible"
                >
                  <defs>
                    <linearGradient id="roadmap-line" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#356ff0" stopOpacity="0.9" />
                      <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.38" />
                    </linearGradient>
                    <filter id="roadmap-glow" x="-100%" y="-20%" width="300%" height="140%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    d="M 38 1 C 82 8, 82 18, 60 22 C 18 29, 18 38, 42 42 C 82 49, 82 58, 58 62 C 18 69, 18 79, 42 82 C 77 88, 74 95, 62 99"
                    fill="none"
                    stroke="url(#roadmap-line)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeDasharray="2.5 2.5"
                    vectorEffect="non-scaling-stroke"
                    filter="url(#roadmap-glow)"
                  />
                </svg>
              </div>

              <ol className="relative space-y-6 lg:space-y-5">
                {roadmapItems.map((item, index) => {
                  const Icon = item.icon
                  const onLeft = index % 2 === 0

                  return (
                    <li
                      key={item.title}
                      className="group relative pl-11 lg:grid lg:grid-cols-[minmax(0,1fr)_7rem_minmax(0,1fr)] lg:items-center lg:pl-0"
                    >
                      <article
                        className={cn(
                          'relative overflow-hidden rounded-2xl border bg-card/85 p-5 shadow-md shadow-foreground/5 backdrop-blur-sm transition-all duration-300 motion-safe:group-hover:-translate-y-1 sm:p-6',
                          item.current
                            ? 'border-primary/30 shadow-primary/10'
                            : 'border-border group-hover:border-primary/25 group-hover:bg-card group-hover:shadow-lg group-hover:shadow-primary/10',
                          onLeft
                            ? 'lg:col-start-1 lg:text-right'
                            : 'lg:col-start-3 lg:text-left',
                        )}
                      >
                        <div
                          className={cn(
                            'flex flex-wrap items-center gap-2',
                            onLeft && 'lg:justify-end',
                          )}
                        >
                          <span className="text-[11px] font-semibold tracking-[0.18em] text-muted-foreground/75">
                            ЭТАП {item.number}
                          </span>
                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold',
                              statusStyles[item.status],
                            )}
                          >
                            {item.current && <Radio className="size-3" />}
                            {item.status}
                          </span>
                        </div>

                        <div
                          className={cn(
                            'mt-4 flex items-start gap-3',
                            onLeft && 'lg:flex-row-reverse',
                          )}
                        >
                          <span
                            className={cn(
                              'flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-105 group-hover:border-primary/25 group-hover:bg-primary/15',
                              item.current && 'border-primary/20 bg-primary/15 text-primary',
                            )}
                          >
                            <Icon className="size-5" />
                          </span>
                          <div>
                            <h3 className="text-[17px] font-semibold leading-snug text-foreground">
                              {item.title}
                            </h3>
                            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </article>

                      <div
                        className={cn(
                          'absolute -left-1.5 top-6 flex size-12 items-center justify-center lg:static lg:col-start-2 lg:row-start-1 lg:mx-auto',
                          onLeft ? 'lg:-translate-x-3' : 'lg:translate-x-3',
                        )}
                        aria-hidden="true"
                      >
                        {item.current && (
                          <span className="absolute size-10 animate-ping rounded-full bg-primary/15 motion-reduce:animate-none" />
                        )}
                        <span
                          className={cn(
                            'relative flex size-8 items-center justify-center rounded-full border-4 border-card bg-primary text-[10px] font-bold text-primary-foreground shadow-[0_0_0_1px_rgba(59,130,246,0.2),0_0_16px_rgba(59,130,246,0.25)] transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:shadow-[0_0_22px_rgba(59,130,246,0.45)]',
                            item.current &&
                              'size-9 bg-primary shadow-[0_0_24px_rgba(59,130,246,0.5)]',
                          )}
                        >
                          {item.number}
                        </span>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
