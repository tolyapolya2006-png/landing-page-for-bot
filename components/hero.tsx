'use client'

import { Send, Play, Check, Clock, Tag, Bell, UserCheck } from 'lucide-react'
import { BOT_LINK } from '@/lib/content'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40"
    >
      {/* soft background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-purple/10 blur-3xl" />
        <div className="absolute -bottom-10 left-0 h-72 w-72 rounded-full bg-earn/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Left copy */}
        <div className="reveal in-view flex flex-col items-start text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
            <span className="flex size-2 items-center justify-center">
              <span className="size-2 animate-ping rounded-full bg-earn opacity-75" />
              <span className="absolute size-2 rounded-full bg-earn" />
            </span>
            Маркетплейс для студентов в Telegram
          </span>

          <h1 className="mt-6 text-pretty text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Студенческий маркетплейс внутри{' '}
            <span className="text-primary">Telegram</span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Находи помощь с учебой, дизайном, кодом, карьерой и стартап-задачами
            — или зарабатывай на своих навыках, помогая другим студентам.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={BOT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
            >
              <Send className="size-4" />
              Открыть Telegram-бота
            </a>
            <a
              href="#how"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-secondary"
            >
              <Play className="size-4 text-primary" />
              Посмотреть как работает
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-6">
            {[
              { k: '6', v: 'категорий' },
              { k: '2', v: 'роли в одном боте' },
              { k: '0 ₽', v: 'за публикацию' },
            ].map((s) => (
              <div key={s.v}>
                <dt className="text-2xl font-semibold text-foreground">{s.k}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right mockup */}
        <HeroMockup />
      </div>
    </section>
  )
}

function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mx-0">
      {/* glow behind device */}
      <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/20 via-purple/10 to-transparent blur-2xl" />

      {/* Phone frame */}
      <div className="relative rounded-[2.5rem] border border-border bg-card p-3 shadow-2xl shadow-primary/10">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-secondary">
          {/* Chat header */}
          <div className="flex items-center gap-3 bg-telegram px-4 py-3.5 text-white">
            <span className="flex size-9 items-center justify-center rounded-full bg-white/20">
              <Send className="size-4" strokeWidth={2.5} />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold">Campus Market Bot</p>
              <p className="text-xs text-white/80">бот · онлайн</p>
            </div>
          </div>

          {/* Chat body */}
          <div className="space-y-3 px-4 py-5">
            <div className="max-w-[80%] rounded-2xl rounded-tl-md bg-card px-3.5 py-2.5 text-sm text-foreground shadow-sm">
              Нашёл новое объявление в категории{' '}
              <span className="font-medium text-primary">Дизайн</span> 👇
            </div>

            {/* Listing card */}
            <div className="rounded-2xl border border-border bg-card p-4 shadow-md shadow-foreground/5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Оформить презентацию для защиты
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Нужно 12 слайдов в едином стиле
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-earn/15 px-2.5 py-1 text-sm font-semibold text-earn-foreground">
                  1 500 ₽
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {['Дизайн', 'Презентации', 'Срочно'].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    <Tag className="size-3 text-primary" />
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="size-3.5" />
                Дедлайн: через 3 дня
              </div>

              <button
                type="button"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Check className="size-4" />
                Откликнуться
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <FloatingCard
        className="-left-4 top-16 animate-float sm:-left-8"
        icon={<Bell className="size-4 text-primary" />}
        title="Новый запрос"
        subtitle="Категория: Код"
      />
      <FloatingCard
        className="-right-3 top-40 animate-float-slow sm:-right-6"
        icon={<UserCheck className="size-4 text-purple" />}
        title="Подходящий исполнитель"
        subtitle="Совпадение по навыкам"
      />
      <FloatingCard
        className="-bottom-5 left-6 animate-float sm:left-10"
        icon={<Check className="size-4 text-earn-foreground" />}
        title="Контакт открыт"
        subtitle="Можно писать в Telegram"
      />
    </div>
  )
}

function FloatingCard({
  className,
  icon,
  title,
  subtitle,
}: {
  className?: string
  icon: React.ReactNode
  title: string
  subtitle: string
}) {
  return (
    <div
      className={`absolute z-10 flex items-center gap-2.5 rounded-2xl border border-border bg-card/95 px-3.5 py-2.5 shadow-xl shadow-foreground/10 backdrop-blur ${className ?? ''}`}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-secondary">
        {icon}
      </span>
      <div className="leading-tight">
        <p className="text-xs font-semibold text-foreground">{title}</p>
        <p className="text-[11px] text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  )
}
