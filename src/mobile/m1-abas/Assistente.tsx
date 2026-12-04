import { SquarePen } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Composer } from '../Composer'
import { fixedCol } from '../Frame'
import { QUICK_ASKS, useChatCtx } from '../kit'
import { Thread } from '../Thread'
import { useAskFromState } from '../useAsk'
import { Orbit } from './brand'

const STATE = { idle: 'Pronta', thinking: 'Analisando…', responding: 'Respondendo' }

/** ANA m1: cabeçalho compacto com a órbita viva, compositor acima da barra de abas. */
export function Assistente() {
  const chat = useChatCtx()
  useAskFromState(chat.startWith)
  return (
    <div className="flex flex-1 flex-col">
      <header className="safe-top sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-canvas/90 px-4 py-2 backdrop-blur-xl">
        <Orbit size={48} state={chat.anaState} />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-w600">ANA</p>
          <p className={cn('text-[12.5px]', chat.anaState === 'idle' ? 'text-slate-gray' : 'text-brand-600')}>{STATE[chat.anaState]}</p>
        </div>
        <button onClick={chat.newConversation} aria-label="Nova conversa" className="grid size-10 place-items-center rounded-full bg-paper-white shadow-hairline"><SquarePen size={18} /></button>
      </header>
      <Thread
        chat={chat}
        className="flex-1 px-4 pt-5 pb-28"
        empty={
          <div className="flex flex-col items-center gap-4 pt-6 text-center">
            <Orbit size={170} />
            <p className="text-heading-sm font-w600 tracking-[-0.02em]">Como posso ajudar?</p>
            <div className="flex w-full flex-col gap-2">
              {QUICK_ASKS.map((q) => (
                <button key={q} onClick={() => chat.send(q)} className="rounded-[16px] bg-paper-white px-4 py-3 text-left text-[15px] shadow-hairline">{q}</button>
              ))}
            </div>
          </div>
        }
      />
      <div className={cn(fixedCol, 'bottom-[calc(62px+env(safe-area-inset-bottom))] z-30 px-3 pb-2')}>
        <Composer onSend={(t) => chat.send(t)} disabled={chat.anaState === 'thinking'} />
      </div>
    </div>
  )
}
