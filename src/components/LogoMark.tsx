import { useId, type SVGProps } from 'react'

export interface LogoMarkProps extends SVGProps<SVGSVGElement> {
  title?: string
}

/**
 * An original wireframe mark built from a spherical ring and interlocking
 * triangular chords. It stays deliberately diagrammatic so it works both as
 * a masthead mark and as a tiny manual-registration stamp.
 */
export function LogoMark({ title, ...props }: LogoMarkProps) {
  const titleId = useId()

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-labelledby={title ? titleId : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...props}
    >
      {title ? <title id={titleId}>{title}</title> : null}
      <circle cx="32" cy="32" r="27.25" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M32 4.75 49.4 12.3 59.25 29 53.5 48.3 32 59.25 10.5 48.3 4.75 29l9.85-16.7L32 4.75Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="m32 4.75-8.7 13.1L4.75 29l18.55 4.55L10.5 48.3l21.5-5.05 21.5 5.05-12.8-14.75L59.25 29 40.7 17.85 32 4.75Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="m14.6 12.3 8.7 5.55L32 32l8.7-14.15 8.7-5.55M4.75 29 32 32l27.25-3M10.5 48.3 32 32l21.5 16.3M32 59.25V32"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <g fill="currentColor">
        <circle cx="32" cy="4.75" r="1.65" />
        <circle cx="14.6" cy="12.3" r="1.35" />
        <circle cx="49.4" cy="12.3" r="1.35" />
        <circle cx="4.75" cy="29" r="1.35" />
        <circle cx="59.25" cy="29" r="1.35" />
        <circle cx="10.5" cy="48.3" r="1.35" />
        <circle cx="53.5" cy="48.3" r="1.35" />
        <circle cx="32" cy="59.25" r="1.65" />
        <circle cx="23.3" cy="17.85" r="1.25" />
        <circle cx="40.7" cy="17.85" r="1.25" />
        <circle cx="23.3" cy="33.55" r="1.25" />
        <circle cx="40.7" cy="33.55" r="1.25" />
        <circle cx="32" cy="43.25" r="1.25" />
      </g>
    </svg>
  )
}
