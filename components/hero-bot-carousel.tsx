'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

const slides = [
  {
    src: '/hero-bot/01-categories.webp',
    title: 'Выбор направления',
    description: 'Пользователь выбирает категорию будущего запроса.',
  },
  {
    src: '/hero-bot/02-tags.webp',
    title: 'Добавление хэштегов',
    description: 'Теги помогают быстрее находить подходящие объявления.',
  },
  {
    src: '/hero-bot/03-preview.webp',
    title: 'Проверка объявления',
    description: 'Перед публикацией бот показывает все условия задачи.',
  },
  {
    src: '/hero-bot/04-response-anonymized.webp',
    title: 'Получение отклика',
    description: 'Заказчик принимает подходящий отклик и продолжает общение.',
  },
]

export function HeroBotCarousel() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [paused])

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
  }

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % slides.length)
  }

  return (
    <div
      className="relative mx-auto w-full max-w-lg lg:mx-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="absolute inset-3 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/20 via-telegram/10 to-purple/10 blur-2xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-2.5 shadow-2xl shadow-primary/10 sm:rounded-[2.5rem] sm:p-3">
        <div className="flex items-center gap-3 rounded-t-[1.4rem] bg-telegram px-4 py-3 text-white sm:rounded-t-[1.9rem]">
          <span className="flex size-9 items-center justify-center rounded-full bg-white/20">
            <Send className="size-4" strokeWidth={2.5} />
          </span>
          <p className="text-sm font-semibold">Stud Me Bot</p>
          <span className="ml-auto rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">
            {activeSlide + 1} / {slides.length}
          </span>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden bg-[#172532]">
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              className={cn(
                'absolute inset-0 transition-all duration-500',
                index === activeSlide
                  ? 'scale-100 opacity-100'
                  : 'pointer-events-none scale-[1.015] opacity-0',
              )}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                aria-hidden="true"
                sizes="(max-width: 1024px) 90vw, 512px"
                className="scale-110 object-cover opacity-35 blur-xl"
              />
              <Image
                src={slide.src}
                alt={`${slide.title}. ${slide.description}`}
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : 'eager'}
                sizes="(max-width: 1024px) 90vw, 512px"
                className="object-contain object-center"
              />
            </div>
          ))}

        </div>

        <div className="rounded-b-[1.4rem] bg-card px-4 pb-3 pt-4 sm:rounded-b-[1.9rem] sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground sm:text-base">
                {slides[activeSlide].title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {slides[activeSlide].description}
              </p>
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Предыдущий экран бота"
                className="flex size-9 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:border-primary/25 hover:bg-primary/10 hover:text-primary"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Следующий экран бота"
                className="flex size-9 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:border-primary/25 hover:bg-primary/10 hover:text-primary"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 border-t border-border pt-3">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Показать экран ${index + 1}: ${slide.title}`}
                aria-current={index === activeSlide ? 'true' : undefined}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  index === activeSlide
                    ? 'w-7 bg-primary'
                    : 'w-1.5 bg-border hover:bg-primary/40',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
