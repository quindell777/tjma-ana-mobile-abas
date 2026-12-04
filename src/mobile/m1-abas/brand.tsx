import { lazy } from 'react'
import { cn } from '@/lib/cn'
import type { MarkProps } from '../brand'
import { Presence3D } from '../Presence3D'
import type { AnaState } from '../useChat'

const OrbitScene = lazy(() => import('../scenes/OrbitScene'))

/** Marca m1: esfera com uma órbita — eco do 3D. */
export function Mark({ size = 36, pulse, className }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={cn('shrink-0', pulse && 'motion-safe:animate-pulse', className)} aria-hidden>
      <defs>
        <linearGradient id="m1g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-brand-400)" />
          <stop offset="1" stopColor="var(--color-brand-800)" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#m1g)" />
      <circle cx="20" cy="20" r="7" fill="#fff" />
      <ellipse cx="20" cy="20" rx="14" ry="5.5" fill="none" stroke="#fff" strokeWidth="1.8" transform="rotate(-28 20 20)" opacity="0.9" />
      <circle cx="31.5" cy="14" r="2" fill="var(--color-sky-100)" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <Mark size={30} />
      <span className="text-[19px] font-w480 tracking-[-0.03em]">ana</span>
    </span>
  )
}

export function Orbit({ state, className, size }: { state?: AnaState; className?: string; size: number }) {
  return (
    <Presence3D Scene={OrbitScene} state={state} className={className} style={{ width: size, height: size }} fallback={<span className="grid size-full place-items-center"><Mark size={size * 0.5} /></span>} />
  )
}
