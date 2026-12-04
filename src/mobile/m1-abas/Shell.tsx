import { BarChart3, BookMarked, House, LayoutGrid, MessageCircle } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { MarkContext, useThemeClass } from '../brand'
import { fixedCol, Frame } from '../Frame'
import { useChat } from '../useChat'
import { Mark } from './brand'
import { BASE } from './config'

const TABS = [
  { to: '/inicio', label: 'Início', icon: House },
  { to: '/assistente', label: 'ANA', icon: MessageCircle },
  { to: '/prompts-tjma', label: 'Prompts', icon: BookMarked },
  { to: '/indicadores', label: 'Painel', icon: BarChart3 },
  { to: '/mais', label: 'Mais', icon: LayoutGrid },
]

/** m1 · Abas — barra de abas inferior, estilo app nativo. */
export function Shell() {
  useThemeClass('theme-m1', '#f2f5f6')
  const chat = useChat()
  return (
    <MarkContext.Provider value={Mark}>
      <Frame backdrop="linear-gradient(160deg, var(--color-brand-100), var(--color-sky-100))">
        <main className="flex flex-1 flex-col pb-24">
          <Outlet context={chat} />
        </main>
        <nav aria-label="Principal" className={cn(fixedCol, 'safe-bottom bottom-0 z-40 border-t border-line bg-paper-white/90 px-2 pt-1.5 backdrop-blur-xl')}>
          <ul className="grid grid-cols-5">
            {TABS.map((t) => (
              <li key={t.to}>
                <NavLink
                  to={BASE + t.to}
                  className={({ isActive }) => cn('flex flex-col items-center gap-0.5 py-1 text-[10.5px] font-w480', isActive ? 'text-brand-600' : 'text-ash-gray')}
                >
                  <t.icon size={23} strokeWidth={1.9} />
                  {t.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Frame>
    </MarkContext.Provider>
  )
}
