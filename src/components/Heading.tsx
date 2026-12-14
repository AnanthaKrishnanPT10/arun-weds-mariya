import { Sprig } from './Ornament'

export default function Heading({ kicker, title, sub, light = false }: { kicker: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className={`font-script text-4xl sm:text-5xl ${light ? 'text-gold' : 'text-sage'}`}>{kicker}</p>
      <h2 className={`mt-2 font-caps text-2xl font-medium uppercase tracking-[.14em] sm:text-4xl ${light ? 'text-white' : 'text-sage-dark'}`}>{title}</h2>
      <Sprig className={`mx-auto mt-4 w-40 ${light ? 'text-gold' : 'text-gold'}`} />
      {sub && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/85' : 'text-ink'}`}>{sub}</p>}
    </div>
  )
}
