import { Send } from 'lucide-react'
import { Logo } from '@/components/logo'
import { BOT_LINK } from '@/lib/content'

const columns = [
  {
    title: 'Платформа',
    links: [
      { label: 'Как работает', href: '#how' },
      { label: 'Категории', href: '#categories' },
      { label: 'Возможности', href: '#faq' },
    ],
  },
  {
    title: 'Сообщество',
    links: [
      { label: 'Правила', href: '#rules' },
      { label: 'Безопасность', href: '#rules' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Студенческий маркетплейс внутри Telegram. Находи помощь или
              зарабатывай на своих навыках — честно и удобно.
            </p>
            <a
              href={BOT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
            >
              <Send className="size-4" />
              Открыть бота
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Campus Market. Все права защищены.
          </p>
          <p className="text-sm text-muted-foreground">
            Сделано для честной студенческой взаимопомощи.
          </p>
        </div>
      </div>
    </footer>
  )
}
