import { LogoMark } from './LogoMark'
import { MotionIcon, SoundIcon } from './ManualIcons'

export interface HeaderProps {
  soundOn: boolean
  onToggleSound: () => void
  motionEnabled: boolean
  onToggleMotion: () => void
}

const NAV_ITEMS = [
  { href: '#situation', label: 'The Situation' },
  { href: '#principles', label: 'The Principles' },
  { href: '#field-notes', label: 'Field Notes' },
] as const

function PrimaryLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      className={`site-header__nav ${mobile ? 'site-header__nav--mobile' : 'site-header__nav--desktop'}`}
      aria-label={mobile ? 'Compact manual navigation' : 'Primary navigation'}
    >
      <ol className="site-header__nav-list">
        {NAV_ITEMS.map((item, index) => (
          <li key={item.href} className="site-header__nav-item">
            <a
              className="site-header__nav-link"
              href={item.href}
              onClick={
                mobile
                  ? (event) => event.currentTarget.closest('details')?.removeAttribute('open')
                  : undefined
              }
            >
              {mobile ? <span className="site-header__nav-number">0{index + 1}</span> : null}
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function ManualControls({
  className,
  soundOn,
  onToggleSound,
  motionEnabled,
  onToggleMotion,
}: HeaderProps & { className: string }) {
  return (
    <div className={className} role="group" aria-label="Experience controls">
      <button
        className="manual-control manual-control--sound"
        type="button"
        aria-pressed={soundOn}
        onClick={onToggleSound}
      >
        <SoundIcon className="manual-control__icon" on={soundOn} />
        <span className="manual-control__label">Sound {soundOn ? 'on' : 'off'}</span>
      </button>
      <button
        className="manual-control manual-control--motion"
        type="button"
        aria-pressed={motionEnabled}
        onClick={onToggleMotion}
      >
        <MotionIcon className="manual-control__icon" on={motionEnabled} />
        <span className="manual-control__label">Motion {motionEnabled ? 'on' : 'off'}</span>
      </button>
    </div>
  )
}

export function Header(props: HeaderProps) {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label="Spaceship Earth, back to top">
        <LogoMark className="site-header__logo" />
        <span className="site-header__wordmark">
          Spaceship
          <br />
          Earth
        </span>
      </a>

      <PrimaryLinks />

      <ManualControls className="site-header__controls site-header__controls--desktop" {...props} />

      <details className="site-header__mobile-menu">
        <summary className="site-header__mobile-summary">
          <span>Manual index</span>
          <span className="site-header__mobile-menu-mark" aria-hidden="true" />
        </summary>
        <div className="site-header__mobile-panel">
          <PrimaryLinks mobile />
          <ManualControls className="site-header__controls site-header__controls--mobile" {...props} />
        </div>
      </details>
    </header>
  )
}
