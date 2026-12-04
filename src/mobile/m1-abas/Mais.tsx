import { ChevronRight, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GROUPS, TOOLS } from '../tools'
import { BASE } from './config'

/** Aba "Mais": lista agrupada com todas as ferramentas. */
export function Mais() {
  return (
    <div className="anim-rise flex flex-col gap-6 px-5 pt-4 pb-6">
      <h1 className="safe-top pt-6 text-heading font-w600 tracking-[-0.03em]">Ferramentas</h1>
      {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
        <section key={g} className="flex flex-col gap-2">
          <h2 className="px-1 text-[13px] font-w480 text-slate-gray">{GROUPS[g]}</h2>
          <ul className="overflow-hidden rounded-[20px] bg-paper-white shadow-hairline">
            {TOOLS.filter((t) => t.group === g).map((t, i) => (
              <li key={t.slug} className={i ? 'border-t border-line' : ''}>
                <Link to={`${BASE}/${t.slug}`} className="flex items-center gap-3 px-4 py-3">
                  <span className="grid size-9 place-items-center rounded-[10px] bg-brand-600 text-on-brand"><t.icon size={18} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-w480">{t.label}</span>
                    <span className="block truncate text-[12.5px] text-slate-gray">{t.desc}</span>
                  </span>
                  <ChevronRight size={17} className="text-ash-gray" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Link to={BASE + '/entrar'} className="flex items-center justify-center gap-2 rounded-[16px] bg-paper-white py-3.5 text-[15px] font-w480 text-critical shadow-hairline"><LogOut size={17} /> Sair</Link>
    </div>
  )
}
