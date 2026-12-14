import { useState } from 'react'
import { wedding as w } from '../config'
import Heading from './Heading'
import Reveal from './Reveal'
import { Sprig } from './Ornament'

const PETALS = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2
  const d = 140 + (i % 5) * 45
  return {
    x: `${Math.round(Math.cos(a) * d)}px`, y: `${Math.round(Math.sin(a) * d * 0.8 + 160)}px`, r: `${(i % 2 ? 1 : -1) * (180 + i * 23)}deg`,
    c: ['#c9cfa3', '#b8975a', '#7d8452', '#efe9d2'][i % 4], delay: `${(i % 6) * 0.05}s`,
  }
})

function Envelope({ onOpen, opening }: { onOpen: () => void; opening: boolean }) {
  return (
    <button onClick={onOpen} aria-label="Open the invitation" className={`group relative mx-auto block w-full max-w-md [perspective:1200px] ${opening ? 'env-open' : ''}`}>
      <div className="relative aspect-[7/5] w-full rounded-md bg-[#e3e1c8] shadow-2xl shadow-sage-dark/25 transition group-hover:-translate-y-1">
        {/* inside pocket shading */}
        <div className="absolute inset-0 rounded-md bg-[#d9d6b8] [clip-path:polygon(0_0,50%_55%,0_100%)]" />
        <div className="absolute inset-0 rounded-md bg-[#d9d6b8] [clip-path:polygon(100%_0,50%_55%,100%_100%)]" />
        <div className="absolute inset-0 rounded-md bg-[#eae8d3] [clip-path:polygon(0_100%,50%_50%,100%_100%)]" />
        <p className="absolute inset-x-0 bottom-[7%] text-center font-script text-2xl text-sage-dark/80 sm:text-4xl">For you, with love</p>
        {/* top flap */}
        <div className="env-flap absolute inset-x-0 top-0 h-[50%] bg-[#cdcaa5] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        {/* wax seal */}
        <div className="env-seal seal-pulse absolute left-1/2 top-[50%] grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sage-dark text-gold shadow-lg transition duration-500 sm:size-20">
          <span className="font-script text-2xl sm:text-3xl">A<span className="font-display text-xl italic">&amp;</span>M</span>
        </div>
      </div>
      <p className="mt-6 text-xs uppercase tracking-[.3em] text-sage">Tap to open</p>
    </button>
  )
}

function Letter() {
  const [g, b] = [w.groom, w.bride]
  return (
    <div className="unfold relative mx-auto max-w-2xl bg-ivory px-6 py-14 text-center shadow-2xl shadow-sage-dark/20 sm:px-14">
      <div className="pointer-events-none absolute inset-3 border border-gold/60" />
      <div className="pointer-events-none absolute inset-[18px] border border-gold/30" />
      <p className="mx-auto max-w-md text-[11px] uppercase leading-relaxed tracking-[.25em] text-gold-dark">“{w.inviteVerse.text}”<br />— {w.inviteVerse.ref}</p>
      <Sprig className="mx-auto mt-6 w-32 text-gold" />
      <div className="mt-6 space-y-1 font-display text-lg text-ink sm:text-xl">
        <p>{g.parents[0]} &amp; <br className="sm:hidden" />{g.parents[1]}</p>
        <p className="text-sm text-ink/70">{g.home}</p>
        <p className="py-1 font-display text-2xl italic text-gold">&amp;</p>
        <p>{b.parents[0]} &amp; <br className="sm:hidden" />{b.parents[1]}</p>
        <p className="text-sm text-ink/70">{b.home}</p>
      </div>
      <p className="mt-6 font-display text-lg italic text-ink">cordially invite you to the wedding ceremony uniting their children</p>
      <h3 className="my-6 font-script text-5xl leading-tight text-sage-dark sm:text-6xl">
        {g.name}<span className="block font-display text-3xl italic text-gold">&amp;</span>{b.name}
      </h3>
      <p className="font-display text-lg italic text-ink">which by the grace of God will be solemnized on</p>
      <div className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-4 text-sage-dark">
        <span className="flex-1 border-y border-gold/60 py-2 text-xs uppercase tracking-[.3em]">Monday</span>
        <span className="font-caps text-6xl leading-none">28</span>
        <span className="flex-1 border-y border-gold/60 py-2 text-xs uppercase tracking-[.3em]">10 AM</span>
      </div>
      <p className="mt-3 text-xs uppercase tracking-[.4em] text-gold-dark">December 2026</p>
      <p className="mt-6 text-ink">Followed by the reception in the evening</p>
      <a href="#events" className="mt-6 inline-block rounded-full bg-sage-dark px-7 py-3 text-[11px] font-medium uppercase tracking-[.22em] text-ivory transition hover:bg-sage">Venues &amp; directions</a>
      <Sprig className="mx-auto mt-8 w-32 text-gold" />
      <p className="mt-5 font-script text-3xl text-sage">Best wishes from</p>
      <p className="font-display text-lg text-sage-dark">{w.wishesFrom}</p>
    </div>
  )
}

export default function Invitation() {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed')
  const open = () => {
    if (stage !== 'closed') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setStage('opening')
    setTimeout(() => setStage('open'), reduce ? 0 : 750)
  }
  return (
    <section id="invitation" className="relative overflow-hidden bg-paper px-5 py-24">
      <Heading kicker="You are invited" title="Our Invitation" sub={stage === 'open' ? undefined : 'A little envelope, sealed with love, just for you.'} />
      <Reveal className="relative">
        {stage === 'open' ? <Letter /> : <Envelope onOpen={open} opening={stage === 'opening'} />}
        {stage === 'open' && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {PETALS.map((p, i) => (
              <span key={i} className="petal" style={{ background: p.c, animationDelay: p.delay, ['--x' as string]: p.x, ['--y' as string]: p.y, ['--r' as string]: p.r }} />
            ))}
          </div>
        )}
      </Reveal>
    </section>
  )
}
