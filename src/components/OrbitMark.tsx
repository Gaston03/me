/** The Orbit logo: a sun disc, a tilted orbit ring, one node passing in front. */
export function OrbitMark({ size, className }: { size: number; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" focusable="false">
      <g transform="rotate(-20 50 50)">
        <ellipse cx="50" cy="50" rx="40" ry="16" fill="none" stroke="var(--ink)" strokeWidth="6" />
        <circle cx="50" cy="50" r="21" fill="var(--sun)" />
        <path d="M10 50 A40 16 0 0 0 90 50" fill="none" stroke="var(--bg)" strokeWidth="12" />
        <path d="M10 50 A40 16 0 0 0 90 50" fill="none" stroke="var(--ink)" strokeWidth="6" />
        <circle cx="84.6" cy="58" r="8" fill="var(--ink)" stroke="var(--bg)" strokeWidth="3" />
      </g>
    </svg>
  )
}
