import { MarkContext, useThemeClass } from '../brand'
import { Frame } from '../Frame'
import { LoginFields } from '../kit'
import { Mark, Orbit } from './brand'
import { BASE } from './config'

/** Entrada m1: órbita 3D grande sobre faixa teal, formulário em cartão. */
export function Login() {
  useThemeClass('theme-m1', '#0b7f79')
  return (
    <MarkContext.Provider value={Mark}>
      <Frame backdrop="linear-gradient(160deg, var(--color-brand-100), var(--color-sky-100))">
        <div className="relative flex min-h-dvh flex-col bg-[radial-gradient(120%_70%_at_50%_0%,var(--color-brand-500),var(--color-brand-800)_70%)]">
          <div className="safe-top flex flex-col items-center pt-8 text-on-brand">
            <Orbit size={260} />
            <p className="-mt-3 text-[13px] tracking-[0.2em] uppercase opacity-80">Tribunal de Justiça do Maranhão</p>
            <h1 className="mt-1 text-display leading-none font-w600 tracking-[-0.05em]">ana</h1>
          </div>
          <div className="anim-sheet safe-bottom mt-auto rounded-t-[32px] bg-canvas px-6 pt-7 pb-8">
            <h2 className="text-heading-sm font-w600 tracking-[-0.02em]">Entrar</h2>
            <p className="mb-5 text-[14px] text-slate-gray">Use sua conta do PJe.</p>
            <LoginFields to={BASE + '/inicio'} labelCls="text-slate-gray" inputCls="h-13 w-full rounded-[14px] border border-line bg-paper-white px-4 text-[16px] outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100" buttonCls="rounded-[14px] bg-brand-600 text-on-brand shadow-brand" />
          </div>
        </div>
      </Frame>
    </MarkContext.Provider>
  )
}
