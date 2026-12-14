import { useEffect, useState } from 'react'

const links = [['Home', '#home'], ['About', '#about'], ['Invitation', '#invitation'], ['Schedule', '#events'], ['Live', '#live'], ['Gallery', '#gallery'], ['Wishes', '#wishes']]

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => {
      setSolid(window.scrollY > 60)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const dark = solid || open
  // Over the hero: white on the photo (phones, and the links on wide screens), green on the ivory side.
  const onPhoto = dark ? 'text-sage-dark' : 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,.35)]'
  return (
    <nav className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${dark ? 'bg-ivory/95 shadow-sm backdrop-blur' : ''}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#home" className={`whitespace-nowrap font-script text-3xl ${dark ? 'text-sage-dark' : 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,.35)] md:text-sage-dark md:[text-shadow:none]'}`}>Arun <span className="font-display text-[.7em] italic">&amp;</span> Mariya</a>
        <button className={`text-2xl md:hidden ${onPhoto}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? '✕' : '☰'}</button>
        <ul className={`hidden gap-5 rounded-full px-6 py-2.5 lg:gap-7 lg:px-7 transition md:flex ${dark ? "" : "bg-ivory/85 shadow-sm backdrop-blur"}`}>
          {links.map(([l, h]) => <li key={h}><a href={h} className="text-xs uppercase tracking-[.22em] text-sage-dark transition hover:text-gold">{l}</a></li>)}
        </ul>
      </div>
      <div className="progress absolute inset-x-0 bottom-0 h-[2px] bg-gold" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      {open && (
        <ul className="border-t border-sage-pale px-5 pb-4 md:hidden">
          {links.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-3 text-sm uppercase tracking-[.2em] text-sage-dark">{l}</a></li>)}
        </ul>
      )}
    </nav>
  )
}
