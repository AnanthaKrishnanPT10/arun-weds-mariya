import { wedding as w, asset } from '../config'
import { useVisitorCount } from '../hooks/useVisitorCount'
import { Sprig } from './Ornament'

async function share() {
  const url = window.location.origin + window.location.pathname
  const text = `You are invited to the wedding of Arun & Mariya on ${w.dateLabel}.`
  if (navigator.share) { try { await navigator.share({ title: 'Arun & Mariya', text, url }) } catch { /* closed */ } return }
  window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank', 'noopener')
}

export default function Footer() {
  const visits = useVisitorCount()
  return (
    <footer className="relative bg-ivory px-5 pb-14 pt-24 text-center">
      <div className="relative mx-auto w-60 sm:w-72">
        <div className="absolute -inset-2.5 rounded-t-full border border-gold/50" />
        <img src={asset('together.webp')} alt="" loading="lazy" className="relative aspect-[3/4] w-full rounded-t-full object-cover object-[50%_32%] shadow-xl shadow-sage-dark/15" />
      </div>
      <p className="mt-10 font-script text-4xl text-sage">Thank you</p>
      <p className="mt-2 font-script text-6xl text-sage-dark sm:text-7xl">Arun <span className="font-display text-[.75em] italic text-gold">&amp;</span> Mariya</p>
      <Sprig className="mx-auto mt-4 w-40 text-gold" />
      <p className="mt-4 text-xs uppercase tracking-[.3em] text-ink/70">{w.dateLabel} · {w.place}</p>
      <button onClick={share} className="mt-8 inline-flex items-center gap-2 rounded-full border border-sage px-6 py-3 text-[11px] font-medium uppercase tracking-[.22em] text-sage-dark transition hover:bg-sage-dark hover:text-ivory">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
        Share the invitation
      </button>
      {visits !== null && (
        <p className="mt-8 text-xs uppercase tracking-[.25em] text-ink/60">♥ {visits.toLocaleString('en-IN')} visitors so far</p>
      )}
    </footer>
  )
}
