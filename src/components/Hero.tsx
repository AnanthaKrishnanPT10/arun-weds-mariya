import { wedding as w, asset } from '../config'
import { useCountdown } from '../hooks/useCountdown'
import { Heart, Sprig } from './Ornament'

function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <span aria-hidden="true" className="whitespace-nowrap">
      {Array.from(text).map((ch, i) => (
        <span key={i} className="letter" style={{ animationDelay: `${delay + i * 0.07}s` }}>{ch === ' ' ? ' ' : ch}</span>
      ))}
    </span>
  )
}

const FLOAT = [
  { left: '8%', delay: 0, size: 12, dur: 10 },
  { left: '24%', delay: 3, size: 9, dur: 12 },
  { left: '41%', delay: 1.4, size: 13, dur: 11 },
  { left: '63%', delay: 4.2, size: 10, dur: 13 },
  { left: '80%', delay: 2.2, size: 11, dur: 10.5 },
  { left: '93%', delay: 6, size: 8, dur: 12 },
]

export default function Hero() {
  const t = useCountdown(w.dateISO)
  const hasLive = w.live.some((l) => l.url)
  return (
    <header id="home" className="relative flex min-h-svh flex-col overflow-hidden bg-ivory md:block">
      {/* Photo: top on phones, right side on wide screens */}
      <div className="relative h-[60svh] shrink-0 overflow-hidden md:absolute md:inset-y-0 md:left-[42%] md:right-0 md:h-auto lg:left-[44%]">
        <img src={asset('hero.webp')} alt="Arun and Mariya dancing under a big tree" fetchPriority="high"
          className="drift absolute inset-0 size-full object-cover object-[50%_40%] md:object-[52%_55%]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ivory md:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-ivory via-ivory/60 to-transparent md:block" />
      </div>

      {FLOAT.map((h, i) => (
        <span key={i} className="float-heart pointer-events-none absolute bottom-0 z-0 text-sage/70"
          style={{ left: h.left, animationDelay: `${h.delay}s`, animationDuration: `${h.dur}s` }}>
          <Heart size={h.size} />
        </span>
      ))}

      {/* Text */}
      <div className="relative z-10 -mt-8 flex-1 px-6 pb-14 text-center md:absolute md:inset-y-0 md:left-0 md:mt-0 md:flex md:w-[50%] md:flex-col md:items-center md:justify-center md:pb-0 lg:w-[50%]">
        <p className="fade-up text-xs uppercase tracking-[.45em] text-sage" style={{ animationDelay: '.2s' }}>Together with our families</p>
        <h1 className="mt-4 font-script text-[4.2rem] leading-[1.05] text-sage-dark sm:text-8xl lg:text-[8.5rem]">
          <span className="sr-only">Arun &amp; Mariya</span>
          <Letters text="Arun" delay={0.4} />
          <span aria-hidden="true" className="letter mx-4 font-display text-[.8em] italic text-gold" style={{ animationDelay: '.75s' }}>&amp;</span>
          <Letters text="Mariya" delay={0.9} />
        </h1>
        <div className="fade-up" style={{ animationDelay: '1.5s' }}>
          <p className="mt-3 font-display text-xl italic text-ink sm:text-2xl">are getting married</p>
          <Sprig className="mx-auto mt-4 w-36 text-gold" />
          <p className="mt-4 text-xs uppercase tracking-[.3em] text-sage-dark">{w.dateLabel}</p>
          <p className="mt-1 text-xs uppercase tracking-[.3em] text-ink/70">{w.place}</p>

          <div className="mx-auto mt-8 flex max-w-xs items-center justify-center divide-x divide-gold/40 sm:max-w-sm">
            {Object.entries(t).map(([label, n]) => (
              <div key={label} className="flex-1 px-2">
                <div className="font-num text-4xl tabular-nums lining-nums text-sage-dark sm:text-5xl">{String(n).padStart(2, '0')}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[.25em] text-ink/70">{label}</div>
              </div>
            ))}
          </div>

          <a href={hasLive ? '#live' : '#events'}
            className="mt-9 inline-block rounded-full bg-sage-dark px-9 py-3.5 text-xs font-medium uppercase tracking-[.25em] text-ivory shadow-lg shadow-sage-dark/20 transition hover:-translate-y-0.5 hover:bg-sage">
            {hasLive ? 'Watch Live' : 'View Schedule'}
          </a>
        </div>
      </div>

      <a href="#about" aria-label="Scroll down" className="cue absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 text-sage md:left-1/4 md:block">
        <svg width="22" height="34" viewBox="0 0 22 34" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="1" y="1" width="20" height="32" rx="10" /><path d="M11 8v7" strokeLinecap="round" /></svg>
      </a>
    </header>
  )
}
