import { Fragment } from 'react'
import { wedding as w, asset } from '../config'
import Heading from './Heading'
import Reveal from './Reveal'
import { Sprig } from './Ornament'

export default function Welcome() {
  const people = [w.groom, w.bride]
  return (
    <section id="about" className="bg-ivory px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <Heading kicker="Hello!" title="Welcome" sub="With joy in our hearts, we invite you to celebrate our wedding." />
        <div className="grid items-start gap-14 md:grid-cols-[1fr_auto_1fr] md:gap-8">
          {people.map((p, i) => (
            <Fragment key={p.name}>
              {i === 1 && (
                <div className="hidden self-center font-display text-7xl italic text-gold md:block">&amp;</div>
              )}
              <Reveal className="text-center">
                <div className="relative mx-auto w-52 sm:w-60">
                  <div className="absolute -inset-3 rounded-t-full border border-gold/50" />
                  <img src={asset(p.photo)} alt={p.name} loading="lazy" className="relative aspect-[3/4] w-full rounded-t-full object-cover shadow-xl shadow-sage-dark/15" />
                </div>
                <p className="mt-8 text-xs uppercase tracking-[.35em] text-gold-dark">{i ? 'The Bride' : 'The Groom'}</p>
                <h3 className="mt-2 font-script text-5xl leading-tight text-sage-dark sm:text-6xl">{p.name}</h3>
              </Reveal>
            </Fragment>
          ))}
        </div>
        <p className="mt-12 text-center">
          <a href="#invitation" className="inline-flex items-center gap-2 text-xs uppercase tracking-[.3em] text-gold-dark transition hover:text-sage-dark">
            Our families invite you <span aria-hidden="true" className="cue inline-block">↓</span>
          </a>
        </p>
        <Reveal className="mt-24">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            <div className="relative mx-auto w-[82%] max-w-sm">
              <div className="absolute -inset-4 rounded-t-full border border-gold/50" />
              <img src={asset('together.webp')} alt="Arun and Mariya smiling at each other in the sunlight" loading="lazy"
                className="relative aspect-[3/4] w-full rounded-t-full object-cover object-[50%_35%] shadow-2xl shadow-sage-dark/20" />
            </div>
            <blockquote className="text-center font-display text-2xl italic leading-relaxed text-sage-dark sm:text-3xl md:text-left">
              <p className="mb-4 font-script text-5xl not-italic text-sage">Our promise</p>
              “{w.verse.text}”
              <footer className="mt-5 text-xs not-italic uppercase tracking-[.3em] text-gold-dark">{w.verse.ref}</footer>
              <Sprig className="mx-auto mt-6 w-32 text-gold md:mx-0" />
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
