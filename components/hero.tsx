'use client'

import {
  Send,
  Play,
} from 'lucide-react'
import { HeroBotCarousel } from '@/components/hero-bot-carousel'
import { BOT_LINK } from '@/lib/content'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40"
    >
      {/* soft background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid-motion absolute inset-0 opacity-60" />
        <div className="hero-orb hero-orb-primary absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="hero-orb hero-orb-purple absolute right-0 top-40 h-72 w-72 rounded-full bg-purple/10 blur-3xl" />
        <div className="hero-orb hero-orb-earn absolute -bottom-10 left-0 h-72 w-72 rounded-full bg-earn/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Left copy */}
        <div className="reveal in-view flex flex-col items-start text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
            <span className="flex size-2 items-center justify-center">
              <span className="size-2 animate-ping rounded-full bg-earn opacity-75" />
              <span className="absolute size-2 rounded-full bg-earn" />
            </span>
            Маркетплейс студенческих задач в Telegram
          </span>

          <h1 className="mt-6 text-pretty text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Студенческий маркетплейс внутри{' '}
            <span className="text-primary">Telegram</span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Находи помощь с учебными, карьерными и проектными задачами — или
            становись исполнителем и монетизируй свои навыки.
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

          <dl className="mt-10 grid w-full gap-5 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <dt className="text-2xl font-semibold text-foreground">0 ₽</dt>
                <span className="rounded-full bg-earn/15 px-2 py-1 text-[10px] font-semibold leading-none text-earn-foreground">
                  Бесплатно на этапе запуска
                </span>
              </div>
              <dd className="mt-1 text-sm text-muted-foreground">
                за публикацию и отклик на старте
              </dd>
            </div>
            <div>
              <dt className="text-2xl font-semibold text-foreground">2 роли</dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                заказчик и исполнитель
              </dd>
            </div>
            <div>
              <dt className="whitespace-nowrap text-2xl font-semibold text-foreground">
                6+ направлений
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                от учебы до стартапов
              </dd>
            </div>
          </dl>
        </div>

        <HeroBotCarousel />
      </div>
    </section>
  )
}
