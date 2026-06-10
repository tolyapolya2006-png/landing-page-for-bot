import { Send, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { BOT_LINK } from '@/lib/content'

export function FinalCta() {
  return (
    <section className="px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-6 py-14 text-center shadow-2xl shadow-primary/30 sm:px-12 sm:py-20">
            {/* subtle layered accents */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-10 -top-10 size-64 rounded-full bg-purple/30 blur-3xl" />
              <div className="absolute -bottom-16 right-0 size-72 rounded-full bg-telegram/30 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3.5 py-1.5 text-xs font-medium text-primary-foreground">
                <Send className="size-3.5" />
                Campus Market в Telegram
              </span>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
                Запусти бота и найди нужного человека за пару минут
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-primary-foreground/80">
                Публикуй задачи, предлагай услуги и договаривайся напрямую — всё
                в одном Telegram-боте.
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href={BOT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-card px-7 py-3.5 text-sm font-semibold text-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Перейти в Telegram
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
