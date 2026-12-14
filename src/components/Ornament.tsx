// Small botanical divider: a leafy sprig on each side of a heart.
export function Sprig({ className = '' }: { className?: string }) {
  const leaves = [18, 32, 46]
  return (
    <svg viewBox="0 0 160 24" className={className} aria-hidden="true" fill="none">
      <path d="M4 12H66M94 12H156" stroke="currentColor" strokeWidth=".8" />
      {leaves.map((x, i) => (
        <g key={x} fill="currentColor" opacity=".75">
          <ellipse cx={x} cy={i % 2 ? 15.5 : 8.5} rx="5" ry="2" transform={`rotate(${i % 2 ? 28 : -28} ${x} ${i % 2 ? 15.5 : 8.5})`} />
          <ellipse cx={160 - x} cy={i % 2 ? 15.5 : 8.5} rx="5" ry="2" transform={`rotate(${i % 2 ? -28 : 28} ${160 - x} ${i % 2 ? 15.5 : 8.5})`} />
        </g>
      ))}
      <path d="M80 18.5c-4.6-3.3-7.5-5.8-7.5-8.6 0-2 1.6-3.4 3.4-3.4 1.6 0 2.9.9 4.1 2.5 1.2-1.6 2.5-2.5 4.1-2.5 1.8 0 3.4 1.4 3.4 3.4 0 2.8-2.9 5.3-7.5 8.6Z" fill="currentColor" />
    </svg>
  )
}

export function Heart({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.7 1.2 5.3 3.2 1.6-2 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" />
    </svg>
  )
}
