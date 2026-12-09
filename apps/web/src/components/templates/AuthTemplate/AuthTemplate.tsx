import type { ReactNode } from 'react'

export interface AuthTemplateProps {
  banner: { src: string; alt: string }
  children: ReactNode
}

function ChainLink({ position }: { position: 'top-left' | 'bottom-right' }) {
  const positionClasses = {
    'top-left': '-top-4 left-[7%]',
    'bottom-right': '-bottom-16 right-[7%]',
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 480"
      className={`pointer-events-none absolute hidden w-[22%] max-w-[420px] text-deco lg:block ${positionClasses[position]}`}
    >
      <g fill="none" stroke="currentColor" strokeWidth={46}>
        <rect x="23" y="140" width="200" height="317" rx="100" />
        <rect x="197" y="23" width="200" height="317" rx="100" />
      </g>
    </svg>
  )
}

export function AuthTemplate({ banner, children }: AuthTemplateProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg p-6">
      <ChainLink position="top-left" />
      <ChainLink position="bottom-right" />
      <main className="relative grid w-full max-w-[994px] gap-16 rounded-[32px] bg-surface px-8 py-12 md:grid-cols-[minmax(0,407px)_1fr] md:px-20 md:py-14">
        <img
          src={banner.src}
          alt={banner.alt}
          className="hidden h-full w-full object-cover md:block"
        />
        <section className="w-full max-w-[318px] justify-self-center md:justify-self-start">
          {children}
        </section>
      </main>
    </div>
  )
}
