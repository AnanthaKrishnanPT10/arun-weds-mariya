import { useEffect, useState } from 'react'
import { wedding as w, asset } from '../config'
import Heading from './Heading'

const TILT = [-2.5, 1.5, -1, 2.5, 1, -2, 2, -1.5]
const CAPTIONS = ['us', 'always', 'together', 'forever', 'smiles', 'adventures', 'home', 'love']

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const n = w.gallery.length
  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + n) % n))

  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <section id="gallery" className="bg-ivory px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Heading kicker="Our Memories" title="Wedding Gallery" sub="A moment lasts all of a second, but the memories live on forever." />
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 md:grid-cols-3 md:gap-y-10 lg:grid-cols-4">
          {w.gallery.map((p, i) => (
            <button key={p.file} onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1}`} style={{ rotate: `${TILT[i % TILT.length]}deg` }} className="group relative bg-white p-2 pb-9 shadow-lg shadow-sage-dark/15 transition duration-500 hover:z-10 hover:!rotate-0 hover:scale-105 hover:shadow-2xl sm:p-3 sm:pb-11">
              <span className="absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 rotate-[-3deg] bg-sage-pale/80 shadow-sm" aria-hidden="true" />
              <span className="relative block aspect-[4/5] overflow-hidden bg-sage-pale">
              <img src={asset(p.file)} alt={p.caption ?? `Arun and Mariya, photo ${i + 1}`} loading="lazy" className="size-full object-cover object-top transition duration-700 group-hover:scale-105" />
              </span>
              <span className="absolute inset-x-0 bottom-1.5 font-script text-xl text-sage sm:bottom-2.5 sm:text-2xl">{p.caption ?? CAPTIONS[i % CAPTIONS.length]}</span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <img src={asset(w.gallery[open].file)} alt="" className="max-h-[85vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          {([['‹', -1, 'left-2'], ['›', 1, 'right-2']] as const).map(([c, d, pos]) => (
            <button key={c} aria-label={d < 0 ? 'Previous photo' : 'Next photo'} className={`absolute ${pos} top-1/2 -translate-y-1/2 px-3 text-5xl text-white/80 hover:text-white`} onClick={(e) => { e.stopPropagation(); step(d) }}>{c}</button>
          ))}
          <button aria-label="Close" className="absolute right-4 top-3 text-4xl text-white/80 hover:text-white" onClick={() => setOpen(null)}>×</button>
        </div>
      )}
    </section>
  )
}
