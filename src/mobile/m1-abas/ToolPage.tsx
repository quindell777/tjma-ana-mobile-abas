import { ChevronLeft } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useTool } from '../kit'
import { BASE } from './config'

/** Tela de ferramenta m1: voltar + título grande, conteúdo da ferramenta. */
export function ToolPage() {
  const tool = useTool()
  const navigate = useNavigate()
  if (!tool?.Screen) return <Navigate to={BASE + '/inicio'} replace />
  return (
    <div className="anim-rise flex flex-col px-5 pb-6">
      <div className="safe-top sticky top-0 z-30 -mx-5 bg-canvas/90 px-3 py-2 backdrop-blur-xl">
        <button onClick={() => navigate(-1)} className="flex h-10 items-center gap-0.5 text-[16px] text-brand-600"><ChevronLeft size={22} /> Voltar</button>
      </div>
      <span className="mt-2 grid size-12 place-items-center rounded-[14px] bg-brand-600 text-on-brand"><tool.icon size={22} /></span>
      <h1 className="mt-3 text-heading font-w600 tracking-[-0.03em]">{tool.label}</h1>
      <p className="mb-5 text-[15px] text-slate-gray">{tool.desc}</p>
      <tool.Screen />
    </div>
  )
}
