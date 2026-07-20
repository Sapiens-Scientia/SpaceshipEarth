import { LogoMark } from './LogoMark'
import { ArrowIcon } from './ManualIcons'

const FOOTER_LINKS = [
  { href: '#situation', label: 'Situation' },
  { href: '#principles', label: 'Principles' },
  { href: '#context', label: 'Fuller’s world' },
  { href: '#field-notes', label: 'Field notes' },
] as const

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__masthead">
        <a className="site-footer__brand" href="#top" aria-label="Spaceship Earth, back to top">
          <LogoMark className="site-footer__logo" />
          <span>
            Spaceship
            <br />
            Earth
          </span>
        </a>
        <p className="site-footer__crew-note">
          We are all crew.
          <br />
          We have no outside.
          <br />
          Let’s operate it well.
        </p>
      </div>

      <nav className="site-footer__nav" aria-label="Footer navigation">
        <ol>
          {FOOTER_LINKS.map((link, index) => (
            <li key={link.href}>
              <a href={link.href}>
                <span aria-hidden="true">0{index + 1}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="site-footer__closing">
        <p>After Buckminster Fuller · <cite>Operating Manual for Spaceship Earth</cite> · 1969</p>
        <p>An independent educational love letter, designed for planet Earth.</p>
        <div className="site-footer__sources" aria-label="Further reading">
          <a href="https://www.buckyverse.org/en/operating_manual_for_spaceship_earth/index" target="_blank" rel="noreferrer">
            Read the manual <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.bfi.org/about-fuller/big-ideas/design-science/" target="_blank" rel="noreferrer">
            Fuller Institute <span aria-hidden="true">↗</span>
          </a>
        </div>
        <a className="site-footer__maker" href="https://bnpndk.com" target="_blank" rel="noreferrer">
          Made by bnpndk <span aria-hidden="true">↗</span>
        </a>
        <a className="site-footer__top-link" href="#top">
          Back to top
          <ArrowIcon className="site-footer__top-icon" />
        </a>
      </div>

      <div className="site-footer__registration" aria-hidden="true">
        <span>Manual rev. 01</span>
        <span>Printed in pixels</span>
        <span>SE–006</span>
      </div>
    </footer>
  )
}
