import { wedding as w, calendarUrl } from '../config'
import Heading from './Heading'
import Reveal from './Reveal'

const btn = 'inline-block rounded-full border border-sage px-5 py-2.5 text-[11px] font-medium uppercase tracking-[.2em] text-sage-dark transition hover:bg-sage-dark hover:text-ivory'

const Rings = () => (
  <svg viewBox="0 0 48 32" className="h-8 w-12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <circle cx="18" cy="18" r="11" /><circle cx="30" cy="18" r="11" /><path d="M15 4l3-3 3 3" />
  </svg>
)
const Glasses = () => (
  <svg viewBox="0 0 48 32" className="h-8 w-12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <path d="M12 3h10l-1 9a4 4 0 0 1-8 0zM17 16v12M13 28h8" transform="rotate(-10 17 16)" />
    <path d="M26 3h10l-1 9a4 4 0 0 1-8 0zM31 16v12M27 28h8" transform="rotate(10 31 16)" />
  </svg>
)

export default function Events() {
  return (
    <section id="events" className="bg-paper px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <Heading kicker="Save the date" title="Wedding Events" sub={w.dateLabel} />
        <div className="grid gap-10 md:grid-cols-2">
          {w.events.map((e, i) => (
            <Reveal key={e.title}>
              <article className="relative h-full rounded-t-[12rem] bg-ivory px-7 pb-10 pt-16 text-center shadow-xl shadow-sage-dark/10">
                <div className="pointer-events-none absolute inset-3 rounded-t-[11.3rem] border border-gold/40" />
                <div className="mx-auto grid size-16 place-items-center rounded-full bg-sage-pale text-sage-dark">{i ? <Glasses /> : <Rings />}</div>
                <h3 className="mt-5 font-script text-5xl text-sage-dark">{e.title}</h3>
                <p className="mt-3 font-caps text-xl font-medium text-gold-dark">{e.time}</p>
                <div className="mx-auto my-5 h-px w-12 bg-gold/60" />
                <p className="font-display text-xl font-medium text-sage-dark">{e.venue}</p>
                <p className="mt-1 text-sm text-ink/70">{e.address}</p>
                <div className="relative mt-7 flex flex-wrap justify-center gap-3">
                  <a className={btn} href={e.map} target="_blank" rel="noopener">Open in Google Maps</a>
                  <a className={btn} href={calendarUrl(e)} target="_blank" rel="noopener">Add to Calendar</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
