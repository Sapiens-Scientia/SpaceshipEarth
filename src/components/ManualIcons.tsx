import type { PrincipleObjectKind, SituationInventoryKey } from '../content/principles'

interface IconProps {
  className?: string
}

interface PrincipleGlyphProps extends IconProps {
  kind: PrincipleObjectKind
}

const sharedSvgProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
  focusable: false,
} as const

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 12h15M14 6l6 6-6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SoundIcon({ className, on }: IconProps & { on: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 9.25h3.2L12 5v14l-4.8-4.25H4v-5.5Z" fill="currentColor" />
      {on ? (
        <>
          <path d="M15 9a4.2 4.2 0 0 1 0 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17.4 6.6a7.6 7.6 0 0 1 0 10.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ) : (
        <path d="m16 9 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  )
}

export function MotionIcon({ className, on }: IconProps & { on: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="2.25" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="8.5" ry="4.25" stroke="currentColor" strokeWidth="1.35" />
      {on ? (
        <path d="m18.75 8.3 1.65.35-.55-1.6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M4.25 4.25 19.75 19.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  )
}

export function InventoryIcon({ className, kind }: IconProps & { kind: SituationInventoryKey }) {
  if (kind === 'materials') {
    return (
      <svg className={className} {...sharedSvgProps}>
        <path d="m24 7 12 6.75v13.5L24 34 12 27.25v-13.5L24 7Z" stroke="currentColor" strokeWidth="1.45" />
        <path d="m12 13.75 12 6.75 12-6.75M24 20.5V34" stroke="currentColor" strokeWidth="1.45" />
        <path d="m18 10.4 12 6.75v13.5" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  }

  if (kind === 'solar-income') {
    return (
      <svg className={className} {...sharedSvgProps}>
        <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.45" />
        <path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.25 4.25m18.3 18.3 4.25 4.25m0-26.8-4.25 4.25m-18.3 18.3-4.25 4.25" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      </svg>
    )
  }

  if (kind === 'know-how') {
    return (
      <svg className={className} {...sharedSvgProps}>
        <path d="M7 11.5c7-1 12.25.65 17 4.5v23c-4.75-3.85-10-5.5-17-4.5v-23Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
        <path d="M41 11.5c-7-1-12.25.65-17 4.5v23c4.75-3.85 10-5.5 17-4.5v-23Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg className={className} {...sharedSvgProps}>
      <circle cx="17" cy="13" r="4" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="31" cy="13" r="4" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="24" cy="10" r="4.5" fill="var(--icon-fill, transparent)" stroke="currentColor" strokeWidth="1.45" />
      <path d="M9 36v-9a6 6 0 0 1 6-6h4M39 36v-9a6 6 0 0 0-6-6h-4" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M16.5 40V25.5a7.5 7.5 0 0 1 15 0V40M16.5 31h15" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
    </svg>
  )
}

export function PrincipleGlyph({ className, kind }: PrincipleGlyphProps) {
  if (kind === 'dome') {
    return (
      <svg className={className} {...sharedSvgProps}>
        <path d="M5 36C7 18.5 14 9.75 24 9.75S41 18.5 43 36H5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="m24 9.75-7 9.5L5 36m19-26.25 7 9.5L43 36M17 19.25h14M5 36l12-16.75L24 36l7-16.75L43 36M11 27h26" stroke="currentColor" strokeWidth="1.05" />
      </svg>
    )
  }

  if (kind === 'tensegrity') {
    return (
      <svg className={className} {...sharedSvgProps}>
        <path d="m8 34 10-24m12 28 10-24M9 16l30 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M8 34 40 14 9 16l21 22L18 10l22 22" stroke="currentColor" strokeWidth="1" />
        <g fill="currentColor"><circle cx="8" cy="34" r="2.5" /><circle cx="18" cy="10" r="2.5" /><circle cx="30" cy="38" r="2.5" /><circle cx="40" cy="14" r="2.5" /><circle cx="9" cy="16" r="2.5" /><circle cx="40" cy="32" r="2.5" /></g>
      </svg>
    )
  }

  if (kind === 'synergy') {
    return (
      <svg className={className} {...sharedSvgProps}>
        <path d="M18.5 12a8 8 0 1 0 0 16h11a8 8 0 1 0 0-16h-11Z" stroke="currentColor" strokeWidth="5.5" />
        <circle cx="13" cy="20" r="4" fill="currentColor" />
        <circle cx="35" cy="20" r="4" fill="currentColor" />
        <circle cx="24" cy="30" r="4" fill="currentColor" />
      </svg>
    )
  }

  if (kind === 'solar') {
    return (
      <svg className={className} {...sharedSvgProps}>
        <circle cx="15" cy="15" r="6" fill="currentColor" />
        <path d="M15 3v4M15 23v4M3 15h4M23 15h4M6.5 6.5l3 3m11 11 3 3m0-17-3 3m-11 11-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="m20 29 21 5-5 11-21-5 5-11Z" stroke="currentColor" strokeWidth="1.35" />
        <path d="m25.25 30.25-5 11m12.25-9.5-5 11m-9.25-7.5 21 5" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  }

  if (kind === 'arrow') {
    return (
      <svg className={className} {...sharedSvgProps}>
        <path d="M6 15h20V8l16 16-16 16v-7H6V15Z" fill="currentColor" />
        <path d="M8 24h11" stroke="var(--icon-cut, white)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg className={className} {...sharedSvgProps}>
      <circle cx="11" cy="13" r="4" fill="currentColor" /><circle cx="24" cy="10" r="4.5" fill="currentColor" /><circle cx="37" cy="13" r="4" fill="currentColor" />
      <path d="M4 39V28a6 6 0 0 1 12 0v11M16 39V25a8 8 0 0 1 16 0v14M32 39V28a6 6 0 0 1 12 0v11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
