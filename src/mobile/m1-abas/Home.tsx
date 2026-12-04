import { ArrowRight, ChevronRight, PenLine, Signature, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { fmt, greeting, shortPerfil, tasksFor, todayLabel, totals } from '../pje'
import { QUICK_ASKS } from '../kit'
import { TOOLS } from '../tools'
import { Logo, Orbit } from './brand'
import { BASE } from './config'

/** Início m1: título grande, cartão-herói com a órbita 3D, grau em controle segmentado. */
export function Home() {
  const navigate = useNavigate()
  const [grau, setGrau] = useState<'1' | '2'>('1')
  const rows = tasksFor(grau).slice(0, 6)
  return (
    <div className="anim-rise flex flex-col gap-6 px-5 pt-4">
      <header className="safe-top flex items-center justify-between">
        <Logo />
        <Link to={BASE + '/meu-status'} aria-label="Meu status" className="grid size-10 place-items-center rounded-full bg-paper-white shadow-hairline"><UserRound size={19} /></Link>
      </header>
      <div>
        <p className="text-[14px] text-slate-gray">{todayLabel()}</p>
        <h1 className="text-heading-lg leading-[1.05] font-w600 tracking-[-0.035em]">{greeting()},<br />Dra. Helena</h1>
      </div>

      <section className="relative overflow-hidden rounded-[24px] bg-brand-700 p-5 text-on-brand">
        <div className="pointer-events-none absolute -top-6 -right-10"><Orbit size={210} /></div>
        <div className="relative max-w-[60%]">
          <p className="text-[13px] opacity-75">Assistente</p>
          <p className="mt-1 text-subheading leading-tight font-w600">A ANA leu seu acervo de hoje.</p>
          <button onClick={() => navigate(BASE + '/assistente')} className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-paper-white px-4 text-[15px] font-w480 text-brand-800">
            Conversar <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
        {QUICK_ASKS.map((q) => (
          <button key={q} onClick={() => navigate(BASE + '/assistente', { state: { ask: q } })} className="shrink-0 rounded-full border border-line bg-paper-white px-4 py-2.5 text-[14px]">
            {q}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between">
          <h2 className="text-subheading font-w600 tracking-[-0.02em]">Tarefas do PJe</h2>
          <span className="text-[13px] text-slate-gray tabular-nums">{fmt(grau === '1' ? totals.primeiro : totals.segundo)} abertas</span>
        </div>
        <div role="tablist" aria-label="Grau" className="grid grid-cols-2 rounded-full bg-mist-gray p-1">
          {(['1', '2'] as const).map((g) => (
            <button key={g} role="tab" aria-selected={grau === g} onClick={() => setGrau(g)} className={cn('h-10 rounded-full text-[14px] font-w480 transition-colors', grau === g ? 'bg-paper-white shadow-hairline' : 'text-slate-gray')}>
              {g}º grau
            </button>
          ))}
        </div>
        <ul className="overflow-hidden rounded-[20px] bg-paper-white shadow-hairline">
          {rows.map((t, i) => (
            <li key={t.label + t.perfil} className={cn(i > 0 && 'border-t border-line')}>
              <button onClick={() => navigate(BASE + '/assistente', { state: { ask: `Resuma a tarefa "${t.label}" (${t.grauTitle})` } })} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-w480">{t.label}</span>
                  <span className="block truncate text-[12.5px] text-slate-gray">{shortPerfil(t.perfil)}</span>
                </span>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[13px] font-w480 text-brand-700 tabular-nums">{fmt(t.count)}</span>
                <ChevronRight size={17} className="text-ash-gray" />
              </button>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[20px] bg-paper-white p-4 shadow-hairline">
            <Signature size={20} className="text-brand-600" />
            <p className="mt-3 text-heading-sm font-w600 tabular-nums">{fmt(totals.assinar)}</p>
            <p className="text-[13px] text-slate-gray">para assinar</p>
          </div>
          <div className="rounded-[20px] bg-paper-white p-4 shadow-hairline">
            <PenLine size={20} className="text-brand-600" />
            <p className="mt-3 text-heading-sm font-w600 tabular-nums">{fmt(totals.minhas)}</p>
            <p className="text-[13px] text-slate-gray">minhas tarefas</p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 pb-4">
        <div className="flex items-end justify-between">
          <h2 className="text-subheading font-w600 tracking-[-0.02em]">Ferramentas</h2>
          <Link to={BASE + '/mais'} className="text-[14px] font-w480 text-brand-600">Ver todas</Link>
        </div>
        <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5">
          {TOOLS.filter((t) => t.Screen).slice(0, 6).map((t) => (
            <Link key={t.slug} to={`${BASE}/${t.slug}`} className="flex w-36 shrink-0 flex-col gap-6 rounded-[20px] bg-paper-white p-4 shadow-hairline">
              <span className="grid size-10 place-items-center rounded-[12px] bg-brand-50 text-brand-700"><t.icon size={19} /></span>
              <span>
                <span className="block text-[15px] font-w480">{t.short}</span>
                <span className="line-clamp-2 text-[12.5px] text-slate-gray">{t.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
